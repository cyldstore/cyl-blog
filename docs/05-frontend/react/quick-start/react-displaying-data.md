---
id: react-displaying-data
title: JSX 表达式与数据展示
sidebar_position: 4
slug: /frontend/react-displaying-data
---

JSX 的大括号允许在渲染时求值。表达式所在的位置决定了结果如何使用：放在标签之间时成为子节点，放在属性等号后时成为属性值。

## 字符串、表达式与属性

```jsx
function Author({ user }) {
  const avatarStyle = { width: user.size, height: user.size };
  return (
    <figure>
      <img src={user.photo} alt={user.name} style={avatarStyle} />
      <figcaption>{user.name} · {user.posts.length} 篇文章</figcaption>
    </figure>
  );
}
```

假设 `user.name` 是「林青」，`user.posts` 是空数组，图注会显示「林青 · 0 篇文章」。其中姓名和数量来自表达式，中间的分隔符和单位来自静态文本。

| 写法 | 求值结果 |
| --- | --- |
| `alt="user.name"` | 字面字符串 user.name |
| `alt={user.name}` | 读取对象的 name 属性 |
| `style={avatarStyle}` | 将对象交给 style 属性处理 |
| `{user.posts.length + 1}` | 先做加法，再显示数值 |

如果把图片属性改成 `alt={"user.name"}`，得到的仍是固定文本 `user.name`。大括号中的表达式是字符串字面量。去掉内部引号写成 `alt={user.name}`，才会读取对象属性，得到「林青」。

把示例中的样式直接写成 `style={{ width: user.size, height: user.size }}`，外层大括号标记 JSX 表达式，内层大括号创建对象。提前把对象存入 `avatarStyle` 后，使用处只需要一层大括号。

## 哪些值可以直接显示

- 字符串和数字会作为文本显示，包括数字 `0`。
- `true`、`false`、`null` 和 `undefined` 作为子节点时不产生可见内容。要展示布尔值本身，可用 `String(value)`。
- React 元素可直接参与组合，元素数组可用于[渲染列表](/docs/frontend/react-rendering-lists)。
- 普通数据对象可以通过 props 传递，但直接把 `{user}` 放进图注会报错。应选择需要展示的字段，或交给组件决定如何展示。

## 表达式边界

大括号里可以写属性访问、函数调用和三元表达式。`if` 和 `for` 属于语句，应放在 JSX 外部。如何在多个返回结果间选择，见[条件渲染](/docs/frontend/react-conditional-rendering)。

## 参考资料

[React 官方文档 · JSX 表达式与数据展示](https://zh-hans.react.dev/learn/javascript-in-jsx-with-curly-braces)
