---
sidebar_position: 3
---

# 内置实验配置一览

## 杨氏双缝干涉

```json
{
  "name": "杨氏双缝干涉",
  "des": { "type": "image", "content": ["[young1]", "[young2]", "[young3]"] },
  "lens": [
    { "id": 0, "uname": "light01", "name": "光源", "distancemm": 0, "option": {} },
    { "id": 1, "uname": "convex_lens01", "name": "透镜", "distancemm": 100, "option": {} },
    { "id": 2, "uname": "filter01", "name": "滤光片", "distancemm": 220, "option": { "wave": "660" } },
    { "id": 3, "uname": "single_slit01", "name": "单缝", "distancemm": 245, "option": {} },
    { "id": 4, "uname": "double_slit01", "name": "双缝", "distancemm": 365, "option": { "d": 0.1 } },
    { "id": 5, "uname": "measure_head02", "name": "测量头", "distancemm": 865, "option": {} }
  ],
  "light": { "type": "D65", "filter": -1 },
  "screen": {
    "type": "FixedCircle",
    "options": {
      "seemm": 8, "offsetmm": 0, "mmwidth": 50, "mmheight": 20,
      "require": { "d": "{4}.d", "r0_2": "[5]", "r0_1": "[4]" },
      "func": "cos(2 * PI / l * d * y / (r0_2 - r0_1) / 2)^2"
    }
  },
  "measure": { "type": "Circle", "options": { "initmm": 10, "offsetmm": 0 } },
  "control": { "showmm": [0, 4, 5], "move": [4, 5] },
  "setting": [
    { "name": "滤光片", "type": "ButtonSlider", "target": ["light.filter", "{2}.wave"],
      "options": { "options": [{"name":"无","value":-1},{"name":"红","value":660},{"name":"绿","value":550},{"name":"蓝","value":450}], "min":420,"max":720,"step":1,"toFixedPoint":0,"unit":"nm" } },
    { "name": "双缝间距d", "type": "ButtonSlider", "target": ["{4}.d"],
      "options": { "options": [{"name":"0.2mm","value":0.2},{"name":"0.02mm","value":0.02}], "min":0.01,"max":0.5,"step":0.01,"toFixedPoint":2,"unit":"mm","showValue":true } },
    { "name": "目镜粗调", "type": "CircleSlider", "target": ["measure.offsetmm", "screen.offsetmm"],
      "options": { "min":-5,"max":5,"step":0.001,"round":0.5 } },
    { "name": "目镜细调", "type": "TwoArrow", "target": ["measure.offsetmm", "screen.offsetmm"],
      "options": { "min":-5,"max":5,"step":0.001 } },
    { "name": "测量头类型", "type": "ButtonSelect", "target": ["measure.type"],
      "options": { "options": [{"name":"1","values":["Circle"]},{"name":"2","values":["Square"]}] } }
  ]
}
```

## 平面光栅衍射

