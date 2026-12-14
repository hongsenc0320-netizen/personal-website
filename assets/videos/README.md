# 视频目录

把项目演示视频放在这个目录里，建议使用 MP4（H.264）格式。

目前已经加入 When Books Start Talking 项目页：

- `when-books-start-talking-demo.mp4`

MIL Guardian 项目页也已经加入：

- `mil-guardian-demo.mp4`

OurPlace 项目页也已经加入：

- `ourplace-demo.mp4`

以后还可以继续加入其他项目视频，例如：

- `panmen-demo.mp4`
- `mil-guardian-demo.mp4`

## 在页面中加入视频

```html
<video controls preload="metadata">
  <source
    src="../assets/videos/panmen-demo.mp4"
    type="video/mp4"
  >
  你的浏览器不支持 HTML5 视频。
</video>
```

如果视频较大，建议先压缩到 10 MB 左右，并为视频准备一张封面图。不要自动播放带声音的视频。
