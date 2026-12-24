# CYL's Blog

[在线阅读](https://cyldstore.github.io/cyl-blog/) · Docusaurus 3.10.2 · Node.js 24 · pnpm 12.30.1

## 本地写作

```sh
pnpm install --frozen-lockfile
pnpm start
```

- **知识笔记** 从 [note.md](templates/note.md) 复制到 `docs/对应一级大类/二级小类/(可选三级专题)/英文短名.md`。侧边栏按目录自动生成，不要把所有笔记平铺在一级大类下。
- **学习日志** 从 [post.md](templates/post.md) 复制到 `blog/YYYY-MM-DD-英文短名.md`，标签见 [tags.yml](blog/tags.yml)。
- **发布前** 修改标题、清除模板提示、核对内容后移除 `draft: true`。草稿仅从生产站点隐藏，提交到公开仓库后源码仍然可见。私人笔记与公司材料请留在各自的工作区。

## 目录分级与维护规范

侧边栏由 `sidebars.ts` 自动扫描 `docs/` 生成，因此所有知识笔记必须遵守以下分级规则：

1. **按需分 2–3 级，拒绝一级平铺**
   - **一级目录**：主题大类（如 `05-frontend/` 前端开发、`06-backend/` 后端开发、`02-computer-science/` 计算机基础）。一级目录下只允许放路线总览或导读页，不直接堆放具体知识点。
   - **二级目录**：具体技术或模块，按需建立，并配 `_category_.json`（包含中文 `label`、`position`、`collapsed` 与 `generated-index` 说明）。
   - **三级目录**：当某个二级目录下同系列笔记达到 2–3 篇及以上（或属于明确章节，如 `快速入门`、`Hooks`），继续拆出三级子目录并配 `_category_.json`。
   - **避免空壳目录**：只有真正有笔记时才创建对应小类，不预先创建无内容的占位目录。
2. **推荐小类命名（按需启用）**
   - `05-frontend/`（前端开发）：`react/`、`vue/`、`typescript/`、`javascript/`、`css/`、`miniprogram/`、`node/`（前端工具链向；服务端开发放 `06-backend/node/`）、`engineering/`。
   - 其他大类（计算机基础、网络、数据库、后端、算法、AI 等）同理，按课程或技术模块拆分 2–3 级（如 `02-computer-science/system-overview/`、`06-backend/nestjs/`、`07-database/mysql/`）。
3. **链接稳定原则**
   - 调整文件目录层级时，保留文档 frontmatter 中已有的 `slug`（如 `slug: /frontend/react-components`），避免破坏博客内链和外链。
   - 同步更新 `docs/intro.md` 和相关路线页中的引用，并运行 `pnpm build` 校验无死链。

## 排版示例

行内公式写作 `$O(\log n)$`，独立公式用单独成行的 `$$` 包围。参考[数学示例](docs/01-mathematics/guide.md)。

给代码围栏标注 `mermaid` 可绘制[流程图](docs/02-computer-science/guide.md)或[时序图](docs/06-backend/guide.md)。常用代码语言包括 ts、tsx、sql、bash、powershell、python、c、cpp、diff、go、rust、graphql、http 和 toml。

## 发布与搜索

```sh
pnpm typecheck
pnpm build
pnpm serve
```

本地搜索索引在生产构建时生成。打开预览站点，按 Ctrl+K 或 ⌘K，试搜「课程」或「React」。合入 main 后由 GitHub Actions 发布到 Pages。依赖变化时同步提交 pnpm-lock.yaml。
