# Project Progress

> 说明：阶段 A–G、D补丁、内容重构、阶段 I 及 M 清理已完成。以下为精简归档，详细历史见 Git 提交记录。

## 2026-12-23 — 检查文章手机端正文偏移（未复现）
- 检查：在当前线上窄视口下按「ME → BLOG → 文章 → 后退返回」复测；正文左右留白对称，`scrollWidth` 未超过视口宽度。
- 结论：模拟环境未复现首次进入时正文偏左；未添加未经验证的 CSS 改动。需结合异常状态的手机截图与浏览器信息继续排查。
- 验证：`npm run build` 通过；生成 6 个静态页面。

## 2026-12-23 — 移动端半圆目录控件可拖动（完成）
- 改动：目录收起时移至屏幕左缘，仅露出半圆进度环与精确百分比；展开后的目录抽屉样式和关闭方式保持不变。
- 交互：可用触控或鼠标沿左侧上下拖动，并限制在安全可视区域；拖动不触发抽屉，点击/水平边缘滑动仍可打开。焦点状态支持方向键与 Home/End 调整位置。
- 验证：`npm run build` 通过；浏览器确认半圆与读数可见、拖动/边界限制/键盘移动正常，拖动后点击仍可展开目录。

## 2026-12-23 — 优化移动端目录悬浮控件（完成）
- 视觉：入口收敛为圆形目录按钮，以细环表示阅读进度、百分比小标签补充精确读数；抽屉改为圆角浮层，当前章节使用柔和底色标记。
- 交互：保留点击入口、左缘滑入/向左滑回、点遮罩关闭、Escape 关闭及章节跳转；提供明确的关闭按钮，不要求读者必须使用手势。
- 参考：借鉴 [Material modal drawer](https://m3.material.io/components/navigation-drawer/guidelines) 的遮罩、选中态与滑动关闭，以及 [Apple HIG Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets) 的明确关闭路径和手势辅助原则。
- 验证：`npm run build` 通过；浏览器确认环形读数同步、抽屉开合/章节选择正常，正文仍保持居中且无横向溢出。

## 2026-12-23 — 文章页常驻目录与阅读进度（完成）
- 改动：目录抽为 Astro `PostToc` 组件，基于文章 headings 静态生成；宽屏使用三栏视口网格，正文保持居中、目录只占左栏，右栏留空。滚动时高亮当前章节并更新一位小数的阅读百分比。
- 响应式：窄屏用原生 `<details>` 作为左边缘悬浮抽屉，支持滑动展开/收起、点击、Escape 键和触屏章节选择；不挤压正文。
- 验证：`npm run build` 通过；浏览器确认宽屏正文中心与视口中心一致、侧栏滚动吸顶，手机端滑动抽屉、锚点高亮和百分比更新正常，无横向溢出。

## 2026-12-23 — 发布英文排版标准文章（修订完成）
- 改动：仅在 `src/content/essays/blog-system/` 发布英文文章；将原先清单式规则重写为有导言、连贯论述、分节标题和参考链接的长文，保留中英语言切换、字体、版心、图片、引用、链接及无障碍规范。
- 归档：文章出现在 Blog、New 和 Library 的 ESSAYS；不再复制到 `notes`，因此不会出现在 NOTES。
- 样式：文章正文列宽沿用 72ch，行高为桌面 1.6、手机 1.55；标题使用 sentence case。现有 Source Serif 4 Latin 字体足以呈现英文，无需下载字体。
- 验证：`npm run build` 通过，生成 Blog 文章详情页；文章正文不使用无序列表。空 Diary 和 Notes collection 仍会有 Astro glob-loader 警告。

## 2026-12-23 — 清理页面展示用样板文章（完成）
- 改动：删除 `src/content/essays/`、`src/content/notes/`、`src/content/diary/` 下的 7 篇早期样板文章；保留页面、导航、内容集合定义及 Library 的 4 个分类卡片。
- 验证：`npm run build` 通过，仅生成 5 个页面；生成产物中不再包含样板文章标题或详情路由。
- 遗留：空 content collection 会产生 Astro `No files found` 警告；当前 New、Blog、Library 的文章列表为空，Library 分类卡片仍保留。

## 2026-12-23 — ME 联系方式分段展示（完成）
- 改动：Contact 数据拆分为独立的邮箱和 GitHub 联系方式段落；模板分别渲染介绍文字与对应链接，Writing 区域原有链接分隔保持不变。
- 验证：`npm run build` 通过；检查生成的首页 HTML，确认邮箱与 GitHub 位于两个独立段落且链接目标正确。

## 2026-12-23 — 中英切换阅读与排版规范（修订完成）
- 改动：修订 `docs/request.md`，明确规范文档用中文编写，内容针对网站中英文版本切换；覆盖切换行为、译文映射、字体、两种语言各自的版心/字号/行距/断行、图片、引用、链接和无障碍。
- 依据：结合 WCAG 2.2、GB/T 15834—2011、GB/T 15835—2011 及 Gwern.net 设计资料，并区分本站规范与通用标准。
- 验证：修订后 `npm run build` 通过，生成 12 个静态页面。
- 遗留：当前 `public/fonts/` 仅有 Source Serif 4 / Source Sans 3 拉丁子集；尚无完整中英内容映射和语言切换控件；实现中文排版前需确认许可合规的 CJK 字体。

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