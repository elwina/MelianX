---
sidebar_position: 2
---

# JSON 配置说明

每个实验配置文件是一个标准的 JSON 对象，包含以下顶层字段：

```json
{
  "name": "实验名称",
  "des": { ... },
  "lens": [ ... ],
  "light": { ... },
  "screen": { ... },
  "measure": { ... },
  "control": { ... },
  "setting": [ ... ]
}
```

下面逐一说明。

## name（必填）

实验名称，显示在实验切换栏的下拉列表中。

```json
"name": "杨氏双缝干涉"
```

## des（可选）

实验讲义页的图片描述。`content` 数组中的每一项对应一张图片，用 `[key]` 引用内置图片资源。

```json
"des": {
  "type": "image",
  "content": ["[young1]", "[young2]", "[young3]"]
}
```

## lens（必填）

光具座上的元件列表，按光传播方向从左到右排列。每个元件包含：

| 字段 | 类型 | 说明 |
|------|------|------|
| `id` | number | 元件编号，从 0 开始递增 |
| `uname` | string | 元件类型标识，决定显示图标 |
| `name` | string | 元件名称，显示在光具座下方 |
| `distancemm` | number | 元件在光具座上的位置（mm） |
| `hide` | boolean | 是否在光具座上隐藏该元件 |
| `option` | object | 元件特有参数（如缝宽、角度等） |

### 可用元件类型

| uname | 元件 | 常用 option 参数 |
|-------|------|------------------|
| `light01` | 光源 | — |
| `laser01` | 激光器 | `wave`（波长，nm） |
| `convex_lens01` | 凸透镜 | — |
| `filter01` | 滤光片 | `wave`（波长，nm） |
| `single_slit01` | 单缝 | `a`（缝宽，mm） |
| `double_slit01` | 双缝 | `d`（缝间距，mm） |
| `raster01` | 光栅 | `d`（光栅常量）、`b`（缝宽）、`N`（缝数） |
| `polarizer01` | 偏振片 | `phi`（偏振角度，度） |
| `crystal01` | 波片 | `d`（厚度，mm） |
| `holes01` | 圆孔 | `R_h`（半径，mm） |
| `board01` | 光屏 | `plus`（强度加成） |
| `measure_head01` | 目镜 | `plus`（强度加成） |
| `measure_head02` | 测量头 | — |

## light（必填）

光源配置。

| 字段 | 说明 |
|------|------|
| `type` | 光源类型：`"D65"`（标准日光）、`"HG"`（汞灯） |
| `filter` | 滤光片波长（nm），`-1` 表示不使用滤光片 |

当 `filter` 为 `-1` 时，`type` 指定的光源类型生效，程序会计算该光源的连续光谱。

## screen（必填）

观察屏配置，决定干涉/衍射图样的计算和显示方式。

### 屏幕类型

| type | 说明 |
|------|------|
| `FixedCircle` | 圆形观察屏（用于测量头对准的实验） |
| `Board` | 矩形光屏（WASM 加速，用于直接观察图样） |
| `BoardPolar` | 二维偏振/菲涅尔屏（WASM 加速，用于二维分布图样） |
| `FixedCirclePolar` | 圆形偏振屏 |

### 计算公式

`options` 中的核心字段：

- **`require`**：声明公式中使用的变量及其来源
- **`func`**：图样强度计算公式

```json
"screen": {
  "type": "Board",
  "options": {
    "require": {
      "d": "{3}.d",
      "r0_2": "[5]",
      "r0_1": "[4]"
    },
    "func": "sin(PI * d * sin(y / (r0_2 - r0_1)) / l)^2 / ..."
  }
}
```

#### 变量引用语法

| 语法 | 含义 | 示例 |
|------|------|------|
| `{n}.param` | 引用第 n 个元件的 option 参数 | `{3}.d` → 第 3 号元件的 d 值 |
| `[n]` | 引用第 n 个元件在光具座上的位置（mm） | `[5]` → 第 5 号元件的 distancemm |
| `l` | 光波波长（nm），由 light.filter 决定 | — |
| `y` | 屏上当前位置（mm），公式对每个 y 值计算强度 | — |
| `r` | 二维屏上到中心的距离（仅 BoardPolar 类型） | — |

#### 公式语法

公式使用 **TinyExpr** 表达式引擎，支持：

- 基本运算：`+`、`-`、`*`、`/`、`^`（幂）
- 数学函数：`sin`、`cos`、`sqrt`、`abs`、`floor`、`atan` 等
- 常量：`PI`

:::tip
公式的计算结果代表该位置的相对光强。可以嵌套使用 `sin()^2 / ()^2` 等组合来模拟单缝衍射包络 × 多缝干涉的复合效果。
:::

## measure（必填）

测量头配置。

| type | 说明 |
|------|------|
| `None` | 不使用测量头 |
| `Circle` | 螺旋测微器（圆形旋钮） |
| `Square` | 游标卡尺 |

```json
"measure": {
  "type": "Circle",
  "options": {
    "initmm": 10,
    "offsetmm": 0
  }
}
```

## control（必填）

控制光具座上哪些元件可见、可拖拽。

| 字段 | 说明 |
|------|------|
| `showmm` | 在光具座上显示刻度的元件 id 列表 |
| `move` | 允许用户拖拽移动的元件 id 列表 |

```json
"control": {
  "showmm": [0, 4, 5],
  "move": [4, 5]
}
```

## setting（必填）

底部参数调节栏的控件列表。每个控件包含：

