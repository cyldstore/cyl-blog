---
title: 让课程列表的顺序可重复
slug: /database
sidebar_position: 1
---

两门课程的更新时间可能相同。只按时间排序时，它们的相对顺序没有保证。可以追加唯一主键作为第二排序条件。

```sql
SELECT id, title, updated_at
FROM courses
ORDER BY updated_at DESC, id DESC
LIMIT 10;
```

## 如何验证

准备两条更新时间相同、编号分别为 7 和 9 的记录。按这条查询，9 应当排在 7 前面。这个规则保证相同数据下的顺序，数据变化时仍需考虑分页策略。