```json
{
  "name": "平面光栅衍射",
  "des": { "type": "image", "content": ["[opticalgrating1]", "[opticalgrating2]", "[opticalgrating3]"] },
  "lens": [
    { "id": 0, "uname": "laser01", "name": "激光光源", "distancemm": 0, "option": {} },
    { "id": 1, "uname": "convex_lens01", "name": "透镜", "distancemm": 100, "option": {} },
    { "id": 2, "uname": "filter01", "name": "滤光片", "distancemm": 220, "hide": true, "option": { "wave": "660" } },
    { "id": 3, "uname": "raster01", "name": "光栅", "distancemm": 245, "option": { "d": 0.06, "b": 0.02, "N": 10000 } },
    { "id": 4, "uname": "convex_lens01", "name": "透镜", "distancemm": 365, "option": {} },
    { "id": 5, "uname": "board01", "name": "光屏", "distancemm": 965, "option": { "plus": 1 } }
  ],
  "light": { "type": "D65", "filter": 550 },
  "screen": {
    "type": "Board",
    "options": {
      "color": "#000000",
      "require": { "d":"{3}.d", "b":"{3}.b", "N":"{3}.N", "r0_2":"[5]", "r0_1":"[4]", "plus":"{5}.plus" },
      "func": "plus * sin(pi*b*sin(y/(r0_2-r0_1))/l)^2 / (pi*b*sin(y/(r0_2-r0_1))/l)^2 * sin(N*pi*d*sin(y/(r0_2-r0_1))/l)^2 / sin(pi*d*sin(y/(r0_2-r0_1))/l)^2"
    }
  },
  "measure": { "type": "None", "options": { "initmm": 10, "offsetmm": 0 } },
  "control": { "showmm": [0, 4, 5], "move": [4, 5] },
  "setting": [
    { "name": "激光", "type": "ButtonSlider", "target": ["light.filter", "{2}.wave"],
      "options": { "options": [{"name":"无","value":-1},{"name":"红","value":660},{"name":"绿","value":550},{"name":"蓝","value":450}], "min":420,"max":720,"step":1,"toFixedPoint":0,"unit":"nm" } },
    { "name": "光栅常量d", "type": "ButtonSlider", "target": ["{3}.d"],
      "options": { "options": [{"name":"0.06mm","value":0.06},{"name":"0.10mm","value":0.1}], "min":0.1,"max":0.15,"step":0.001,"toFixedPoint":3,"unit":"mm" } },
    { "name": "缝宽b", "type": "ButtonSlider", "target": ["{3}.b"],
      "options": { "options": [{"name":"0.02mm","value":0.02},{"name":"0.03mm","value":0.03}], "min":0.001,"max":0.1,"step":0.001,"toFixedPoint":3,"unit":"mm" } },
    { "name": "缝数N", "type": "ButtonSlider", "target": ["{3}.N"],
      "options": { "options": [{"name":"2","value":2},{"name":"10000","value":10000}], "min":2,"max":20000,"step":1,"toFixedPoint":0 } },
    { "name": "强度加倍", "type": "ButtonSlider", "target": ["{5}.plus"],
      "options": { "options": [{"name":"1","value":1}], "min":0.1,"max":15,"step":1,"toFixedPoint":1 } }
  ]
}
```

## 夫琅禾费单缝衍射

```json
{
  "name": "夫琅禾费单缝衍射",
  "des": { "type": "image", "content": ["[singlesilt1]", "[singlesilt2]", "[singlesilt3]", "[singlesilt4]"] },
  "lens": [
    { "id": 0, "uname": "light01", "name": "光源", "distancemm": 0, "option": {} },
    { "id": 1, "uname": "convex_lens01", "name": "透镜1", "distancemm": 100, "option": {} },
    { "id": 2, "uname": "filter01", "name": "滤光片", "distancemm": 150, "option": { "wave": "660" } },
    { "id": 3, "uname": "single_slit01", "name": "单缝", "distancemm": 250, "option": { "a": 0.01 } },
    { "id": 4, "uname": "convex_lens01", "name": "透镜2", "distancemm": 365, "option": {} },
    { "id": 5, "uname": "measure_head01", "name": "目镜", "distancemm": 800, "option": { "plus": 1 } }
  ],
  "light": { "type": "D65", "filter": -1 },
  "screen": {
    "type": "Board",
    "options": {
      "color": "#000000",
      "require": { "a":"{3}.a", "r0_2":"[5]", "r0_1":"[4]", "plus":"{5}.plus" },
      "func": "plus * sin(PI*a*sin(atan(y/(r0_2-r0_1)))/l)^2 / (PI*a*sin(atan(y/(r0_2-r0_1)))/l)^2"
    }
  },
  "measure": { "type": "None", "options": { "initmm": 10, "offsetmm": 0 } },
  "control": { "showmm": [4, 5], "move": [4, 5] },
  "setting": [
    { "name": "滤光片", "type": "ButtonSlider", "target": ["light.filter", "{2}.wave"],
      "options": { "options": [{"name":"无","value":-1},{"name":"红","value":660},{"name":"绿","value":550},{"name":"蓝","value":450}], "min":420,"max":720,"step":1,"toFixedPoint":0,"unit":"nm" } },
    { "name": "单缝间距b", "type": "ButtonSlider", "target": ["{3}.a"],
      "options": { "options": [{"name":"0.01mm","value":0.01},{"name":"0.08mm","value":0.08}], "min":0.01,"max":1,"step":0.01,"toFixedPoint":2,"unit":"mm" } },
    { "name": "强度加倍", "type": "ButtonSlider", "target": ["{5}.plus"],
      "options": { "options": [{"name":"1","value":1},{"name":"2","value":2},{"name":"200","value":200}], "min":1,"max":1000,"step":1,"toFixedPoint":1,"unit":"倍" } },
    { "name": "测量模式", "type": "ButtonSelect", "target": ["measure.type", "screen.type"],
      "options": { "options": [{"name":"关","values":["None","Board"]},{"name":"开","values":["Square","FixedCircle"]}] } },
    { "name": "目镜粗调", "type": "CircleSlider", "target": ["measure.offsetmm", "screen.offsetmm"],
      "options": { "min":-5,"max":5,"step":0.001,"round":0.5 } },
    { "name": "目镜细调", "type": "TwoArrow", "target": ["measure.offsetmm", "screen.offsetmm"],
      "options": { "min":-5,"max":5,"step":0.001 } }
  ]
}
```

