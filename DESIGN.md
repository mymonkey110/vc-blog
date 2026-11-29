---
name: 修行码农 (vc-blog)
description: 温润纸质技术刊物 × 暖炭墨纸暗色主题 — 面向中文长文工程深读的静态技术博客与单人内容后台设计系统
colors:
  fountain-indigo: "#1e4e79"
  fountain-indigo-hover: "#133654"
  fountain-indigo-dark: "#79b0e3"
  fountain-indigo-dark-hover: "#9cc5eb"
  berry-code: "#b52b65"
  berry-code-dark: "#e8879e"
  seal-vermilion: "#c53030"
  seal-vermilion-dark: "#e07060"
  ivory-paper: "#faf8f5"
  soft-paper-card: "#fdfbf7"
  warm-stone-surface: "#f2efe9"
  warm-paper-border: "#e5dfd5"
  charcoal-ink: "#1e242b"
  warm-stone-ink: "#5a564f"
  charcoal-paper-dark: "#161614"
  charcoal-card-dark: "#1c1b18"
  warm-stone-dark: "#201f1c"
  charcoal-border-dark: "#32302b"
  warm-rice-ink-dark: "#e6e2da"
  warm-ash-ink-dark: "#a6a095"
  code-obsidian: "#1e1e1e"
  code-obsidian-dark: "#10100e"
  code-mist: "#d4d4d4"
typography:
  display:
    fontFamily: "'Songti SC', 'Noto Serif SC', 'Source Han Serif SC', 'STSong', Georgia, Cambria, 'Times New Roman', serif"
    fontSize: "clamp(1.75rem, 1.35rem + 1.5vw, 2.375rem)"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "'Songti SC', 'Noto Serif SC', 'Source Han Serif SC', 'STSong', Georgia, Cambria, 'Times New Roman', serif"
    fontSize: "clamp(1.375rem, 1.15rem + 0.9vw, 1.875rem)"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  title:
    fontFamily: "'Songti SC', 'Noto Serif SC', 'Source Han Serif SC', 'STSong', Georgia, Cambria, 'Times New Roman', serif"
    fontSize: "clamp(1.1875rem, 1.05rem + 0.5vw, 1.5rem)"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "-0.01em"
  article:
    fontFamily: "'Songti SC', 'Noto Serif SC', 'Source Han Serif SC', 'STSong', Georgia, Cambria, 'Times New Roman', serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: "0.01em"
  body:
    fontFamily: "'PingFang SC', 'Hiragino Sans GB', 'Noto Sans SC', 'Microsoft YaHei', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: "'PingFang SC', 'Hiragino Sans GB', 'Noto Sans SC', 'Microsoft YaHei', system-ui, -apple-system, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.45
    letterSpacing: "0em"
  mono:
    fontFamily: "'SF Mono', 'JetBrains Mono', Menlo, Consolas, 'Liberation Mono', monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
rounded:
  sm: "4px"
  md: "6px"
  lg: "8px"
  xl: "12px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
  container: "960px"
  reading: "68ch"
components:
  button-primary:
    backgroundColor: "{colors.charcoal-ink}"
    textColor: "{colors.ivory-paper}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
    height: "36px"
  button-primary-hover:
    backgroundColor: "{colors.fountain-indigo}"
    textColor: "{colors.ivory-paper}"
  button-outline:
    backgroundColor: "{colors.ivory-paper}"
    textColor: "{colors.charcoal-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
    height: "36px"
  button-outline-hover:
    backgroundColor: "{colors.warm-stone-surface}"
    textColor: "{colors.fountain-indigo}"
  category-pill:
    backgroundColor: "{colors.warm-stone-surface}"
    textColor: "{colors.warm-stone-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "6px 14px"
    height: "36px"
  category-pill-hover:
    backgroundColor: "{colors.warm-stone-surface}"
    textColor: "{colors.fountain-indigo}"
  nav-bar:
    backgroundColor: "{colors.ivory-paper}"
    textColor: "{colors.charcoal-ink}"
    height: "64px"
  pagination-active:
    backgroundColor: "{colors.charcoal-ink}"
    textColor: "{colors.ivory-paper}"
    typography: "{typography.mono}"
    rounded: "{rounded.md}"
    size: "44px"
  card-surface:
    backgroundColor: "{colors.soft-paper-card}"
    textColor: "{colors.charcoal-ink}"
    rounded: "{rounded.xl}"
    padding: "24px"
  input-field:
    backgroundColor: "{colors.ivory-paper}"
    textColor: "{colors.charcoal-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "4px 12px"
    height: "36px"
  license-box:
    backgroundColor: "{colors.warm-stone-surface}"
    textColor: "{colors.charcoal-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "16px"
