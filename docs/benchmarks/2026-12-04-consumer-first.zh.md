# Wave 8 — Consumer First 实测报告

- 日期：2026-12-04
- 状态：完成（8 次运行 + 8 次盲评）
- 设计记录：[`docs/superpowers/specs/2026-12-04-consumer-first-design.zh.md`](../superpowers/specs/2026-12-04-consumer-first-design.zh.md)
- 计划：[`docs/superpowers/plans/2026-12-04-consumer-first.zh.md`](../superpowers/plans/2026-12-04-consumer-first.zh.md)
- 原始结果：`docs/benchmarks/results/*.json`

## 1. 结论

1. **打包与消费路径成立。** 6 个包可打包、可校验、可从 tarball 安装；`examples/console` 在
   React 19 与 18.3 下都能 typecheck、构建、SSR；消费端 CLI 的 `list / inspect / search / parity`
   可用，`validate` 明确了“仅仓库”边界。
2. **8 个任务全部完成。** 4 个任务 × 2 条件（knowledge / package）的 8 次运行都通过隐藏验收、
   typecheck 和生产构建；没有出现“只有知识条件才能做出来”的任务。
3. **差异在质量，不在完成率。** 盲评总分：knowledge 4.25 / package 3.75；compositionFit
   4.5 / 3.25；clarity 4.5 / 3.75。knowledge 条件在 3/4 个任务里用更少的新增行完成任务
   （648 vs 672，含测试）。
4. **真正的阻塞是产品级组合缺陷，不是知识缺失。** Select 在模态 Dialog 内不可用、
   `Field.Root required` 污染 label、`Form` 不关原生校验、AlertDialog 缺布局部件、
   Select 不接 Field、知识包不发布 guide/示例。这些缺陷在两个条件里都被反复遇到。
5. **下一步优先级：先修消费端 P0 摩擦，再发布 v0.2；stable 作为并行人工线；新增 pattern 与
   MCP 排在其后。**

## 2. 方法

- 起点：`examples/console`（Members + Settings），只从 `.artifacts/pack` 的 tarball 安装。
- 条件：
  - `knowledge`：`KAVO_SKILL.md` + 已安装 CLI（`pnpm exec kavo`）+ 示例 README。
  - `package`：示例 README + 安装包里的 TypeScript 类型；无 skill、无 CLI、无组件指南。
- 任务：T1 角色过滤、T2 批量停用、T3 资料校验、T4 邀请成员。任务文本与验收契约完全相同。
- 每次运行：独立目录、单轮子 agent、不追加提示；结束后自动评估隐藏验收 + typecheck + build，
  并生成 diff。另派盲评 agent 只看 diff、验收结果与任务契约，不知道条件。
- 评估维度：componentReuse、compositionFit、consistency、accessibility、clarity，各 1–5。

## 3. 结果

| run          | 验收 | typecheck | build | 新增行 | 盲评总分 | reuse | composition | consistency | a11y | clarity |
| ------------ | ---- | --------- | ----- | ------ | -------- | ----- | ----------- | ----------- | ---- | ------- |
| t1-knowledge | ✅   | ✅        | ✅    | 99     | 5        | 5     | 5           | 5           | 4    | 5       |
| t1-package   | ✅   | ✅        | ✅    | 122    | 4        | 5     | 5           | 5           | 5    | 4       |
| t2-knowledge | ✅   | ✅        | ✅    | 244    | 4        | 5     | 5           | 5           | 4    | 4       |
| t2-package   | ✅   | ✅        | ✅    | 256    | 4        | 5     | 3           | 4           | 4    | 4       |
| t3-knowledge | ✅   | ✅        | ✅    | 42     | 5        | 5     | 5           | 5           | 4    | 5       |
| t3-package   | ✅   | ✅        | ✅    | 79     | 3        | 5     | 2           | 4           | 3    | 3       |
| t4-knowledge | ✅   | ✅        | ✅    | 263    | 3        | 5     | 3           | 4           | 3    | 4       |
| t4-package   | ✅   | ✅        | ✅    | 215    | 4        | 4     | 3           | 3           | 4    | 4       |

均值：

| 条件      | 验收 | 新增行 | 总分 | composition | clarity |
| --------- | ---- | ------ | ---- | ----------- | ------- |
| knowledge | 4/4  | 162    | 4.25 | 4.5         | 4.5     |
| package   | 4/4  | 168    | 3.75 | 3.25        | 3.75    |

信号：8 次运行的 diff 中 `handRolledControls = 0`、`rawColors = 0`、`inlineStyles = 0`、
`rawPx = 0`。`kavoImports` 只在 t4-knowledge 为 2，其余为 0——多数改动是往已有 import 块里加符号，
这个指标区分度不足，报告不以它作结论。

## 4. 任务解读

