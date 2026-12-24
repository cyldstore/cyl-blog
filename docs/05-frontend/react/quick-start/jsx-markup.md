---
id: jsx-markup
title: JSX 语法与 Fragment
sidebar_position: 2
slug: /frontend/jsx-markup
---

JSX 是 JavaScript 的语法扩展。构建工具把 JSX 转换成创建元素描述的 JavaScript 调用。浏览器最终接收的 DOM 结构由 React 根据这些描述更新。

## 为什么相邻标签需要分组

`return` 后面需要一个返回值。直接并排书写两个 JSX 标签无法组成一个合法的 JavaScript 表达式。Fragment 可以把它们组合成一个值，同时保持原有 DOM 层级。

```jsx
function ArticleMeta() {
  return (
    <>
      <dt>作者</dt>
      <dd>林青</dd>
    </>
  );
}

function Details() {
  return <dl><ArticleMeta /></dl>;
}
```

最终 `dt` 和 `dd` 都是 `dl` 的直接子节点。若需要为整组内容设置背景、布局或语义，应选择合适的 HTML 容器。若一组节点本身是列表项且需要 `key`，应从 React 导入 `Fragment` 并使用显式的 `<Fragment key={id}>` 写法。

## HTML 与 JSX 的书写差异

| 场景 | JSX 写法 | 原因 |
| --- | --- | --- |
| 空元素 | `<br />`、`<img alt="" />` | JSX 要求标签显式闭合 |
| 包含内容 | `<p>摘要</p>` | 结束标签与起始标签配对，`<p />` 单独表示空元素 |
| CSS 类 | `className="summary"` | 使用 React DOM 的属性名 |
| 自定义数据和无障碍属性 | `data-id="1"`、`aria-label="摘要"` | 保留 HTML 中的连字符 |

多行 JSX 通常用圆括号包裹，左括号与 `return` 同行，避免 JavaScript 自动插入分号导致函数提前返回。

标签中的动态内容见 [JSX 表达式与数据展示](/docs/frontend/react-displaying-data)。

## 参考资料

[React 官方文档 · JSX 语法与 Fragment](https://zh-hans.react.dev/learn/writing-markup-with-jsx)
