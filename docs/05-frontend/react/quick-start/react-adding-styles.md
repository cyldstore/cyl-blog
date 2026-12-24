---
id: react-adding-styles
title: React 添加样式
sidebar_position: 3
slug: /frontend/react-adding-styles
---

在 React 的 JSX 里，使用 **`className`** 来指定 CSS 类名，作用和普通 HTML 的 `class` 属性一样。

CSS 本身不需要学习新语法，依然写在独立的 CSS 文件里按常规方式编写和引入。

## 最小示例

```jsx
export default function Avatar() {
  return <img className="avatar" src="logo.png" alt="头像" />;
}
```

```css
.avatar {
  border-radius: 50%;
}
```

## 常见小坑

- 在 JSX 里误写 `class="avatar"`，应改为 `className="avatar"`。
- 单标签（如 `<img>`）在 JSX 里仍要闭合写成 `<img ... />`。

## 参考资料

- [React 官方中文文档 - 快速入门](https://zh-hans.react.dev/learn)（「添加样式」）
