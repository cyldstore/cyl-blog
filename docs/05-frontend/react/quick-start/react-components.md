---
id: react-components
title: 函数组件与组件组合
sidebar_position: 1
slug: /frontend/react-components
---

组件把界面拆成有明确职责的单元。函数组件接收一组输入（props），返回描述界面的 React 节点。相同的组件可以在页面中出现多次，每次接收不同的数据。

## 组件定义、元素与 DOM

| 层次 | 示例 | 含义 |
| --- | --- | --- |
| 组件定义 | `function ArticleTitle(...) { ... }` | 描述如何根据输入生成界面 |
| React 元素 | `<ArticleTitle title="春游" />` | 描述这一次使用的组件类型和输入 |
| DOM | `<h2>春游</h2>` | 浏览器中实际呈现标题的节点 |

## 组合与数据传递

```jsx
function ArticleTitle({ title }) {
  return <h2>{title}</h2>;
}

export default function Archive() {
  return (
    <section>
      <h1>文章归档</h1>
      <ArticleTitle title="春游" />
      <ArticleTitle title="秋收" />
    </section>
  );
}
```

`Archive` 决定标题的内容和顺序，`ArticleTitle` 决定单个标题的结构。父组件通过属性传入数据，子组件按只读方式使用这些 props。两个标题共用一份定义，在界面中各自占据一个位置。

## 组件边界

- JSX 将小写开头的标签名当作宿主元素名，大写开头的名称可以引用当前作用域中的组件。因此 `<ArticleTitle />` 会引用上面的函数，`<article>` 则对应 HTML 元素。
- 组件可以返回元素、文本、节点数组或 `null`。返回值取决于要呈现的内容。
- 组件在模块顶层定义，在其他组件的 JSX 中嵌套使用。若把组件函数定义在父组件内部，父组件每次渲染都会创建新的函数，可能导致子组件状态重置。
- `export default` 和具名导出都可用于共享组件。只在当前文件使用的组件可以像示例中的 `ArticleTitle` 一样保持局部可见。

大量同构数据可以用[列表渲染](/docs/frontend/react-rendering-lists)替代重复标签。

## 参考资料

[React 官方文档 · 函数组件与组件组合](https://zh-hans.react.dev/learn/your-first-component)
