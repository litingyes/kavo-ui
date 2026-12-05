# 组件交付标准与质量验收 v0.1

本标准回答两个问题：**一个组件做到什么程度才算交付？** **凭什么说它样式正确？**

标准编号（VD/SD）会被测试、manifest 和评审记录直接引用。引用编号时不要改写含义；需要调整就先改本文件。

## 1. 等级与门槛

| 等级         | 必须满足                                                                         | 证据                                                            |
| ------------ | -------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| Experimental | schema 合法；source/guide/story 存在；story 渲染无 console error                 | `kavo validate`、`tests/browser/style.spec.ts` 的 console sweep |
| Beta         | Experimental + 自动视觉契约全绿（VD-1–VD-10）+ `verification.visual: true`       | `pnpm test`、`pnpm test:browser`、`kavo validate`               |
| Stable       | Beta + 模型视觉走查 `pass`（`verification.visualReview`）+ 人工 VoiceOver `pass` | `packages/knowledge/evidence/`                                  |

当前 44 个组件全部为 beta；5 个 pattern 为 experimental；没有组件标记 stable。

## 2. 视觉交付标准（VD）

| 编号  | 规则                                                                                            | 自动化                                                  | 走查                     |
| ----- | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------- | ------------------------ |
| VD-1  | 每个 anatomy 部件（含可选部件）至少在一个 story 中演示                                          | `kavo validate` → `story.part-missing`                  | 复核部件是否只是"摆上去" |
| VD-2  | CSS 钩子只能选 contract 输出的 `data-kavo-*` 或 styled 层输出的 `kavo-*` 类；不得假设不存在的类 | `style-contract.test.ts` → 双向类名/属性一致            | 评审 CSS diff            |
| VD-3  | 颜色、圆角、阴影、时长、控件高度只用 token；例外必须进 waiver                                   | `style-contract.test.ts` → 原始颜色/时长/形状/几何      | 评审 waiver 理由         |
| VD-4  | manifest `states` 的每个外观、交互状态至少有一个 story 或 story 参数组合                        | 评审清单                                                | 是                       |
| VD-5  | light/dark 结构一致；浮层背景随主题变化；暗色下不出现发白的原生控件                             | `tests/browser/style.spec.ts` → 主题表面 + 原生控件隐藏 | 截图 light/dark          |
| VD-6  | 每个可交互部件键盘焦点可见：≥2px ring、有 offset、两种主题都可见                                | `tests/browser/style.spec.ts` → focus ring              | 键盘走查（人工）         |
| VD-7  | 自绘控件必须视觉隐藏原生控件（`opacity:0` + 绝对定位），但保留在无障碍树                        | `tests/browser/style.spec.ts` → native inputs           | 屏幕阅读器抽查（人工）   |
| VD-8  | 几何：控件高度 28/36/40，圆角 8/12/16；嵌套圆角 = 外圆角 − padding                              | 样式契约 + computed-style 检查                          | 截图                     |
| VD-9  | 排版：label 13px/500、body 14px/1.4、metadata 12px、dialog title 18px/600                       | computed-style 检查                                     | 截图                     |
| VD-10 | 4px 间距；无魔法数字；`prefers-reduced-motion`、`forced-colors`、320px reflow 不回归            | 样式契约 + 现有 adapt 测试                              | 320px / 缩放走查（人工） |
| VD-11 | story fixture 确定性：不依赖网络、不用 1×1 占位图、无破图（有意验证 fallback 的除外，需登记）   | console sweep + `consoleErrorAllowlist`                 | 评审                     |
| VD-12 | 每个 story 有可访问名称与正确 `layout`；overlay 不因 centered 被裁切                            | axe / ARIA snapshot                                     | 截图                     |

## 3. Story 交付规则（SD）

- **SD-1**：一个 story 表达一个状态；命名与 manifest `states` 对齐。
- **SD-2**：复合组件的每个公开 part 至少出现一次（VD-1 的可读版）。
- **SD-3**：fixture 放在组件目录（如 `avatar.fixture.ts`），可复用、无网络。
- **SD-4**：overlay 组件必须有一个 `defaultOpen` 的打开态 story。
- **SD-5**：禁止用 `style={{}}` 覆盖组件视觉来"看起来对"；只允许用于布局容器。
- **SD-6**：story 里出现未样式化的 hook 视为缺陷；不要用装饰性文案遮住它。

## 4. 自动验收层

### 4.1 静态样式契约

`packages/react/src/styles/style-contract.test.ts`（`pnpm test`）：

| 检查 | 内容                                                           |
| ---- | -------------------------------------------------------------- |
| A1   | CSS 里的 `.kavo-*` 必须被源码输出；源码输出的类必须被 CSS 选中 |
| A2   | CSS 里的 `[data-kavo-*]` 必须来自 contract                     |
| A3   | CSS 使用的 `var(--kavo-*)` 必须来自 token 源或组件运行时变量   |
| A4   | 禁止原始颜色；A5 禁止原始时长；A6 形状/字体必须来自 token      |
| A7   | 控件几何必须使用 `--kavo-control-height-*`                     |
| A8   | `index.css` 必须恰好导入每个样式文件一次                       |

豁免写在 `packages/react/src/styles/style-waivers.ts`，每条必须有 reason。

### 4.2 浏览器视觉契约

`tests/browser/style.spec.ts`（`pnpm test:browser`，Chromium/Firefox/WebKit/mobile-webkit）：