---

# Design System: 修行码农 (vc-blog)

## Overview

**Creative North Star: "The Editorial Technical Monograph"（温润技术刊物）**

修行码农（`michael-j.net`）的视觉体系源于一本耐读的中文工程专著与纸质技术刊物。它服务于十年以上的长期技术档案，让架构剖析、源码解读与工程复盘在安静、低干扰的纸墨质感中自然展开。白天呈现温和的象牙纸底与深炭墨字，夜晚平滑过渡到暖炭墨纸暗色表面，避免刺眼的纯白与纯黑对长时间深读造成视觉疲劳。

整套系统以克制、温润、有书卷气为底色：导航、标签、分页与控件安静退居内容之后，通过字体体裁切换（衬线刊物标题/正文 × 无衬线界面控件 × 等宽代码与数字）、暖色 1px 细线与有节制的留白建立秩序，而非依赖装饰性卡片、霓虹渐变或重玻璃拟态来制造存在感。单人后台 `/admin` 复用同一暖纸色板，并通过 `.admin-light-scope` 锁定为专注写作的纯浅色工作台。

**Key Characteristics:**
- 暖象牙纸浅色与暖炭墨纸暗色双主题并行（通过 CSS `light-dark()` 与系统偏好自动同步，支持无闪烁手动切换）。
- 衬线宋体承担刊物识别与正文叙事，系统无衬线处理导航与摘要扫描，等宽字体负责代码与对齐数字（`tabular-nums`）。
- 扁平纸面配合色调微差与 1px 暖色细线划分信息区块，阴影克制保留给代码块、技术插图与状态反馈。
- 明确排斥霓虹渐变、重玻璃拟态、高饱和营销卡片、刺眼纯黑（`#000000`）与纯白（`#ffffff`）底色。

## Colors

色板围绕「暖纸承墨、靛蓝点睛、朱红落款」构建，浅暗双模式均保持高可读对比度（正文与次级墨色对比度分别达到 AA+/AAA 级）。

### Primary
- **Fountain Indigo（钢笔靛蓝）** (`#1e4e79`)：浅色模式唯一交互主强调色，用于正文链接、导航激活态、键盘焦点环（`2px solid`）、引用块左侧竖线、列表项目符号与分割线中段点缀。悬停时沉入 **Deep Fountain Indigo** (`#133654`) 并配以 10% 透明底晕。
- **Soft Fountain Indigo（柔靛蓝 · 暗色）** (`#79b0e3`)：暗色模式对应的提亮主强调色，悬停过渡至 `#9cc5eb`，确保在暖深炭纸底上保持清晰辨识与柔和观感。

### Secondary
- **Berry Code（梅红代码）** (`#b52b65`)：浅色模式行内代码（`inline-code`）专用墨色，搭配低透明暖灰底与细描边，使行内标识符在中文衬线段落中一眼可辨而不刺眼。
- **Soft Berry Code（柔梅红 · 暗色）** (`#e8879e`)：暗色模式行内代码专用文字色。

