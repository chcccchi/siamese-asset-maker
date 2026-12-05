---
name: siamese-asset-maker
description: Turn a reference image of an existing pet, person, or original character into Siamese desktop pet artwork and an importable PNG ZIP. Use for reference-based generation, aligned layer extraction, package validation, and motion-preview handoff.
---

# Siamese asset maker

Use the supplied image as the identity reference. With an image-generation tool, make one front-facing, full-body, transparent PNG first. Preserve recognizable silhouette, markings, eyes, clothes, and accessories. The new character can have its own face, silhouette, proportions, ears, markings, and palette, unless the user specifically asks for an exact recolor. For keyboard motion, keep independently movable hands and complete legs with clear attachment points and room for overlap. Use the built-in Siamese only as an articulation reference. Preserve the new character proportions, eye shape, and silhouette. Generate a single assembled pose first and derive all layers from that approved pose. Let the photograph inform the character's identity. Use a 1024 × 1024 canvas, neutral expression, and complete visible parts with room around the silhouette. Ask for missing visual decisions only when they affect identity or the intended motion profile.

Use that approved composite as the edit source for every layer. Preserve canvas, coordinates, scale, and style. Keep only the assigned artwork on each layer and restore hidden pixels on the underlying art. Keep fixed markings and mouth on the layer they move with. Split clothing where the character articulates. Leave chest fabric and neckline in core; remove the sleeve and cuff from core and keep them with the arm and hand on that same side. Extend the arm layer under the shoulder seam so posing does not open a hole. Place the pivot at the shoulder seam, not at the palm or center of the layer. Save ASCII filenames exactly as follows.

| Full character layer | Contents |
| --- | --- |
| core.png | Combined head and body, with all independent parts removed; keep torso fabric, neckline, buttons and fixed decorations |
| hand_left.png, hand_right.png | One complete arm and hand or wing per side; include its sleeve, cuff and any accessory that moves with it |
| leg_left.png, leg_right.png | One complete leg per side, including foot or shoe |
| eye_white_left.png, eye_white_right.png | Eye bases with the moving pupils removed and background restored |
| pupil_left.png, pupil_right.png | Moving pupils only |
| ear_left.png, ear_right.png | Whole ears, including their inner color, with enough overlap at the roots |

Left and right mean the viewer's directions. If a model only returns one image at a time, request one named part at a time with the same registered composite. Inspect the recomposited images before packaging. Correct drift, clipping, stray alpha, and visible seams before calling the set finished. Never pass off a partial test as a full rig.

For an intentional partial or legless role, use the flexible mode and omit absent parts. Use core.png for the combined character, or use core.png for the body and head.png for a separate head. Optional files are face.png, mouth.png, fringe.png, tail.png and legacy paw_left.png/paw_right.png. If an eye has one layer, put the entire eye in its eye_white file and omit its pupil file. For uploaded feet that must stretch, supply the whole leg rather than using the legacy paw slot.

## Use with another AI

Give the AI this folder and the identity photo or video frame. Ask it to follow SKILL.md and load the bundled style image. If it cannot unpack ZIP files, extract the folder and attach SKILL.md and assets/calico-style.png directly. No Codex plugin or account integration is required. If the AI can generate images but cannot edit and export isolated transparent PNGs, use it for the assembled artwork and pass the selected PNG to an image editor or an AI with layer-editing tools. If it cannot run Node.js, run the included pack script locally after exporting layers. Do not treat a sheet of parts, a composite, or a text response as an importable layer set.

Request one checkpoint at a time:
1. Generate a full character PNG using the prompt below. Show it for selection. Repeat this checkpoint for new visual options.
2. After the user selects a pose, export named, aligned transparent PNG layers derived from that pose. Recompose them and compare with the selected image. For motion, verify the underlying body art covers the areas exposed when arms or legs move.
3. Run the pack command and hand back the PNG composite and the actual ZIP. Label desktop motion as untested if the app is unavailable.

## Reference and image-generation prompt

Attach the user photo or a clear video frame as reference 1 for identity. Load [assets/calico-style.png](assets/calico-style.png) from this skill and attach it as reference 2 on every generation call, including retries. The leftmost neutral pose is the visual style reference. The other poses demonstrate readable moving parts. The user only needs to supply the identity reference. When the image tool cannot accept the style image, use the full style directive below and disclose that the image was not supplied to the generator.

