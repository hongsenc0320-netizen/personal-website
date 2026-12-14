# Hongsen Chen 个人网站

这是一个不依赖框架、可以直接托管到 GitHub Pages、Cloudflare Pages 或普通虚拟主机的静态网站。

## 文件目录

```text
personal-website/
├── index.html                         # 首页
├── projects/
│   ├── panmen-through-time.html       # Panmen Through Time
│   ├── mil-guardian.html              # MIL Guardian
│   ├── ourplace.html                  # OurPlace
│   └── when-books-start-talking.html  # When Books Start Talking
├── assets/
│   ├── css/
│   │   └── styles.css                 # 全站样式
│   ├── js/
│   │   └── main.js                    # 年份更新和导航高亮
│   ├── images/                        # 放图片
│   ├── videos/                        # 放视频
│   └── files/                         # 放公开版 CV 和项目 PDF
└── README.md
```

## 本地预览

在这个文件夹中打开终端，运行：

```bash
python3 -m http.server 8000
```

然后在浏览器打开：

```text
http://localhost:8000
```

直接双击 `index.html` 也可以打开，但使用本地服务器更容易检查图片和视频路径。

## 更新 GitHub Pages

网站已经发布到 GitHub Pages。以后修改内容后，按以下步骤更新：

```bash
git add .
git commit -m "Update personal website"
git push
```

不需要每次都从 GitHub 下载 ZIP。完整的更新、预览和排错步骤见 `GITHUB_UPDATE.md`。

## 最常修改的内容

### 修改首页文字

打开 `index.html`，在浏览器中搜索以下关键词，就能快速定位到对应区域：

- `HERO`：姓名、职位、首屏介绍
- `01 / ABOUT ME`：英文姓名、自我介绍和当前申请硕士项目的说明
- `02 / FEATURED PROJECT`：When Books Start Talking 和项目视频
- `03 / WORK EXPERIENCE`：工作经历、教育背景和技能
- `04 / PUBLICATIONS`：论文
- `05 / PROJECTS`：三个项目卡片
- `06 / TALKS`：两个受邀讲座，按上下两行排列
- `CONTACT`：公开邮箱

首页顺序现在是：

```text
01 About me
02 Featured project
03 Work experience
04 Publications
05 Projects
06 Talks
Contact
```

### 修改项目详情

分别打开 `projects/` 中的三个 HTML 文件。项目页内容按以下顺序组织：

1. Overview
2. The challenge
3. My role
4. Approach
5. Output / Dissemination

项目编号顺序现在是：

```text
01 When Books Start Talking
02 Panmen Through Time
03 MIL Guardian
04 OurPlace
```

### 更换图片

网站已经接入个人照片和三个项目的图片。最简单的更换方式是保留当前文件名，把新图片导出成同名 JPG，再覆盖 `assets/images/` 中的原文件。

如需添加一张全新的图片，可参考 `assets/images/README.md` 中的 `<img>` 示例。首页图片路径以 `assets/images/` 开头，项目页图片路径以 `../assets/images/` 开头。

### 添加视频

1. 把 MP4 视频放进 `assets/videos/`。
2. 在需要添加视频的 HTML 页面中加入 `<video controls>`。
3. 可参考 `assets/videos/README.md` 的示例。

When Books Start Talking 项目页已经接入：

```text
assets/videos/when-books-start-talking-demo.mp4
```

### 添加公开版 CV

按照 `assets/files/README.md` 操作。建议使用一个移除手机号和私人地址的公开版本。

## 修改颜色和字体

打开 `assets/css/styles.css`，最上方的 `:root` 保存了全站颜色：

```css
:root {
  --paper: #f6f0e7;     /* 页面背景，浅棕色 */
  --surface: #fffaf3;   /* 卡片背景 */
  --ink: #29231f;       /* 主要文字 */
  --red: #9b3f31;       /* 砖红色强调 */
  --green: #758b70;     /* 柔和绿色 */
}
```

只修改这些变量，就能调整整站的基本配色。

## 上线前检查

- 检查个人照片和三个项目的图片是否显示正常。
- 检查每个项目的角色描述是否准确，尤其是团队项目。
- 确认邮箱是否可以公开。
- 公开版 CV 中移除手机号和私人地址。
- 检查所有图片是否有描述性的 `alt` 文本。
- 在手机和电脑上分别检查导航、文字和按钮。