### Tertiary
- **Seal Vermilion（印泥朱红）** (`#c53030`)：文章末尾 `CC BY-NC-SA 4.0` 版权落款卡左侧 `3px` 印章竖条，以及后台破坏性操作的警示色系；暗色模式收敛为 **Muted Seal Vermilion** (`#e07060`)。

### Neutral
- **Ivory Paper（象牙纸底）** (`#faf8f5`)：浅色全局页面底色，取代刺眼纯白。
- **Soft Paper Card（柔和纸面卡片）** (`#fdfbf7`)：浅色后台卡片与浮层表面。
- **Warm Stone Surface（暖石浅底）** (`#f2efe9`)：次级表面底色，用于导航印章块、分类胶囊、表格表头、版权卡与悬停态。
- **Warm Paper Border（暖纸分割线）** (`#e5dfd5`)：1px 结构细线、文章列表分隔与输入框描边。
- **Charcoal Ink（深炭墨）** (`#1e242b`)：浅色主文字、标题与实心主按钮/当前页码底色。
- **Warm Stone Ink（暖石次级墨）** (`#5a564f`)：浅色日期、摘要、页脚与次级说明文字（在象牙纸底上对比度 ≥ 7:1）。
- **Warm Charcoal Dark Palette（暖炭暗色中性阶）**：暗色页底 `#161614`、卡片 `#1c1b18`、次级表面 `#201f1c`、分割线 `#32302b`、主墨字 `#e6e2da`、次级墨字 `#a6a095`（对比度 ≥ 6.9:1）。
- **Code Obsidian（墨曜代码底）** (`#1e1e1e` 浅色 / `#10100e` 暗色，前景色 `#d4d4d4`)：代码块通过 `color-scheme: only dark` 始终维持深色语法高亮画布，保证架构代码在明暗页面中一致清晰。

### Named Rules
- **The Paper-Not-White Rule.** 绝不使用纯白（`#ffffff`）或纯黑（`#000000`）作为页面大面积背景或主文字色；所有中性色必须携带暖色纸张或暖炭基调。
- **The One Indigo Voice Rule.** 钢笔靛蓝（`#1e4e79` / `#79b0e3`）是交互与引导的唯一主色，克制使用于链接、焦点环、当前状态与少量刊物线饰；梅红与朱红仅限行内代码和版权/警示语义，不得扩张为营销强调色。
- **The Always-Dark Code Canvas Rule.** 无论站点处于浅色还是暗色主题，多行代码块容器保持深色墨曜表面（`color-scheme: only dark`），避免切换主题时语法高亮对比度塌陷。

## Typography

**Display Font:** System-first Chinese Serif (`'Songti SC', 'Noto Serif SC', 'Source Han Serif SC', 'STSong', Georgia, Cambria, 'Times New Roman', serif`)
**Body Font:** System-first Chinese Sans (`'PingFang SC', 'Hiragino Sans GB', 'Noto Sans SC', 'Microsoft YaHei', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`) for UI/excerpts; Serif (`--font-family-article`) for long-form article prose
**Label/Mono Font:** `'SF Mono', 'JetBrains Mono', Menlo, Consolas, 'Liberation Mono', monospace` for code, dates, article counts, and pagination numerals

**Character:** 系统优先的零延迟字体栈在 macOS、Linux 与 Windows 上避开粗糙锯齿的 `SimSun`，用宋体衬线建立中文技术刊物的沉稳叙事感，以无衬线承担导航与摘要的快速扫描，再以等宽字体对齐代码与时间序列数字。

