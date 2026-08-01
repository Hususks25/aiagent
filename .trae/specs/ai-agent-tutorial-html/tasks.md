# AI Agent 从零学习路线教程 HTML 页面 - 实现计划

## [x] Task 1: 搭建页面骨架与视觉系统（CSS 基础 + 布局）
- **Priority**: high
- **Depends On**: None
- **Description**:
  - 创建 index.html + styles.css + script.js 三个文件
  - 设计整体配色系统（采用深蓝 + 琥珀橙 + 暗背景的科技杂志风，避开紫色渐变）
  - 引入特色字体：标题使用 Space Grotesk / 正文使用 JetBrains Mono（或可用的 Google Fonts 替代，确保不使用 Inter）
  - 实现布局：左侧固定目录（280px）+ 右侧内容区（自适应）
  - 设置 CSS 变量系统（颜色、字体、间距、圆角、阴影）
  - 加入背景装饰：网格纹理、噪点叠加、渐变光晕
- **Acceptance Criteria Addressed**: AC-3, AC-5, NFR-4, NFR-5
- **Test Requirements**:
  - `human-judgement` TR-1.1: 配色协调无紫色渐变、字体非 Inter/Roboto/Arial
  - `human-judgement` TR-1.2: 桌面端 1920px 下目录 + 内容区布局无溢出，间距合理
  - `human-judgement` TR-1.3: 存在背景装饰元素（网格/噪点/光晕之一）
- **Notes**: 优先定义好 CSS 变量，供后续所有组件复用

## [x] Task 2: 实现 Hero 首屏 + 固定目录导航
- **Priority**: high
- **Depends On**: Task 1
- **Description**:
  - Hero 区：大标题（AI Agent 从零学习路线）、副标题、3 行快速摘要（目标/适合人群/技术栈）、「开始学习」CTA 按钮
  - Hero 入场动画：标题逐字/逐行从下方滑入，背景光晕缓慢扩散
  - 左侧目录：列出所有阶段（Phase 1-8 + Tech Stack + 3-Month Plan + Projects）
  - 实现目录点击平滑滚动至对应锚点（scroll-behavior: smooth）
  - 实现滚动时目录项高亮（IntersectionObserver 监听各 section）
  - 滚动进度条（页面顶部或侧边的细进度指示条）
- **Acceptance Criteria Addressed**: AC-2, AC-4, AC-6, FR-5, FR-6, FR-9
- **Test Requirements**:
  - `programmatic` TR-2.1: 点击目录任意项，页面能跳转到对应 id 的 section（检查 3 个随机章节）
  - `programmatic` TR-2.2: 滚动到对应 section，目录中该项自动添加 active 样式（添加 console.log 或视觉检查）
  - `human-judgement` TR-2.3: Hero 入场动画流畅自然，无突兀跳变
- **Notes**: 目录高亮需处理"多 section 同时在视口"时选择最顶部的一个

## [x] Task 3: 实现 Phase 1-8 八个学习阶段章节
- **Priority**: high
- **Depends On**: Task 2
- **Description**:
  - 每个阶段为独立 section，id 为 `phase-1` ~ `phase-8`
  - 统一卡片式结构：阶段编号圆形徽章 + 阶段标题 + 阶段目标（Goal） + 学习内容（多条列表）
  - Phase 1 (Agent 基础): 加入「LLM vs Agent」对比卡片（两列布局）、「Agent 五大核心」流程图（CSS 绘制：Brain/Tools/Memory/Planning/Knowledge 5 个节点 + 连线）
  - Phase 2 (开发基础): 分为 Python/LLM API/Prompt 三块卡片
  - Phase 3 (框架): LangChain 组件图 + LangGraph 状态机示意图（两列）
  - Phase 4 (RAG): 绘制 PDF→切割→Embedding→向量库→检索→LLM 回答的垂直流程图
  - Phase 5 (工具系统): Function Calling 示意图 + 工具类型列表（搜索/DB/Python）
  - Phase 6 (多 Agent): Manager Agent + 子 Agent（需求/代码/测试/部署）树状图
  - Phase 7 (工程化): Vue3→FastAPI→Agent→LLM 架构图 + Docker/部署清单
  - Phase 8 (高级方向): 三个方向卡片（SQL Agent / 智能客服 / Coding Agent）
  - 每个 section 使用滚动触发的淡入动画（IntersectionObserver + .reveal 类）
