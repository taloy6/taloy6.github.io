# 内容写作规范
这份文档规定：一篇Markdown应该放在哪里，叫什么名字，写哪些forntmatter字段，正文怎么排版才能被站点自动转换成统一页面。

适用范围：src/content下的essays,note,diary三个内容集合。
> 原则：1.*文档给人看，schema给机器执行。*文档不复制schema的类型/必填细节，只写什么时候用，怎么填，按照什么框架和标准；2.*结构规则通用，语言排版分模式。*目录，命名，frontmatter，正文结构不分中英文，只有排版规范中文，英文，混排；3.*规则要可判定。*每条规则要么机器能检验，要么能让人一眼判断对错，不写“尽量”“注意”这类无法判定的软话。4.Agent 未经过允许，不得更改本文档！！！
---

## 0. 内容资源与工具管理

### 写作与规范

- 写作规范：`docs/CONTENT_GUIDE.md`（本文档，写作规则单一事实来源）
- 项目说明：`README.md`
- 机器规则：`src/content.config.ts`（schema 校验，含可选 `translationKey`）

### 内容与资源

- Markdown 原文：`src/content/`，分三类
  - `src/content/essays/<topic>/<slug>-<lang>.md`
  - `src/content/notes/<project>/<slug>-<lang>.md`
  - `src/content/diary/<year>/<month>-<day>-<lang>.md`
  - `<lang>` 为 `zh` 或 `en`；同一文章的两种语言文件共置于同一主题/项目目录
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
- 工具函数：`src/utils/`（内容查询、内容分组、日期格式化、URL 生成、locale 解析、反向链接）
- 语言切换：`Topbar` 接收 `locale` 与 `alternateUrl`；同路径基名或同 `translationKey` 的已发布译文可配对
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
- 对象：整体站点前端内容
- 读者：开发者，读者。

## 2.内容类型与原则
- 文档给人看，schema以及整体架构给机器执行。字段类型，必填，格式以`src/content.config.ts`为准；本文档只解释做成什么样，怎么做。
- 结构规则通用，语言排版分模式。目录，命名，frontmatter。
- 规则要判定。每条规则要先机器校验，再进行人工判断。
- 冲突时以schema为准，并回头修正文本文档。

## 3.文件命名规则
文件名用 `-zh.md` 或 `-en.md` 标记语言；两种语言的版本放在同一主题/项目目录下。语言相同、目录和基础 slug 相同的文件会自动配对；slug 不同时，使用相同的 `translationKey` 配对。

### 随笔 essays
- 文件：`src/content/essays/<topic>/<slug>-<lang>.md`
- URL：中文 `/blog/<topic>/<slug>`；英文 `/en/blog/<topic>/<slug>`
- 模板：`src/pages/blog/[...slug].astro`（中文）、`src/pages/en/blog/[...slug].astro`（英文）
- `<lang>`：`zh` 或 `en`
- `<topic>`：主题分组，如 `blog-system`、`frontend`，小写 kebab-case
- `<slug>`：文章标识，小写 kebab-case

### 日记 diary
- 文件：`src/content/diary/<year>/<month>-<day>-<lang>.md`
- `<year>`：四位年份；`<month>` 与 `<day>` 均为两位数字
- `<lang>`：`zh` 或 `en`
- `date`：Frontmatter 日期必须与文件名中的年月日一致
- URL：中文 `/diary/<year>/<month>-<day>`；英文 `/en/diary/<year>/<month>-<day>`
- 模板：`src/pages/diary/[...slug].astro`（中文）、`src/pages/en/diary/[...slug].astro`（英文）

### 笔记 notes
- 文件：`src/content/notes/<project>/<slug>-<lang>.md`
- `<project>`：项目分组，小写 kebab-case
- `<slug>`：笔记标识，小写 kebab-case
- `<lang>`：`zh` 或 `en`
- URL：中文 `/library/notes/<project>/<slug>`；英文 `/en/library/notes/<project>/<slug>`
- 模板：`src/pages/library/notes/[...slug].astro`（中文）、`src/pages/en/library/notes/[...slug].astro`（英文）

## 4.frontmatter字段
frontmatter写在文件最上方，用`---`包裹。字段的机器规则（类型，必填，格式）以`src/content.config.ts`为准；

### 公共字段
- title: 页面或文章标题。
- date: 首次发布日期，格式为 `YYYY-MM-DD`，发布后修改内容不改`date`
- description: 一句话摘要，中文不超过60字，英文不超过160字符。
- tags: 标签，字符串数组，可复用已有的符合的标签，或者创建标签，1-5个

## 6.正文Markdown结构规范
本节是Markdown转换成网页视觉的规范，每一篇Markdown文档的转化都必须严格按照此节规范进行。文章语言由文件名后缀 `-zh` / `-en` 决定，页面自动输出对应的 `lang` 属性（`zh-Hans` / `en`）并应用对应排版规则。

