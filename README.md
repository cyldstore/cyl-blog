# CYL's Blog

[在线阅读](https://cyldstore.github.io/cyl-blog/) · Docusaurus 3.10.2 · Node.js 24 · pnpm 12.30.1

## 本地写作

```sh
pnpm install --frozen-lockfile
pnpm start
```

- **知识笔记** 从 [note.md](templates/note.md) 复制到 `docs/对应分类/英文短名.md`。侧边栏自动收录，分类内的 guide.md 是起始示例。
- **学习日志** 从 [post.md](templates/post.md) 复制到 `blog/YYYY-MM-DD-英文短名.md`，标签见 [tags.yml](blog/tags.yml)。
- **发布前** 修改标题、清除模板提示、核对内容后移除 `draft: true`。草稿仅从生产站点隐藏，提交到公开仓库后源码仍然可见。私人笔记与公司材料请留在各自的工作区。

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
