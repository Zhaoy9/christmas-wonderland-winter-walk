# Christmas Wonderland · 冬夜奇境

第一人称 3D 冬夜漫游。沿冰湖走进亮着灯的村庄，堆雪人、投掷雪球，或搭乘雪橇。这个仓库对应原始 HTML 的 Cuff Fit 版本。

## 本地运行

安装 Node.js 后，在仓库根目录运行以下命令。打开终端显示的地址即可游玩。浏览器需支持 WebGL 2。

```sh
node preview.mjs
```

## 操作

| 动作 | 电脑 | 手机和平板 |
| --- | --- | --- |
| 移动 | WASD | 左侧摇杆 |
| 冲刺 | Shift | 将摇杆向前推入冲刺区 |
| 转向 | 鼠标 | 滑动右侧区域 |
| 跳跃 | 空格 | 跳跃按钮 |
| 揉雪和投掷 | 长按 J，松开投掷 | 长按雪球按钮，松开投掷 |
| 控制音乐和音效 | 右上角声音按钮 | 右上角声音按钮 |

## 项目结构

- `docs/index.html` 是静态网站入口，页面样式位于 `docs/css/`。
- `docs/js/wonderland.js` 保留交付版自带的 JavaScript bundle，包含 Three.js r175、场景、着色器和交互逻辑。
- `docs/assets/` 保存从原页面无损提取的 3D 模型、贴图和录音。

## GitHub Pages

仓库无需安装依赖或构建。将 GitHub 仓库的 **Settings → Pages → Build and deployment** 设为 **Deploy from a branch**，选择 **main** 和 **/docs**。本地资源采用相对路径，可在 GitHub Pages 的仓库子路径下加载。[GitHub Pages 文档](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 许可

项目代码采用 MIT 许可。第三方代码和资源的来源与许可见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。
