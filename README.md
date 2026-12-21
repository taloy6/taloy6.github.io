# Daniers — 个人博客

这是一个基于 **Astro** 的静态个人网站，视觉上参考 [Gwern.net](https://gwern.net/)：以衬线正文、居中的页面标题、标签与元信息，以及按日期组织的文章目录为主。站点部署在 GitHub Pages。

## 页面与渲染结构

当前有四个页面：

| 路径 | 文件 | 用途 |
| --- | --- | --- |
| `/` | `src/pages/index.astro` | 个人介绍 |
| `/blog` | `src/pages/blog.astro` | 文章索引，按年份分组 |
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
│   ├── PageHeader.astro       # 页面标题与文章元信息
│   ├── Symbol.astro           # 可重复使用的符号图片
│   └── Topbar.astro           # 顶部导航
├── data/
│   ├── navigation.ts          # 导航名称与链接
│   ├── library.ts             # 学习档案卡片数据
│   ├── page-meta.ts           # 博客/更新列表共用的元信息
│   └── posts.ts               # 博客和更新记录的数据
├── layouts/
│   └── SiteLayout.astro       # 共用 HTML 外壳、head、导航和主内容区
├── pages/                     # Astro 文件路由
├── styles/
│   ├── components/            # 组件样式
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

### 添加或修改文章

在 `src/data/posts.ts` 中编辑 `blogPosts`。日期统一写为 `YYYY-MM-DD`，工具会按日期倒序排列，并自动按年份分组：

```ts
{
  title: '文章标题',
  date: '2026-12-20',
  href: '/blog/2026/my-post',
}
```

在同一文件的 `changelogPosts` 中维护 `/new` 页面显示的更新。更新列表会自动按年份、月份分组；同月的条目按日期倒序排列。当前索引中的链接是目标地址，文章详情页需要另行创建对应的 Astro 路由。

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