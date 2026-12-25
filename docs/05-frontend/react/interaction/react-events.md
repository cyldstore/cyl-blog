---
id: react-events
title: 事件处理函数与调用时机
sidebar_position: 1
slug: /frontend/react-events
---

渲染决定界面上有哪些控件，事件处理函数描述用户操作后要执行的逻辑。React 在渲染时读取按钮的 `onClick` 属性，点击发生时调用传入的函数。

## 函数引用与调用结果

| JSX 写法 | 渲染时 | 点击时 |
| --- | --- | --- |
| `onClick={handleClick}` | 传入函数本身 | 调用该函数 |
| `onClick={handleClick()}` | 立即调用，传入返回值 | 只有返回值是函数时才能作为处理函数执行 |
| `onClick={() => select(id)}` | 创建并传入箭头函数 | 调用箭头函数，执行 select(id) |

## 为列表项传递参数

```jsx
function ArticleLink({ article, onSelect }) {
  function handleClick() {
    onSelect(article.id);
  }

  return <button onClick={handleClick}>{article.title}</button>;
}
```

这里父组件提供选择文章的逻辑，按钮组件负责在点击时传入对应 ID。即使父组件重新渲染多次，只要用户没有点击，就不会由这个按钮触发选择。

## 渲染阶段的边界

若把事件处理函数直接写成调用表达式，函数中的代码会在每次执行到该 JSX 时运行。如果它无条件更新当前组件的状态，更新又会触发下一次渲染，可能形成循环。

相关主题：[JSX 表达式](/docs/frontend/react-displaying-data) · [组件状态](/docs/frontend/react-state)

## 参考资料

[React 官方文档 · 快速入门](https://zh-hans.react.dev/learn#responding-to-events)
