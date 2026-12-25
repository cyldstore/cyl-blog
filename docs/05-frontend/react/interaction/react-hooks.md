---
id: react-hooks
title: Hook 与调用顺序
sidebar_position: 3
slug: /frontend/react-hooks
---

Hook 让函数组件使用 React 提供的能力。例如，`useState` 让组件在多次渲染之间保留数据。Hook 名称以 `use` 开头，后接大写字母，例如 `useState` 和自定义的 `useFilter`。

## 为什么调用顺序需要稳定

假设一个组件先后调用两次 `useState`，分别保存搜索词和排序方式。React 依据调用顺序把每次调用与之前保存的状态对应起来。如果某次渲染跳过第一个调用，后面的调用位置就会改变，React 无法按原顺序匹配状态。

## 条件控制显示，顶层声明状态

```jsx
import { useState } from 'react';

function Details({ visible }) {
  const [open, setOpen] = useState(false);
  if (!visible) return null;

  return (
    <button onClick={() => setOpen(!open)}>
      {open ? '收起' : '展开'}
    </button>
  );
}
```

`useState` 应放在函数组件或自定义 Hook 顶层，位于条件返回之前。事件处理函数可以调用 `setOpen`，不能在点击时才调用 `useState`。循环、条件分支和嵌套函数也会破坏调用顺序的保证。

## 隐藏与卸载

当父组件持续在同一位置渲染同一个 Details 时，即使 visible 为假，组件仍会执行 Hook 并保留 open。若父组件改用 `visible && <Details visible />`，隐藏时整个子组件会卸载，再次挂载时状态重新初始化。

## 相关资料

[组件状态与界面更新](/docs/frontend/react-state) · [React 快速入门](https://zh-hans.react.dev/learn#using-hooks)
