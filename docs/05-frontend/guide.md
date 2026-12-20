---
title: 用 React 展示课程进度
slug: /frontend
sidebar_position: 1
---

一张课程卡片只需要知道标题和完成比例。由父组件提供数据，卡片负责显示。

```tsx
type CourseProps = { title: string; progress: number };

export function CourseCard({ title, progress }: CourseProps) {
  return (
    <article>
      <h3>{title}</h3>
      <progress aria-label={title} value={progress} max={100} />
      <span>{progress}%</span>
    </article>
  );
}
```

## 验证边界

分别传入 0、50、100，核对文字与进度条。TypeScript 的 `number` 无法约束数值范围，外部数据仍需在进入组件前校验。
