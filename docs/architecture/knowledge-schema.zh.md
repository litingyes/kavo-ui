# Component Knowledge Schema v0.1

## 1. 为什么需要 Schema

传统组件库的问题是：运行时实现、文档、示例和测试各写一份，长期维护后互相矛盾。Agent 读取其中一份，往往得到过期或片面的信息。

Kavo 的做法是：

- **manifest**：机器可读的结构化知识，负责意图、约束、状态、验证。
- **guide.mdx**：人类可读的解释、组合、反模式。
- **TypeScript 源码**：API 的唯一事实来源。
- **stories + tests + 人工证据**：可执行验证。

manifest 不手写 API；API 由 `react-docgen-typescript` 从源码提取，合并进 `knowledge.json`。

## 2. 技术选型

- 用 **Zod 4** 作为 TypeScript 作者层。
- 用 `z.toJSONSchema(..., { target: 'draft-2020-12' })` 生成语言中立的 JSON Schema。
- 提交 `packages/knowledge/schema/{component,pattern}.schema.json`。
- manifest 用 Zod 校验；测试再用 Ajv 按生成的 JSON Schema 校验同一批 manifest，确保契约真的可用。
- CI 检查 schema 生成物无 drift。

## 3. Component manifest 字段

| 字段                                 | 说明                                                                          |
| ------------------------------------ | ----------------------------------------------------------------------------- |
| `$schema`                            | 本地 schema 路径，编辑器校验用                                                |
| `id` / `kind` / `version` / `status` | 组件标识与生命周期                                                            |
| `identity`                           | name、category、summary、tags                                                 |
| `intent`                             | useWhen、avoidWhen、alternatives（含 `available`）                            |
| `implementation`                     | package、export、primitive、source                                            |
| `anatomy`                            | 部件、是否必需、职责                                                          |
| `behavior`                           | id、描述、来源、等级、可配置性、testIds                                       |
| `states`                             | appearance / interaction / data 三轴                                          |
| `accessibility`                      | pattern、standards、name/description/focus 要求、keyboard、notes              |
| `design`                             | tokens、data attributes                                                       |
| `relationships`                      | related、composedWith                                                         |
| `documentation`                      | guide、examples                                                               |
| `verification`                       | storyFile、stories、testFiles、tests、a11y、visual、visualReview、partWaivers |

### 行为等级与来源

- `level`：`must` / `should` / `may`。
- `source`：`html`、`wai-aria`、`apg`、`wcag`、`kavo`、`optional`。

`source` 很重要：它区分“标准明确要求”和“Kavo 的产品选择”。例如 Escape 是否关闭、outside press 是否关闭，不应被误称为 WCAG 强制要求。

### 证据字段

`verification.a11y.manual` 是证据对象数组：

```json
{
  "date": "2026-12-01",
  "environment": "macOS 26, Safari 26, VoiceOver",
  "reviewer": "Liting",
  "result": "pass",
  "notes": "Focus enters title, Escape closes, focus returns to trigger.",
  "issues": []
}
```

没有 `pass` 证据，组件不能标 stable。

## 4. Pattern manifest

Pattern 描述“做事的方法”，而不是单个组件能力：

- `requirements.components`：依赖的组件 id。
- `structure`：页面/交互的组成部件。
- `behaviors`：交互规则。
- `responsive`：桌面/移动策略。
- `constraints`：必须遵守的限制。

本轮只做 `confirmation`，验证 Pattern 层；Settings Form / CRUD 留到下一阶段。

## 5. 质量门槛

| 等级         | 要求                                                                                                                  |
| ------------ | --------------------------------------------------------------------------------------------------------------------- |
| experimental | schema 通过；source/guide 存在                                                                                        |
| beta         | story 文件与导出存在；至少一个 test 文件；axe 开启；`visual: true`；anatomy 部件均有 story；所有 `must` 行为有 testId |
| stable       | beta + 模型视觉走查 `pass`（`visualReview`）+ 人工 VoiceOver `pass` + 所有行为可追溯                                  |

`kavo validate --trace` 会扫描 `verification.testFiles`，检查每个 testId 是否真的出现；同时检查
`anatomy` 的每个部件是否在 story 文件中被渲染（`story.part-missing`），豁免记录在
`verification.partWaivers`。`verification.visualReview` 保存模型截图走查记录，格式见
`docs/quality/delivery-standard.zh.md`。测试命名约定：

```ts
it('dialog.escape-to-close: closes on Escape', ...)
```

## 6. 数据流

```text
component.json + guide.mdx + examples
           │
           ├── Zod 校验
           ├── guide 去 Storybook 包装 + 示例源码 → docs
           ├── react-docgen-typescript 提取 API
           ▼
   knowledge.json（components + patterns + paths + api + docs）
           │
           ├── kavo list / search / inspect（默认输出 guide/recipe 与示例）
           ├── Storybook 文档
           ├── kavo validate --trace
           └── 未来 MCP / Registry metadata
```

`docs` 是生成字段：`guide` 保存去掉 `@storybook/addon-docs` import 与 `<Meta />` 的 Markdown 正文，
`examples` 保存 manifest 相对路径与源码。这样安装后的 knowledge 包不依赖仓库路径，
`kavo inspect` 与 `--json` 都能直接返回可读内容。`docs` 是 additive 字段，bundle 的
`schemaVersion` 保持 `0.1.0`；版本与兼容策略留给发布波次。

## 7. 设计边界

- manifest 不承担长文解释；教程、理由、代码示例放 guide。
- manifest 不重复 TypeScript 类型；API 从源码生成。
- 不为 schema 添加无法验证的字段；新增字段应能映射到 CLI 检查、文档渲染或未来 MCP 返回。
- 不把 APG 当强制标准；标准来源必须标清楚。