| 字段 | 类型 | 说明 |
|------|------|------|
| `name` | string | 控件名称，显示在控件上方 |
| `type` | string | 控件类型（见下表） |
| `des` | string | 悬浮提示文字（可选） |
| `target` | string[] | 控制的目标参数路径 |
| `options` | object | 控件特有配置 |

### 控件类型

| type | 说明 | target 示例 |
|------|------|-------------|
| `ButtonSlider` | 预设按钮 + 自定义滑块 | `["{4}.d"]` |
| `CircleSlider` | 旋钮微调 + 滑条粗调 | `["measure.offsetmm", "screen.offsetmm"]` |
| `TwoArrow` | 左右方向微调 | `["{2}.wave"]` |
| `ButtonSelect` | 离散选项按钮 | `["measure.type"]` |
| `FourSide` | 四向调节器（样式调节专用） | `["style.holder.bottomMargin", ...]` |

### target 路径语法

`target` 是一个字符串数组，定义控件操作时会修改哪些参数。数组中有几个路径，控件就会同时修改几个值（大多数控件只操作一个值，少数控件同时操作多个）。

路径使用以下三种语法：

#### 1. 引用元件参数：`{n}.param`

指向第 `n` 号元件（`lens` 数组中的下标）的 `option` 中的某个字段。花括号 `{}` 是元件引用的标记，`n` 为元件编号，`.param` 为该元件 `option` 中的字段名。

| 写法 | 含义 |
|------|------|
| `{4}.d` | 第 4 号元件的 `option.d`（如双缝间距） |
| `{3}.b` | 第 3 号元件的 `option.b`（如光栅缝宽） |
| `{2}.wave` | 第 2 号元件的 `option.wave`（如滤光片波长） |
| `{3}.phi` | 第 3 号元件的 `option.phi`（如偏振片角度） |
| `{1}.R_h` | 第 1 号元件的 `option.R_h`（如圆孔半径） |
| `{5}.plus` | 第 5 号元件的 `option.plus`（如强度加倍） |
| `{3}.N` | 第 3 号元件的 `option.N`（如光栅缝数） |

**示例**——杨氏双缝中调节双缝间距（参考 [内置实验](./builtin.md#杨氏双缝干涉)）：

```json
{
  "name": "双缝间距d",
  "type": "ButtonSlider",
  "target": ["{4}.d"],
  "options": { ... }
}
```

这里 `{4}` 指向 `lens` 数组中第 4 号元件（双缝），`.d` 表示修改其 `option.d` 字段（缝间距）。拖动滑块时，程序会直接修改这个值，观察屏上的图样会实时更新。

#### 2. 引用全局参数

不以 `{` 开头的路径指向顶层配置对象中的字段，使用 `.` 分隔层级：

| 写法 | 含义 |
|------|------|
| `light.filter` | 光源滤光片波长 |
| `light.type` | 光源类型（D65 / HG） |
| `measure.type` | 测量头类型（None / Circle / Square） |
| `measure.offsetmm` | 测量头偏移量 |
| `screen.offsetmm` | 观察屏偏移量 |
| `screen.type` | 观察屏类型 |

**示例 1**——同时切换滤光片波长和元件波长（参考 [杨氏双缝干涉](./builtin.md#杨氏双缝干涉)）：

```json
{
  "name": "滤光片",
  "type": "ButtonSlider",
  "target": ["light.filter", "{2}.wave"],
  "options": { ... }
}
```

这里 `target` 有**两个路径**：`light.filter` 修改全局光源的滤光片波长，`{2}.wave` 修改第 2 号元件（滤光片）的波长参数。一个控件同时修改两个值，保证光源和滤光片参数同步。

**示例 2**——同时切换测量模式和屏幕类型（参考 [夫琅禾费单缝衍射](./builtin.md#夫琅禾费单缝衍射)）：

```json
{
  "name": "测量模式",
  "type": "ButtonSelect",
  "target": ["measure.type", "screen.type"],
  "options": {
    "options": [
      { "name": "关", "values": ["None", "Board"] },
      { "name": "开", "values": ["Square", "FixedCircle"] }
    ]
  }
}
```

`ButtonSelect` 的 `options.options` 数组中，每一项的 `values` 与 `target` 一一对应：选「开」时，`measure.type` 设为 `"Square"`，`screen.type` 设为 `"FixedCircle"`。

#### 3. 引用样式参数：`style.xxx`

用于样式调节模式下的 FourSide 控件，指向 `StyleConfig` 中的字段：

| 写法 | 含义 |
|------|------|
| `style.holder.bottomMargin` | 光具座底边距 |
| `style.holder.lenScaleX` | 元件水平缩放 |
| `style.screen.FixedCircle.scaleX` | 圆形屏水平缩放 |
| `style.measure.Circle.mm2px` | 螺旋测微器 mm 转像素 |

#### 路径语法总结

| 语法 | 读/写 | 含义 |
|------|-------|------|
| `{n}.param` | 读（require）/ 写（target） | 第 n 号元件的 option 参数 |
| `[n]` | 只读（require） | 第 n 号元件的位置（mm），仅用于 screen 公式 |
| `light.xxx` | 读 / 写 | 光源全局参数 |
| `measure.xxx` | 读 / 写 | 测量头全局参数 |
| `screen.xxx` | 读 / 写 | 观察屏全局参数 |
| `style.xxx` | 读 / 写 | 样式调节参数 |

:::tip
`target` 路径的写法与 `screen.require` 中的引用语法一致。`require` 中用 `{n}.param` 读取元件参数供公式计算，`target` 中用同样的语法写入参数——一个读、一个写。`[n]` 位置引用是只读的，只能出现在 `require` 中。
:::