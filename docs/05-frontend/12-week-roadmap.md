---
id: 12-week-roadmap
title: 12 周前端主线学习路线（2026.12—2027.03）
sidebar_position: 1
slug: /frontend/12-week-roadmap
---

# 12 周前端主线学习路线（文字版）

未来三个月（**2026-12-26 至 2027-03-21**），我把学习重心收束到一条清晰的主线：

- **主线**：前端（React → TypeScript → 小程序核心概念）
- **支线**：计算机基础、浏览器原理、网络、操作系统入门与工程工具（穿插阅读）
- **形式**：全部采用免费、在线的**文字版资源**，方便在碎片时间阅读

> 这份页面会随着每周实际进度持续勾选更新。

## 执行节奏与原则

| 星期 | 安排 | 时长 |
|---|---|---:|
| 周一、周二、周四 | 主线（前端文字阅读 + 适当敲示例） | 30–45 分钟 |
| 周三 | 支线（计算机基础图文科普） | 30 分钟 |
| 周五 | 固定休息 | 0 |
| 周六 | 动手练习：敲本周示例 | 45–60 分钟 |
| 周日 | 休息 + 确认本周打勾 | 2 分钟 |

- 不再频繁改计划、不追求一次吃透所有底层细节。
- 看懂 60% 就继续往下走，卡住的地方拆小了再理解。
- 漏掉某一天不翻倍补课，从下一项继续。

## 第 1 个月：能看懂、能写最简单的 React 页面

- [ ] **第 1 周（12.26–01.03）**
  - 主线：[React 官方中文文档 - 快速入门](https://zh-hans.react.dev/learn)（井字棋之前的部分）
    - *进度（2026-12-24）*：已完成「创建和嵌套组件」「使用 JSX 编写标签」「添加样式」「显示数据」，笔记见 [创建和嵌套组件](/docs/frontend/react-components)、[JSX 编写标签](/docs/frontend/jsx-markup)、[添加样式](/docs/frontend/react-adding-styles)、[显示数据](/docs/frontend/react-displaying-data)
  - 支线：[CS自学社区 CS50x 中文讲义](https://www.learncs.site/) → Week 0
- [ ] **第 2 周（01.04–01.10）**
  - 主线：[React 官方中文文档](https://zh-hans.react.dev/learn) →「描述 UI」前半（组件、JSX、大括号）
  - 支线：[MIT Missing Semester 中文讲义](https://missing-semester-cn.github.io/) → 第 1 讲（课程概览与 Shell）
- [ ] **第 3 周（01.11–01.17）**
  - 主线：[React 官方中文文档](https://zh-hans.react.dev/learn) →「描述 UI」后半（Props、条件渲染、列表渲染、保持组件纯粹）
  - 支线：[小林 coding](https://xiaolincoding.com/) → 图解网络「键入网址到网页显示，期间发生了什么？」
- [ ] **第 4 周（01.18–01.24）**
  - 主线：[React 官方中文文档](https://zh-hans.react.dev/learn) →「添加交互」前半（响应事件、State、渲染和提交）
  - 支线：[深入了解现代网络浏览器](https://developer.chrome.com/blog/inside-browser-part1?hl=zh-cn) → 第 1 部分（CPU、GPU、内存和多进程架构）

## 第 2 个月：搞懂 React 状态与浏览器渲染

- [ ] **第 5 周（01.25–01.31）**
  - 主线：[React 官方中文文档](https://zh-hans.react.dev/learn) →「添加交互」后半（状态快照、更新队列、更新对象与数组）
  - 支线：Chrome「深入了解现代网络浏览器」→ 第 2 部分（导航时发生了什么？）
- [ ] **第 6 周（02.01–02.07）**
  - 主线：[React 官方中文文档](https://zh-hans.react.dev/learn) →「状态管理」前半（响应输入、选择 State 结构、共享状态）
  - 支线：Chrome「深入了解现代网络浏览器」→ 第 3 部分（渲染进程内部原理）
- [ ] **第 7 周（02.08–02.14）**
  - 主线：[React 官方中文文档](https://zh-hans.react.dev/learn) →「状态管理」后半（保留和重置 state、reducer、Context）
  - 支线：Chrome「深入了解现代网络浏览器」→ 第 4 部分（输入事件与合成）
- [ ] **第 8 周（02.15–02.21）**
  - 主线：[React 官方中文文档](https://zh-hans.react.dev/learn) →「脱围机制」精简读（ref、Effect 同步、自定义 Hook）
  - 支线：[小林 coding](https://xiaolincoding.com/) → 图解网络「HTTP 常见知识」（状态码、GET/POST、缓存）

## 第 3 个月：补齐 TypeScript 与基础系统观

- [ ] **第 9 周（02.22–02.28）**
  - 主线：[网道 TypeScript 教程](https://wangdoc.com/typescript/) → 简介、基本用法、类型系统、数组、元组、函数
  - 支线：[小林 coding](https://xiaolincoding.com/) → 图解网络「HTTPS 基础」
- [ ] **第 10 周（03.01–03.07）**
  - 主线：[网道 TypeScript 教程](https://wangdoc.com/typescript/) → 对象、`interface`、`type`、联合类型、交叉类型、类型收窄
  - 支线：[小林 coding](https://xiaolincoding.com/) → 图解系统「硬件结构」
- [ ] **第 11 周（03.08–03.14）**
  - 主线：[网道 TypeScript 教程](https://wangdoc.com/typescript/) → 泛型与常用工具类型（`Partial`、`Pick`、`Omit`、`Record`）
  - 支线：[小林 coding](https://xiaolincoding.com/) → 图解系统「进程管理」入门
- [ ] **第 12 周（03.15–03.21）**
  - 主线：[微信开放文档（小程序）](https://developers.weixin.qq.com/miniprogram/dev/devtools/devtools.html) → 逻辑层与视图层、生命周期
  - 支线：[Hello 算法](https://www.hello-algo.com/) → 第 1–2 章（初识算法与复杂度分析，JS/TS 版）

## 常用参考手册（按需查阅）

- JavaScript：[现代 JavaScript 教程](https://zh.javascript.info/)
- HTTP：[MDN HTTP](https://developer.mozilla.org/zh-CN/docs/Web/HTTP)
- 构建工具：[Vite 官方中文文档](https://cn.vite.dev/)
- 样式：[Tailwind CSS 中文文档](https://tailwind.org.cn/)
- 路由：[React Router 官方文档](https://reactrouter.com/)
- Git：[Pro Git 中文版](https://git-scm.com/book/zh/v2)
