# 素材 Prompt 清单

游戏为横屏狙击风格。每个素材生成后，按「文件名」保存，放进 `public/assets/`，游戏会自动读取。
没给到的素材，游戏会先用代码画的占位图，所以可以一个一个慢慢补。

## 通用规则

- 所有 prompt 都在最前面加上同一段**风格前缀**，保证画风统一：

  > `Stylized hand-painted 2D game art, semi-realistic cartoon, warm early-morning forest lighting, soft painterly shading, clean readable silhouettes, muted green and brown palette, no text, no watermark, no UI.`

- 标注「透明背景」的素材：prompt 末尾加 `isolated on a plain solid magenta (#FF00FF) background, no shadow on the ground`，
  生成后用去背景工具抠成透明 PNG（生成器直接支持透明背景就更好）。
- 野猪**一律头朝右**的正侧面，游戏里向左跑时由代码镜像。
- 同一只野猪的几个姿势，尽量在同一次对话里生成，或者把第一张当参考图喂回去，保证是同一只猪。
- 尺寸是最终保存尺寸；生成器出的图更大没关系，等比缩小即可。
- 野猪图要**裁到刚好包住整只猪**：脚踩在图片底边，鼻尖贴近右边，尾巴贴近左边。命中判定按图片比例算（头在右侧约 1/4 处、身体在中间），留白太多会打不准。
- 同一只猪的所有姿势图**画布大小和猪的位置要一致**，否则走路时会抖动。

## 1. 背景（3 层视差，拼成一个宽场景）

| # | 文件名 | 尺寸 | 透明 |
|---|--------|------|------|
| 1 | `bg_far.png` | 2560×720 | 否 |
| 2 | `bg_mid.png` | 2560×720 | 是 |
| 3 | `bg_front.png` | 2560×720 | 是 |

**1. `bg_far.png` — 远景天空和山**

> [风格前缀] Ultra-wide panoramic landscape background, 32:9 aspect ratio. Misty dawn sky with soft orange and pale blue gradient, distant layered blue-green mountains, a far tree line of pine forest fading into fog. Lower third is a hazy distant meadow. No animals, no people, no buildings. Seamless calm composition with no single focal point.

**2. `bg_mid.png` — 中景林间空地（野猪在这层活动）**

> [风格前缀] Ultra-wide panoramic side-view game layer, 32:9 aspect ratio. A long forest clearing: grassy uneven ground with dirt patches, mud puddles, fallen logs, scattered rocks and ferns across the bottom 45% of the image. Several tree trunks and bushes spaced out along the back edge of the clearing. Top 55% of the image is empty. No animals, no people. [透明背景]

**3. `bg_front.png` — 前景遮挡物（野猪会从后面经过）**

> [风格前缀] Ultra-wide panoramic foreground game layer, 32:9 aspect ratio. Dark, slightly blurred close-up foliage framing the bottom edge only: tall grass tufts, leafy bushes, a few thick tree trunks at irregular intervals rising to the top of the frame, with wide open gaps between them. Bottom 25% dense, the rest mostly empty. Darker and more saturated than a background, as if close to the camera. No animals, no people. [透明背景]

## 2. 普通野猪（4 张，同一只猪）

| # | 文件名 | 尺寸 | 透明 |
|---|--------|------|------|
| 4 | `boar_walk_1.png` | 512×384 | 是 |
| 5 | `boar_walk_2.png` | 512×384 | 是 |
| 6 | `boar_graze.png` | 512×384 | 是 |
| 7 | `boar_dead.png` | 512×384 | 是 |

**4. `boar_walk_1.png` — 行走帧 A**

> [风格前缀] A wild boar, full body, strict side profile view facing right, mid-stride walking pose with front-left leg and back-right leg forward. Dark brown bristly fur, small curved white tusks, ridge of stiff hair along the back, small alert eye. Whole animal fits in frame with a small margin, feet touching the same baseline. [透明背景]

**5. `boar_walk_2.png` — 行走帧 B**

> [风格前缀] The exact same wild boar as the reference, same size, same colors, strict side profile view facing right, opposite walking stride: front-right leg and back-left leg forward. Feet touching the same baseline. [透明背景]

**想要更顺滑的走路动画（可选）**