### Hierarchy
- **Display / Title-1** (Bold 700, `clamp(1.75rem, 1.35rem + 1.5vw, 2.375rem)`, line-height `1.25`, tracking `-0.02em`): 文章主标题、首页刊头与一级页面标题，启用 `text-wrap: balance`。
- **Headline / Title-2** (Bold 700, `clamp(1.375rem, 1.15rem + 0.9vw, 1.875rem)`, line-height `1.25`, tracking `-0.02em`): 正文二级章节标题（底部配 1px 暖色细线）与分页页头。
- **Title / Title-3** (Semibold 600, `clamp(1.1875rem, 1.05rem + 0.5vw, 1.5rem)`, line-height `1.35`, tracking `-0.01em`): 列表文章标题（`20px–22px`）、正文三级小节与评论区标题。
- **Article Body** (Regular 400, `1.0625rem` / `17px`, line-height `1.7`–`1.8`, tracking `0.01em`): 文章正文段落与列表，桌面阅读行宽收敛于 `68ch`–`72ch`（`max-w-3xl`）。
- **UI Body** (Regular 400, `1rem` / `16px`, line-height `1.6`): 首页简介、文章摘要（`15px–16px`，最多 2 行截断）与表单输入。
- **Label & Mono Metadata** (Regular–Medium 400–500, `0.75rem`–`0.875rem` / `12px–14px`, line-height `1.35–1.6`): 导航项、分类胶囊、UTC 日期、文章计数与页码，数字统一启用 `tabular-nums`。

### Named Rules
- **The Three-Voice Type Rule.** 宋体只承载标题与深度叙事，无衬线只承载导航、摘要与后台表单，等宽只承载代码与结构化数字（日期/计数/页码）；绝不混用职责，也不为装饰引入额外 Web Font 拖慢首屏。
- **The Tabular Metadata Rule.** 所有日期（`YYYY-MM-DD`）、文章总数、分类篇数与页码必须使用等宽字体加 `tabular-nums`，确保纵列扫描与翻页时视觉重心稳定。

## Layout

全站遵循以阅读为中心的单列居中网格，所有公开页面以 `960px`（`max-w-[960px]`）为外框上限，采用统一水平安全边距（移动端 `16px`、平板 `24px`、桌面 `32px`）与 `py-8 sm:py-12`（`32px–48px`）的垂直呼吸感。

- **主导航与页脚**：与 `960px` 内容边界严格对齐；顶栏高度固定 `64px`（`h-16`），页脚通过 `1px` 顶部细线收束全页。
- **文章列表流**：抛弃网格卡片堆叠，采用编辑部目录式纵向流（`divide-y divide-border`），每条记录垂直内距 `24px–28px`，右侧在有封面图时保留固定 `196px` 宽 `3:2` 缩略图；移动端图上文下自然重排。
- **文章阅读列**：正文容器收窄至 `max-w-3xl`（`768px`）配合 `68ch` 最佳行宽上限，保证中文技术长文视线回行轻松，代码块与架构图在容器内自适应展开不破坏外框。
- **响应式断点**：`sm: 640px`（双栏列表行与桌面页码展开）、`md: 768px`（顶栏桌面导航与移动端抽屉切换）、`lg: 1024px`（宽屏边距舒展）。所有移动端可点击控件保障不低于 `44px × 44px` 触控热区。

## Elevation & Depth

本系统采用 **「默认扁平 + 纸面色调分层」** 策略。页面在静止状态下基本平整，信息层级主要通过象牙纸底（`#faf8f5`）与暖石浅底（`#f2efe9`）、`1px` 暖纸细线（`#e5dfd5`）以及留白节奏来建立，而不是给每个区块加上投影。阴影使用深炭墨调（`rgba(30, 36, 43, ...)`）而非纯黑，仅作为代码块、文章插图、后台浮层和悬停反馈的克制环境深度。

### Shadow Vocabulary
- **Reading (`shadow-reading`)** (`0 2px 10px rgba(30, 36, 43, 0.06)`): 封面缩略图悬停时的轻柔纸面抬升。
- **Card (`shadow-card`)** (`0 4px 12px -2px rgba(30, 36, 43, 0.08), 0 2px 4px -1px rgba(30, 36, 43, 0.04)`): 跳到正文焦点浮条、后台表单卡片与独立容器的轻度分离。
- **Elevated (`shadow-elevated`)** (`0 10px 18px -4px rgba(30, 36, 43, 0.1), 0 4px 6px -2px rgba(30, 36, 43, 0.05)`): 弹出菜单、提示浮层等顶层临时界面。
- **Code Block & Media Depth** (`0 4px 6px -1px rgba(0, 0, 0, 0.14), 0 2px 4px -1px rgba(0, 0, 0, 0.08)`): 嵌于正文中的深色代码块与表格容器，为高密度技术内容提供明确边界。