Use the following prompt on every roll. Fill in the identity and pose fields while keeping the style directive fixed unless the user requests another style.

> Draw one complete, full-body standing desktop-pet character on a transparent square canvas. Reference 1 is the character identity. Preserve [two to four recognizable features]. Reference 2 is the style guide, especially the neutral character at left.
>
> **Style directive:** Draw a clean 2D flat-color character illustration, with broad, clearly bounded color shapes, rounded organic contours, simplified markings, and a small warm palette adapted to the subject. Build eyes with distinct flat shapes and a simple highlight. Use a few solid shadow shapes where needed. Omit realistic fur, fabric texture, painted gradients, glossy rendering, and 3D lighting. Use this visual treatment for the new character. Preserve its individual anatomy, silhouette, proportions, clothing, and colors.
>
> **Identity details:** Name the visible eye shape, pupil shape, and resting expression when they distinguish the subject. When the user requests round eyes, use a circular outer eye outline with no almond corners or slant. Keep the requested pupil shape independent of the outer eye shape. Preserve the location of distinctive markings, along with the subject's palette. Use the style image for illustration treatment only.
>
> **Pose and parts:** Use a relaxed neutral pose with both sides readable. For a legged character, draw two separate rear legs under the lower torso, each from its own root to its own paw or shoe. The torso sits in front of both roots and keeps one continuous lower contour. Show enough of each tucked leg to distinguish it from the foot tip, with both feet on the same baseline. Leave a visible transparent gap between the legs below the continuous torso edge. Do not add a connecting strip across the gap. Keep forelimbs separate from the rear legs. Place each sleeve, cuff or shoe with its moving limb. For a legless character keep its own continuous silhouette. Draw one assembled character with clear margins and omit props, lettering, effects, motion panels, and part grids.

For a reroll, reattach the same references and change one visual decision such as the expression, eye shape, or proportions. Show the full pose for selection before extracting layers. For Chocho, preserve the blue eyes, warm brown face mask, and orange-trim floral cardigan.

## Refine and split

When the user asks for a correction to an existing candidate, attach that candidate in addition to the identity and style references. Name the feature to change and state which recognizable traits and proportions to preserve. Use a fresh roll from the original references for a different design. Before sharing a candidate, check identity, distinct hands and feet, the continuous torso hem, transparent space between the rear feet below that hem, and a distinct tail.

After the user selects the artwork, use this command for each layer extraction:

> Use the selected assembled PNG as the coordinate reference. Export only [slot and visible part] on the same transparent canvas, at the original scale and position. Restore the hidden overlap at the attachment using matching colors and markings. Keep original visible pixels and silhouette wherever possible. For a leg, include the lower-torso root through to the paw or shoe in a single continuous piece. For a hand, include its sleeve. Remove the corresponding foreground art from the underlying layer and restore the area it exposes in motion. Check the stack against the selected PNG before packing.

## Redraw overlaps before exporting layers

Treat the approved composite as a registration and style reference. Draw each moving layer as complete, isolated artwork. Do not extract a circle or polygon from the merged image when it would carry adjacent fur, markings, shadows, or another part. Draw eye bases as clean closed shapes and the iris with pupil and highlight as a separate layer. Give the tail a continuous rounded root and tip. Before packaging, inspect every layer alone on transparency, then check the recomposed character.

When splitting a head and torso, use the approved composite to register the parts. Draw a complete closed jaw outline on the head layer and a full upper chest and rounded shoulders on the torso layer, continuing the fur under the jaw. The neck and shoulder overlap should follow the character design. Remove all duplicated chin pixels and shoulder fragments from other layers. If the source pose hides too much to recover the shapes, generate replacement head and torso artwork as separate parts using the approved composite and bundled style as references, then align them and compare the neutral stack to the approved character.

**Avoid a flat head/body split.** If the chin and chest join into one uninterrupted color in the approved pose, do not cut that patch across the neck. Redraw the complete head and torso as two independent pieces, registered to the approved pose. Give the head a closed rounded jaw, then draw the torso with complete rounded shoulders and enough neck and chest art to extend behind the jaw. Put the head in front of the upper torso. If masking the source would leave either piece incomplete, generate two isolated replacement pieces before aligning them. Check the neutral composite and temporarily offset the head up and sideways within the intended motion range. Correct horizontal cut edges, double chins, detached shoulder pixels, and gaps before exporting.