游戏里野猪走路是把行走帧轮流播放，同时身体会随步伐起伏摇摆。两帧就能动，但帧数越多越顺。
可以继续生成 `boar_walk_3.png` … 最多 `boar_walk_8.png`（野猪王同理 `king_walk_3.png` …），编号必须连续，游戏会自动按顺序循环播放。推荐 4 帧：

> [风格前缀] The exact same wild boar as the reference, same size, same colors, strict side profile view facing right. Frame N of a 4-frame walk cycle: [1: front-left and back-right legs fully forward / 2: legs passing under the body, body slightly lower / 3: front-right and back-left legs fully forward / 4: legs passing under the body, body slightly higher]. Feet touching the same baseline. [透明背景]

**6. `boar_graze.png` — 低头觅食（停下来时用）**

> [风格前缀] The exact same wild boar as the reference, strict side profile view facing right, standing still with head lowered, snout rooting in the ground, all four feet planted. [透明背景]

**7. `boar_dead.png` — 倒地**

> [风格前缀] The exact same wild boar as the reference, lying on its side on the ground facing right, legs sticking out, eyes shown as cartoon X marks, comedic and bloodless knocked-out pose. [透明背景]

## 3. 野猪王（Boss，体型大、要打两枪，3 张）

| # | 文件名 | 尺寸 | 透明 |
|---|--------|------|------|
| 8 | `king_walk_1.png` | 640×480 | 是 |
| 9 | `king_walk_2.png` | 640×480 | 是 |
| 10 | `king_dead.png` | 640×480 | 是 |

**8. `king_walk_1.png`**

> [风格前缀] A huge old alpha wild boar, full body, strict side profile view facing right, mid-stride walking pose with front-left leg and back-right leg forward. Massive shoulders, grey-black scarred fur, very long curved yellowed tusks, tall bristly mane along the spine, angry red-tinted eye. Feet on one baseline. [透明背景]

**9. `king_walk_2.png`**

> [风格前缀] The exact same huge alpha wild boar as the reference, same size and colors, strict side profile view facing right, opposite walking stride: front-right leg and back-left leg forward. [透明背景]

**10. `king_dead.png`**

> [风格前缀] The exact same huge alpha wild boar as the reference, lying on its side facing right, legs sticking out, cartoon X eyes, comedic and bloodless knocked-out pose. [透明背景]

## 4. 界面

| # | 文件名 | 尺寸 | 透明 |
|---|--------|------|------|
| 11 | `title.png` | 1280×720 | 否 |
| 12 | `btn_fire.png` | 256×256 | 是 |
| 13 | `btn_scope.png` | 256×256 | 是 |
| 14 | `btn_reload.png` | 256×256 | 是 |
| 15 | `icon_bullet.png` | 64×128 | 是 |

**11. `title.png` — 标题画面**

> [风格前缀] Game title screen illustration, 16:9. A hunter seen from behind, lying prone on a grassy hill at dawn with a scoped bolt-action hunting rifle, looking down at a misty forest clearing where a few wild boars roam in the distance. Large empty sky area in the upper half for a logo. No text.

**12. `btn_fire.png` — 开火按钮**

> [风格前缀] A round mobile game button icon, circular dark metal frame with a red-orange center, a simple white crosshair symbol in the middle, slight bevel and glow, viewed straight on. [透明背景]

**13. `btn_scope.png` — 开镜按钮**

> [风格前缀] A round mobile game button icon, circular dark metal frame with a dark teal center, a simple white rifle-scope symbol (side view of a telescopic sight) in the middle, slight bevel, viewed straight on. [透明背景]

**14. `btn_reload.png` — 装弹按钮**

> [风格前缀] A round mobile game button icon, circular dark metal frame with an olive-green center, a simple white symbol of a rifle bullet inside a circular arrow, slight bevel, viewed straight on. [透明背景]

**15. `icon_bullet.png` — 弹药图标**

> [风格前缀] A single brass rifle cartridge standing upright, pointed copper tip at the top, simple clean game HUD icon. [透明背景]

## 不需要生成的东西

- **瞄准镜画面、准星、枪口火光、命中特效**：用代码画，位置才够精确。
- **音效**（枪声、装弹、野猪叫、环境音）：图片 AI 做不了，先用代码合成简单音效；你之后有音频文件再替换。