### Named Rules
- **The Flat-By-Default Rule.** 公开阅读面的列表项、导航栏、页脚与信息区块默认零投影，依靠 1px 暖色分割线与纸面色差建立秩序；阴影只用于媒体/代码块锚定或交互悬停反馈。

## Shapes

形态语言克制规整，以小到中等圆角模拟印刷裁切边角，兼顾现代屏幕触感而不显甜腻（基础变量 `--radius: 0.5rem` / `8px`）：

- **微圆角 (`4px`)**：导航栏「修」字宋体印章方块（`28px × 28px`）、行内代码胶囊与键盘焦点环轮廓。
- **标准控件圆角 (`6px`)**：按钮、输入框、封面缩略图、分页块与移动端导航项。
- **内容块圆角 (`8px`)**：代码块、Markdown 表格、文章图片与分类目录条。
- **后台卡片圆角 (`12px`)**：后台管理面板容器（`Card`）。
- **全圆胶囊 (`9999px`)**：首页热门分类筛选标签与关于页圆形作者头像。
- **刊物左侧竖线特征**：文章导语（`4px` 靛蓝半透竖线）、引用块（`4px` 靛蓝竖线 + 渐隐淡蓝底）、版权声明卡（`3px` 朱红竖线，仅右侧圆角）形成统一的编辑部批注语法。

## Components

所有组件遵循 **「精炼克制、低调让位于内容」** 的交互手感：静止态安静融合于纸面，悬停通过柔和底色与靛蓝墨色变化给出清晰反馈，键盘聚焦统一呈现 `2px` 钢笔靛蓝外轮廓（`outline-offset: 2px`）。

### Buttons
- **Shape:** 规整中圆角（`6px`），图标统一使用 `lucide-react` `1.75px` 线宽。
- **Primary:** 深炭墨底配象牙纸字（`#1e242b` / `#faf8f5`），高度 `36px`，水平内距 `16px`，用于后台主提交与强动作。
- **Hover / Focus:** `150ms–200ms` 平滑色变，悬停略降不透明度或切换暖石浅底与靛蓝文字；焦点环统一 `2px` 钢笔靛蓝。
- **Secondary / Outline / Ghost:** Outline 采用象牙纸底 + 暖纸细边框，悬停落入暖石浅底；Ghost 仅在悬停时显现暖石浅底，广泛用于顶栏主题切换与分页箭头。

### Chips
- **Style:** 全圆胶囊（`9999px`），半透明暖石浅底 + `1px` 暖纸细边，内含分类名与等宽篇数计数，最小高度 `36px`，内距 `6px 14px`。
- **State:** 悬停时边框转为 40% 钢笔靛蓝、底色实化为暖石浅底、文字点亮为钢笔靛蓝。

### Cards / Containers
- **Corner Style:** 公开面偏好无外框细线分组；独立提示区使用 `8px`（空状态、分类项），后台面板使用 `12px`。
- **Background:** 柔和纸面卡片（`#fdfbf7`）或暖石浅底（`#f2efe9`），暗色对应 `#1c1b18` / `#201f1c`。
- **Shadow Strategy:** 遵循 Flat-By-Default 规则，公开面无阴影，后台主卡片使用轻度 `card` 阴影。
- **Border:** `1px solid` 暖纸分割线（`#e5dfd5` / `#32302b`）。
- **Internal Padding:** 紧凑信息块 `16px`，后台主卡片 `24px`。

