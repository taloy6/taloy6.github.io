

# PROJECT ROADMAP & AGENT WORKFLOW

> 项目：Daniers 个人博客（Astro 静态站，视觉参考 Gwern.net）  
> 目标：用 Astro 复刻 Gwern.net 的核心体验，并保持专业、模块化的工程结构。  
> 本文件是给 AI Agent 的唯一工作协议。每次执行任务前必须完整读取。

- 部署仓库：https://github.com/taloy6/taloy6.github.io
- 参考仓库：https://github.com/gwern/gwern.net

---

## 0. 铁律（每次任务必须遵守）

1. **先读后改**：任何修改前，先读取相关文件与 `src/styles/tokens.css`，不得凭猜测写代码。
2. **不破坏现状**：未经本文件明确授权，不得删除已有页面、数据、样式或依赖。
3. **不引入新依赖**：除非任务明确要求且说明理由，否则只用 Astro 内置能力与现有依赖。
4. **样式分层**：全局变量只进 `tokens.css`；组件样式进 `styles/components/`；页面样式进 `styles/pages/`；`global.css` 只放基础规则。
5. **数据与视图分离**：页面不得硬编码大段内容；结构化内容放 `src/data/` 或 `src/content/`。
6. **每步构建**：每完成一个子步骤必须运行 `npm run build`，失败则修复后再继续，不得跳过。
7. **一次只做一个阶段**：不得跨阶段并行大改；每阶段结束必须输出留痕报告并等待人类确认后再进入下一阶段。
8. **工作留痕**：每阶段结束必须更新 `docs/PROGRESS.md`（见第 6 节），记录做了什么、改了什么、验证结果、遗留问题。
9. **诚实汇报**：不得声称“已完成”而未通过构建；不得隐藏失败。无法完成时说明卡点。
10. **导航与页面定稿不可擅自变更**：最终导航只有 ME/NEW/BLOG/LIBRARY 四项，禁止新增 `/notes`、`/diary` 顶级导航；notes 归 LIBRARY。
11. **主题切换不可破坏**：Topbar 中的明暗主题切换按钮（`data-theme`、`localStorage`、`aria-label`、键盘可操作）必须保留。
12. **文档/脚本禁止超长单次输出**：生成脚本或文档时分段、精简，防止终端或对话截断。

---

## 1.待解决的问题

1. ME页面实现gwern.net的相同视觉效果
2. ME页面内容填写与规范化
3. ME页面的链接再白天模式下可以正常看到，但是切换到黑夜模式，依旧是黑色，无法看到。
4. 字体没有使用public/font下的字体
5. 