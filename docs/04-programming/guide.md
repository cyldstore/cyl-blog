---
title: 区分 map 的两层返回值
slug: /programming
sidebar_position: 1
---

读数组代码时，分别看回调返回了什么、数组方法最终返回了什么。

```ts
const numbers = [1, 2, 3];
const doubled = numbers.map(n => n * 2);
const result = numbers.forEach(n => n * 2);
```

`doubled` 是新数组 `[2, 4, 6]`。`result` 是 `undefined`，因为 `forEach` 会忽略回调返回值。

## 一个常见的改写错误

把 `n => n * 2` 改成 `n => { n * 2; }` 后，回调没有显式返回值。此时上面的 `map` 会得到三个 `undefined`。
