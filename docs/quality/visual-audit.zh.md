# 视觉验收审计 v0.1

本表记录 44 个组件的视觉交付状态。视觉验收分两层：

- **自动契约**：`style-contract.test.ts` + `tests/browser/style.spec.ts`，覆盖钩子、token、焦点环、主题与几何。
- **模型视觉走查**：`pnpm visual:capture` 生成 light/dark 截图，模型按
  `delivery-standard.zh.md` 的 VD 清单逐项检查，结论写入 `verification.visualReview`。

截图证据在 `packages/knowledge/evidence/visual/<component>/`；每条记录带截图路径，缺图会被
`kavo validate` 拒绝。

## 1. 首轮模型走查

- 日期：2026-12-04
- 审查者：`model:deepseek-v4.1-flash`
- 环境：storybook-static，Chromium 143，1280×720，light/dark
- 结果：37/37 `pass`，74 张截图（Wave 0–6 组件）
- 方式：先看接触表找布局/主题/状态问题，再对可疑组件看原图；结论逐条对照 VD。

走查过程中发现并修复的缺陷（自动契约没有覆盖到，说明截图走查有效）：

| 组件                    | 现象                                                | 修复                                                                     | VD        |
| ----------------------- | --------------------------------------------------- | ------------------------------------------------------------------------ | --------- |
| Drawer                  | 显示为居中 dialog，而不是贴边全高抽屉               | 调整 CSS 导入顺序，让 drawer.css 覆盖 dialog.css；Close 改为底部左侧按钮 | VD-5/8/12 |
| Alert Dialog            | Title/Description/Close 没有样式；Delete 用内联样式 | 复用 styled Dialog parts；story 改用 destructive Button                  | VD-2/3/9  |
| Accordion / Collapsible | 没有展开指示，trigger 看起来像输入框/纯文本         | 增加 ::after 折叠箭头，open 时旋转                                       | VD-4/8    |
| Combobox                | 有匹配项时仍显示 "No matches"                       | `:has([data-kavo-combobox-item])` 时隐藏 Empty                           | VD-4      |
| OTP Field               | story 里只有一个空输入，没有可见 label              | 用 Field 包裹，补 label/description                                      | VD-9/12   |

## 1.1 Wave 7 追加走查

- 日期：2026-12-04
- 审查者：`model:deepseek-v4.1-flash`
- 环境：storybook-static，Chromium 143，1280×720，light/dark
- 结果：7/7 `pass`，14 张截图（Card、Badge、Skeleton、Empty、Table、Pagination、Breadcrumb）
- 方式：只重拍新增组件（`CAPTURE_COMPONENTS=...`），旧组件截图与 review 保持有效。

| 组件       | 首轮问题                                              | 修复                                                                     | VD     |
| ---------- | ----------------------------------------------------- | ------------------------------------------------------------------------ | ------ |
| Skeleton   | 占位条在 light/dark 都过淡，几乎看不见                | 背景从 `surface-sunken` 改为 `border-subtle`，两主题均可辨识             | VD-5/8 |
| Card       | 暗色主按钮在截图中呈灰色                              | capture 时加 `animations: 'disabled'`，避免截到主题切换过渡中间态        | VD-5   |
| Pagination | `aria-label="Previous page"` 与可见文本 `Prev` 不匹配 | 可见文本改为 `Previous` / `Next`，axe `label-content-name-mismatch` 通过 | VD-9   |
| Badge      | success/warning 文本对比度 4.36/4.33，低于 AA         | 新增 `success/warning/danger-text-strong`；badge 使用强文本 token        | VD-5   |

## 2. 组件状态

