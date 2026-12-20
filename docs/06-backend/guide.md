---
title: 一次课程查询经过哪些层
slug: /backend
sidebar_position: 1
---

以按编号查询课程为例，路由负责匹配请求，服务层负责查询逻辑，数据库返回匹配记录。

```mermaid
sequenceDiagram
  participant UI as React 页面
  participant API as NestJS 接口
  participant DB as MySQL
  UI->>API: GET /courses/7
  API->>DB: 按编号查询
  DB-->>API: 查询结果
  alt 找到课程
    API-->>UI: 200 和课程数据
  else 未找到
    API-->>UI: 404
  end
```

## 排查顺序

先确认请求地址和响应状态，再检查路由与查询条件。列表查询没有匹配项时，可以返回空数组；单条资源不存在时，通常返回 404。
