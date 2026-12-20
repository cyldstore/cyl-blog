---
title: 课程看板的第一个可交付版本
slug: /projects
sidebar_position: 1
---

先把范围缩小到一个问题：打开看板后，能否找到下一门要继续的课程？

## 最小数据结构

```ts
type Course = {
  id: string;
  title: string;
  status: 'planned' | 'learning' | 'done';
};
```

## 验收清单

- 列表中能区分待开始、学习中和已完成。
- 选择「学习中」后，只保留对应课程。
- 没有匹配结果时，页面提供清除筛选的入口。

第一版可以先使用模拟数据。等筛选与空状态验证通过，再接入真实接口。