> Redraw only the requested moving part or overlap using the approved pose as reference. Preserve this character's colors and markings. Finish the independent outline, including covered portions. For a split head, draw a curved closed jaw. For the torso, draw the rounded shoulders and continuous chest fur under the jaw. For a hand, finish its curved upper attachment without copying surrounding shoulder pixels. For each leg, draw a full rounded shaft with smoothly continuous width, carry the stripes or clothing pattern across the shaft, and keep the paw or shoe at its end. Export on the shared transparent canvas or align onto it before packaging.

Check the recomposed neutral pose and temporarily shift the head and each hand within the real action range. Inspect for a straight seam, doubled jaw, sharp shoulder tips and transparent gaps. In the app, preview petting and a far key on both sides. Check the full imported leg stays connected, the paw remains recognizable and shaft markings stay visible. A passing ZIP check alone does not verify these visual conditions.

## Check the motion structure

The standing artwork is the visual deliverable at this checkpoint. Check that each leg is a separate continuous part from its root in the lower torso to its paw or shoe. In neutral the torso overlaps the tucked legs. On a near press, one leg reaches while the supporting foot and torso stay. On a far press, the reaching foot lands first, holds the target key, then draws the torso toward it. Keep the head approximately level. For a legless character, use the floating profile. Verify actual movement in the desktop preview after import.

## Human characters

Use the person's photo for identity, hair, and outfit. Use the bundled illustration for flat colors, simplified shapes, and line treatment. Draw a chibi human with human facial features and human limbs. Preserve two independently drawn arms with their sleeves, and two independently drawn full legs from hip to shoe, including the pants or tights on each leg. Keep the toe shape and shoe details readable during a reach. Fixed torso clothing stays on the torso. Preserve eyeglasses as head art unless the user explicitly wants them to move. Use the same foot-first contact sequence, with human shoes pressing the keys.

## Fit the head and legs for motion

- Draw a full leg for each side in the initial character design. Use the built-in Siamese to understand how the leg attaches and extends. Preserve the character-specific leg outline and paw design. The tucked pose may show only the tip. Keep paw markings or shoes on the end of that same layer, with the leg already drawn behind them. Match the leg to the character’s side fur or clothing so a distant key press reads as a leg extending from the body. For striped fur or patterned clothing, continue the markings across each moving leg layer, including the shaft hidden under the torso at rest. Keep paw or shoe details at the tip. During the reach preview, check that the markings move with the leg and remain visible. Place the root inside the body overlap and the endpoint at the foot’s contact point.
- For a separate head, check the head-to-torso overlap in the neutral pose first. For the approved calico, the user lowered the head assembly by about three editor nudges to get a more compact silhouette. Use that visual fit as a reference, not a fixed pixel offset. When lowering a head, move its ears, eyes, pupils, mouth, and any other head-bound art together. Update the corresponding anchors and the head interaction area to match.
- In the motion preview, compare tucked stance, a near press, left and right far presses, and release. A far press should show the leg connecting to the torso with the paw still recognizable at the tip. Check that it retracts cleanly and that the head stays joined to the torso during the reach.

## Call the local tool

Requires Node.js 22.2 or later. The tool accepts a directory of layer files with no other PNGs. Run from this skill folder or pass the absolute script path. It prints one JSON result, returns a failure exit code for rejected input, and only creates a ZIP after checks pass.

```sh
node scripts/pack.mjs check "/path/to/layers" --mode full
node scripts/pack.mjs pack "/path/to/layers" "/path/to/My-Pet.zip" --mode full
```

Use --mode flexible for an intentional partial character. Keep the combined reference PNG outside the layer directory. Deliver the reference and ZIP to the requester. If the desktop app is available and the requester wants verification, open the ZIP in the asset editor. Check ears, eyes, hands and legs in motion and confirm head hit area and leg anchors. Only report actions you observed. The CLI checks file structure, expected layers and canvas sizes. The image tool supplies the artwork, and the desktop editor is where motion and alignment are verified.