- **T1（角色过滤）**：knowledge 5 / package 4。两者都用了 Select；knowledge 版把 Select 放进
  Field 并组合 Empty，得分更高；package 版用 `placeholder` 冒充当前值，且 label 与 aria-label
  重复。
- **T2（批量停用）**：4 / 4。knowledge 版更贴 Data Table pattern（CheckboxGroup 思路、
  Table.Row selected、AlertDialog 完整 anatomy）；package 版手写 select-all 逻辑、没有
  Table.Row selected，总分被 composition 拉低（3）。
- **T3（资料校验）**：5 / 3。knowledge 版走 `Field.Root validate + Field.Error`；
  package 版绕过 Field，手写 FormData 校验再灌进 Form 的 server-error 通道，焦点没有落到第一个
  错误控件。这是知识条件最明确的胜利。
- **T4（邀请成员）**：3 / 4。knowledge 版组合更接近系统（Dialog.Trigger、Field 校验、Select），
  但为了绕开 Select-in-Dialog 的产品缺陷，把 listbox portal 进 `Dialog.Content`；真实浏览器里
  listbox 被 transform/overflow 裁掉（见 §5.1），盲评因此扣分。package 版用
  `closeOnOutsidePress={false}`，验收通过，但键盘与层行为仍有隐患。

## 5. 产品摩擦清单

按“是否阻塞真实消费”排序。每条都至少有一个运行可复现。

### P0 — 阻塞真实使用

**5.1 Select 在模态 Dialog 内不可用。**

- 默认行为：Select 不注册 layer；点击 option 被 Dialog 当成 outside press，弹窗被关掉；
  Dialog 的焦点守卫会把焦点从 listbox 拉走；Escape 关掉整个 Dialog 而不是 listbox。
- 社区式绕法 `Select.Portal container={Dialog.Content}` 也不行：`Dialog.Content` 有 transform
  和 `overflow: auto`，fixed 定位的 listbox 相对它偏移并被裁切。我用 Playwright 复验：listbox
  top 721px（content top 207、height 386），中心点 `elementFromPoint` 返回
  `DIV.kavo-dialog-backdrop`。
- 证据：t4-knowledge、t4-package。

**5.2 `Field.Root required` 把 `*` 写进 label 文本。**

- `Field.Label` 里追加的 required 星号虽 `aria-hidden`，但 Testing Library 的 label 文本变成
  `Name*`，精确 `getByLabelText('Name')` 失败；多数 agent 因此不敢用 `required`。
- 证据：t3-knowledge、t3-package、t4-knowledge、t4-package。

**5.3 `Form` 不关闭原生约束校验。**

- `type="email"` 或 `required` 会让浏览器在 submit 事件前拦截，Kavo 的 `validate` 与
  `Field.Error` 永远不会出现；agent 必须自己加 `noValidate`。两个条件都撞到。
- 证据：t3-knowledge、t3-package、t4-knowledge、t4-package。

**5.4 AlertDialog 缺 `Header` / `Footer` / `size`。**

- 只有 `Root/Portal/Backdrop/Content/Title/Description/Close`；agent 只能把
  `Dialog.Header/Footer` 混进 `AlertDialog.Content`，`size` 被类型拒绝。样式钩子
  `.kavo-alert-dialog-content .kavo-dialog-footer` 说明这是“预期用法”，但没有文档化。
- 证据：t2-knowledge、t2-package。

### P1 — 明显增加困惑与代码量

**5.5 `Select.Trigger` 不接 Field context。**

- `Switch.Root` 会取 `field.ids.controlId`，Select 不会；`Field.Root + Field.Label` 包 Select
  会留下指向不存在 id 的 `<label>`，combobox 无名。agent 只能手写 `controlId`/`id` 或
  `aria-label`。
- 证据：t1-knowledge、t1-package。

**5.6 Select 关闭后不把焦点还给 trigger。**

- 内部 focus scope 在 Popup 卸载前激活，保存不到目标；agent 手写 `onValueChange` 聚焦。
- 证据：t4-knowledge。

**5.7 Dialog 关闭是异步的（presence/动画帧）。**

- 关闭后 `role="dialog"` 还会在 DOM 里保留一帧；验收与既有测试需要 `waitFor`。没有文档说明。
- 证据：t2-knowledge、t4-knowledge，以及基准验收的第一次失败。

**5.8 `FormValues` / `FormErrors` 不是公开类型。**

- `@kavo-ui/react` 没有导出它们；agent 从 `FormRootProps['onFormSubmit']` 反推。
- 证据：t4-knowledge。

### P2 — 知识/文档层

**5.9 guide 与示例没有随知识包发布。**

- `kavo inspect` 有 intent/API/behavior，但没有 guide 或组合示例；`guide.mdx` 不在 tarball。
  agent 读 `dist` 类型与 bundle 反推 anatomy（T1 package 明确记录了这一点）。
- 证据：t1-knowledge、t1-package、t4-package。

**5.10 知识条目之间会互相矛盾。**

