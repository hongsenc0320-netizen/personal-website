# 如何更新 GitHub Pages 网站

GitHub 仓库：

```text
https://github.com/hongsenc0320-netizen/personal-website
```

公开网站：

```text
https://hongsenc0320-netizen.github.io/personal-website/
```

## 不需要每次下载 ZIP

当前电脑上的网站目录已经连接 GitHub：

```text
/Users/chenhongsen/Documents/Codex/2026-12-12/ho/outputs/personal-website
```

直接修改这个目录里的文件，再把改动提交并推送即可。

不要修改 `outputs/personal-website-upload.zip` 来更新 GitHub。ZIP 只适合上传到 Netlify，GitHub 使用的是文件夹中的实际文件。

## 在当前的电脑上更新

### 1. 进入网站目录

打开终端，运行：

```bash
cd /Users/chenhongsen/Documents/Codex/2026-12-12/ho/outputs/personal-website
```

### 2. 在本地预览

```bash
python3 -m http.server 8000
```

然后在浏览器打开：

```text
http://localhost:8000
```

### 3. 修改内容

常修改的文件：

```text
index.html                             首页
projects/*.html                        项目详情页
assets/css/styles.css                  颜色、字号和布局
assets/images/                         图片
assets/videos/                         视频
```

### 4. 查看修改了哪些文件

```bash
git status
```

### 5. 提交全部修改

```bash
git add .
git commit -m "Update personal website"
```

引号里的说明可以自己修改，例如：

```bash
git commit -m "Update Panmen project"
```

### 6. 上传到 GitHub

```bash
git push
```

等待约一到三分钟，GitHub Pages 会自动重新构建网站。

## 在另一台电脑上修改

不要下载 ZIP。应使用 `git clone` 复制完整仓库：

```bash
git clone https://github.com/hongsenc0320-netizen/personal-website.git
cd personal-website
```

修改后，同样运行：

```bash
git add .
git commit -m "Update personal website"
git push
```

## 上传新图片

1. 把图片放进 `assets/images/`。
2. 在 HTML 中修改对应的 `<img src="...">`。
3. 在本地预览并确认图片正常显示。
4. 运行 `git add .`、`git commit` 和 `git push`。

如果保留原有文件名并直接覆盖图片，就不需要修改 HTML。

## 检查线上是否更新

打开：

```text
https://hongsenc0320-netizen.github.io/personal-website/
```

如果仍然看到旧内容：

1. 等待一到三分钟。
2. 按 `Command + Shift + R` 强制刷新浏览器。
3. 检查 `git push` 是否成功完成。

## 最重要的三条规则

1. 直接修改本地网站目录，不需要重新下载 ZIP。
2. 每次上传都执行 `git add .`、`git commit`、`git push`。
3. 推送完成后等待 GitHub Pages 自动部署。
