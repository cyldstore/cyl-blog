---
id: jsx-markup
title: 使用 JSX 编写标签
sidebar_position: 2
slug: /frontend/jsx-markup
---

**JSX** 是 JavaScript 的语法扩展，用来在 React 组件里编写类似 HTML 的界面标记。它比普通 HTML 更严格。

## 两条最关键的规则

1. **所有标签必须闭合**
   - 普通 HTML 里 `<br>` 可以单独写，但 JSX 里必须写成 `<br />`。
   - 注意双标签结束时的斜杠位置：闭合 `<div>` 要写 **`</div>`**，而不是 `<div/>`（后者是一个新的空自闭合标签）。

2. **不能直接返回多个并列的 JSX 标签**
   - 必须用同一个父级包裹，例如 `<div>...</div>` 或空标签 `<>...</>`（Fragment）。
   - `<>...</>` 不会在最终 DOM 中多生成一层无意义的 `<div>`。

## 最小示例

```jsx
export default function AboutPage() {
  return (
    <>
      <h1>关于</h1>
      <p>你好呀。<br />你最近怎么样？</p>
    </>
  );
}
```

## 参考资料

- [React 官方中文文档 - 快速入门](https://zh-hans.react.dev/learn)（「使用 JSX 编写标签」）
