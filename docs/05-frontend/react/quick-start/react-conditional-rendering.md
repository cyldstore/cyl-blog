---
id: react-conditional-rendering
title: React 条件渲染
sidebar_position: 5
slug: /frontend/react-conditional-rendering
---

条件渲染让组件根据输入决定返回哪些节点。JavaScript 先计算表达式或选择执行分支，React 再处理返回的值。

## 选择分支的范围

| 场景 | 方式 | 适用条件 |
| --- | --- | --- |
| 整个组件切换内容 | `if` 配合提前返回 | 加载中、数据缺失、错误提示 |
| 同一位置显示两种内容之一 | `条件 ? A : B` | 两个分支都需要输出 |
| 某一部分可选 | `条件 && A` | 条件为真时才需要输出 A，左侧使用布尔值 |

## 文章摘要的三种分支

```jsx
function ArticleSummary({ article }) {
  if (article == null) {
    return null;
  }

  return (
    <article>
      <h2>{article.title}</h2>
      <span>{article.published ? '已发布' : '草稿'}</span>
      {article.commentCount > 0 && (
        <span> · {article.commentCount} 条评论</span>
      )}
    </article>
  );
}
```

没有文章时，提前返回可以避免继续读取空值的属性。有文章时，标题和发布状态始终存在，评论数只在大于零时出现。两个分支共享的结构放在条件外，可以避免重复维护标签。

## 短路求值与数字 0

JavaScript 的 `&&` 会返回某个操作数的值。左侧为假值时直接返回左侧，否则求值并返回右侧。不同的假值在 JSX 中可能产生不同结果。

| 表达式 | JavaScript 结果 | 可见内容 |
| --- | --- | --- |
| `false && '有评论'` | `false` | 无 |
| `0 && '有评论'` | `0` | 0 |
| `0 > 0 && '有评论'` | `false` | 无 |
| `2 > 0 && '有评论'` | `'有评论'` | 有评论 |

## 隐藏与移除

若父组件不再渲染某个子组件，该子组件会卸载，其局部状态也会丢失。若组件仍在原位置，只是自身返回 `null`，它自己的状态可以保留，原先返回的子树会被移除。用 CSS 的 `display: none` 隐藏时，节点仍在 DOM 中。

延伸阅读：[JSX 中不同值的显示规则](/docs/frontend/react-displaying-data) · [React 官方文档：条件渲染](https://zh-hans.react.dev/learn/conditional-rendering)
