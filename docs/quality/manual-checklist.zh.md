# 人工无障碍走查清单

本清单用于 beta → stable 的人工验证。自动化（axe、ARIA snapshot、Playwright 键盘测试）不能替代真实辅助技术体验。

## 环境

- macOS + Safari（最新稳定版）。
- VoiceOver（`Command + F5`）。
- 200% 与 400% 浏览器缩放。
- 系统 Increase Contrast / 强制色彩（如可用）。
- 减少动效（系统设置 → 辅助功能 → 显示 → 减少动态效果）。

## 1. 键盘-only

- [ ] 从页面顶部按 Tab，能到达所有交互元素。
- [ ] 焦点环清晰可见，且在 light/dark 下都有足够对比度。
- [ ] 没有键盘陷阱（Dialog 内除外，且 Escape 可退出）。
- [ ] Enter/Space 激活按钮。
- [ ] Tabs：方向键移动、Home/End、manual 模式 Enter/Space、disabled 跳过。
- [ ] Dialog：打开焦点进入；Tab/Shift+Tab 循环；Escape 关闭；关闭后焦点回到触发元素。
- [ ] 嵌套 Dialog：Escape 只关闭顶层；父 Dialog 仍在。

## 2. VoiceOver + Safari

- [ ] 按钮播报名称、角色、状态（disabled/loading）。
- [ ] Field/Input 播报 label、description、error、required/invalid。
- [ ] 错误出现时被播报（role=alert），且不重复轰炸。
- [ ] Tabs 播报 tablist、tab、selected 状态；切换 panel 后能读到 panel 内容。
- [ ] Dialog 打开时播报 dialog/alertdialog、名称、描述；背景内容不可达。
- [ ] Dialog 关闭后焦点回到触发元素，VoiceOver 光标位置合理。
- [ ] 图标按钮有 aria-label；装饰图标不被播报。

## 3. 缩放与重排

- [ ] 200% 缩放：内容不重叠、不截断。
- [ ] 400% 缩放 / 320px 宽度：无横向滚动（表格/代码块除外）。
- [ ] Dialog 在小屏下宽度受限，footer 按钮可操作。

## 4. 强制色彩与减少动效

- [ ] 强制色彩下边框、焦点、禁用状态仍可区分。
- [ ] 减少动效下 Dialog 打开/关闭不依赖动画，功能正常。
- [ ] 没有仅靠颜色传达的状态。

## 5. RTL（如适用）

- [ ] Tabs 水平方向键符合视觉方向。
- [ ] 间距、边框、图标方向正确。
- [ ] Dialog footer 按钮顺序合理。

## 6. 证据记录

将结果写入 `packages/knowledge/evidence/<component>.manual.json`，并在 manifest 的 `verification.a11y.manual` 中引用/复制：

```json
{
  "component": "dialog",
  "version": "0.1.0",
  "date": "2026-12-01",
  "reviewer": "Liting",
  "environment": "macOS 26, Safari 26, VoiceOver",
  "result": "pass",
  "notes": "Focus enters title, Escape closes, focus returns to trigger, background not reachable.",
  "issues": []
}
```

规则：

- `result: "pass"` 才能作为 stable 证据。
- 有未解决问题时写 `fail` 并在 `issues` 中列出；组件保持 beta。
- 每条证据记录日期、环境、审查人；没有记录等于没有验证。
