---
id: react-components
title: React 创建和嵌套组件
sidebar_position: 1
slug: /frontend/react-components
---

学习 React 的第一步，是搞懂页面上的每一块都可以拆成一个独立的「组件」。

## 核心概念

- **组件（Component）**：本质上是一个**返回标签（JSX）的 JavaScript 函数**。
- **嵌套（Nesting）**：在一个组件的返回值里，像普通 HTML 标签一样使用另一个组件，例如 `<MyButton />`。

## 两条最关键的规则

1. **组件名必须以大写字母开头**
   - 自定义组件：`MyButton`、`MyApp`
   - 原生 HTML 标签：`<button>`、`<div>`
   - React 通过首字母大小写区分「自定义组件」和「浏览器原生标签」。

2. **用 `export default` 暴露主组件**
   - 在一个文件里，通常会用 `export default function MyApp() { ... }` 来指定这个文件的主要组件。

## 最小示例

```jsx
function MyButton() {
  return <button>我是一个按钮</button>;
}

export default function MyApp() {
  return (
    <div>
      <h1>欢迎来到我的应用</h1>
      <MyButton />
    </div>
  );
}
```

## 常见小坑

- 把自定义组件写成 `myButton`，React 会把它当成普通的 HTML 标签，组件函数不会按预期工作。
- 编写组件返回值时注意 `return` 拼写。

## 参考资料

- [React 官方中文文档 - 快速入门](https://zh-hans.react.dev/learn)（「创建和嵌套组件」）
