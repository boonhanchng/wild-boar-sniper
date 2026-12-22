# 野猪狙击手 (Wild Boar Sniper)

手机浏览器横屏玩的狙击游戏：拖动瞄准，开镜放大，射击林间的野猪。

在线地址：https://boonhanchng.github.io/wild-boar-sniper/

## 玩法

- 拖动屏幕移动准星；右侧按钮分别是开镜、开火、装弹。
- 打头一枪倒并得双倍分；越远的野猪分越高；野猪王打身体要两枪，分数三倍。
- 打偏会吓跑附近的野猪。每关限时打够数量过关，剩余时间换成奖励分。
- 全屏：安卓 Chrome 点「开始狩猎」会自动全屏；iPhone Safari 不允许网页隐藏地址栏，请点分享按钮 →「添加到主屏幕」，从主屏幕图标打开就是全屏。
- 电脑上也能玩：鼠标拖动瞄准，空格开火，Shift 开镜，R 装弹。

## 开发

需要 Node 26。

```bash
npm ci
npm run dev    # 本地运行
npm test       # 逻辑测试
npm run build  # 构建到 dist/
```

- `src/logic/`：游戏规则（命中、计分、武器、野猪行为、关卡），纯函数，有测试。
- `src/scenes/`：Phaser 场景，只负责画面和输入。
- `openspec/`：需求规格。

## 素材

把图片按 [docs/asset-prompts.md](docs/asset-prompts.md) 里的文件名放进 `public/assets/`。
没放的图会自动用代码画的占位图。新加图片后要重启 `npm run dev`（或重新构建）才会生效。

## 部署

推送到 `main` 后，GitHub Actions 会跑测试、构建并发布到 GitHub Pages。
首次使用需在仓库 Settings → Pages 把 Source 设为 **GitHub Actions**。
