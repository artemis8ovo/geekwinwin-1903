# Geek 1903 办公室预约系统

> 由 GEEKWINWIN 团队运营 · 1903 办公区的对外开放预约 Web（基于 PRD 与 UI/UX 规范的第一版实现）

## 🎯 这是什么

一个面向创业者、企业、社区组织者、合作伙伴的办公空间预约 Demo。访客打开网站 → 看见 1903 空间 → 选日期、活动类型、人数 → 填表 → 拿到回执。

## 🧱 技术栈

- **Vite 5** + **React 18** + **TypeScript** — 快、热重载、生态好
- **Tailwind CSS 3** — 设计 token 全部走 theme，方便后续扩展
- **Framer Motion** — Lightbox、按钮微动效、Success 对勾动画
- **lucide-react** — 线条图标
- **clsx** — className 合并
- 不接数据库、不接支付、不做账号、全部走模拟数据 + 内存 / sessionStorage

## 🚀 本地启动

需要 Node 18+（建议 20 LTS）。

```bash
cd app
npm install
npm run dev
```

默认地址：`http://localhost:5173`

### 其他命令

```bash
npm run build      # 生产构建（输出到 dist/）
npm run preview    # 本地预览生产构建
npm run typecheck  # 仅类型检查
```

## 📁 目录结构

```
app/
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.ts          ← 设计 token（极客红 #DA251C 等）
├── postcss.config.js
├── tsconfig*.json
├── public/
│   └── favicon.svg
└── src/
    ├── main.tsx                ← 入口
    ├── App.tsx                 ← 路由分流（Home / Success）
    ├── index.css               ← Tailwind base + 全局样式
    ├── components/
    │   ├── Nav.tsx
    │   ├── Hero.tsx
    │   ├── Features.tsx
    │   ├── Gallery.tsx
    │   ├── Booking.tsx         ← 日期 + 类型 + 人数 + 表单 + 提交
    │   ├── Stats.tsx
    │   ├── Footer.tsx
    │   ├── Button.tsx
    │   ├── Input.tsx
    │   ├── Textarea.tsx
    │   ├── Pill.tsx
    │   ├── DatePicker.tsx
    │   ├── Lightbox.tsx
    │   └── Reveal.tsx
    ├── pages/
    │   ├── Home.tsx
    │   └── Success.tsx
    ├── data/
    │   └── mock.ts             ← 所有模拟数据（占用日期 / 图片 / Stats）
    ├── lib/
    │   ├── router.ts           ← 极简 hash 路由
    │   ├── validation.ts       ← 表单校验
    │   ├── format.ts           ← 日期 / 数字格式化
    │   └── submission.ts       ← 提交快照（sessionStorage）
    └── types/
        └── index.ts
```

## 🎨 设计要点

- **主色**：极客红 `#DA251C`（hover `#E64A3D` / active `#B11C14`）
- **底色**：米白 `#FAFAF8` + 卡片白 + 软边 `#E7E5E0`
- **字体**：Space Grotesk（标题 / 数字） + Inter（正文） + JetBrains Mono（数字 / 编号），中文走苹方/HarmonyOS
- **品牌点缀**：GEEKWINWIN 作为"团队"在 Logo 副标 / Hero eyebrow / Footer / 成功页底部以小字点缀，不抢 1903 这个空间符号
- **不出现的元素**：表格化日历、政府/会场受理号风格、emoji、装饰性动画

设计规范见仓库根目录的 `PRD-mvp.md` 与 `UI-UX-spec.md`。

## 🌐 部署到 Vercel

### 方式 1：通过 Vercel Dashboard

1. 把这个目录推到 GitHub（例如创建一个 `geek1903-booking` 仓库，把 `app/` 下的内容放进去或者把整个仓库指向 `app/`）。
2. 进 https://vercel.com/new → Import 该仓库。
3. Framework Preset 自动识别为 **Vite**。
4. **Root Directory** 设为 `app`（如果你的仓库根目录和 `app/` 是同级的）。
5. **Build Command** 用默认 `npm run build`。
6. **Output Directory** 用默认 `dist`。
7. 点 Deploy。

### 方式 2：Vercel CLI

```bash
npm i -g vercel
cd app
vercel
# 按提示登录 → 选 scope → 直接 enter 用默认
vercel --prod
```

### 部署后

- 域名类似 `geek1903-booking.vercel.app`，可在项目设置 → Domains 里添加自己的域名。
- 静态资源被 Vercel CDN 自动分发，含 Hash 路由（`#/...`）也无需额外配置。

## 🤝 交接 Codex 时

最有效的上下文：

1. **根目录文档**：`../PRD-mvp.md`（产品定义 + 模拟数据）和 `../UI-UX-spec.md`（设计 token + 各 section 详解）。
2. **关键位置**：
   - `tailwind.config.ts` 是改设计 token 的入口（颜色、字号、阴影、动效）。
   - `src/data/mock.ts` 是改模拟数据（占用日期 / 空间图 / Stats 数字）的入口。
   - `src/lib/router.ts` 是改路由的入口（当前是极简 hash 路由）。
   - `src/components/Booking.tsx` 是预约区核心交互入口（含表单提交逻辑）。
3. **不要做的事**（避免回退到"会议室预订系统"）：
   - 不要引入表格化日历。
   - 不要把 GEEKWINWIN 大字加到 Hero / 主 CTA 上。
   - 不要使用除极客红 + 米白系 之外的主色。
   - 不要接真后端 / 支付 / 账号。

如果 Codex 改完，请用：

```bash
cd app
npm run typecheck && npm run build
```

来确认编译通过。

## 📝 备注

- 项目里的图片是 Unsplash 占位图，正式上线请替换为 1903 实际拍摄。
- 字体通过 Google Fonts CDN 加载（首次访问需要外网），如果需要完全离线版本请改用本地自托管。
- 提交后会跳到 `/success`，包含完整回执信息。返回首页时按 `window.location.hash = '#/'`，不会有状态泄漏。

---

© 2026 GEEKWINWIN · 1903 办公室
