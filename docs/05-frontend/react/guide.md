---
title: React 界面渲染
slug: /frontend
sidebar_position: 1
---

React 组件根据输入描述界面。数据变化引发重新渲染时，React 会计算新的界面描述，并在提交阶段将必要的变化应用到 DOM。一次渲染不一定导致 DOM 变化。

## 按问题查阅

| 问题 | 相关概念 |
| --- | --- |
| 如何划分界面职责并复用结构？ | [函数组件与组件组合](/docs/frontend/react-components) |
| 子组件如何保留状态和跨文件复用？ | [组件定义与模块导入导出](/docs/frontend/react-modules) |
| 如何组合多个节点而不增加 DOM 层级？ | [JSX 语法与 Fragment](/docs/frontend/jsx-markup) |
| 如何把数据放入文本、属性和子节点？ | [JSX 表达式与数据展示](/docs/frontend/react-displaying-data) |
| 固定样式与动态数值如何分工？ | [CSS 类与动态内联样式](/docs/frontend/react-adding-styles) |
| 数据缺失或条件变化时显示什么？ | [条件渲染](/docs/frontend/react-conditional-rendering) |
| 数据重排后如何识别原来的行？ | [列表渲染与 key](/docs/frontend/react-rendering-lists) |
| 如何在点击时执行操作？ | [事件处理函数与调用时机](/docs/frontend/react-events) |
| 为什么同一组件的多个实例可以独立更新？ | [组件状态与界面更新](/docs/frontend/react-state) |
| 为什么 useState 要在顶层调用？ | [Hook 与调用顺序](/docs/frontend/react-hooks) |
| 如何让多个组件同步更新？ | [状态提升与组件间数据共享](/docs/frontend/react-lifting-state) |

## 综合示例：文章目录

```jsx
function ArticleRow({ article }) {
  return (
    <li className="article-row">
      <span>{article.title}</span>
      {!article.published && <small>（草稿）</small>}
    </li>
  );
}

export default function Archive({ articles }) {
  if (articles.length === 0) return <p>暂无文章</p>;

  return (
    <ul>
      {articles.map(article => (
        <ArticleRow key={article.id} article={article} />
      ))}
    </ul>
  );
}
```

`Archive` 决定集合的结构、空状态和每行的身份，`ArticleRow` 负责把一条数据转换成带样式的标题和可选标记。当草稿发布时，文章 ID 保持不变，行内的草稿标记消失。当列表清空时，整个列表被空状态提示替代。

## 单项组件的输入约束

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

### 数值范围

分别传入 0、50、100，核对文字与进度条。TypeScript 的 `number` 无法约束数值范围，外部数据仍需在进入组件前校验。
