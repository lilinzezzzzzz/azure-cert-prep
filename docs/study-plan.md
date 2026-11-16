# Azure 三门认证备考（精简版）

适用：个人备考 AZ-104 / AZ-305 / DP-300。整理与官网核对日期：2026-11-16。

本计划根据 Microsoft Learn 的公开考试大纲与学习资料整理。周期、练习和达标线供个人备考参考。

首次备考先看[注册 Learn 与开通 Azure 免费试用](setup.md)：现在登录 Learn 开始免费学习，准备集中做实验时再启动 Azure 的限时试用。

## 先看路线

建议顺序：**AZ-104 → AZ-305 → DP-300**。104 建操作基础，305 接着练架构选型，最后集中补 SQL 运维。

| 考试 | 要解决的问题 | 备考文档 |
| --- | --- | --- |
| AZ-104 | 如何配置、管理和排查 Azure 资源 | [管理员速记](exams/az-104.md) |
| AZ-305 | 如何按业务约束设计 Azure 方案 | [架构设计速记](exams/az-305.md) |
| DP-300 | 如何管理 Azure SQL 与 SQL Server | [数据库管理速记](exams/dp-300.md) |

取得 **Azure Solutions Architect Expert**，需要同一人拥有 **Azure Administrator Associate** 并通过 **AZ-305**；只通过 AZ-305 不足以取得专家认证。这是取得认证的条件，不应表述为 AZ-305 必须先过 AZ-104 才能报名。[官方认证条件](https://learn.microsoft.com/en-us/credentials/certifications/azure-solutions-architect/)

DP-300 可独立备考；若近期工作更偏 SQL，可调整其顺序。当前已按个人选择转入 [DP-300 摸底与补学](exams/dp-300.md)，可直接使用共用前端中的独立 DP-300 题库；上面的顺序与下方八周表保留为参考节奏。

## 备考方式：先摸底，再补弱项

采用 **先做题 → 复盘错因 → 定向补学 → 必要实操 → 间隔复测**，用评估结果决定学习重点，无需先把全部课程学完。

1. 先做一次官方评估，不查资料；区分“确定会、犹豫、完全不懂”，猜对的题也纳入复盘。
2. 按考点归类，优先选最弱的两个领域；每道题解释“为什么选它、相近选项为什么不合适”。
3. 针对错因阅读官方模块；配置和排障类问题补一次小实验，记录实际结果。
4. 隔天或补学后复测，尝试改变题目条件再判断；重复题得分不能单独证明掌握程度。
5. 每周对照完整大纲扫一遍，补齐刷题没遇到的领域，结果统一记到 [REVIEW.md](review.md)。

AZ-104 从[新版官方模考](https://aka.ms/az104-pa)开始；登录与首次摸底方法见 [AZ-104 指引](exams/az-104.md)。需要本地中文练习时，可做 [100 道原创练习题](../content/az-104/questions.md)，完成后再查看[答案与解析](../content/az-104/answers.md)。官方评估用于定位缺口，不替代实操经验，也不保证正式考试结果。[官方评估说明](https://learn.microsoft.com/en-us/credentials/support/exam-duration-exam-experience/)

## 学习节奏

暂按有 IT 基础、每周 10–15 小时，安排 **8 周起步计划**；下表用于检查覆盖范围，每阶段先摸底，再按薄弱程度调整领域顺序与用时。Azure 或 SQL 较弱时延长对应阶段，按掌握程度约考。

| 周次 | 主线 | 本周产出 |
| --- | --- | --- |
| 1 | AZ-104 摸底与优先薄弱领域 | 记录首次评估结果，确定两个补学重点 |
| 2 | AZ-104 计算、网络 | 跑通部署与连通性练习 |
| 3 | AZ-104 监视、恢复、补弱项 | 恢复验证、模考复盘，达标后约考 |
| 4 | AZ-305 身份、数据、基础结构 | 写出服务选型与排除理由 |
| 5 | AZ-305 连续性、案例 | 完成两份案例设计，达标后约考 |
| 6 | DP-300 平台、安全 | 选型表与最小权限练习 |
| 7 | DP-300 性能、自动化 | 一次调优前后对比与任务失败排查 |
| 8 | DP-300 HA/DR、综合补弱项 | 一次恢复验证，达标后约考 |

补学日参考：30 分钟做题 + 40 分钟解析与复盘 + 20 分钟针对性模块学习 + 10 分钟记录。遇到需操作验证的问题，单独安排实操时间；不要求每天刷完整套评估。

**今天启动：** 从 [DP-300](exams/dp-300.md) 的本地基础题或新版官方评估开始摸底（尚无 Learn 档案时先看[注册指引](setup.md)） → 在[复盘记录](review.md)写下正确率、犹豫/猜题知识点和最弱的两个领域 → 按结果选择官方模块补学。尚未了解订阅费用时，先完成评估与知识复盘。

## 每门考试的约考自检

- [ ] 已逐项检查官方大纲，能解释核心概念与适用边界。
- [ ] 已完成该门文档中的最小练习，并记录结果。
- [ ] 间隔复测至少两次达到 80%，且能解释选项，不依靠记住题目。
- [ ] 已复查错题，并能在条件变化时重新判断。
- [ ] 已体验考试沙盒，并核对所选语言与考试日期对应的大纲。

**80% 是自定准备标准，不是微软要求，也不保证通过。** 三门及格分数均为 700；换算分不等同于答对 70%。[官方评分说明](https://learn.microsoft.com/en-us/credentials/certifications/exam-scoring-reports)

## 学习与考试入口

| 考试 | 认证 / 约考 / 新版模考 | 官方学习指南 | 官方课程入口 |
| --- | --- | --- | --- |
| AZ-104 | [管理员认证](https://learn.microsoft.com/en-us/credentials/certifications/azure-administrator/) | [Skills measured](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-104) | [AZ-104T00](https://learn.microsoft.com/en-us/training/courses/az-104t00) |
| AZ-305 | [架构师专家认证](https://learn.microsoft.com/en-us/credentials/certifications/azure-solutions-architect/) | [Skills measured](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-305) | [AZ-305T00](https://learn.microsoft.com/en-us/training/courses/az-305t00) |
| DP-300 | [数据库管理员认证](https://learn.microsoft.com/en-us/credentials/certifications/azure-database-administrator-associate/) | [Skills measured](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-300) | [DP-300T00](https://learn.microsoft.com/en-us/training/courses/dp-300t00) |

课程页可进入自学模块；课程入口不表示需要购买培训。官方页面可切换简体中文，英文页面便于核对大纲变更。

## 报考速查

1. 用个人 Microsoft 账号登录 Learn，法定姓名与有效证件一致。
2. 从上表认证页进入 **Practice Assessment**，优先使用 **AI Skills Navigator 新版**。官方已提示 Learn 旧版评估停止更新，因此不把旧短链作为主入口。
3. 完成 [Exam Sandbox](https://aka.ms/examsandbox)，熟悉题型、复查与分区导航。
4. 从认证页进入 Pearson VUE，确认国家/地区、语言、考点或 OnVUE、实时费用及取消/改期条件。一般同时最多预约两场、最多提前 90 天；线上考试先做系统检测。[约考说明](https://learn.microsoft.com/en-us/credentials/certifications/register-schedule-exam)
5. 按预约邮件准备证件与签到。题量、实验和时长以预约与开考说明为准；不要把原文的约 40–60 题、100 分钟视为固定规格。考试内可使用受限的 Microsoft Learn，查阅期间计时继续；休息后不能返回休息前看过的题目。[考试体验与时长](https://learn.microsoft.com/en-us/credentials/support/exam-duration-exam-experience/)
6. 通过后到 Learn 查看认证。认证需定期续订，按个人档案有效期在到期前完成免费续证评估。[续证说明](https://learn.microsoft.com/en-us/credentials/certifications/renew-your-microsoft-certification)

实操使用独立练习资源组与测试数据；先估算费用、设预算提醒，用完及时清理。预算提醒不会自动停止资源。本文仅提供练习计划，未创建云资源或预约考试。

## 相对原文的取舍

- 保留三门定位、官方学习入口、动手练习和约考流程，改为个人路线。
- 不沿用团队人数、Partner 计分、历史价格和极短冲刺周期；费用以实际支付页为准。
- 纠正“AZ-305 报名顺序”与“取得专家认证条件”的混用；不把 Credly 认领写成新证书必经步骤，也不把手机 Authenticator 安装写成所有考试的统一前提。
- 大纲按可查官方版本整理：AZ-104 / AZ-305 为 2026-04-17，DP-300 为 2026-10-27。不同语言可能晚于英文更新，报名前再次核对。

当前从 [DP-300](exams/dp-300.md) 开始；学习证据与错题统一写入 [REVIEW.md](review.md)。
