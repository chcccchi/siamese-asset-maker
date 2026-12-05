# Siamese Asset Maker

把一张照片变成可导入 Siamese 桌宠的分层角色。内置三花插画参考和提示词，用户只需提供角色照片或视频截图。

1. [下载整个制作包](https://github.com/chcccchi/siamese-asset-maker/archive/refs/heads/main.zip)并解压。
2. 把目录和照片交给 AI，要求它按 [SKILL.md](SKILL.md) 执行，并在生图时附上 [内置画风图](assets/calico-style.png)。
3. 先挑选完整立绘，再请 AI 重绘独立部件、导出透明 PNG 并打包。角色 ZIP 在桌宠的「素材」页导入。

可直接发给 AI：

> 请按这个仓库的 SKILL.md 制作 Siamese 角色。我的照片提供长相，仓库内的 assets/calico-style.png 提供画风。先给我一张完整站姿，等我确认后再重绘独立图层并打包。

完整流程需要 AI 或配套工具支持生图、透明 PNG 导出和文件打包。打包脚本需要 Node.js 22.2 或以上。

## 普通聊天 AI 的入口

如果 AI 无法打开仓库首页，直接提供 [制作说明原文](https://raw.githubusercontent.com/chcccchi/siamese-asset-maker/main/SKILL.md) 和 [画风参考图](https://raw.githubusercontent.com/chcccchi/siamese-asset-maker/main/assets/calico-style.png)。请同时上传角色照片，并明确说「按说明先生成一张完整立绘」。如果 AI 无法访问原文或参考图，下载仓库 ZIP，解压后把说明和参考图作为附件交给它。
