# Project Progress

> 说明：阶段 A–G、D补丁、内容重构、阶段 I 及 M 清理已完成。以下为精简归档，详细历史见 Git 提交记录。

## 2026-12-22 — 阶段 A：文章详情页与内容模型（完成）
- 改动：新增 `content.config.ts`、`/blog/[...slug].astro`、`post.css`；`/blog` 索引改从 collection 读取；`PageHeader` 支持仅显示发布日期。
- 遗留：4 条 `changelogPosts`（Buduckan 等）无详情页。

## 2026-12-22 — 阶段 B：ME 页数据化与横线统一（完成）
- 改动：新增 `src/data/me.ts`；`index.astro` 改为 `meSections.map` 渲染；年份横线统一走 `<Hr level="year" />` 与 `--GW-line-color/width`。
- 说明：页脚阻尼波 SVG 为独立装饰，不参与 line token。
- 遗留：`meSections` 为空，待填真实个人介绍。

## 2026-12-22 — 阶段 C：折叠块与文章目录（完成）
- 改动：新增 `Collapse.astro`（原生 `<details>/<summary>`）与 `collapse.css`；文章页基于 headings 生成默认折叠 TOC。
- 限制：TOC 仅二、三级标题。

## 2026-12-22 — 阶段 D 及补丁：404、暗色模式与主题切换（完成，不含 RSS）
- 改动：新增 `404.astro`；`tokens.css` 加语义色与 `data-theme` 覆盖；各页颜色改走 tokens；`SiteLayout` 提前读取主题防闪烁；`Topbar` 加可键盘操作的主题切换按钮并持久化；`LibraryCard` 暗色下对线描 SVG 应用 `brightness(3.2)` 提亮。
- 决策：未获依赖许可，不添加 `@astrojs/rss`，RSS 标记为不含。
- 遗留：独立 SVG 插画与页脚波形保留原始颜色。

## 2026-12-22 — 阶段 E：反向链接（完成）
- 改动：新增 `src/utils/backlinks.ts` 扫描 Markdown 行内链接与上下文；文章页用 `Collapse` 展示反向链接；两篇示例互链验证。
- 限制：仅扫行内链接、仅站内路径；不包含 reference-style links 与原始 HTML。

## 2026-12-22 — 阶段 F：文章首字下沉（完成）
- 改动：桌面端首段 `::first-letter` 下沉，649px 以下关闭，尺寸走 tokens。

## 2026-12-22 — 阶段 G：收尾与一致性修复（完成）
- 改动：`/new` 仅当 changelog `href` 对应现有文章时才渲染链接，缺详情页显示普通文字，避免 404。
- 遗留：4 条 changelog 正文仍缺，补 Markdown 后自动恢复链接。

## 2026-12-22 — 内容集合重构：essays / notes / diary（完成）
- 改动：`content.config.ts` 注册三个集合；内容目录为 `essays/<话题>`、`notes/<项目>`、`diary/<年份>/MM-DD.md`；生成 7 篇英文示例；新增 `content-groups.ts` 分组工具；`backlinks.ts` 适配三集合。
- 构建：生成 14 个静态页面（后经清理为 12 个）。

## 2026-12-22 — 阶段 I：导航与路由收敛（完成）
- 最终导航定稿：ME (`/`)、NEW (`/new`)、BLOG (`/blog`)、LIBRARY (`/library`)。
- 改动：
  - 移除 `/notes` 路由；notes 详情迁至 `/library/notes/[...slug].astro`。
  - `/new` 聚合 changelog + essays + diary，按年月排序。
  - `/library` 保留原 `library.ts` 4 张卡片，并增加 essays/notes/diary 分组归档入口。
  - `backlinks.ts` 规范化 notes 路由为 `/library/notes/...`。
  - `navigation.ts` 恢复四项；主题切换按钮保留并验证。
  - 更新示例文内旧链接。
- 遗留：diary 详情仍使用 `/diary/...` 路径，可从 `/new` 和 `/library` 进入。

## 2026-12-22 — 阶段 M：废弃项与重复路由清理（完成）
- 改动：
  - 移除 `src/pages/diary.astro` 重复索引；日记详情返回入口改为 `/new`。
  - 移除 `posts.ts` 中旧 `blogPosts` 示例，保留 changelog。
  - 移除 `post-groups.ts` 未使用的年份分组函数。
  - 移除未引用的 Fontsource 依赖，字体继续自托管。
  - 同步 `README.md`。
- 构建：12 个静态页面（含 3 个日记详情），`git diff --check` 通过。
- 遗留：npm audit 剩余 4 个 moderate 级依赖问题，未在本次升级。

---

## 当前基线（新阶段起点）
- 导航：ME / NEW / BLOG / LIBRARY；主题切换可用。
- 集合：essays、notes、diary；notes 归 Library；diary 无独立索引，聚合于 NEW 与 LIBRARY。
- 待办（进入阶段 J 及以后）：
  1. 填 `src/data/me.ts` 的 `meSections` 真实介绍。
  2. 补 4 条 changelog 正文（需提供内容）。
  3. Library 归档展示优化。
  4. 阅读体验增强（脚注、代码块、表格、图注）。
  5. Gwern 式进阶交互逐项评估（悬浮预览、transclusion、外链图标、reader mode）。
  6. 工程质量审计（样式、可访问性、性能、依赖升级）。

  ## 2026-12-22 — 清理预览用 changelog

- 状态：完成
- 修改：`src/data/posts.ts` 清空 `changelogPosts` 预览数据，`href` 改为可选。
- 结果：`/new` 仅显示 essays 与 diary；`npm run build` 通过。