### 字体：
- 英文正文和标题都统一用**Source Serif 4**（Text 光学版，`public/fonts/source-serif-4/`，含 400/600/700 正常与斜体 OTF）；启用 `onum` / `smcp` / `c2sc` / `lnum` / `ordn` OpenType 特性，英文正文启用 `font-variant-numeric: oldstyle-nums`。
- 英文引用字体统一使用**Source Serif 4**斜体（与正文同字族，使用同一套本地 OTF 文件；引用正文斜体、出处正体）
- 中文正文和标题都统一用**思源宋体**，public资源里没有就直接下载拉取到本地。
- 中文引用字体一律用**霞鹜文楷轻量版**，public资源里没有就直接下载拉取到本地。
- 所有数学公式统一**KaTeX**，public资源里没有就直接下载拉取到本地。

### 图片与插入
- 普通图片和大图使用 Markdown 图片或无浮动的 `<figure>`；CSS 按原比例缩小，最大不超过正文宽度。
- 需要文字环绕的小图使用 `<figure class="post-figure--float-left">` 或 `post-figure--float-right`；手机上自动取消浮动。
- 图片需提供准确的 `alt`；有说明文字时使用 `<figcaption>`。

### 标题层级与视觉效果
- 文章第一个标题即页面不归此节管，而是根据上一节`frontmatter字段`管理。
- 中文不出现`H1`等样式，而是根据页面模板`title`渲染。
- 标题前后空一行。
- 标题文字简洁，不写句号
- 正文从 `##` 开始，之后用 `###`、`####`，不跳级。，后续的都不作为独行标题出现，只作为强调内容。加粗加斜体两种效果，和真正的正文分辨开。
- 目录由 `##`、`###` 生成，标题就是目录项，要写清楚。同时目录要显示出层级的不同。
- 英文页面主标题（由 frontmatter `title` 渲染）：桌面 2.5em（约 50px），手机 2em；字重 600；`font-variant-caps: small-caps`；`letter-spacing: -1px`；`line-height: 1.15`；`text-wrap: balance`。
- 英文 `##` 标题由 CSS 自动转为全大写，字号 1.4em，行高 1，右侧留白为 `0.75 × 正文字号`，底部 `0.05em` 内边距加 1px 点状底线（浅色 `#888` / 深色 `#999`）；`###` 为 1.35em 粗体；`####` 为 1.2em；英文 `##`–`####` 行高均为 1。Markdown 源文件中按正常句式书写标题，不手写全大写。
- 中文页面主标题为 `clamp(2rem, 4.2vw, 2.4rem)`、行高 1.25；中文正文 `##` 为 1.6rem、`###` 为 1.25rem。

### 段落与空行

- 段落之间空一行
- 标题，列表，代码块，引用，表格前后各空一行。
- 不连续空多行

- 英文段落左侧与右侧都对齐，行尾单词自动用连字符断开。
- 英文正文行高：视口 ≥1200px 为 1.6；≤1199px 为 1.55；≤999px 为 1.5；≤649px 为 1.45。
- 英文正文首段首行启用 `small-caps`，首字母保留 `3.2em` 加粗下沉，手机端取消首字下沉。
- 英文正文段落在页面上不保留段间空隙（`margin: 0`）；除首段及紧跟标题、引用、列表、图表、代码块、表格、分隔线后的首段外，段落统一使用首行缩进：桌面（≥650px）`2.5em`，手机 `1.75em`。
- 英文正文取消 `72ch` 限制，桌面端正文列宽为 `calc(var(--GW-body-max-width) - 2 * var(--GW-body-side-padding))`（约 895px），与主栏内容宽度一致。
- 中文段落也左对齐，不要出现首行缩进，保持段间空隙；中文正文宽度上限为 `72ch`。

### 代码块
- 代码块不要出现背景框，代码块左右宽度略小于正文段落左右宽度，并且与前后正文之间保持1行的距离。
- 代码块右上角需要有可以点击的一键复制的图标，当鼠标停在代码块上时才出现，否则透明或隐藏。
- fenced code block 自动显示复制按钮；代码语言标识写在围栏后，例如 ```` ```ts ````。
- 行内公式使用 `$...$`，独立公式使用 `$$...$$`；构建时由 KaTeX 渲染。

### 引用
- 使用 Gwern.net 的 epigraph 引用样式：引用块整体居中，正文斜体，首尾各有一个灰色大引号。
- 引用段落行间距比正文略宽；引用内 `*强调*` 反转为正体。
- 出处写在引用最后一段，并以 `—` 开头；构建时自动转为右对齐、0.875em、非斜体的出处行，且不显示开头的破折号。
- 参考gwern.net的引用效果。

### 链接
- 正文链接统一采用 ME 页面 `.me-link` 样式：颜色跟随正文颜色（`var(--GW-body-color)`），下划线为点状虚线（dotted），下划线偏移 `0.15em`；鼠标悬停时改为实线下划线（solid）。
- 链接不添加 visited 颜色变化、背景渐变线、光晕 `text-shadow` 或 `lining-nums` 数字特性。

## 10.图片与静态资源插入规范

## 11.草稿与发布

## 12.MDX与交互组件边界

## 13.发布流程

## 14.提交前检查清单

## 15.常见错误

## 16.与schema的关系

