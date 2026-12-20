---
title: 把故障复现步骤写成回归测试
slug: /software-engineering
sidebar_position: 1
---

假设课程列表把完成度为 0 的课程隐藏了。先缩小输入，只保留一条未开始的课程，再写出预期。

```ts
import assert from 'node:assert/strict';

const progressLabel = (value?: number) =>
  value === undefined ? '未知' : value + '%';

assert.equal(progressLabel(0), '0%');
assert.equal(progressLabel(), '未知');
```

## 为什么要保留两个用例？

0 是有效进度，缺少进度则表示未知。用真假值判断会把两种情况混在一起。修复后保留这组用例，可以防止以后重构时再次引入同一个问题。
