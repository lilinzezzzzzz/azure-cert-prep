# Azure 三门认证备考（精简版）

适用：个人备考 AZ-104 / AZ-305 / DP-300。整理与官网核对日期：2026-11-16。

本计划根据 Microsoft Learn 的公开考试大纲与学习资料整理。周期、练习和达标线供个人备考参考。

首次备考先看[注册 Learn 与开通 Azure 免费试用](SETUP.md)：现在登录 Learn 开始免费学习，准备集中做实验时再启动 Azure 的限时试用。

## 先看路线

建议顺序：**AZ-104 → AZ-305 → DP-300**。104 建操作基础，305 接着练架构选型，最后集中补 SQL 运维。

| 考试 | 要解决的问题 | 备考文档 |
| --- | --- | --- |
| AZ-104 | 如何配置、管理和排查 Azure 资源 | [管理员速记](AZ-104.md) |
| AZ-305 | 如何按业务约束设计 Azure 方案 | [架构设计速记](AZ-305.md) |
| DP-300 | 如何管理 Azure SQL 与 SQL Server | [数据库管理速记](DP-300.md) |

取得 **Azure Solutions Architect Expert**，需要同一人拥有 **Azure Administrator Associate** 并通过 **AZ-305**；只通过 AZ-305 不足以取得专家认证。这是取得认证的条件，不应表述为 AZ-305 必须先过 AZ-104 才能报名。[官方认证条件](https://learn.microsoft.com/en-us/credentials/certifications/azure-solutions-architect/)

DP-300 可独立备考；若近期工作更偏 SQL，可调整其顺序。

## 学习节奏

暂按有 IT 基础、每周 10–15 小时，安排 **8 周起步计划**；Azure 或 SQL 较弱时延长对应阶段，按掌握程度约考。

| 周次 | 主线 | 本周产出 |
| --- | --- | --- |
| 1 | AZ-104 身份、治理、存储 | 完成权限与存储练习，记录失败原因 |
| 2 | AZ-104 计算、网络 | 跑通部署与连通性练习 |
| 3 | AZ-104 监视、恢复、补弱项 | 恢复验证、模考复盘，达标后约考 |
| 4 | AZ-305 身份、数据、基础结构 | 写出服务选型与排除理由 |
| 5 | AZ-305 连续性、案例 | 完成两份案例设计，达标后约考 |
| 6 | DP-300 平台、安全 | 选型表与最小权限练习 |
| 7 | DP-300 性能、自动化 | 一次调优前后对比与任务失败排查 |
| 8 | DP-300 HA/DR、综合补弱项 | 一次恢复验证，达标后约考 |

每日建议：40 分钟官方模块 + 40 分钟实操/案例 + 20 分钟练习与复盘。第一次学习先做一次官方评估定位薄弱项；后续以补缺为主，避免反复刷熟题形成虚高分。

**今天启动（约 30 分钟）：** 按[注册指引](SETUP.md)用个人 Microsoft 账号建立 Learn 档案 → 打开 AZ-104 大纲与课程 → 做一次摸底 → 在[复盘记录](REVIEW.md)写下最弱的两个领域。尚未了解订阅费用时，先完成阅读与评估。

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

下一步从 [AZ-104](AZ-104.md) 开始；学习证据与错题统一写入 [REVIEW.md](REVIEW.md)。
