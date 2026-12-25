---
id: react-lifting-state
title: 状态提升与组件间数据共享
sidebar_position: 4
slug: /frontend/react-lifting-state
---

状态提升（Lifting State Up）指将多个组件需要协调的状态移到它们最近的共同父组件。父组件负责更新，子组件通过 props 读取数据，并通过回调表达操作意图。

## 按状态归属选择结构

| 交互需求 | 状态放在哪里 | 更新范围 |
| --- | --- | --- |
| 每行独立展开 | 每个行组件保存自己的 open | 仅改变当前行的展开状态 |
| 一次只允许展开一行 | 列表保存当前展开行的 ID | 旧行收起，新行展开 |
| 多处显示同一数量 | 共同父组件保存一份数量 | 所有读取该数量的位置同步显示 |

## 一份数据，多处展示

```jsx
import { useState } from 'react';

function QuantityButton({ quantity, onAdd }) {
  return <button onClick={onAdd}>加入购物车（{quantity}）</button>;
}

export default function Product() {
  const [quantity, setQuantity] = useState(0);

  function handleAdd() {
    setQuantity(quantity + 1);
  }

  return (
    <>
      <header>购物车共 {quantity} 件</header>
      <QuantityButton quantity={quantity} onAdd={handleAdd} />
    </>
  );
}
```

## 一次更新的数据流

1. Product 将当前数量和回调函数作为 props 传给按钮。
2. 用户点击时，按钮调用收到的回调。执行更新逻辑的是 Product 定义的 handleAdd。
3. React 使用新状态再次渲染 Product。页头和按钮从同一个 quantity 得到新的数量。

组件定义描述展示逻辑，状态决定当前数据。重复使用一个组件定义不会自动共享状态。若子组件把数量复制到本地状态，父组件之后传入的新值也不会自动替换这份副本。只负责展示时，直接读取 props 即可。

## 相关资料

[组件状态与界面更新](/docs/frontend/react-state) · [React 快速入门](https://zh-hans.react.dev/learn#sharing-data-between-components)
