---
title: 组件定义、状态保留与模块导入导出
slug: /frontend/react-modules
sidebar_position: 7
---

组件定义的位置影响 React 如何识别组件，模块的导出方式决定其他文件如何引用它。两者可以分别选择。

## 组件类型与状态保留

在 JSX 中嵌套使用子组件是常规组合方式。把子组件的函数定义写在父组件函数体内，则会在父组件每次执行时创建新的函数对象。

假设计数器自己保存计数，初始值为 0。点击两次后，再更新父组件中一个无关的状态。

| 组件定义位置 | 点击两次后 | 父组件更新后 |
| --- | --- | --- |
| 父组件函数体内 | 2 | 0 |
| 同一文件的模块顶层 | 2 | 2 |

在位置和 key 保持不变时，React 还会比较元素类型。新创建的函数与原函数引用不同，React 会卸载旧子树并挂载新的子树，局部状态随之重置。若数据保存在父组件中，子组件重新挂载本身不会清空父组件的状态。

## 文件边界与作用域

仅供当前模块使用的组件可以定义在模块顶层，无须导出。需要跨文件使用时再导出。拆分文件后，原本依赖父函数局部变量的子组件可以通过 props 接收数据和回调。

## 默认导出和具名导出

以下两段代码分别位于同一目录下的两个文件中。

```jsx
// Profile.jsx
export default function Profile({ name }) {
  return <h2>{name}</h2>;
}

export function Badge() {
  return <span>作者</span>;
}
```

```jsx
// Article.jsx
import Author, { Badge as AuthorBadge } from './Profile.jsx';

export default function Article() {
  return (
    <header>
      <Author name="林青" />
      <AuthorBadge />
    </header>
  );
}
```

- 每个模块最多有一个默认导出，也可以没有。导入方可指定合法的本地标识符，例如 Author。作为 JSX 组件使用时应以大写字母开头。
- 一个模块可以有多个具名导出。导入时用导出的名称匹配，使用 `as` 指定本地别名。
- `import { Badge }` 属于模块的具名导入语法，`function Profile({ name })` 则使用对象解构从 props 读取属性。前者建立模块绑定，后者在调用函数时读取对象。具名导入改名用 `as`，对象解构改名用冒号，例如 `const { name: displayName } = user`。

## 跨目录导入与错误定位

相对路径从写下 import 语句的文件所在目录开始解析。假设按钮组件位于 `src/components/Counter.jsx`，使用默认导出。同一个组件在不同文件中的导入路径如下。

| 导入方 | 导入语句 |
| --- | --- |
| `src/App.jsx` | `import Counter from './components/Counter.jsx'` |
| `src/pages/Home.jsx` | `import Counter from '../components/Counter.jsx'` |

`./` 表示当前目录，`../` 表示上一级目录。默认导入可以改变本地变量名，路径仍须指向实际文件。

遇到构建错误时，可以按处理顺序排查：

1. **语法解析**。若提示 `Unterminated string literal`，先检查路径两端的引号是否配对。
2. **模块解析**。若提示 `Module not found`，从导入文件的位置核对目录层级、文件名拼写和大小写。
3. **导出匹配**。若提示找不到某个导出，检查目标文件使用的是默认导出还是具名导出，再核对导入名称。

## 参考资料

[你的第一个组件](https://zh-hans.react.dev/learn/your-first-component) · [组件的导入与导出](https://zh-hans.react.dev/learn/importing-and-exporting-components)
