# NOTICE

Glaze Icons 的画法规范、生产工具和图标分类参考了 Kubai Icons 的实现：

- 项目：Kubai Icons — <https://github.com/kubai087/kubai-icons>，<https://icons.kubai.design/>
- 许可：MIT License
- 版权：Copyright (c) 2026 Kubai087 and the Kubai Icons contributors

参考的内容包括：分层双色的图标结构、按图层组织的数据格式、徽标（加号、对勾、斜杠等）的组合方式，最初的 26 个图标分类与图标清单（`manifest.json`），以及悬停动效：按图层写动作的数据格式（平移、旋转、缩放、不透明度、描边画出比例与关键帧），和 `kubai-icons` 运行时里的动作曲线、关键帧分段与时长算法（`motion.mjs` 与 `registry/glaze/lib/glaze-icon.tsx` 按 MIT 许可改写）。Glaze Icons 的图形在 24 网格上按 `SPEC.md` 重新绘制，每个图标的动作按 `SPEC.md` 第 14 节自行编写，没有复制 Kubai Icons 的路径数据和动作数据。

以下是 Kubai Icons 的许可证原文：

```
MIT License

Copyright (c) 2026 Kubai087 and the Kubai Icons contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 扩充清单的参考

后续新增的分类和图标，对照了以下开源图标库的图标名称和分类，用来找出常用但缺少的图标。只参考了名称和分类，图形按 `SPEC.md` 自行绘制，没有使用这些图标库的路径数据：

- Lucide — <https://lucide.dev>，ISC License
- Tabler Icons — <https://tabler.io/icons>，MIT License
- Phosphor Icons — <https://phosphoricons.com>，MIT License
