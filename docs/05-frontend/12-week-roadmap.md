---
id: 12-week-roadmap
title: 前端知识路线与参考资料（12 周）
sidebar_position: 1
slug: /frontend/12-week-roadmap
---

这条路线按知识依赖组织前端主题。先理解数据如何生成界面，再研究交互如何改变状态，最后用类型描述数据和组件之间的约束。每周配套一个浏览器、网络或系统主题。

已有专题可从 [React 界面渲染](/docs/frontend) 进入。以下各周列出建议阅读顺序和外部资料。

## 第 1 个月：React 界面结构与交互基础

- **第 1 周**
  - 主线：[React 官方中文文档 - 快速入门](https://zh-hans.react.dev/learn)（井字棋之前的部分）
  - 支线：[CS自学社区 CS50x 中文讲义](https://www.learncs.site/) → Week 0
- **第 2 周**
  - 主线：[React 官方中文文档](https://zh-hans.react.dev/learn) →「描述 UI」前半（组件、JSX、大括号） · 已完成阅读，参见 [JSX 表达式与数据展示](./react/quick-start/react-displaying-data.md)
  - 支线：[MIT Missing Semester 中文讲义](https://missing-semester-cn.github.io/) → 第 1 讲（课程概览与 Shell） · 已完成阅读，参见 [Shell 基础](../08-software-engineering/shell/shell-basics.md)
- **第 3 周**
  - 主线：[React 官方中文文档](https://zh-hans.react.dev/learn) →「描述 UI」后半（Props、条件渲染、列表渲染、保持组件纯粹）
  - 支线：[小林 coding](https://xiaolincoding.com/) → 图解网络「键入网址到网页显示，期间发生了什么？」
- **第 4 周**
  - 主线：[React 官方中文文档](https://zh-hans.react.dev/learn) →「添加交互」前半（响应事件、State、渲染和提交）
  - 支线：[深入了解现代网络浏览器](https://developer.chrome.com/blog/inside-browser-part1?hl=zh-cn) → 第 1 部分（CPU、GPU、内存和多进程架构）

## 第 2 个月：React 状态管理与浏览器渲染

- **第 5 周**
  - 主线：[React 官方中文文档](https://zh-hans.react.dev/learn) →「添加交互」后半（状态快照、更新队列、更新对象与数组）
  - 支线：Chrome「深入了解现代网络浏览器」→ 第 2 部分（导航时发生了什么？）
- **第 6 周**
  - 主线：[React 官方中文文档](https://zh-hans.react.dev/learn) →「状态管理」前半（响应输入、选择 State 结构、共享状态）
  - 支线：Chrome「深入了解现代网络浏览器」→ 第 3 部分（渲染进程内部原理）
- **第 7 周**
  - 主线：[React 官方中文文档](https://zh-hans.react.dev/learn) →「状态管理」后半（保留和重置 state、reducer、Context）
  - 支线：Chrome「深入了解现代网络浏览器」→ 第 4 部分（输入事件与合成）
- **第 8 周**
  - 主线：[React 官方中文文档](https://zh-hans.react.dev/learn) →「脱围机制」精简读（ref、Effect 同步、自定义 Hook）
  - 支线：[小林 coding](https://xiaolincoding.com/) → 图解网络「HTTP 常见知识」（状态码、GET/POST、缓存）

## 第 3 个月：TypeScript、小程序与系统基础

- **第 9 周**
  - 主线：[网道 TypeScript 教程](https://wangdoc.com/typescript/) → 简介、基本用法、类型系统、数组、元组、函数
  - 支线：[小林 coding](https://xiaolincoding.com/) → 图解网络「HTTPS 基础」
- **第 10 周**
  - 主线：[网道 TypeScript 教程](https://wangdoc.com/typescript/) → 对象、`interface`、`type`、联合类型、交叉类型、类型收窄
  - 支线：[小林 coding](https://xiaolincoding.com/) → 图解系统「硬件结构」
- **第 11 周**
  - 主线：[网道 TypeScript 教程](https://wangdoc.com/typescript/) → 泛型与常用工具类型（`Partial`、`Pick`、`Omit`、`Record`）
  - 支线：[小林 coding](https://xiaolincoding.com/) → 图解系统「进程管理」入门
- **第 12 周**
  - 主线：[微信开放文档（小程序）](https://developers.weixin.qq.com/miniprogram/dev/devtools/devtools.html) → 逻辑层与视图层、生命周期
  - 支线：[Hello 算法](https://www.hello-algo.com/) → 第 1–2 章（初识算法与复杂度分析，JS/TS 版）

## 常用参考手册（按需查阅）

- JavaScript：[现代 JavaScript 教程](https://zh.javascript.info/)
- HTTP：[MDN HTTP](https://developer.mozilla.org/zh-CN/docs/Web/HTTP)
- 构建工具：[Vite 官方中文文档](https://cn.vite.dev/)
- 样式：[Tailwind CSS 中文文档](https://tailwind.org.cn/)
- 路由：[React Router 官方文档](https://reactrouter.com/)
- Git：[Pro Git 中文版](https://git-scm.com/book/zh/v2)
