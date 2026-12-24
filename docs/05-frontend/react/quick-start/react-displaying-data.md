---
id: react-displaying-data
title: React 显示数据
sidebar_position: 4
slug: /frontend/react-displaying-data
---

在 JSX 中，**大括号 `{}`** 是回到 JavaScript 的入口，可以把变量、属性或表达式直接嵌入标签内容或属性里。

- 标签内容里：`<h1>{user.name}</h1>`
- 标签属性里：`src={user.imageUrl}`（不要再给 `{}` 外面套引号，否则会变成普通字符串）

## 为什么 `style={{ ... }}` 有两层大括号

这不是什么特殊语法：

- **外层 `{}`**：告诉 JSX「里面是 JavaScript」。
- **内层 `{}`**：一个普通的 JavaScript 对象，用来写样式属性（如 `{ width: 90, height: 90 }`）。

## 最小示例

```jsx
const user = {
  name: 'Hedy Lamarr',
  imageUrl: 'https://i.imgur.com/yXOvdOSs.jpg',
  imageSize: 90,
};

export default function Profile() {
  return (
    <>
      <h1>{user.name}</h1>
      <img
        className="avatar"
        src={user.imageUrl}
        alt={'Photo of ' + user.name}
        style={{
          width: user.imageSize,
          height: user.imageSize,
        }}
      />
    </>
  );
}
```

## 参考资料

- [React 官方中文文档 - 快速入门](https://zh-hans.react.dev/learn)（「显示数据」）
