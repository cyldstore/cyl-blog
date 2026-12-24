---
id: react-adding-styles
title: CSS 类与动态内联样式
sidebar_position: 3
slug: /frontend/react-adding-styles
---

React DOM 通过 `className` 设置元素的 CSS 类，通过 `style` 设置内联样式。选择方式取决于样式值的来源。

| 需求 | 适用方式 | 示例 |
| --- | --- | --- |
| 多处共享的外观 | CSS 类 | 字体、间距、圆角 |
| 有限的外观变体 | 按条件选择类名 | 草稿与已发布状态 |
| 随数据连续变化的值 | 内联样式 | 进度宽度、头像尺寸 |

## 将固定规则与动态值分开

以下组件假设 `percent` 是 0 到 100 之间的数字，且页面已加载对应样式表。

```jsx
function ReadingProgress({ percent }) {
  return (
    <div className="reading">
      <div className="reading__bar" style={{ width: percent + '%' }} />
      <span>已读 {percent}%</span>
    </div>
  );
}
```

```css
.reading__bar {
  height: 4px;
  border-radius: 2px;
  background-color: currentColor;
}
```

传入 `percent={60}` 时，进度条宽度为父容器内容宽度的 60%。修改配色和圆角只需调整 CSS，动态宽度由渲染时的数据决定。

## 样式对象与单位

`style={{ width: '60%' }}` 的外层大括号引入 [JavaScript 表达式](/docs/frontend/react-displaying-data)，内层创建对象。普通 CSS 属性在对象中通常采用驼峰命名，如 `backgroundColor`。

对 `width` 这类长度属性，数值 `60` 表示 60px，百分比需要显式写成字符串 `'60%'`。像 `opacity` 这样的无单位属性可直接使用数值。悬停状态和媒体查询等规则放在样式表中。

## 参考资料

[React 官方文档 · CSS 类与动态内联样式](https://zh-hans.react.dev/learn#adding-styles)
