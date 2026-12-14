# 图片目录

网站目前使用的图片都在这个目录中。图片已经压缩到适合网页加载的尺寸。

## 当前图片

- `portrait.jpg`：首页右侧个人照片，建议竖图。
- `book-agents-project-cover.jpg`：When Books Start Talking 的首页卡片、02 Featured Project 和详情页头图。
- `panmen-cover.jpg`：Panmen Through Time 项目封面。
- `panmen-overview.jpg`：Panmen 的 AR、VR 和用户画像说明。
- `panmen-timeline.jpg`：Panmen 建筑演变时间线。
- `panmen-timeline-web.jpg`：Panmen 时间线网页压缩版。
- `panmen-ar-interface.jpg`：Panmen AR 手机界面。
- `panmen-persona-goals.jpg`：用户画像中的目标与背景。
- `panmen-persona-challenges.jpg`：用户画像中的挑战。
- `panmen-certificate-cipa.jpg`：CIPA XR Heritage Summer School 证书。
- `panmen-certificate-xjtlu.jpg`：XJTLU XR Heritage Summer School 证书。
- `mil-guardian-cover.jpg`：MIL-Al QUEST 游戏封面。
- `mil-guardian-cards.jpg`：六种卡牌和游戏机制。
- `mil-guardian-nfc.jpg`：NFC 验证层。
- `mil-guardian-mechanics.jpg`：游戏设计原则。
- `mil-unesco-certificate.jpg`：UNESCO Youth Hackathon 参与证书。
- `ourplace-cover.jpg`：OurPlace 项目卡片和详情页头图。
- `ourplace-ar.jpg`：OurPlace 实体地图上的 AR 内容。
- `ourplace-app-landscape.png`：逆时针旋转后的 OurPlace 横版手机界面。
- `book-agents-cover.jpg`：书灵角色设计。
- `book-agents-project-cover-detail.jpg`：When Books 详情页横版头图。
- `book-agents-setup-web.jpg`：When Books 现场体验说明图。
- `book-agents-experience.jpg`：虚拟图书馆交互总览。
- `book-agents-setup.jpg`：现场体验与场地设计。
- `book-agents-headset.jpg`：VR 头显和手柄。
- `book-agents-exhibition.jpg`：现场展览环境。
- `book-agents-visitor.jpg`：访客体验和外接屏幕。
- `talk-ningbo.jpg`：宁波 AI Literacy Bootcamp 的当前展示图片。
- `logo-hkust-gz.png`：港科广工作经历标识，透明底。
- `logo-foshan-library.png`：佛山禅城区图书馆工作经历标识，透明底。

## Publications 小图

首页 Publications 使用 16:9 小图。目前已经加入两张：

- `publication-when-books.jpg`：When Books Start Talking 论文配图。
- `publication-vr-forest.jpg`：Virtual Reality Forest 论文配图。

IJHCI 条目没有配图，因此不显示图片占位框。

## 更换图片

最简单的做法是保留当前文件名，把新图片导出成同名 JPG，然后覆盖目录中的旧文件。这样不需要修改 HTML。

建议：

- 个人照片保留竖图比例，建议 4:5 或 2:3。
- 宽度控制在 1200-2000 像素。
- 单张图片控制在 500 KB 左右。
- 不要只修改文件名而忘记同步 HTML 中的 `src`。

## 添加一张新图片

```html
<img
  src="assets/images/example.jpg"
  alt="请用一句话描述图片内容"
  width="1800"
  height="1271"
>
```

项目页位于 `projects/` 文件夹中，因此项目页的图片路径需要以 `../` 开头，例如：

```html
<img
  src="../assets/images/example.jpg"
  alt="请用一句话描述图片内容"
  width="1800"
  height="1271"
>
```

请务必填写 `alt`，让无法看到图片的人也能知道图片表达的内容。