- Data Table pattern 写“selection survives paging and filtering”，本轮 T2 契约要求“只选当前页”；
  knowledge agent 明确指出了冲突，最后按任务契约做。pattern 需要写清适用条件与可覆盖项。
- 证据：t2-knowledge。

**5.11 Skill 的组件索引不完整。**

- `alert-dialog` 不在 SKILL.md 的索引表里，但 `kavo list` 有；agent 只能靠 CLI 发现。
- 证据：t2-knowledge。

**5.12 Toast 文案模板的英文单复数。**

- 契约里的 `<count> members deactivated` 让单条选择显示 “1 members”。这是基准文案问题，
  不是产品缺陷；下一轮验收应改用 `members`/`member` 或中性文案。

## 6. Wave 9 候选排序

| 候选                                                                                        | 证据强度                                                 | 影响                                         | 成本                    | 排序          |
| ------------------------------------------------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------- | ----------------------- | ------------- |
| 修 P0/P1 组合缺陷 + 把 guide/示例随知识包发布                                               | 高（4 个任务反复撞到，且有真实浏览器复验）               | 高：决定 Select/Dialog/Form 能否真正用于业务 | 中                      | **1**         |
| 发布 v0.2（npm org、changesets、去 private、publishConfig、per-package README、发布后冒烟） | 中高：打包/安装已证明，发布步骤未做                      | 高：外部可用性的最后一道门                   | 中，需人工              | **2**         |
| Stable 核心组件（人工 VoiceOver/Safari 证据）                                               | 中：自动化已齐，人工证据为 0                             | 中高：可信度叙事                             | 人工时间；可与 1/2 并行 | **3（并行）** |
| 页面 pattern / recipe（Settings、CRUD、Onboarding、Command palette、DatePicker）            | 中：agent 能组合，但缺 recipe；Data Table pattern 需修正 | 中：扩页面能力                               | 高                      | 4             |
| MCP、`kavo init`、项目级 validate、registry                                                 | 低：CLI 在消费端可用，但项目级 validate 仍无定义         | 中：Agent 接口差异化                         | 高                      | 5             |

理由：

- **先修产品缺陷再发布**：发布后这些缺陷会以真实用户为代价暴露；P0 里 Select-in-Dialog 和
  Form 原生校验是“用了就坏”的级别。修完再做 v0.2，发布本身就是一次消费回归。
- **Stable 并行**：人工 VoiceOver 不依赖代码波次，但需要你本人；先选 8–10 个核心组件，
  避免 44 个全做一遍后 API 返工。
- **Pattern 后排**：本轮证明 agent 能组合现有组件；缺的是 Select+Field、Dialog+Form、
  Table selection 这类 recipe，而不是更多组件。先把 recipe 沉淀进 knowledge，再决定
  Settings/CRUD 是否值得新增组件。
- **MCP 最后**：CLI 的 `list/inspect/search/parity` 已被 agent 实际使用；MCP 要暴露的是同一批
  操作。等项目级 validate 与发布路径确定，MCP 才有意义。

## 7. 对命题的判断

- **“Agent 能可靠组合”**：在 4 个受控任务上成立；8/8 通过验收，0 个手写原生控件、0 个原始颜色。
- **“知识让产出更好”**：方向上成立（4.25 vs 3.75，composition 4.5 vs 3.25），但 N=4，
  且 T4 的反例说明产品缺陷会抵消知识优势；不能宣称统计显著。
- **“可消费”**：打包、安装、SSR、CLI、浏览器 a11y/320px 均已证明；npm 发布仍未做。
- **“stable”**：本轮没有推进，人工证据仍是 0。

## 8. 限制

- 运行目录在仓库内（`.artifacts/bench`），package-only 条件的 agent 理论上可读仓库文档；brief
  禁止、评审看 diff，但不是硬沙箱。结果按方向性使用。
- 新增行包含测试；knowledge 条件更愿意写测试，行数不能直接当实现规模。
- 盲评是模型判断，不是用户研究；四任务样本不构成统计显著。
- T4-knowledge 的 listbox 裁切是用 Playwright 事后复验的，不是基准自动验收的一部分；
  下一轮应把“真实浏览器里 listbox 可见且可点”纳入验收。

## 9. 复现

```bash
pnpm build
pnpm pack:verify
pnpm --dir examples/console run setup
pnpm --dir examples/console run typecheck
pnpm --dir examples/console run test
pnpm --dir examples/console run build
pnpm --dir examples/console run ssr
pnpm --dir examples/console run cli:smoke
pnpm test:consumer

# 单次基准
pnpm exec tsx scripts/bench-prepare.ts --task t1 --condition knowledge --id t1-knowledge
pnpm exec tsx scripts/bench-evaluate.ts --id t1-knowledge --task t1
```

结果与原始 diff 在 `docs/benchmarks/results/` 与 `.artifacts/bench/`（后者不入库）。