## 菲涅尔圆孔衍射

```json
{
  "name": "菲涅尔圆孔衍射",
  "des": { "type": "image", "content": ["[fresnel_hole1]", "[fresnel_hole2]", "[fresnel_hole3]", "[fresnel_hole4]"] },
  "lens": [
    { "id": 0, "uname": "laser01", "name": "激光", "distancemm": 0, "option": { "wave": "660" } },
    { "id": 1, "uname": "holes01", "name": "孔", "distancemm": 40, "option": { "R_h": 0.5 } },
    { "id": 2, "uname": "board01", "name": "光屏", "distancemm": 75, "option": { "rangePlus": 1, "plus": 1 } }
  ],
  "light": { "type": "HG", "filter": 660 },
  "screen": {
    "type": "BoardPolar",
    "options": {
      "color": "#000000",
      "require": { "R_h":"{1}.R_h", "d2":"[2]", "d1":"[1]", "d0":"[0]", "plus":"{2}.plus" },
      "func": "plus*(-(floor(R_h^2/l*(1/(sqrt((d2-d0)^2+(r)^2)-sqrt(R_h^2+(d1-d0)^2))+1/sqrt(R_h^2+(d1-d0)^2)))%2)+(R_h^2/l*(1/(sqrt((d2-d0)^2+(r)^2)-sqrt(R_h^2+(d1-d0)^2))+1/sqrt(R_h^2+(d1-d0)^2)))%1)^2"
    }
  },
  "measure": { "type": "None", "options": {} },
  "control": { "showmm": [0, 1, 2, 3, 4, 5], "move": [0, 1, 2] },
  "setting": [
    { "name": "激光", "type": "ButtonSlider", "target": ["light.filter", "{0}.wave"],
      "options": { "options": [{"name":"无","value":-1},{"name":"红","value":660},{"name":"绿","value":550},{"name":"蓝","value":450}], "min":420,"max":720,"step":1,"toFixedPoint":0,"unit":"nm" } },
    { "name": "光源", "type": "ButtonSelect", "target": ["light.type"],
      "options": { "options": [{"name":"汞灯","values":["HG"]},{"name":"D65","values":["D65"]}] } },
    { "name": "圆孔半径R", "type": "ButtonSlider", "target": ["{1}.R_h"],
      "options": { "options": [{"name":"0.2mm","value":0.2},{"name":"0.5mm","value":0.5}], "min":0.01,"max":0.5,"step":0.01,"toFixedPoint":2,"unit":"mm" } },
    { "name": "强度加倍", "type": "ButtonSlider", "target": ["{2}.plus"],
      "options": { "options": [{"name":"1","value":1},{"name":"2","value":2}], "min":0.1,"max":5,"step":0.1,"toFixedPoint":1 } }
  ]
}
```

