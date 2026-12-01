# 矩阵分析 · Lecture 5–7 Quiz 复习

[打开在线复习笔记](https://kwwklmf.github.io/matrix-analysis-quiz/)

三讲共 37 个页边标注条目，含 6 条定义、10 条只标结论的条目和 21 条带证明的结论。文末有三道闭卷自测及答案。

[阅读 Markdown 源文件](./Lecture5-7_Quiz复习_标注定义结论与证明.md)

## 更新网页

编辑笔记后，在仓库根目录运行以下命令，并将更新后的文件一同提交。GitHub Pages 从 `main` 分支的 `docs` 目录发布网页。

```sh
pandoc 'Lecture5-7_Quiz复习_标注定义结论与证明.md' \
  --from=markdown+tex_math_dollars --to=html5 --mathml --wrap=none \
  --lua-filter=reader.lua --template=reader.html --output=docs/index.html
```
