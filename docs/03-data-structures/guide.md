---
title: 用栈理解撤销操作
slug: /data-structures
sidebar_position: 1
---

在编辑器中先输入 A，再输入 B，第一次撤销应回到 A。栈的特点是后进先出，适合保存这类历史状态。

```ts
const historyStack = ['', 'A', 'AB'];
if (historyStack.length > 1) historyStack.pop();
console.log(historyStack.at(-1)); // A
```

## 试一试

保留最初的空字符串，连续撤销三次，检查是否还能得到一个有效状态。要支持重做，可以用第二个栈保存被撤销的状态。
