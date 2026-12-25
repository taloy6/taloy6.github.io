# 内容写作规范
这份文档规定：一篇Markdown应该放在哪里，叫什么名字，写哪些forntmatter字段，正文怎么排版才能被站点自动转换成统一页面。

适用范围：src/content下的essays,note,diary三个内容集合。
> 原则：1.*文档给人看，schema给机器执行。*文档不复制schema的类型/必填细节，只写什么时候用，怎么填，按照什么框架和标准；2.*结构规则通用，语言排版分模式。*目录，命名，frontmatter，正文结构不分中英文，只有排版规范中文，英文，混排；3.*规则要可判定。*每条规则要么机器能检验，要么能让人一眼判断对错，不写“尽量”“注意”这类无法判定的软话。
---

## 0. 内容资源与工具管理

### 写作与规范

- 写作规范：`docs/CONTENT_GUIDE.md`（本文档，写作规则单一事实来源）
- 项目说明：`README.md`
- 机器规则：`src/content.config.ts`（schema 校验，含可选 `translationKey`）

### 内容与资源

- Markdown 原文：`src/content/`，分三类
  - `src/content/essays/<lang>/<topic>/<slug>.md`
  - `src/content/notes/<lang>/<project>/<slug>.md`
  - `src/content/diary/<lang>/YYYY/MM-DD.md`
  - `<lang>` 为 `zh` 或 `en`；当前唯一随笔已位于 `essays/en/`
- 内容 URL：中文默认无语言前缀，英文使用 `/en/`；通过 `src/utils/content-paths.ts` 统一生成
- 图片资源：`public/images/`，目标路径 `public/images/<lang>/<collection>/<slug>/`
- 字体资源：`public/fonts/`
- 站点配置数据：`src/data/`（导航、首页元信息、Library 卡片、更新记录，非文章内容）

### 页面与组件

- 页面外壳：`src/layouts/SiteLayout.astro`（head + Topbar + 主内容区）
- 页面路由：`src/pages/`
  - 中文默认无前缀：`src/pages/blog/[...slug].astro`、`src/pages/diary/[...slug].astro`、`src/pages/library/notes/[...slug].astro`
  - 英文前缀 `/en/`：对应详情路由位于 `src/pages/en/`
- 共用文章模板：`src/components/PostPage.astro`
- 自定义组件：`src/components/`（`PageHeader`、`LibraryCard`、`Collapse`、`Symbol` 等）
- 交互组件：`src/islands/`（Preact，按需水合）
- 样式：`src/styles/`（`tokens.css`、`global.css`）
- 工具函数：`src/utils/`（内容查询、日期格式化、URL 生成、locale 解析）
- 国际化文案：`src/i18n/zh.ts`、`src/i18n/en.ts`
- 语言切换：`Topbar` 接收 `locale` 与 `alternateUrl`；仅在存在同 `translationKey` 的已发布译文时显示
- canonical 与 `hreflang`：`SiteLayout` 输出当前页 canonical；译文存在时输出 alternate

### 工具与命令

- 转换工具：`scripts/`
  - `scripts/new-post.mjs`：按类型与语言生成 Markdown 骨架
  - `scripts/check-content.mjs`：校验内容路径、日记日期、图片目录和重复 `translationKey`
- 构建命令：`package.json` 的 `scripts`
  - `dev` / `build` / `preview`（已启用）
  - `new:essay` / `new:note` / `new:diary`
  - `check`：`astro check && node scripts/check-content.mjs`
- 部署：`.github/workflows/deploy.yml`，GitHub Pages 静态构建

## 1.适用范围与原则

## 2.内容类型与原则

## 3.文件命名规则

## 4.frontmatter字段

## 5.各集合示例

## 6.正文Markdown结构规范

## 7.英文模式排版规范

## 8.中文模式排版规范

## 9.中英混排与标点规范

## 10.图片与静态资源插入规范

## 11.草稿与发布

## 12.MDX与交互组件边界

## 13.发布流程

## 14.提交前检查清单

## 15.常见错误

## 16.与schema的关系

