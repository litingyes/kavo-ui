# Ink & Cobalt 设计基础

## 1. 设计主张

Kavo 不是中性组件集合，而是一套有明确审美主张的 UI 系统：

- **精密**：细边框、8px 控制件、克制的阴影。
- **冷静**：冷调中性色，主操作近黑/近白。
- **一个信号色**：钴蓝只用于 focus、link、selection。
- **可读**：14px UI 正文，清晰的层级与留白。
- **状态完整**：hover / focus-visible / active / disabled / loading / invalid 都有设计。

参考感觉：Linear 的密度、Vercel 的克制、Radix 的精确。避免玻璃拟态、渐变光斑、超大圆角、装饰性插画。

## 2. 颜色

颜色分三层：

1. **Primitive**：neutral 0–975、cobalt 50–950、red/green/amber。
2. **Semantic**：canvas、surface、text、border、action、focus、link、status、scrim。
3. **Component**：按钮尺寸、输入高度、dialog 宽度等。

组件只能使用语义 token，不直接引用 primitive 色阶。

### 关键对比度

| 组合                             | 目标    |
| -------------------------------- | ------- |
| text-primary on canvas           | ≥ 7:1   |
| text-secondary on surface        | ≥ 4.5:1 |
| text-muted on surface            | ≥ 4.5:1 |
| text-on-action on action-primary | ≥ 4.5:1 |
| text-on-danger on danger         | ≥ 4.5:1 |
| border-control on surface        | ≥ 3:1   |
| focus-ring on canvas             | ≥ 3:1   |
| danger-text on surface           | ≥ 4.5:1 |

`packages/tokens/test/contrast.test.ts` 会阻断不达标的值。

### 主题

- 默认 light。
- `data-kavo-theme="dark"` 切换 dark。
- `data-kavo-theme="light"` 可显式切回。
- Portal 在 body 末尾；主题变量放在全局作用域以保证继承。
- 子树主题 + Portal 的组合暂不支持；未来用 `portalContainer` 解决。

## 3. 字体

- 推荐 Geist Variable；Token 默认字体栈包含 Geist，缺失时回退 system-ui。
- 组件包不强制安装字体；Storybook 内置 Geist。
- UI 正文 14px / 1.4；label 13px / 500；dialog title 18px / 600；metadata 12px。
- 标题使用 `-0.01em` 字距；正文 normal。

## 4. 空间与形状

- 4px 基数：`space.1` = 4px，`space.4` = 16px，`space.6` = 24px。
- 控制件圆角 8px；卡片 12px；dialog 16px；pill 9999px。
- 控制件高度：sm 28 / md 36 / lg 40。
- 边框 1px；阴影只用于提升层级，不使用重投影。

## 5. 动效

| Token                    | 值                            |
| ------------------------ | ----------------------------- |
| `motion.duration.fast`   | 120ms                         |
| `motion.duration.base`   | 180ms                         |
| `motion.duration.slow`   | 240ms                         |
| `motion.easing.standard` | cubic-bezier(0.2, 0, 0, 1)    |
| `motion.easing.enter`    | cubic-bezier(0.16, 1, 0.3, 1) |
| `motion.easing.exit`     | cubic-bezier(0.4, 0, 1, 1)    |

- `prefers-reduced-motion: reduce` 移除位移动画；Dialog 立即卸载。
- 动画只表达状态，不做装饰性循环。

## 6. CSS 组织

```css
@layer kavo.reset, kavo.tokens, kavo.components, kavo.utilities;
```

- Token 输出在 `@layer kavo.tokens`。
- 组件样式输出在 `@layer kavo.components`。
- 消费者未分层 CSS 优先于分层 CSS。
- 组件 CSS 使用逻辑属性（`padding-inline`、`inset-inline`）支持 RTL。
- 使用原生 CSS Nesting；不引入 SCSS。
- Tailwind 只输出可选 `@theme inline` 适配层，不是组件依赖。

## 7. 状态契约

| Data attribute     | 含义                              |
| ------------------ | --------------------------------- |
| `data-state`       | open / closed / active / inactive |
| `data-disabled`    | 禁用                              |
| `data-loading`     | 加载中                            |
| `data-invalid`     | 校验失败                          |
| `data-readonly`    | 只读                              |
| `data-orientation` | horizontal / vertical             |
| `data-variant`     | 视觉变体                          |
| `data-size`        | 尺寸                              |

Agent 不需要读组件源码，就能知道有哪些稳定样式钩子。

## 8. 无障碍设计

- 原生优先：button / input / label。
- 所有交互元素有可见 focus ring（2px + offset）。
- Dialog：焦点进入、陷阱、恢复；背景 inert；scroll lock；Escape/outside 可配置。
- Tabs：roving tabIndex、方向键、Home/End、manual/automatic、RTL。
- Field：label 关联、description/error 关联、`aria-invalid`、原生 required/disabled/readOnly。
- 错误文本不只靠颜色；required 不只靠星号。
- 目标尺寸 ≥ 24×24（实际控制件 28+）。