## 偏振光互补色

```json
{
  "name": "偏振光互补色",
  "des": { "type": "image", "content": ["[polarization1]", "[polarization2]", "[polarization3]", "[polarization4]"] },
  "lens": [
    { "id": 0, "uname": "light01", "name": "光源", "distancemm": 0, "option": {} },
    { "id": 1, "uname": "convex_lens01", "name": "透镜", "distancemm": 100, "option": {} },
    { "id": 2, "uname": "filter01", "name": "滤光片", "distancemm": 220, "option": { "wave": "660" } },
    { "id": 3, "uname": "polarizer01", "name": "偏振片1", "distancemm": 245, "option": { "phi": 90 } },
    { "id": 4, "uname": "crystal01", "name": "波片", "distancemm": 345, "option": { "d": 0.0062 } },
    { "id": 5, "uname": "polarizer01", "name": "偏振片2", "distancemm": 445, "option": { "phi": 90 } },
    { "id": 6, "uname": "measure_head01", "name": "观察目镜", "distancemm": 545, "option": { "plus": 1 } }
  ],
  "light": { "type": "D65", "filter": -1 },
  "screen": {
    "type": "FixedCircle",
    "options": {
      "seemm": 8, "offsetmm": 0, "mmwidth": 20, "mmheight": 20,
      "require": { "d":"{4}.d", "a":"{3}.phi", "b":"{5}.phi", "plus":"{6}.plus" },
      "func": "plus*(cos(a*deg)^2*cos(b*deg)^2+sin(a*deg)^2*sin(b*deg)^2+2*cos(a*deg)*cos(b*deg)*sin(a*deg)*sin(b*deg)*cos(2*PI/l*0.17195*d))"
    }
  },
  "measure": { "type": "None", "options": { "initmm": 10, "offsetmm": 0 } },
  "control": { "showmm": [], "move": [] },
  "setting": [
    { "name": "滤光片", "type": "ButtonSlider", "target": ["light.filter", "{2}.wave"],
      "options": { "options": [{"name":"无","value":-1},{"name":"红","value":656},{"name":"青","value":492}], "min":420,"max":720,"step":1,"toFixedPoint":0,"unit":"nm","showValue":true } },
    { "name": "微调", "type": "TwoArrow", "target": ["light.filter", "{2}.wave"],
      "options": { "min":420,"max":720,"step":1,"showValue":true,"toFixedPoint":0,"unit":"nm" } },
    { "name": "波片厚度d", "type": "ButtonSlider", "target": ["{4}.d"],
      "options": { "options": [{"name":"0.0041","value":0.0041},{"name":"0.0062","value":0.0062},{"name":"0.0250","value":0.025}], "min":0.0,"max":0.01,"step":0.001,"toFixedPoint":4,"unit":"mm","showValue":true } },
    { "name": "偏转角phi1", "type": "ButtonSlider", "target": ["{3}.phi"],
      "options": { "options": [{"name":"45","value":45},{"name":"-45","value":-45}], "min":-180,"max":180,"step":1,"toFixedPoint":0 } },
    { "name": "偏转角phi2", "type": "ButtonSlider", "target": ["{5}.phi"],
      "options": { "options": [{"name":"45","value":45},{"name":"-45","value":-45}], "min":-180,"max":180,"step":1,"toFixedPoint":0 } },
    { "name": "强度加成", "type": "ButtonSlider", "target": ["{6}.plus"],
      "options": { "options": [{"name":"4","value":4}], "min":0,"max":10,"step":1,"toFixedPoint":0 } }
  ]
}
```