### Inputs / Fields
- **Style:** 透明或纸底配 `1px` 暖纸描边，圆角 `6px`，高度 `36px`，内距 `4px 12px`，占位文字使用暖石次级墨色。
- **Focus:** 显示 `1px–2px` 钢笔靛蓝焦点环，光标色（`caret-color`）同步为钢笔靛蓝。
- **Error / Disabled:** 禁用态降至 `50%` 不透明度且不可交互；错误提示采用朱红警示色与中文可读说明。

### Navigation
- **Desktop (`>= 768px`):** 顶栏高度 `64px`，底部 `1px` 细线；左侧为 `28px`「修」字印章方框 + 宋体「修行码农」标识；右侧为带 `16px` 图标的导航链接（首页/分类/关于/RSS）与主题切换图标按钮。激活态以钢笔靛蓝加粗并配 `2px` 底部下划线（偏移 `6px`）。
- **Mobile (`< 768px`):** 右侧保留主题切换与 `44px × 44px` 汉堡菜单按钮，点击展开贴合纸底的纵向抽屉导航，支持 `Escape` 键关闭，激活项采用暖石浅底高亮。

### Signature Components
- **Editorial Feed Row（刊物文章行）:** 以 `1px` 横向细线分隔而非盒状卡片；标题用 `20px–22px` 宋体半粗体并配 `150ms` 靛蓝悬停过渡，下方为最多两行的无衬线摘要与等宽 UTC 日期 + 分类元信息，右侧按需承载 `196px` 宽 `3:2` 封面缩略图（悬停轻抬 `shadow-reading` + `scale(1.02)`）。
- **Pagination Bar（分页栏）:** 顶部 `1px` 细线与列表区隔；所有页码与翻页箭头维持 `44px × 44px` 触控热区，当前页以深炭墨实心方底配象牙纸等宽数字标示，移动端自动切换为紧凑的「第 X / Y 页」纯 CSS 响应式展示。
- **CC Attribution Box（版权落款卡）:** 位于文章正文末尾，暖石浅底 + `1px` 边框 + 左侧 `3px` 印泥朱红竖线（右侧 `4px` 圆角），以宋体展示作者、可点击规范链接与 `CC BY-NC-SA 4.0` 许可声明。

## Do's and Don'ts

### Do:
- **Do** 在公开博客的所有新增或优化组件中使用语义 CSS 变量（`--background-color`、`--surface-color`、`--border-color`、`--primary-text-color`、`--secondary-text-color`、`--link-color`），确保浅暗双主题与系统偏好同步无缝工作。
- **Do** 保持长文阅读列宽在 `68ch–72ch`（`max-w-3xl`）内，正文与标题使用宋体衬线栈，日期、计数与页码使用等宽 `tabular-nums`。
- **Do** 为所有交互元素保留清晰的 `2px` 钢笔靛蓝 `:focus-visible` 外轮廓，并确保移动端可点击控件不小于 `44px × 44px`。
- **Do** 将 `/admin` 后台界面限定在 `.admin-light-scope` 纯浅色作用域内，同时沿用同一套暖纸中性色与钢笔靛蓝焦点规范。

### Don't:
- **Don't** 使用纯白（`#ffffff`）、纯黑（`#000000`）作为页面大面积背景，或引入霓虹渐变、重玻璃拟态（heavy glassmorphism）与高饱和营销 Banner 破坏刊物沉静感。
- **Don't** 为普通文章列表项或说明文字套上厚重投影卡片；优先使用 `1px` 暖纸细线、纸面色差和留白组织层级。
- **Don't** 在文章正文中覆盖深色代码块（`color-scheme: only dark`）为浅色背景，或在正文中混用多种装饰性强调色稀释钢笔靛蓝的交互信号。
- **Don't** 引入未使用的外部大体积中文字体包阻塞首屏渲染，或绕过系统优先字体栈导致 Windows 下回退到锯齿 `SimSun`。
