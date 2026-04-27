# Echoes of the Soul

《内心的回响》是一个基于投射心理学的 OH 卡数字探索网站。
产品通过入场仪式、呼吸过渡、洗牌与分组、直觉选卡、递进式引导问题、镜面总结页，以及纯前端的“记忆抽屉”，帮助用户完成一次向内探索的体验。

## Tech Stack

- React
- TypeScript
- Vite
- Framer Motion
- LocalStorage
- Tailwind CSS（通过 CDN 注入配置）

## Local Development

要求：

- Node.js 20+

启动：

```bash
npm install
npm run dev
```

默认本地地址通常为：

```bash
http://127.0.0.1:5173/
```

## Build

```bash
npm run build
```

构建产物输出到：

```bash
dist/
```

## Card Assets

OH 卡图片位于：

```bash
public/cards/
```

文件命名规则：

- `1.jpg`
- `2.jpg`
- ...
- `88.jpg`

## Deploy

### GitHub

仓库里不需要提交以下内容：

- `node_modules/`
- `dist/`
- `.env*`
- `.tools/`

这些文件已经在 `.gitignore` 中排除。

### Vercel

Vercel 可直接识别为 Vite 项目，推荐配置：

- Framework Preset: `Vite`
- Build Command: `npm run build`
- Output Directory: `dist`

## Notes

- 当前版本为纯前端实现，用户历史记录仅保存在浏览器本地。
- 项目不依赖后端服务即可运行和部署。