- 44 个组件 × light/dark：根部件可见 + 组件专属的几何/排版 token 断言。
- 原生 checkbox/radio/switch 输入必须 `opacity:0` 且 `position:absolute`。
- 键盘焦点环：button/checkbox/radio/switch/input/select/tabs。
- 浮层表面：light 与 dark 背景必须不同且非透明。
- 每个组件 manifest 必须在契约表里有条目；契约引用的 story 必须存在。
- 全部 story 的 console error 扫描（Chromium，允许登记过的 fixture 错误）。

token 期望值通过探针元素在同页解析，不硬编码 `oklch` 字符串。

### 4.3 像素基线（本地）

```bash
VISUAL=1 pnpm test:browser -- tests/browser/visual.spec.ts
```

- 仅 Chromium；44 个组件 × light/dark。
- 基线写入 `tests/browser/__screenshots__/`，该目录已 gitignore。
- 进 CI 的是 computed-style 契约，不是像素快照；跨平台渲染差异不阻塞合并。

## 5. 模型视觉走查（截图）

视觉走查由模型基于 Storybook 截图完成；人工只在结论有争议、或需要主观裁决时介入。
走查不是"看一眼"：每张截图按 VD 清单逐项判断，结论写回 manifest。

### 5.1 生成截图

```bash
pnpm build-storybook:test
PLAYWRIGHT_STATIC=1 pnpm visual:capture
```

- 44 个组件 × light/dark，1280×720，Chromium；story 来自 `tests/browser/style-contract.ts`。
- 输出到 `packages/knowledge/evidence/visual/<component>/<theme>.png`；截图随记录一起提交。
- 只重拍新组件时用 `CAPTURE_COMPONENTS=card,table`，避免覆盖旧截图而让既有 review 失效。
- 只有 `CAPTURE=1` 时 `capture.spec.ts` 才运行，常规 `pnpm test:browser` 会跳过。

### 5.2 走查清单

1. **结构**：该有的部件都在；没有原生控件露出、重复卡片或断掉的边框。
2. **对齐**：trigger 与 popup、label 与 control、按钮组与容器边缘对齐。
3. **间距**：4px 网格；popup 内边距与列表行高一致；没有贴边内容。
4. **排版**：label 13px/500、body 14px、metadata 12px、dialog title 18px/600；数字用 tabular。
5. **主题**：light/dark 结构一致；浮层、选中态、禁用态在两种主题都清晰。
6. **状态**：默认/打开/选中/禁用/错误；不出现"有选项却显示空态"这类状态错位。
7. **几何**：控件高度 28/36/40；圆角 8/12/16；浮层阴影克制。
8. **可发现性**：accordion/collapsible 有展开指示；toggle 按下态可辨。
9. **响应式**：320px 不溢出；overlay 不被裁切。
10. **无障碍视觉**：焦点环可见；原生控件没有露出来。

违反任一条记 `fail`，在 `issues` 里写"组件 + 现象 + 期望"；不构成 VD 违规但值得改进的写进
`notes`，不阻塞。

### 5.3 记录

写入 `packages/knowledge/evidence/<id>.visual.json`，并镜像到 manifest 的
`verification.visualReview`：

```json
{
  "date": "2026-12-04",
  "environment": "storybook-static, Chromium 143, 1280x720",
  "reviewer": "model:deepseek-v4.1-flash",
  "result": "pass",
  "themes": ["light", "dark"],
  "screenshots": [
    "packages/knowledge/evidence/visual/checkbox/light.png",
    "packages/knowledge/evidence/visual/checkbox/dark.png"
  ],
  "notes": "结构、间距、排版、主题、禁用态均符合 VD；无阻塞项。",
  "issues": []
}
```

规则：

- `reviewer` 以 `model:` 开头表示模型走查；人工复核写 `human:`。
- `pass` 表示没有 VD 违规；`fail` 必须在 `issues` 中逐条列出，组件保持 beta。
- `screenshots` 路径必须存在；`kavo validate` 会检查。
- 截图重新生成后旧记录要重新走查，不允许"记录还在、图已换"。

## 6. 豁免与例外

只有三个入口，且都必须写理由：

| 入口       | 位置                                                        | 用途                             |
| ---------- | ----------------------------------------------------------- | -------------------------------- |
| 样式豁免   | `packages/react/src/styles/style-waivers.ts`                | 合法的别名 hook、非设计用字面量  |
| 部件豁免   | manifest `verification.partWaivers`                         | 自动渲染或设计上无独立落点的部件 |
| 控制台豁免 | `tests/browser/style-contract.ts` → `consoleErrorAllowlist` | 有意制造加载失败的 fixture       |

新增豁免会在评审中被质疑；能修就修，不要用豁免让门禁变绿。

## 7. 提交前自检

```bash
pnpm typecheck
pnpm check
pnpm test
pnpm build-storybook:test && pnpm test:browser
pnpm kavo validate --trace
pnpm kavo parity
```

视觉改动额外跑：

```bash
pnpm build-storybook:test
PLAYWRIGHT_STATIC=1 pnpm visual:capture
VISUAL=1 pnpm test:browser -- tests/browser/visual.spec.ts
```

## 8. 不覆盖的部分

- 像素级设计还原（没有 Figma 真值源）。
- 动画中间态、滚动惯性、真实移动端手势。
- 屏幕阅读器发音与朗读顺序（由人工 VoiceOver 覆盖）。
- 真实设备手势、触控惯性；模型只能看静态截图。
- 第三方宿主样式污染（除 Storybook 预览外）。
