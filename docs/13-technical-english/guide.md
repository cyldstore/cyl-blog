---
title: 读懂 expected 与 received
slug: /technical-english
sidebar_position: 1
---

测试失败时，先找期望值和实际值。

```text
Expected: "0%"
Received: "Unknown"
```

- **Expected** 指断言期望得到的值。
- **Received** 指实际收到的值。

## 写一句可复现的描述

> When progress is zero, the label shows “Unknown” instead of “0%”.

这句话交代了输入条件、实际表现和预期表现，可以直接配合最小用例提交给维护者。
