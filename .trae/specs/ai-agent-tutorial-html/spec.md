# AI Agent 从零学习路线教程 HTML 页面 - 产品需求文档

## Overview
- **Summary**: 基于用户提供的 AI Agent 学习路线大纲，制作一份高质量、视觉精美的单页 HTML 教程。教程涵盖 8 个学习阶段（基础认知→开发技术→框架学习→RAG→工具系统→多 Agent→工程化部署→高级方向），包含技术栈总览、3 个月学习计划、推荐项目等核心内容。
- **Purpose**: 为软件工程背景的学生提供一份结构清晰、视觉友好、具有指导性的 AI Agent 学习路线可视化教程，方便阅读、分享和打印。
- **Target Users**: 软件工程专业大二学生，具备 Vue3/SpringBoot/FastAPI 全栈开发基础，希望从零学习 AI Agent 并具备简历级项目开发能力的开发者。

## Goals
- 以精美 HTML 单页形式完整呈现 AI Agent 学习路线大纲的全部内容
- 每个学习阶段独立成节，具备清晰的视觉层次和排版结构
- 提供流畅的导航体验（侧边目录 / 锚点跳转 / 滚动进度）
- 采用「现代科技杂志 + 代码美学」混合设计风格，避免通用 AI 审美
- 页面响应式适配（桌面端优先，兼顾平板和移动端）

## Non-Goals (Out of Scope)
- 不实现后端接口或动态数据加载
- 不实现用户登录、收藏、评论等交互功能
- 不包含可运行的代码示例（仅展示教程文字内容）
- 不提供多语言切换
- 不打印导出优化（仅确保桌面端视觉美观）

## Background & Context
- 用户背景：软件工程大二，掌握 Vue3/SpringBoot/FastAPI，做过全栈项目
- 内容来源：用户提供的完整 AI Agent 学习路线大纲（8 个阶段 + 3 个月计划 + 2 个简历项目）
- 技术选型：纯静态 HTML + CSS + 原生 JS，无需构建工具链，直接浏览器打开即可
- 设计原则：遵循 frontend-design 插件的高设计质量要求，避免 Inter 字体、紫色渐变等通用 AI 审美

## Functional Requirements
- **FR-1**: 页面完整呈现 8 个学习阶段的全部文字内容
- **FR-2**: 页面呈现技术栈总览图（Python→FastAPI→LangChain→LangGraph→RAG→Vector DB→LLM API→Docker→Vue3→PostgreSQL）
- **FR-3**: 页面呈现 3 个月学习计划（分月展示目标、学习内容、项目）
- **FR-4**: 页面呈现 2 个简历项目（AI 软件开发助手 / AI 学习助手）的功能与技术栈
- **FR-5**: 页面顶部 Hero 区包含标题、副标题、快速摘要
- **FR-6**: 左侧固定目录导航，点击可跳转对应章节，滚动高亮当前章节
- **FR-7**: 章节使用视觉锚点和编号（Phase 1-8），每个阶段含目标、学习内容、图示（CSS 绘制）
- **FR-8**: 代码感装饰元素（模拟终端、流程图节点、连接线条等 CSS 绘制的可视化元素）
- **FR-9**: 滚动触发的逐段淡入动画，页面加载时的首屏渐变动画

## Non-Functional Requirements
- **NFR-1**: 页面首屏加载时间 ≤ 3s（纯静态资源，无需 CDN）
- **NFR-2**: 桌面端（1920×1080）布局完整不溢出，平板（1024×768）可正常阅读
- **NFR-3**: 代码组织清晰：单一 HTML 文件内嵌 CSS/JS，或分为 index.html + styles.css + script.js
- **NFR-4**: 字体选用具备特色的无衬线/衬线组合（避免 Inter/Roboto/Arial 等通用字体）
- **NFR-5**: 配色方案具备科技感但不使用常见紫色渐变（可考虑 深蓝+琥珀橙 或 墨绿+霓虹青 等组合）

## Constraints
- **Technical**: 纯静态 HTML/CSS/JS，不使用任何前端框架（Vue/React），不引入构建工具
- **Business**: 单文件或最多 3 个文件（html/css/js），放置于 /workspace 根目录下
- **Dependencies**: 可通过 CDN 引入 Google Fonts 字体，不依赖其他第三方库

## Assumptions
- 用户在现代浏览器（Chrome / Edge / Safari 最新版）中打开页面
- 网络环境可访问 Google Fonts CDN（如不可访问则降级为系统字体）
- 内容完全基于用户提供的大纲，不额外扩展或删减核心章节

## Acceptance Criteria

### AC-1: 内容完整性
- **Given**: 用户提供的 AI Agent 学习路线大纲
- **When**: 打开 HTML 页面并完整滚动
- **Then**: 8 个阶段、技术栈总览、3 个月计划、2 个项目全部可见，文字内容与大纲一一对应
- **Verification**: `programmatic` (内容比对) + `human-judgment` (视觉确认)

### AC-2: 导航功能
- **Given**: 页面加载完成
- **When**: 点击左侧目录中任意阶段
- **Then**: 页面平滑滚动至对应章节，且该章节在目录中高亮
- **Verification**: `programmatic` (点击跳转 + 滚动监听)

### AC-3: 视觉设计质量
- **Given**: 桌面端浏览器打开页面
- **When**: 浏览各章节
- **Then**: 整体风格统一、配色协调、排版有层次感、具备独特的科技/代码美学、避免通用 AI 审美
- **Verification**: `human-judgment` (设计评审)

### AC-4: 动画效果
- **Given**: 首次加载页面
- **When**: 滚动浏览
- **Then**: 首屏有入场动画，后续章节进入视口时触发淡入动画，动画流畅不卡顿
- **Verification**: `human-judgment` (流畅度主观判断)

### AC-5: 响应式适配
- **Given**: 浏览器窗口宽度调整为 1024px（平板）
- **When**: 浏览整页
- **Then**: 目录自适应（折叠或变为顶部），内容不溢出、排版仍然可读
- **Verification**: `human-judgment` (不同尺寸下查看)

### AC-6: 文件可直接运行
- **Given**: 产出的 HTML/CSS/JS 文件
- **When**: 双击 index.html 在浏览器中打开
- **Then**: 无需任何服务器即可正常显示全部内容与样式
- **Verification**: `programmatic` (本地直接打开验证)

## Open Questions
- [ ] 是否需要添加「打印样式」优化？ → 暂定为否（Out of Scope）
- [ ] 是否需要返回顶部按钮？ → 建议在实现中加入（作为增强体验）
