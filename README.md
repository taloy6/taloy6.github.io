# NeoDaniers's Blog

个人博客：嵌入式视觉、边缘 AI 与阅读写作的长笔记。静态站点，用 Astro 构建，部署在 GitHub Pages。

> Acknowledgement: Special thanks to Gwern. This blog draws heavy inspiration from the design
> philosophy, typography and hypertext reading style of [Gwern.net](https://gwern.net/).
> Source repository reference: <https://github.com/gwern/gwern.net>

## 版式来源

前端不是套模板，而是照着 Gwern.net 的阅读体验重新实现的。没有照搬它那份三十多万字节的 CSS，
而是把它的排版决策拆出来，用一份带 `--GW-*` 变量的样式表和一组 Astro 组件重做：

| Gwern.net 的做法 | 本站实现 |
| --- | --- |
| 935px 单栅、20px 衷线、两端对齐、1.75em 首行缩进 | `src/styles/gwern.css` 的 tokens 与 `#markdownBody` |
| 目录占住正文左侧，把行宽压到 ~585px | `.page-body` 两栅网格（285px + 1fr），目录 sticky |
| 页边注（margin notes / sidenotes） | `rehype-sidenotes` 把脚注提升为 `<aside class="sidenote">`，宽屏浮到右侧页边，窄屏落回正文 |
| 链接后的来源小标记、虚线标注链接 | `rehype-link-icons` 写入 `data-link-icon`，CSS 用 `content` 输出 |
| 悬停预览（popups） | 构建期生成 `/popups.json`，客户端浮层 |
| 明暗两套纸 | `data-theme` + 左下角工具栏，选择存在 `localStorage` |

与 Gwern.net 有意不同的地方：**目录在左、页边注在右**（原文两者都在左侧，正文被夹在中间）。
这样正文行宽稳定，注释也能贴着引用的那一行。

## 目录结构

```text
src/
  components/     Navbar / Toc / ThemeToolbar
  layouts/        BaseLayout、NoteLayout
  lib/            site.ts（站点常量、字数统计等）与四个 rehype 插件
  pages/          index、about、note/[...slug]、tag/[tag]、popups.json
  scripts/        site.ts（主题、页边注定位、悬停预览、目录高亮）
  styles/         gwern.css（基础与版式）与 gwern-blocks.css（文章区块）
note/             笔记正文（Markdown，含 frontmatter）
public/           favicon 等静态资源
```

新增一篇笔记：在 `note/` 下放一个 `.md`，frontmatter 支持 `title / subtitle / description /
date / updated / tags / draft`，全部可选；正文里的 `[^1]` 脚注会自动变成页边注。

## 本地开发

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # 输出到 dist/
npm run preview
```

改了 `src/lib/rehype-*.mjs` 之后要清缓存再构建，否则 Astro 会复用旧的渲染结果：

```bash
rm -rf node_modules/.astro .astro dist && npm run build
```

## 部署

推送到 `main` 后由 `.github/workflows/deploy.yml` 构建并发布到 GitHub Pages。
仓库的 Settings → Pages → Source 需要选 **GitHub Actions**。
工作流用 `npm install`（仓库里没有提交 package-lock.json，体积原因），本地想用 `npm ci` 前先 `npm install` 生成锁文件。

## License

正文内容版权归作者所有；排版与样式代码可参考，但请保留对 Gwern.net 的致谢。
