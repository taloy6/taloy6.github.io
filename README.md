# Daniers — 个人博客

这是一个基于 **Astro** 的静态个人网站，视觉上参考 [Gwern.net](https://gwern.net/)：以衬线正文、居中的页面标题、标签与元信息，以及按日期组织的文章目录为主。站点部署在 GitHub Pages。

## 页面与渲染结构

当前有四个主要入口页，以及由文章内容生成的详情页：

| 路径 | 文件 | 用途 |
| --- | --- | --- |
| `/` | `src/pages/index.astro` | 个人介绍 |
| `/blog` | `src/pages/blog.astro` | 文章索引，按年份分组 |
| `/blog/YYYY/slug` | `src/pages/blog/[...slug].astro` | Markdown 文章详情 |
| `/new` | `src/pages/new.astro` | 新作品/更新记录，按年份和月份分组 |
| `/library` | `src/pages/library.astro` | 学习资料档案，按主题分类 |

页面由 Astro 根据 `src/pages/` 下的文件自动生成。各页面共用的外壳和组件关系如下：

```text
请求页面
└── src/pages/{index,blog,new,library}.astro
    └── SiteLayout
        ├── HTML head（标题、描述、图标、viewport）
        ├── Topbar（导航链接）
        └── 页面内容
            ├── PageHeader（标题、标签、描述、日期、指标）
            └── 页面专属内容（文章列表等）
```

全局字体、颜色和尺寸由 `src/styles/tokens.css` 提供；`global.css` 引入这些 tokens 并设置正文布局；组件和页面各自维护对应的 CSS。

## 目录结构

```text
src/
├── components/
│   ├── LibraryCard.astro     # 可选跳转状态的档案卡片
│   ├── Collapse.astro         # 可键盘操作的折叠块
│   ├── PageHeader.astro       # 页面标题与文章元信息
│   ├── Symbol.astro           # 可重复使用的符号图片
│   └── Topbar.astro           # 顶部导航
├── content/
│   └── blog/YYYY/slug.md      # Markdown 文章正文
├── content.config.ts          # Blog 集合 schema 与加载器
├── data/
│   ├── me.ts                 # 首页元信息与介绍分区
│   ├── navigation.ts          # 导航名称与链接
│   ├── library.ts             # 学习档案卡片数据
│   ├── page-meta.ts           # 博客/更新列表共用的元信息
│   └── posts.ts               # 博客和更新记录的数据
├── layouts/
│   └── SiteLayout.astro       # 共用 HTML 外壳、head、导航和主内容区
├── pages/                     # Astro 文件路由
├── styles/
│   ├── components/            # 组件样式（含 collapse.css）
│   ├── pages/                 # 页面专属样式
│   ├── global.css             # 全站基础样式
│   └── tokens.css             # 字体与可复用 CSS 变量
└── utils/
    └── post-groups.ts         # 文章排序、日期分组和日期显示
public/
├── fonts/                     # 自托管字体
├── images/library/            # Library 页面使用的原创线描插画
├── images/circl/              # 保留的圆环 SVG 资源（当前页面指标不再使用）
└── images/symbols/            # 列表符号、外链、PDF、折叠图标
```

`public/` 中的文件会原样复制到站点根目录，因此代码里的 `/images/symbols/foo.svg` 对应 `public/images/symbols/foo.svg`。新增静态资源时，按用途放入相应目录并使用根路径引用。

## 常见修改

### 更新个人介绍页

在 `src/data/me.ts` 中维护首页的 `meMeta`（标题、描述和标签）及 `meSections`（分区标题、正文和链接）；`src/pages/index.astro` 负责映射渲染，不在页面模板中维护介绍文案。

### 添加或修改文章

`/blog` 文章正文放在 `src/content/blog/YYYY/slug.md`。Frontmatter 使用 `title`、带引号的 `date`（`YYYY-MM-DD`），并可选提供 `description` 和 `tags`：

```md
---
title: 文章标题
date: "2026-12-20"
description: 文章简介
tags:
  - Notes
---

文章正文……
```

文件路径决定文章地址，例如 `src/content/blog/2026/my-post.md` 会生成 `/blog/2026/my-post/`，并自动出现在按年份分组的 `/blog` 索引中。文章页的折叠目录会根据 Markdown 的二、三级标题自动生成。集合 schema 定义在 `src/content.config.ts`。

`/new` 页面显示的更新仍在 `src/data/posts.ts` 的 `changelogPosts` 中维护，并按年份、月份分组。更新链接要有详情页时，需在 `src/content/blog/` 下添加对应路径的 Markdown 文章。

### 添加学习档案分类

在 `src/data/library.ts` 的 `libraryCategories` 数组中添加分类，提供编号、英文标题、简介、主题关键词和对应的 `artwork` 名称；插画文件放在 `public/images/library/`。专题详情页还没创建时不要设置 `href`，卡片会显示准备状态；新建好页面后填入对应的站内路径，卡片就会成为可点击入口。`/library` 导航项已在 `src/data/navigation.ts` 中配置。

### 添加页面

在 `src/pages/` 新建 `.astro` 文件即可创建路由。使用 `SiteLayout` 以复用全站 HTML 外壳和导航；有标题、标签和元信息时，再使用 `PageHeader`。页面自己的样式放进 `src/styles/pages/`，并从对应页面导入。

```astro
---
import SiteLayout from '../layouts/SiteLayout.astro';
import PageHeader from '../components/PageHeader.astro';
---

<SiteLayout title="页面标题" description="搜索结果中使用的简短描述。">
  <PageHeader title="页面标题" />
  <p>页面内容。</p>
</SiteLayout>
```

博客和更新页复用 `src/data/page-meta.ts` 中的创建日期、修改日期和指标。个人介绍页可单独设置 `PageHeader` 属性。

### 导航、符号与图片

- 导航项集中在 `src/data/navigation.ts`；修改一次即可影响所有页面。
- 用 `Symbol` 组件插入图标，例如 `<Symbol name="level-1" />`。可用名称见 `src/components/Symbol.astro` 的 `Props` 类型；需要读屏描述时传入 `label`。
- `PageHeader` 的指标统一使用数字，通过 `metrics: [{ label, value }]` 配置；圆环 SVG 仍保留在 `public/images/circl/`，但页面不再引用。

## 样式约定

- 先在 `tokens.css` 调整全站共用的字体、宽度、字号或响应式变量。
- 语义横线使用 `Hr` 组件；颜色和粗细由 `--GW-line-color`、`--GW-line-width` 统一控制。
- 组件样式放 `styles/components/`，页面专属样式放 `styles/pages/`，避免把页面规则堆进全局样式。
- 页面宽度、基础字体和移动端边距由 `global.css` / tokens 统一控制；页面样式只处理页面本身的排版。
- 字体文件保存在 `public/fonts/`，对应的 `@font-face` 声明集中在 `tokens.css`。

## 本地开发与部署

需要 Node.js `>=22.23.4`。

```sh
npm ci
npm run dev
npm run build
npm run preview
```

`npm run build` 将静态站点输出到 `dist/`。GitHub Actions 工作流 `.github/workflows/deploy.yml` 在 `main` 分支有新提交时构建并发布 `dist/` 到 GitHub Pages，也支持手动触发。