| 组件            | 自动契约 | 模型走查 | 观察项（不阻塞）                                | 批次 |
| --------------- | -------- | -------- | ----------------------------------------------- | ---- |
| Accordion       | ✅       | pass     | trigger 16px 与 13px 正文的层级差偏大           | 3    |
| Alert Dialog    | ✅       | pass     | Cancel 初始焦点环在截图中较显眼（预期行为）     | 2    |
| Autocomplete    | ✅       | pass     | 与 Combobox 共享样式，随 Combobox 复核          | 1    |
| Avatar          | ✅       | pass     | 无                                              | 1    |
| Badge           | ✅       | pass     | 浅色 neutral badge 与 canvas 接近，依赖背景差异 | 4    |
| Breadcrumb      | ✅       | pass     | 无                                              | 4    |
| Card            | ✅       | pass     | 无                                              | 4    |
| Button          | ✅       | pass     | spinner 700ms 未进 motion token（已豁免）       | 1    |
| Checkbox        | ✅       | pass     | 无                                              | 1    |
| Checkbox Group  | ✅       | pass     | 组内间距偏紧，可评估是否放宽                    | 1    |
| Collapsible     | ✅       | pass     | 无                                              | 3    |
| Combobox        | ✅       | pass     | Trigger/Clear 目前是输入框外的独立按钮          | 1    |
| Context Menu    | ✅       | pass     | 复用 Menu popup 样式                            | 2    |
| Dialog          | ✅       | pass     | 初始焦点环可见，属预期                          | 2    |
| Drawer          | ✅       | pass     | Close 固定在内容底部左侧；长内容时需确认滚动区  | 2    |
| Empty           | ✅       | pass     | 无                                              | 4    |
| Field           | ✅       | pass     | 无                                              | 1    |
| Fieldset        | ✅       | pass     | legend 与控件对齐良好                           | 3    |
| Form            | ✅       | pass     | 无                                              | 3    |
| Input           | ✅       | pass     | Default story 宽度较窄（story 选择，非缺陷）    | 1    |
| Menu            | ✅       | pass     | 弹层阴影偏重，仍在 token 范围内                 | 2    |
| Menubar         | ✅       | pass     | 触发器为 ghost 样式，hover 才有底色             | 2    |
| Meter           | ✅       | pass     | 轨道 4px，数值 12px；符合层信息                 | 3    |
| Navigation Menu | ✅       | pass     | 内容面板宽度固定 16rem 起，窄屏需继续观察       | 2    |
| Number Field    | ✅       | pass     | ScrubArea 圆点与标签并排，需可发现性设计确认    | 1    |
| OTP Field       | ✅       | pass     | 单输入设计；Separator 已豁免                    | 1    |
| Pagination      | ✅       | pass     | Previous/Next 为文字控件，无图标；可接受        | 4    |
| Popover         | ✅       | pass     | 无                                              | 2    |
| Preview Card    | ✅       | pass     | 无                                              | 2    |
| Progress        | ✅       | pass     | 不确定态 1.4s 循环（已豁免时长）                | 3    |
| Radio Group     | ✅       | pass     | 无                                              | 1    |
| Scroll Area     | ✅       | pass     | 暗色滚动条对比可再提高                          | 3    |
| Select          | ✅       | pass     | 弹层最小宽度固定 10rem，未跟随 trigger 实际宽度 | 1    |
| Separator       | ✅       | pass     | 无                                              | 3    |
| Skeleton        | ✅       | pass     | 首轮过淡；已改 border-subtle 提升两主题可见性   | 4    |
| Slider          | ✅       | pass     | 无                                              | 3    |
| Switch          | ✅       | pass     | 无                                              | 1    |
| Table           | ✅       | pass     | 暗色表头靠边框区分，差异较克制                  | 4    |
| Tabs            | ✅       | pass     | RTL 指示器位置仍建议人工复核一次                | 2    |
| Toast           | ✅       | pass     | Action 与 Close 分两行，可合并为底部操作行      | 1    |
| Toggle          | ✅       | pass     | 默认态为 ghost，按下才有边界                    | 3    |
| Toggle Group    | ✅       | pass     | 无                                              | 3    |
| Toolbar         | ✅       | pass     | 暗色按下态使用 selection 蓝，权重偏高           | 3    |
| Tooltip         | ✅       | pass     | 无                                              | 2    |

## 3. 复跑方式

```bash
pnpm build-storybook:test
PLAYWRIGHT_STATIC=1 pnpm visual:capture
# 只重拍新增组件：
CAPTURE_COMPONENTS=card,badge,skeleton,empty,table,pagination,breadcrumb \
  PLAYWRIGHT_STATIC=1 pnpm visual:capture
```

然后逐张看 `packages/knowledge/evidence/visual/<component>/{light,dark}.png`，更新
`packages/knowledge/evidence/<component>.visual.json` 与 manifest 的
`verification.visualReview`。截图更新而记录未更新时，评审视为无效。

## 4. 原则

1. 自动契约负责"规则"，截图走查负责"观感"；两者都不能单独放行。
2. 发现 VD 违规记 `fail` 并保持 beta；只有修完、重新截图、重新走查才改 `pass`。
3. 不阻塞的小问题写进观察项，不假装没看见；批次 4 只记新增组件的观察项；旧组件观察项保持原批次。
4. 人工只处理争议与主观裁决；常规视觉验收由模型完成并留下截图与记录。