- **Acceptance Criteria Addressed**: AC-1, AC-3, AC-4, FR-1, FR-7, FR-8, FR-9
- **Test Requirements**:
  - `programmatic` TR-3.1: 8 个 section 均存在（通过 querySelectorAll('#phase-1' ~ '#phase-8').length === 8）
  - `programmatic` TR-3.2: 8 个阶段的文字内容与大纲一致（抽样对比关键字：Brain/Memory/RAG/LangGraph/CrewAI 等）
  - `human-judgement` TR-3.3: 每个阶段包含独特的 CSS 绘制图示（非纯文字），视觉美观
- **Notes**: 图示全部用纯 CSS（flex/grid/border/pseudo-elements）绘制，不引入任何 SVG 图片

## [x] Task 4: 实现技术栈总览 + 3 个月学习计划 + 简历项目章节
- **Priority**: high
- **Depends On**: Task 3
- **Description**:
  - 技术栈总览（id: `tech-stack`）：10 个技术节点的纵向时间线（Python→FastAPI→LangChain→LangGraph→RAG→Vector DB→LLM API→Docker→Vue3→PostgreSQL），每个节点是图标+名称卡片
  - 3 个月学习计划（id: `timeline-3month`）：3 张并排月份卡片（Month 1/2/3），每张含：目标标签、学习列表（带勾选图标）、项目盒
  - 简历项目（id: `projects`）：两个项目卡片，各含：项目名、功能列表、技术栈标签
    - 项目 1：AI 软件开发助手（需求分析/生成代码/自动测试，技术：Vue3 + FastAPI + LangGraph + GPT）
    - 项目 2：AI 学习助手（上传 PDF→自动生成笔记/题库/思维导图，技术：RAG）
  - 底部 Footer：结语标签 + 回到顶部按钮
- **Acceptance Criteria Addressed**: AC-1, FR-2, FR-3, FR-4
- **Test Requirements**:
  - `programmatic` TR-4.1: 技术栈章节包含 10 个节点（关键字匹配）
  - `programmatic` TR-4.2: 3 个月卡片各存在且包含"项目"字段
  - `programmatic` TR-4.3: 两个项目卡片存在且标题为「AI 软件开发助手」与「AI 学习助手」
  - `human-judgement` TR-4.4: 章节排版与前 8 阶段风格统一
- **Notes**: 回到顶部按钮在滚动超过 2 屏后显示，点击平滑滚动至 #top

## [x] Task 5: 响应式适配 + 交互优化 + 最终验收
- **Priority**: medium
- **Depends On**: Task 4
- **Description**:
  - 平板断点（≤ 1024px）：左侧目录变为顶部可展开的下拉导航栏（汉堡菜单），内容区占满宽度
  - 移动端（≤ 768px）：阶段卡片由两列改为单列，时间线简化
  - 所有 hover 微交互：目录项下划线滑入、卡片轻微上浮 + 阴影加深
  - 返回顶部按钮：仅在滚动超过 1200px 后 fade-in 显示
  - 移除 console.log 调试代码，确保无 JS 报错
  - 全局检查：字体降级方案、颜色对比度、过长文字换行、长列表滚动
- **Acceptance Criteria Addressed**: AC-5, AC-6, NFR-2
- **Test Requirements**:
  - `human-judgement` TR-5.1: 1024px 宽度下页面可正常阅读无横向溢出
  - `human-judgement` TR-5.2: 768px 宽度下卡片单列，移动端友好
  - `programmatic` TR-5.3: 打开控制台无红色报错（F12 Console 为空）
  - `programmatic` TR-5.4: 直接双击 index.html 打开可完整显示（file:// 协议）
- **Notes**: 可使用 CSS @media print 做最小限度的打印样式（非必须，但加分）
