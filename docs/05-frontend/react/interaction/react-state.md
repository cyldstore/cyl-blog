---
id: react-state
title: 组件状态与界面更新
sidebar_position: 2
slug: /frontend/react-state
---

State 是 React 为组件保留的记忆。普通局部变量在函数再次执行时会重新初始化，而 React 能在同一组件的多次渲染之间保留状态。

## 从点击到界面更新

```jsx
import { useState } from 'react';

function Bookmark() {
  const [saved, setSaved] = useState(false);

  function handleClick() {
    setSaved(!saved);
  }

  return (
    <button aria-pressed={saved} onClick={handleClick}>
      {saved ? '取消收藏' : '收藏'}
    </button>
  );
}
```

1. 初次渲染时，`useState(false)` 提供初始值。按钮显示「收藏」。
2. 点击时，处理函数读取本次渲染的 `saved`，请求将状态更新为 `true`。
3. React 再次执行组件函数，返回新的状态值。提交更新后，按钮显示「取消收藏」，按下状态同步变化。

## 每次渲染都有自己的状态快照

调用 `setSaved` 后，当前处理函数中的 `saved` 仍然是这次渲染读取的值。下一次独立点击使用更新后的处理函数，因此可以切换回未收藏状态。一次事件内重复读取同一份快照，与连续触发多次点击有区别。

## 状态归属与生命周期

同一页面上的多个收藏按钮可以使用同一份组件定义。只要它们各自调用 `useState`，每个位置就有独立的状态。React 根据组件在树中的位置、类型和 key 来识别它。列表重排时，稳定的 [key](/docs/frontend/react-rendering-lists) 有助于让状态跟随对应的数据项。

组件卸载后，其本地状态会被移除。若多个视图需要同步显示同一篇文章的收藏状态，可以由共同父组件持有该状态，再把值和[事件处理函数](/docs/frontend/react-events)传给各个视图。示例只演示本地界面更新，刷新页面后不会保留收藏记录。

## 参考资料

[React 官方文档 · 快速入门](https://zh-hans.react.dev/learn#updating-the-screen)
