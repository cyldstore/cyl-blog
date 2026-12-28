---
title: Shell 命令查找、路径与重定向
slug: /software-engineering/shell-basics
sidebar_position: 1
---

## Shell 怎样找到 git

在 `git pull` 中，Shell 把 `pull` 作为参数传给 Git，Git 再把它解释为子命令。假设 git 是外部程序，且没有命中命令缓存，Shell 会依次查找 `PATH` 列出的目录，使用第一个匹配的可执行文件。

例如 `PATH=/usr/local/bin:/usr/bin` 时，先查找 `/usr/local/bin/git`，再查找 `/usr/bin/git`。直接输入 `/usr/bin/git` 时，路径已经明确，无需查找 PATH。

## 相对路径从哪里开始

在 `/work/blog/docs` 执行 `cd ../src`，先由 `..` 回到父目录 `/work/blog`，再进入同级的 src。此时 `pwd` 输出绝对路径 `/work/blog/src`。开头的斜杠表示根目录。

## 输出重定向如何改变文件

假设 notes.txt 原来有一行 A，在允许覆盖的默认设置下：

```sh
echo B > notes.txt
echo C >> notes.txt
```

第一行的 `>` 会在执行 echo 前清空已有文件，再把标准输出写入文件。第二行的 `>>` 保留原内容，从末尾追加。两次 echo 都在末尾输出换行，因此文件内容为：

```text
B
C
```

参考 [Missing Semester 第一讲](https://missing-semester-cn.github.io/2020/course-shell/)。
