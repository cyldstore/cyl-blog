---
id: react-rendering-lists
title: 列表渲染与 key
sidebar_position: 6
slug: /frontend/react-rendering-lists
---

列表渲染包含两个独立问题：当前有哪些数据需要显示，以及数据变化后哪些项仍然代表同一个对象。数组方法负责生成这一轮的内容，`key` 帮助 React 对应前后两次渲染中的同级元素。

## 从数据数组到元素数组

```jsx
function PublishedArticles({ articles }) {
  const published = articles.filter(article => article.published);
  const items = published.map(article => (
    <li key={article.id}>{article.title}</li>
  ));

  return items.length > 0 ? <ul>{items}</ul> : <p>暂无文章</p>;
}
```

假设输入包含两篇已发布文章和一篇草稿：

1. `filter()` 根据回调的判断结果保留两篇文章，产生新的数据数组。
2. `map()` 收集每次回调的返回值，产生包含两个 React 元素的新数组。这里的 JSX 描述每个列表项。
3. React 将元素数组作为 `ul` 的子节点处理。如果没有符合条件的文章，组件会走[空列表分支](/docs/frontend/react-conditional-rendering)。

箭头函数的圆括号可以包住隐式返回的表达式。换成花括号函数体后需要写 `return`；漏写时，数组仍有对应的长度，但每一项都是 `undefined`。参见[回调与 map 的两层返回值](../../../04-programming/guide.md)。

## 列表项的身份

同一父节点下，React 可以根据 `key` 和元素类型匹配前后两次渲染的子项。以在列表头部插入 C 为例：

| 文章 | 插入前下标 | 插入后下标 | 文章 ID |
| --- | --- | --- | --- |
| A | 0 | 1 | 101 |
| B | 1 | 2 | 102 |
| C | — | 0 | 103 |

下标在每次渲染中都唯一，但原本属于 A 的位置 0 现在属于 C。假设每行都有一个编辑框，按下标匹配可能让 A 的草稿出现在 C 的编辑框里。按文章 ID 匹配时，A 移到第二行后仍使用 101，React 可以保留对应行的状态。

## key 的选择与位置

- **唯一性**限定在同一组兄弟节点。不同列表可以使用相同的 ID。
- **稳定性**要求同一条记录在多次渲染中使用同一个值。优先使用数据中的固定 ID。每次渲染时生成随机值会让行反复重建。
- **位置**取决于回调直接返回的元素。如果返回 `<ArticleRow key={article.id} article={article} />`，把 key 写在组件内部的 `li` 上无法标识外层的行。
- **传参**需要显式声明。`key` 由 React 使用，子组件若需要 ID，可以读取传入的 `article.id`。

## 参考资料

[React 官方文档 · 渲染列表](https://zh-hans.react.dev/learn/rendering-lists)
