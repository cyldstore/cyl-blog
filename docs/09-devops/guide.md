---
title: 在本地预览生产构建
slug: /devops
sidebar_position: 1
---

开发服务器可以展示页面，但有些功能需要构建后才能验证。例如本站的全文搜索索引。

```bash
pnpm install --frozen-lockfile
pnpm build
pnpm serve
```

## 上线前检查

打开终端给出的预览地址，进入知识库，搜索「课程」，点击结果并刷新。若首页可用、深层页面刷新却失败，先检查部署目录与站点的 `baseUrl`。本站的路径前缀是 `/cyl-blog/`。
