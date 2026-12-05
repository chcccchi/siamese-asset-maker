import { readdir, readFile, writeFile } from "node:fs/promises";
import { resolve, extname } from "node:path";
import { crc32 } from "node:zlib";

const full = "core hand_left hand_right leg_left leg_right eye_white_left eye_white_right pupil_left pupil_right ear_left ear_right".split(" ");
const allowed = new Set([...full, ...("head face mouth tail fringe paw_left paw_right".split(" "))]);
const limit = 8 * 1024 * 1024;
const fullManifest = Buffer.from(JSON.stringify({
  format: "siamese-character",
  version: 1,
  rig: {profile: "soft_two_contacts"},
}));
const signature = Buffer.from([137,80,78,71,13,10,26,10]);

function inspectPng(data, core) {
  if (data.length < 45 || !data.subarray(0,8).equals(signature)) throw new Error("Invalid PNG signature");
  if (data.readUInt32BE(8) !== 13 || data.toString("ascii",12,16) !== "IHDR") throw new Error("Missing PNG header");
  const width = data.readUInt32BE(16);
  const height = data.readUInt32BE(20);
  if (width !== height || width < 512 || width > 2048) throw new Error("Use a square canvas of 512–2048 pixels");
  let alpha = [4,6].includes(data[25]);
  let hasData = false;
  for (let offset = 8; offset + 12 <= data.length;) {
    const size = data.readUInt32BE(offset);
    const tail = offset + 8 + size;
    if (tail + 4 > data.length) throw new Error("Truncated PNG chunk");
    const chunk = data.toString("ascii",offset+4,offset+8);
    if (crc32(data.subarray(offset+4,tail)) !== data.readUInt32BE(tail)) throw new Error("Corrupt PNG chunk");
    if (chunk === "tRNS") alpha = true;
    if (chunk === "IDAT" && size > 0) hasData = true;
    if (chunk === "IEND" && size === 0 && hasData && tail + 4 === data.length) {
      if (core && !alpha) throw new Error("core.png must support transparency");
      return width;
    }
    offset = tail + 4;
  }
  throw new Error("Incomplete PNG");
}

async function check(directory, mode) {
  const entries = (await readdir(directory,{withFileTypes:true})).filter(e=>extname(e.name).toLowerCase()===".png");
  const assets = new Map();
  const errors = [];
  let canvas = 0;
  for (const entry of entries) {
    const stem = entry.name.slice(0,-4).toLowerCase();
    if (!entry.isFile() || !allowed.has(stem)) {errors.push("Unsupported layer: "+entry.name);continue;}
    if (assets.has(stem)) {errors.push("Duplicate layer: "+entry.name);continue;}
    try {
      const bytes = await readFile(resolve(directory,entry.name));
      if (bytes.length > limit) throw new Error("Exceeds 8 MiB per layer");
      const width = inspectPng(bytes,stem==="core");
      if (canvas && canvas !== width) throw new Error("Canvas must match the other layers");
      canvas = width;
      assets.set(stem,bytes);
    } catch (error) {errors.push(entry.name+": "+error.message);}
  }
  const missing = (mode==="full" ? full : ["core"]).filter(name=>!assets.has(name)).map(name=>name+".png");
  const files = [...assets].map(([name,bytes])=>({name:name+".png",bytes})).sort((a,b)=>a.name.localeCompare(b.name));
  if (files.reduce((sum,file)=>sum+file.bytes.length+160,22+(mode==="full" ? fullManifest.length+160 : 0)) > 64*1024*1024) errors.push("ZIP would exceed the 64 MiB import limit");
  return {errors,missing,files,canvas};
}

function zipStore(entries) {
  const local = [], central = [];
  let offset = 0, directorySize = 0;
  for (const {name,bytes} of entries) {
    const label = Buffer.from(name);
    const crc = crc32(bytes);
    const header = Buffer.alloc(30);
    header.writeUInt32LE(0x04034b50,0);
    header.writeUInt16LE(20,4);
    header.writeUInt32LE(crc,14);
    header.writeUInt32LE(bytes.length,18);
    header.writeUInt32LE(bytes.length,22);
    header.writeUInt16LE(label.length,26);
    local.push(header,label,bytes);
    const descriptor = Buffer.alloc(46);
    descriptor.writeUInt32LE(0x02014b50,0);
    descriptor.writeUInt16LE(20,4);
    descriptor.writeUInt16LE(20,6);
    descriptor.writeUInt32LE(crc,16);
    descriptor.writeUInt32LE(bytes.length,20);
    descriptor.writeUInt32LE(bytes.length,24);
    descriptor.writeUInt16LE(label.length,28);
    descriptor.writeUInt32LE(offset,42);
    central.push(descriptor,label);
    directorySize += descriptor.length+label.length;
    offset += header.length+label.length+bytes.length;
  }
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50,0);
  end.writeUInt16LE(entries.length,8);
  end.writeUInt16LE(entries.length,10);
  end.writeUInt32LE(directorySize,12);
  end.writeUInt32LE(offset,16);
  return Buffer.concat([...local,...central,end]);
}

async function main() {
  const args = process.argv.slice(2);
  const flag = args.indexOf("--mode");
  const mode = flag === -1 ? "full" : args.splice(flag,2)[1];
  const [command,directory,destination] = args;
  if (!["full","flexible"].includes(mode) || !directory ||
      !(command === "check" && args.length === 2 ||
        command === "pack" && args.length === 3 && extname(destination).toLowerCase() === ".zip")) {
    throw new Error("Usage: pack.mjs check <layer-dir> | pack <layer-dir> <output.zip> [--mode full|flexible]");
  }
  const result = await check(resolve(directory),mode);
  const {errors,missing,files,canvas} = result;
  const ok = !errors.length && !missing.length;
  let output;
  if (ok && command === "pack") {
    output = resolve(destination);
    const entries = mode === "full" ? [...files,{name:"character.json",bytes:fullManifest}] : files;
    await writeFile(output,zipStore(entries),{flag:"wx"});
  }
  console.log(JSON.stringify({ok,mode,canvas,files:files.map(file=>file.name),missing,errors,output}));
  if (!ok) process.exitCode = 1;
}

main().catch(error=>{
  console.log(JSON.stringify({ok:false,errors:[error.message]}));
  process.exitCode = 1;
});
