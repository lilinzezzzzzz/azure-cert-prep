# DP-300 原创中文练习：答案与解析

> 自动生成：题库内容只在 [bank.json](bank.json) 维护，运行 `pnpm build` 更新本文件。

[返回题目](questions.md) · [返回备考指引](../../docs/exams/dp-300.md)

先完成题目，再阅读本文件。下面的答案针对题设条件成立；条件改变时需要重新判断。解析依据所链接的微软技术文档编写，核对日期为 2026-11-16，未实际部署本套题中的云资源进行验证。

题库内容版本：`a2e4dcbb159b3549`。

## 一、规划与实现数据平台资源

### Q01

**正确答案：B。** 先识别实例依赖，再判断托管程度；本题优先选择 MI，并另行检查具体功能限制。

- **A 排除：** 能另行设计自动任务，但不能原样保留实例级 Agent 和跨库依赖。
- **B 正确：** 提供实例级兼容能力，适合此类迁移。
- **C 排除：** 兼容性高，但仍保留 VM 与实例管理责任。
- **D 排除：** 弹性池共享计算资源，不把独立数据库变成托管实例。

依据：[Azure SQL 平台选择](https://learn.microsoft.com/en-us/azure/azure-sql/azure-sql-iaas-vs-paas-what-is-overview)。

### Q02

**正确答案：B。** 需求决定选型：需要 OS 控制时应评估 IaaS，同时承担相应运维责任。

- **A 排除：** 托管实例不支持任意 OS 驱动安装。
- **B 正确：** 可管理虚拟机操作系统和 SQL Server。
- **C 排除：** 不提供任意 OS 级控制。
- **D 排除：** 不授予底层 OS 控制权。

依据：[Azure SQL 平台选择](https://learn.microsoft.com/en-us/azure/azure-sql/azure-sql-iaas-vs-paas-what-is-overview)。

### Q03

**正确答案：B。** 错峰负载适合评估弹性池，但需要验证总资源预算和每个库的资源上限。

- **A 排除：** 可隔离容量，但会保留峰值错开时的闲置资源。
- **B 正确：** 多个数据库共享资源预算并允许设置单库限制。
- **C 排除：** 改变性能层级，不共享这些租户库的计算预算。
- **D 排除：** 主要服务读扩展与灾备，不解决写负载的共享预算。

依据：[弹性池](https://learn.microsoft.com/en-us/azure/azure-sql/database/elastic-pool-overview)。

### Q04

**正确答案：B。** 自动暂停依赖服务层级、配置和连接活动；暂停后存储费用仍可能产生。

- **A 排除：** 不会因数据库空闲而自动暂停计算。
- **B 正确：** 按需求伸缩，满足条件时暂停计算。
- **C 排除：** 池资源仍被预留，无连接不等于单库计算自动暂停。
- **D 排除：** 不是题设的空闲自动暂停选项。

依据：[无服务器计算](https://learn.microsoft.com/en-us/azure/azure-sql/database/serverless-tier-overview)。

### Q05

**正确答案：B、D。** 迁移题先检查目标平台、版本与实例依赖，再判断数据同步、最终切换和验证。不要把在线同步等同于零切换工作，也不要把不同 Azure SQL 产品的备份接口混用。

- **A 排除：** 兼容级别不覆盖 Agent、跨库调用等所有实例依赖。
- **B 正确：** 同步阶段不能替代切换和验收。
- **C 排除：** SQL Database 不提供任意原生 .bak 的直接还原路径。
- **D 正确：** 兼容性及停机约束必须一起评估。

依据：[Azure SQL 平台选择](https://learn.microsoft.com/en-us/azure/azure-sql/azure-sql-iaas-vs-paas-what-is-overview)。

### Q06

**正确答案：D。** Arc 数据服务适用于此类混合部署；仍需确认支持矩阵、基础设施责任和生命周期。

- **A 排除：** 连接管理既有 SQL Server，不等于在 Kubernetes 部署托管 SQL 数据服务。
- **B 排除：** 是 Azure 区域内托管实例，不安装到自有 Kubernetes。
- **C 排除：** 运行位置与基础设施不符合自有 Kubernetes 的要求。
- **D 正确：** 可在所选 Kubernetes 基础设施上运行相关数据服务。

依据：[Azure Arc 数据服务](https://learn.microsoft.com/en-us/azure/azure-arc/data/overview)。

## 二、实现安全环境

### Q07

**正确答案：B。** 先看权限作用域：只读一个视图应授予对象级 SELECT。db_datareader 和架构级 SELECT 都超出题设范围。

- **A 排除：** 会扩大到数据库内所有用户表和视图的读取权限。
- **B 正确：** 将 SELECT 限定在指定视图。
- **C 排除：** 会覆盖 dbo 架构内其他可读取对象。
- **D 排除：** 视图查询需要 SELECT，EXECUTE 不是视图读取权限。

依据：[对象权限 GRANT](https://learn.microsoft.com/en-us/sql/t-sql/statements/grant-object-permissions-transact-sql)。

### Q08

**正确答案：B。** Azure 控制面角色不自动替代 SQL 引擎内的用户、角色和对象权限。

- **A 排除：** 资源管理权限仍不自动授予表级 SELECT。
- **B 正确：** 资源管理权限与数据库数据访问权限是不同边界。
- **C 排除：** 网络准入不能替代数据库用户与数据权限。
- **D 排除：** 管理身份配置不等于已向该用户授予所需对象权限。

依据：[Azure SQL 安全概述](https://learn.microsoft.com/en-us/azure/azure-sql/database/security-overview)。

### Q09

**正确答案：D。** TDE 解决静态数据保护；合法查询返回的明文仍受数据库权限控制。

- **A 排除：** 保护传输链路，不加密离线文件与备份。
- **B 排除：** 改变显示，不加密数据库文件。
- **C 排除：** 列加密不等于题设要求的整个数据库文件和日志静态加密。
- **D 正确：** 在存储层处理数据库文件、日志与相关备份的加密。

依据：[透明数据加密](https://learn.microsoft.com/en-us/azure/azure-sql/database/transparent-data-encryption-tde-overview)。

### Q10

**正确答案：A。** Always Encrypted 的关键是密钥和客户端边界，还需评估查询支持及运维流程。

- **A 正确：** 将密钥与数据库引擎隔离，由授权客户端处理加解密。
- **B 排除：** 掩码不是针对高权限管理员的加密边界。
- **C 排除：** 引擎读入数据后可解密，不能满足该隔离目标。
- **D 排除：** TLS 保护传输链路，不隔离引擎中的明文。

依据：[Always Encrypted](https://learn.microsoft.com/en-us/sql/relational-databases/security/encryption/always-encrypted-database-engine)。

### Q11

**正确答案：B、C。** 私有路径与公共访问限制需分别配置，并从实际客户端验证 DNS 和连接。

- **A 排除：** 此设置不能保证仅走私有终结点。
- **B 正确：** 让正常服务器域名从客户端解析到私有路径。
- **C 正确：** 创建私有终结点本身不会自动关闭公共访问。
- **D 排除：** Azure SQL 连接需要使用正确的服务器 FQDN。

依据：[Azure SQL Private Link](https://learn.microsoft.com/en-us/azure/azure-sql/database/private-endpoint-overview)。

### Q12

**正确答案：B。** RLS 适合集中实施行规则；应用必须可靠设置上下文并防止身份伪造。

- **A 排除：** 遮蔽列显示，不按租户过滤数据行。
- **B 正确：** 可通过安全谓词限制行访问。
- **C 排除：** 静态加密不实施行级访问规则。
- **D 排除：** 不能由数据库集中保证遗漏谓词时仍实施行限制。

依据：[行级安全](https://learn.microsoft.com/en-us/sql/relational-databases/security/row-level-security)。

## 三、监视、配置与优化数据库

### Q13

**正确答案：D。** Query Store 支持回溯计划回归，仍需核实是否已启用并有相应时间段的数据。

- **A 排除：** 缓存被淘汰或重启后可能缺少发布前的计划与历史。
- **B 排除：** 资源曲线不能直接给出目标查询的历史计划。
- **C 排除：** 能收集后续事件，不能补回未采集的发布前数据。
- **D 正确：** 保留查询、计划和按时间窗口聚合的运行历史。

依据：[Query Store](https://learn.microsoft.com/en-us/sql/relational-databases/performance/monitoring-performance-by-using-the-query-store)。

### Q14

**正确答案：B。** 先取证阻塞链、事务和 SQL，再选择提交、回滚或修复事务边界等措施。

- **A 排除：** 可能读取不一致数据，改变业务语义。
- **B 正确：** 找到源头后才能判断如何处理。
- **C 排除：** 不直接解释当前锁链，且可能加重阻塞。
- **D 排除：** 会中断业务且可能保留真正阻塞源。

依据：[阻塞诊断](https://learn.microsoft.com/en-us/troubleshoot/sql/database-engine/performance/understand-resolve-blocking)。

### Q15

**正确答案：D。** 统计信息是重要线索；还需结合谓词、参数和数据倾斜解释估计偏差。

- **A 排除：** 可能把依赖过期估计的差计划固定下来。
- **B 排除：** 物理碎片与行数估计不是同一问题。
- **C 排除：** 会引发广泛重编译，且未修正估计的数据来源。
- **D 正确：** 优化器依赖统计信息估计行数。

依据：[统计信息](https://learn.microsoft.com/en-us/sql/relational-databases/statistics/statistics)。

### Q16

**正确答案：C。** 索引设计应围绕实际查询和负载，用执行计划与读写指标验证收益。

- **A 排除：** 没有围绕 CustomerId 谓词设计访问路径。
- **B 排除：** 不能直接覆盖题设的过滤与返回列。
- **C 正确：** 可覆盖过滤与投影，但需评估写成本。
- **D 排除：** 重建不自动补齐缺少的返回列。

依据：[索引设计](https://learn.microsoft.com/en-us/sql/relational-databases/sql-server-index-design-guide)。

### Q17

**正确答案：A、C。** 调优结论需要基线和可比条件；正确性与写入成本也要验证。

- **A 正确：** 建立可比较的资源与响应时间基线。
- **B 排除：** 缓存状态不同，不能把差异全部归因于调优。
- **C 正确：** 控制语义与负载，才能解释性能变化。
- **D 排除：** 极值与语义差异不足以代表负载收益。

依据：[Azure SQL 性能监视](https://learn.microsoft.com/en-us/azure/azure-sql/database/monitor-tune-overview)。

### Q18

**正确答案：D。** CHECKDB 检查完整性；发现损坏后应制定恢复方案，不能直接将有数据损失的修复当常规操作。

- **A 排除：** 更新优化器统计信息，不替代完整性检查。
- **B 排除：** 推动脏页写盘，不检查所有对象完整性。
- **C 排除：** 清理计划缓存，不是完整性检查。
- **D 正确：** 用于数据库完整性检查。

依据：[DBCC CHECKDB](https://learn.microsoft.com/en-us/sql/t-sql/database-console-commands/dbcc-checkdb-transact-sql)。

## 四、配置与管理任务自动化

### Q19

**正确答案：D。** 自动化机制需按平台选择；SQL Database 可评估 Elastic Jobs。

- **A 排除：** 该平台不提供实例内 SQL Server Agent。
- **B 排除：** 触发器由相应数据事件触发，不是定时调度器。
- **C 排除：** 自动调优不作为任意 T-SQL 维护脚本的调度服务。
- **D 正确：** 面向一个或多个 SQL Database 目标执行计划任务。

依据：[Elastic Jobs](https://learn.microsoft.com/en-us/azure/azure-sql/database/elastic-jobs-overview)。

### Q20

**正确答案：B。** 先定位作业步骤及上下文，再区分脚本错误、权限、网络或资源问题。

- **A 排除：** 题设是已触发后失败，应先读取具体步骤错误。
- **B 正确：** 可定位实际错误及权限边界。
- **C 排除：** 手工会话与定时作业的身份和数据库上下文可能不同。
- **D 排除：** 会扩大权限并丢失根因证据。

依据：[SQL Server Agent](https://learn.microsoft.com/en-us/ssms/agent/sql-server-agent)。

### Q21

**正确答案：A。** 题眼是“指定部署已失败”和“资源级操作明细”：用 deployment operation group list。validate 检查模板，what-if 预测变更，均不替代失败记录；重试前应检查已创建资源状态。

- **A 正确：** 列出该次资源组部署的资源级操作，适合定位失败操作与错误。
- **B 排除：** 显示当前数据库列表，不提供该次部署的资源操作明细。
- **C 排除：** 重新验证模板，不读取指定已发生部署的操作历史。
- **D 排除：** 预测将来部署差异，不是已失败部署的操作记录。

依据：[Azure CLI deployment operation group list](https://learn.microsoft.com/en-us/cli/azure/deployment/operation/group?view=azure-cli-latest#az-deployment-operation-group-list)。

### Q22

**正确答案：B。** Elastic Jobs 可能重试；任务应考虑幂等、事务及执行历史，而非假定只运行一次。

- **A 排除：** 第一次可能已提交，重试会产生重复副作用。
- **B 正确：** 避免重试放大副作用。
- **C 排除：** 延长等待不解决部分成功后的重复执行。
- **D 排除：** 通知不与数据库事务构成可靠的一次处理边界。

依据：[Elastic Jobs](https://learn.microsoft.com/en-us/azure/azure-sql/database/elastic-jobs-overview)。

### Q23

**正确答案：A、D。** 计划控制何时运行；作业失败通知需可用的邮件配置、操作员及通知条件。事件告警与作业结果通知不要混为一谈。

- **A 正确：** 需要通知通道、接收者和作业通知条件。
- **B 排除：** 事件告警不自动替代指定作业的失败通知。
- **C 排除：** 有接收者不表示作业会自动发送失败通知。
- **D 正确：** 定义夜间触发条件并确保调度器可运行。

依据：[SQL Server Agent](https://learn.microsoft.com/en-us/ssms/agent/sql-server-agent)。

### Q24

**正确答案：A。** 动态目标便于覆盖新库，但需验证枚举权限和排除范围，避免意外触达。

- **A 正确：** 可按逻辑服务器或弹性池枚举目标，并设置排除项。
- **B 排除：** 不会自动涵盖之后新增的目标库。
- **C 排除：** 目标类型不覆盖新增库。
- **D 排除：** 增加并发不改变目标组的成员定义。

依据：[Elastic Jobs](https://learn.microsoft.com/en-us/azure/azure-sql/database/elastic-jobs-overview)。

## 五、规划与配置高可用和灾难恢复

### Q25

**正确答案：D。** 先明确恢复点和恢复时间，再评估备份、复制、切换及应用重连。

- **A 排除：** 把数据损失窗口和恢复时间互换。
- **B 排除：** 题设允许五分钟损失，不是要求零损失。
- **C 排除：** 将数据损失目标误用为停机恢复目标。
- **D 正确：** RPO 对应允许的数据损失窗口，RTO 对应服务恢复时间。

依据：[SQL Database 业务连续性](https://learn.microsoft.com/en-us/azure/azure-sql/database/business-continuity-high-availability-disaster-recover-hadr-overview)。

### Q26

**正确答案：C。** 复制应对可用性问题，时间点还原可应对保留窗口内的逻辑误操作，恢复后还需核验与取回数据。

- **A 排除：** 切换角色不会撤销已经复制过去的删除。
- **B 排除：** 执行计划不保存可还原的业务行。
- **C 正确：** 可获得逻辑错误发生前的数据副本。
- **D 排除：** 需要依据误删时间和可用恢复点选择，不能保证最近完整备份符合需求。

依据：[Azure SQL 自动备份](https://learn.microsoft.com/en-us/azure/azure-sql/database/automated-backups-overview)。

### Q27

**正确答案：A。** 抓住“Azure SQL Database 自动备份”和“多年历史保留”：选 LTR；STR 决定短期 PITR 窗口，备份冗余与复制分别解决不同问题。

- **A 正确：** LTR 可按年保留指定自动完整备份，支持该七年保留要求。
- **B 排除：** STR 面向短期 PITR，不能用七年 STR 替代 LTR。
- **C 排除：** 复制当前状态，不提供七年前的独立恢复副本。
- **D 排除：** 改变存储冗余不等于延长备份保留期限。

依据：[长期备份保留](https://learn.microsoft.com/en-us/azure/azure-sql/database/long-term-retention-overview)。

### Q28

**正确答案：D。** 故障转移组基于复制提供切换机制；应验证连接重试、网络与数据库依赖。

- **A 排除：** 可提供副本，但没有题设要求的组侦听器与组切换管理。
- **B 排除：** 保护可用区故障，不提供跨区域数据库切换。
- **C 排除：** 备份恢复不是在线复制与侦听器切换。
- **D 正确：** 提供组管理与侦听器终结点。

依据：[SQL Database 故障转移组](https://learn.microsoft.com/en-us/azure/azure-sql/database/failover-group-sql-db)。

### Q29

**正确答案：B、C。** 时间点恢复需要完整基础与连续日志链；还需评估尾日志、密钥及目标时间可达性。

- **A 排除：** 差异备份依赖对应完整备份。
- **B 正确：** 提供正确的数据备份基础。
- **C 正确：** 需按顺序重放至目标点。
- **D 排除：** 文件副本不能替代完整、连续且可验证的备份链。

依据：[SQL Server 完整恢复过程](https://learn.microsoft.com/en-us/sql/relational-databases/backup-restore/complete-database-restores-full-recovery-model)。

### Q30

**正确答案：A。** 恢复演练应从备份可用性延伸到业务验证，不只检查备份任务状态。

- **A 正确：** 验证了恢复过程与结果。
- **B 排除：** 能检查备份集可读性等，但不替代实际还原与业务验证。
- **C 排除：** 校验和不证明恢复链完整和应用能重连。
- **D 排除：** 任务成功不证明能够在目标时间内恢复业务。

依据：[SQL Server 完整恢复过程](https://learn.microsoft.com/en-us/sql/relational-databases/backup-restore/complete-database-restores-full-recovery-model)。

## 补充与进阶 6：规划与实现数据平台资源

### Q31

**正确答案：D。** 平台选择要同时满足兼容与责任要求；MI 是优先评估对象，不代表所有实例特性都无需验证。

- **A 排除：** 不能直接照搬实例级 Agent 与跨库依赖。
- **B 排除：** 可兼容，但相对于 MI 保留更多维护责任。
- **C 排除：** 弹性池不提供等同托管实例的 SQL Agent 与跨库能力。
- **D 正确：** 最符合实例依赖与托管目标，仍需兼容性评估。

依据：[Azure SQL 平台选择](https://learn.microsoft.com/en-us/azure/azure-sql/azure-sql-iaas-vs-paas-what-is-overview)。

### Q32

**正确答案：B。** Link 可减少最终停写时间，但网络、版本、实例对象及切换步骤需单独准备。

- **A 排除：** 不会持续追踪源端后续变更，且存在双端写入风险。
- **B 正确：** 基于分布式可用性组实现近实时复制，可用于迁移。
- **C 排除：** 一次性导出不负责持续同步后续修改。
- **D 排除：** 连接路由不复制数据。

依据：[Managed Instance link](https://learn.microsoft.com/en-us/azure/azure-sql/managed-instance/managed-instance-link-feature-overview)。

### Q33

**正确答案：D。** 低停机迁移需要明确写入边界、验证和回退条件；复制建立成功不等于迁移验收完成。

- **A 排除：** 可能遗漏切换窗口内源端提交。
- **B 排除：** ONLINE 不证明同步、数据与实例依赖完整。
- **C 排除：** 行数相同不能单独证明内容与应用路径正确。
- **D 正确：** 避免切换期间出现额外写入与遗漏。

依据：[Managed Instance link](https://learn.microsoft.com/en-us/azure/azure-sql/managed-instance/managed-instance-link-feature-overview)。

### Q34

**正确答案：A。** 选型线索是容量、存储增长方式及命名只读副本，不是只看“需要更快”。命名副本和大容量架构指向 Hyperscale；上线参数仍需按区域和当前支持情况核对。

- **A 正确：** 容量与命名副本架构匹配题设。
- **B 排除：** 不能仅凭扩充该层级计算就获得题设的数十 TB 与命名副本架构。
- **C 排除：** 适合低延迟等场景，但不提供题设的 Hyperscale 容量和命名副本模型。
- **D 排除：** 共享 DTU 预算不等于单库数十 TB 的存储与命名副本能力。

依据：[Hyperscale](https://learn.microsoft.com/en-us/azure/azure-sql/database/service-tier-hyperscale)。

### Q35

**正确答案：C、D。** 表分区可以改善管理和特定访问模式，不能替代查询与索引设计。

- **A 排除：** 表分区仍位于同一数据库，不能直接替代分片。
- **B 排除：** 谓词形式与计划会影响能否消除分区。
- **C 正确：** 并非所有查询都只访问一个分区。
- **D 正确：** 两者分别负责区间划分和映射。

依据：[表和索引分区](https://learn.microsoft.com/en-us/sql/relational-databases/partitions/partitioned-tables-and-indexes)。

### Q36

**正确答案：A。** RIGHT/LEFT 描述边界值归属，设计日期分区时应明确各区间的包含关系。

- **A 正确：** RANGE RIGHT 将边界值包含在右侧。
- **B 排除：** 边界定义不表示丢弃数据。
- **C 排除：** 这是 RANGE LEFT 的边界归属。
- **D 排除：** 每行只归属一个分区。

依据：[表和索引分区](https://learn.microsoft.com/en-us/sql/relational-databases/partitions/partitioned-tables-and-indexes)。

### Q37

**正确答案：C。** 压缩是空间、I/O 与 CPU 的权衡，适合按工作负载试验而非统一启用。

- **A 排除：** 降低填充率通常保留更多空闲空间，不是压缩页数。
- **B 排除：** 统计信息影响估计，不实施行或页压缩。
- **C 正确：** 压缩可降低页数，但增加压缩和解压成本。
- **D 排除：** 压缩有 CPU 成本，必须比较实际负载。

依据：[数据压缩](https://learn.microsoft.com/en-us/sql/relational-databases/data-compression/data-compression)。

### Q38

**正确答案：D。** 分片扩大数据分布边界；分区不自动提供跨库租户路由。

- **A 排除：** 分区不提供跨独立数据库的 TenantId 路由。
- **B 排除：** 弹性池共享算力，不自动拆分或路由租户数据。
- **C 排除：** 只读副本不能作为多个独立分片接受任意写入。
- **D 正确：** 跨数据库分配数据，需要路由与跨分片处理设计。

依据：[表和索引分区](https://learn.microsoft.com/en-us/sql/relational-databases/partitions/partitioned-tables-and-indexes)、[Azure SQL 分片与弹性数据库工具](https://learn.microsoft.com/en-us/azure/azure-sql/database/elastic-scale-introduction)。

### Q39

**正确答案：B。** Fabric SQL database 与 Warehouse、分析终结点不同；需按事务需求及具体限制选型。

- **A 排除：** Warehouse 主要面向分析，不是题设 OLTP 数据库的直接替代。
- **B 正确：** 面向事务负载并与 Fabric 分析体验集成。
- **C 排除：** 文件/湖表并不自动成为支持原应用连接的事务数据库。
- **D 排除：** 语义模型负责分析，不提供相同事务数据库能力。

依据：[Fabric SQL database](https://learn.microsoft.com/en-us/fabric/database/sql/overview)。

### Q40

**正确答案：D。** 区分 copy 与 move 的源库结果，并检查区域、更新策略、密钥等支持条件；原有 PITR 备份不会随操作搬迁。

- **A 排除：** move 完成后移除源库，不满足保留源库在线。
- **B 排除：** PITR 恢复指定过去时间点，与在线 copy 的目标不同。
- **C 排除：** 持续复制连接与完成后独立使用的 copy 操作不同。
- **D 正确：** copy 完成后保留源库；仍需验证目标和依赖。

依据：[MI 数据库 copy/move](https://learn.microsoft.com/en-us/azure/azure-sql/managed-instance/database-copy-move-how-to)。

### Q41

**正确答案：A、D。** IaaS 提供控制权，同时需要建立可验证的维护、保护和恢复安排。

- **A 正确：** 虚拟机在线不代表数据库恢复目标已满足。
- **B 排除：** 自动化机制仍需检查支持范围、维护窗口与验证。
- **C 排除：** 快照不自动等价于完整的原生备份与日志恢复链。
- **D 正确：** IaaS 提供控制权，也保留相应维护责任。

依据：[Azure SQL 平台选择](https://learn.microsoft.com/en-us/azure/azure-sql/azure-sql-iaas-vs-paas-what-is-overview)。

### Q42

**正确答案：A。** 弹性池共享资源，峰值重叠时也可能耗尽；要观察池与单库两个层面。

- **A 正确：** 从共享资源瓶颈出发制定容量调整。
- **B 排除：** 放宽单库限制不会增加池总预算。
- **C 排除：** 不符合弹性池预配共享资源模型，也不能处理峰值。
- **D 排除：** 备份冗余不解决计算资源争用。

依据：[弹性池](https://learn.microsoft.com/en-us/azure/azure-sql/database/elastic-pool-overview)。

## 补充与进阶 7：实现安全环境

### Q43

**正确答案：A。** 身份认证、数据库用户与最小权限需配套；还应检查身份对象和服务端配置。

- **A 正确：** 托管身份令牌不替代数据库内授权。
- **B 排除：** 资源管理角色不自动授予 SQL 数据访问权限。
- **C 排除：** 仍需管理 SQL 密码，不符合免保存 SQL 密码的目标。
- **D 排除：** 不等价于给应用身份建立数据库用户与最小权限。

依据：[数据库用户](https://learn.microsoft.com/en-us/sql/relational-databases/security/authentication-access/create-a-database-user)。

### Q44

**正确答案：D。** RLS 谓词依赖可信输入；共享连接必须正确初始化上下文，并按风险约束直接访问。

- **A 排除：** 连接复用可能服务不同租户，需正确初始化和验证上下文。
- **B 排除：** RLS 依赖的上下文不可信，可能跨租户读取。
- **C 排除：** 不能保证漏加应用谓词的访问仍被限制。
- **D 正确：** 防止前一请求上下文泄漏和身份伪造。

依据：[行级安全](https://learn.microsoft.com/en-us/sql/relational-databases/security/row-level-security)。

### Q45

**正确答案：B。** 审计需要匹配事件范围、存储和保留要求，并验证实际记录，不是启用开关即可保证合规。

- **A 排除：** 性能历史不等价于符合要求的数据库审计。
- **B 正确：** 记录所需事件并供集中审阅。
- **C 排除：** 变更跟踪不记录完整数据库访问审计事件。
- **D 排除：** 安全威胁告警不替代所需访问事件的审计记录。

依据：[Azure SQL 审计](https://learn.microsoft.com/en-us/azure/azure-sql/database/auditing-overview)。

### Q46

**正确答案：B。** DDM 适合减少暴露，不应当作对抗恶意高权限查询的安全边界。

- **A 排除：** 有密钥的客户端可解密原值，不自动实现客服所需显示掩码。
- **B 正确：** 在查询结果中为非特权用户遮蔽显示。
- **C 排除：** 限制行范围，不对可见行的手机号做部分遮蔽。
- **D 排除：** 合法查询得到原列值，不提供显示掩码。

依据：[动态数据掩码](https://learn.microsoft.com/en-us/sql/relational-databases/security/dynamic-data-masking)。

### Q47

**正确答案：B、C。** 按威胁模型选择加密层：磁盘保护、链路保护和客户端列加密各有边界。

- **A 排除：** TDE 的存储层加密不改变合法查询的明文结果。
- **B 正确：** 它主要保护静态文件及相关备份。
- **C 正确：** 客户端与密钥访问是加解密的重要条件。
- **D 排除：** 普通 Always Encrypted 随机化加密不支持任意范围计算。

依据：[Always Encrypted](https://learn.microsoft.com/en-us/sql/relational-databases/security/encryption/always-encrypted-database-engine)。

### Q48

**正确答案：C。** Secure enclave 是明确的信任与计算边界变化，需检查平台、证明机制和查询支持。

- **A 排除：** 确定性加密支持等值场景，不等价于 enclave 的丰富机密计算。
- **B 排除：** 不能保持客户端列加密与 DBA 明文隔离目标。
- **C 正确：** 扩展保密计算能力，但支持情况依平台、版本与配置。
- **D 排除：** 索引本身不赋予 enclave 计算能力。

依据：[Always Encrypted with secure enclaves](https://learn.microsoft.com/en-us/sql/relational-databases/security/encryption/always-encrypted-enclaves)。

### Q49

**正确答案：C。** 从实际应用环境检查 DNS 和路由；仅有私有终结点资源不证明流量已走私网。

- **A 排除：** 这可能允许公共访问，却不会把 DNS 解析改为私有地址。
- **B 排除：** 连接策略不替代私有 DNS 与网络路径配置。
- **C 正确：** 正确配置需要让正常服务器 FQDN 解析到私有路径。
- **D 排除：** 连接 Azure SQL Database 应使用正常服务器 FQDN。

依据：[Azure SQL Private Link](https://learn.microsoft.com/en-us/azure/azure-sql/database/private-endpoint-overview)。

### Q50

**正确答案：D。** 认证回答是谁，授权回答能做什么；应修正具体权限。

- **A 排除：** 资源管理角色不补足过程的 SQL 执行权限。
- **B 排除：** 已经连接成功，IP 准入不解决对象级授权。
- **C 排除：** 重编译不会授予用户缺失的执行权限。
- **D 正确：** 连接成功表明需要聚焦授权。

依据：[Azure SQL 安全概述](https://learn.microsoft.com/en-us/azure/azure-sql/database/security-overview)。

### Q51

**正确答案：B。** 权限可能经多个角色或直接授权累积。题设无 DENY，撤回 roleA 授权后仍可通过 roleB 读取；排障应检查有效权限与全部来源。

- **A 排除：** REVOKE 仅作用于指定授权来源。
- **B 正确：** 移除 roleA 的授权不消除从 roleB 获得的权限。
- **C 排除：** 移除授权与显式拒绝的含义不同。
- **D 排除：** 题设 roleB 权限一直有效，并非本次新增授权。

依据：[对象权限 REVOKE](https://learn.microsoft.com/en-us/sql/t-sql/statements/revoke-object-permissions-transact-sql)。

### Q52

**正确答案：C。** Ledger 提供篡改可发现性，需妥善保存和验证摘要；它不替代授权、备份或隐私保护。

- **A 排除：** 保存版本历史不等价于 Ledger 的密码学篡改证据。
- **B 排除：** CDC 用于捕获变更，不提供相同的 Ledger 完整性证明。
- **C 正确：** 提供可加密验证的防篡改证据。
- **D 排除：** 缺少受保护摘要与验证，不能单独证明表历史未被篡改。

依据：[Ledger](https://learn.microsoft.com/en-us/sql/relational-databases/security/ledger/ledger-overview)。

### Q53

**正确答案：C。** 区分 TDE、数据库主密钥、证书与会话中的对称密钥。使用 ENCRYPTBYKEY 前需打开对应对称密钥；保护关系与权限仍应已正确配置。

- **A 排除：** 关闭密钥与目标相反。
- **B 排除：** 设置 TDE 不替代显式打开用于列值加密的对称密钥。
- **C 正确：** 先在当前会话打开对称密钥，供后续 ENCRYPTBYKEY 使用。
- **D 排除：** 主密钥可用不表示 AppKey 已在当前会话打开。

依据：[使用对称密钥加密列](https://learn.microsoft.com/en-us/sql/relational-databases/security/encryption/encrypt-a-column-of-data)。

### Q54

**正确答案：A、C。** 先向角色授予指定过程的对象级 EXECUTE，再用 ALTER ROLE ... ADD MEMBER 分配成员。过程内部访问仍需检查所有权链或执行上下文。

- **A 正确：** 只授权指定过程。
- **B 排除：** 允许直接修改用户表，超出仅执行过程的需求。
- **C 正确：** 将用户加入已配置对象权限的角色。
- **D 排除：** 数据库级 EXECUTE 范围过大。

依据：[对象权限 GRANT](https://learn.microsoft.com/en-us/sql/t-sql/statements/grant-object-permissions-transact-sql)、[ALTER ROLE](https://learn.microsoft.com/en-us/sql/t-sql/statements/alter-role-transact-sql)。

### Q55

**正确答案：C。** Change Tracking 有数据库和表两个启用层级。它适合识别哪些主键发生变化；若要读取旧/新列值历史，应另行评估 CDC 等机制，并验证同步版本仍在保留期内。

- **A 排除：** 题设数据库级尚未启用，缺少先决步骤。
- **B 排除：** 数据库开关不自动为所有用户表启用跟踪。
- **C 正确：** Change Tracking 必须先在数据库级启用，再在表级启用；被跟踪表需有主键。
- **D 排除：** 恢复模式与备份链不替代 Change Tracking 配置。

依据：[启用与禁用 Change Tracking](https://learn.microsoft.com/en-us/sql/relational-databases/track-changes/enable-and-disable-change-tracking-sql-server)。

### Q56

**正确答案：A。** 区分网络来源限制、私有地址、认证和数据授权，不能互相替代。

- **A 正确：** 服务终结点与 Private Link 的网络模型不同。
- **B 排除：** 服务终结点不等价于 Private Endpoint 的私有网卡地址。
- **C 排除：** 网络准入不授予数据库用户与对象权限。
- **D 排除：** 仍需审查服务器的其他网络访问设置与规则。

依据：[Azure SQL 安全概述](https://learn.microsoft.com/en-us/azure/azure-sql/database/security-overview)。

### Q57

**正确答案：C。** 跨实例迁移需处理登录与用户映射；可在确认身份后使用 ALTER USER ... WITH LOGIN 等机制。

- **A 排除：** 登录名称相同不保证 SID 与库内用户匹配。
- **B 排除：** 用户与登录映射失败不能靠角色成员关系修复。
- **C 正确：** 登录名相同并不保证 SID 相同。
- **D 排除：** 绕开目标库不能恢复目标库的用户映射。

依据：[数据库用户](https://learn.microsoft.com/en-us/sql/relational-databases/security/authentication-access/create-a-database-user)。

### Q58

**正确答案：A。** 区分“哪些行变了”和“每次怎样变”：本题需要 CDC 的全部变更，并选择 all update old 获取更新前后值。不能用 Change Tracking 或当前表值替代变更历史。

- **A 正确：** all update old 为更新返回前后两行，并保留范围内各次变更。
- **B 排除：** all 返回更新后的值，不返回题设要求的更新前值。
- **C 排除：** Change Tracking 主要标识变更主键，不保存各次更新的前后列值。
- **D 排除：** 无法取回已被后续更新覆盖的全部中间版本。

依据：[CDC 全部变更函数](https://learn.microsoft.com/en-us/sql/relational-databases/system-functions/cdc-fn-cdc-get-all-changes-capture-instance-transact-sql)。

## 补充与进阶 8：监视、配置与优化数据库

### Q59

**正确答案：A、B。** 先把回归限定到查询、计划和负载，再决定是否临时强制已知良好计划或进一步优化。

- **A 正确：** 用于区分计划变化与输入/流量变化。
- **B 正确：** 定位计划切换与性能回归之间的联系。
- **C 排除：** 没有建立目标查询与访问路径的证据。
- **D 排除：** 参数与采样差异可能掩盖真实回归。

依据：[Query Store](https://learn.microsoft.com/en-us/sql/relational-databases/performance/monitoring-performance-by-using-the-query-store)。

### Q60

**正确答案：B。** 计划强制应基于证据并监视失败或负载变化，不能保证长期始终最优。

- **A 排除：** 影响范围大，且不能稳定选择已验证的目标计划。
- **B 正确：** 可作为计划回归的针对性缓解手段。
- **C 排除：** 可能广泛改变优化行为，缺乏针对性。
- **D 排除：** 可能是其他场景的策略，但不直接恢复已验证的历史计划。

依据：[Query Store](https://learn.microsoft.com/en-us/sql/relational-databases/performance/monitoring-performance-by-using-the-query-store)。

### Q61

**正确答案：B。** 从估计与实际差异追查输入，验证修正后的计划和业务负载表现。

- **A 排除：** 物理碎片不能直接修复统计分布导致的估计偏差。
- **B 正确：** 估计偏差可能影响连接方式与内存授予。
- **C 排除：** 增加并行度不修正基数估计来源。
- **D 排除：** 可能把错误估计造成的回归固定下来。

依据：[统计信息](https://learn.microsoft.com/en-us/sql/relational-databases/statistics/statistics)。

### Q62

**正确答案：A。** 要看行数、I/O 和总成本，不能仅根据算子名称判断性能。

- **A 正确：** Lookup 次数大可能使替代访问路径更合适。
- **B 排除：** Seek 标签不代表整体成本最低。
- **C 排除：** 带来维护成本且不保证覆盖。
- **D 排除：** 少量 Lookup 也可能是合理计划。

依据：[索引设计](https://learn.microsoft.com/en-us/sql/relational-databases/sql-server-index-design-guide)。

### Q63

**正确答案：C。** 在保持日期语义的前提下使用范围谓词，并检查实际计划与逻辑读。

- **A 排除：** 增加传输和数据库读取。
- **B 排除：** 隐式转换与字符串比较不适合作为日期过滤替代。
- **C 正确：** 半开区间明确覆盖该年，可避免在列上计算 YEAR。
- **D 排除：** 隔离提示不修正该谓词的访问特征。

依据：[索引设计](https://learn.microsoft.com/en-us/sql/relational-databases/sql-server-index-design-guide)。

### Q64

**正确答案：B。** 事件采集应限定范围和开销，死锁图帮助定位资源顺序、事务范围与查询问题。

- **A 排除：** 有助看性能变化，但不替代死锁图的参与者与资源关系。
- **B 正确：** 可采集死锁等引擎事件。
- **C 排除：** 死锁很快被解除，轮询不保证捕获完整依赖环。
- **D 排除：** 算子信息不等价于死锁图。

依据：[Extended Events](https://learn.microsoft.com/en-us/sql/relational-databases/extended-events/extended-events)。

### Q65

**正确答案：B。** 连接空闲不代表事务关闭；处理源头时还应评估回滚时间和业务影响。

- **A 排除：** 连接空闲不等于事务已提交。
- **B 正确：** 需要检查事务及应用提交/回滚路径。
- **C 排除：** 终止等待者不提交头部阻塞源的事务。
- **D 排除：** 超时不自动修正源端的事务边界。

依据：[阻塞诊断](https://learn.microsoft.com/en-us/troubleshoot/sql/database-engine/performance/understand-resolve-blocking)。

### Q66

**正确答案：D。** 大纲仍要求了解 watcher，但实际项目需遵守产品生命周期：已停止新建和编辑，既有资源应在退役前迁移。

- **A 排除：** 2027-04-30 起现有 watcher 停止采集，不能无限期使用。
- **B 排除：** 自 2026-11-09 起不能新建或编辑，且不会 GA。
- **C 排除：** 相关数据存储不会因退役自动撤销，仍需管理。
- **D 正确：** 公告明确既有资源可运行到退役，应准备替代与告警迁移。

依据：[Database watcher 生命周期与概述](https://learn.microsoft.com/en-us/azure/azure-sql/database-watcher-overview)。

### Q67

**正确答案：A、C。** 内存压力与溢出需要结合计划、估计和并发分析，再评估索引、查询或内存反馈等措施。

- **A 正确：** 确定整体授予压力与并发资源竞争。
- **B 排除：** 磁盘空间充足不代表算子获得足够内存。
- **C 正确：** 估计差异可能导致授予不足和溢出。
- **D 排除：** 延长等待不修正授予、估计或并发原因。

依据：[智能查询处理](https://learn.microsoft.com/en-us/sql/relational-databases/performance/intelligent-query-processing-details)。

### Q68

**正确答案：C。** 资源治理适合区分负载预算；需检查版本、版本类别及策略效果，不应直接套用到不支持的平台。

- **A 排除：** 限制单查询并行度不等于按工作负载分配整体资源预算。
- **B 排除：** 身份不同本身不建立资源治理策略。
- **C 正确：** 将连接分类并为不同负载设置资源策略。
- **D 排除：** 实例总内存限制不区分报表与 OLTP 工作负载。

依据：[Resource Governor](https://learn.microsoft.com/en-us/sql/relational-databases/resource-governor/resource-governor)。

### Q69

**正确答案：D。** 仍应监视调优状态与业务表现；具体可用选项因 SQL Database、MI 等平台而异。

- **A 排除：** 与自动验证、无收益时回退机制不符。
- **B 排除：** 自动调优包含验证和相应回退机制。
- **C 排除：** 未表达该能力的自动回退行为。
- **D 正确：** 自动验证和回退是其重要机制。

依据：[自动调优](https://learn.microsoft.com/en-us/azure/azure-sql/database/automatic-tuning-overview)。

### Q70

**正确答案：A。** 维护应由实际证据驱动，并评估资源、日志、锁与维护窗口。

- **A 正确：** 按收益安排重组、重建或不操作。
- **B 排除：** 忽略页数、收益、资源和维护窗口。
- **C 排除：** 统计信息维护与物理索引维护不同。
- **D 排除：** 反复收缩可能增加碎片与资源开销，不宜作为无条件维护方案。

依据：[索引设计](https://learn.microsoft.com/en-us/sql/relational-databases/sql-server-index-design-guide)。

### Q71

**正确答案：A、B。** 题设同时存在兼容级别不足和功能被显式关闭两个障碍，需分别处理。PSP 是否实际生成计划变体还取决于查询资格与数据分布，开关打开不代表每个查询都生成多计划。

- **A 正确：** SQL Server 2022 PSP 需要相应兼容级别。
- **B 正确：** 恢复被显式关闭的功能开关。
- **C 排除：** 关闭参数嗅探不用于启用题设的 PSP。
- **D 排除：** 关闭统计更新不是 PSP 的启用步骤。

依据：[PSP 优化](https://learn.microsoft.com/en-us/sql/relational-databases/performance/parameter-sensitive-plan-optimization)、[数据库作用域配置](https://learn.microsoft.com/en-us/sql/t-sql/statements/alter-database-scoped-configuration-transact-sql)。

### Q72

**正确答案：C。** 识别配置作用域：题设要求数据库默认值，选数据库作用域配置。查询提示或 Resource Governor 限制仍可能影响实际并行度。

- **A 排除：** 设置实例级默认值，会影响其他数据库。
- **B 排除：** 只约束该查询，不设置整个业务库默认值。
- **C 正确：** 在当前数据库边界设置默认并行度。
- **D 排除：** 按工作负载治理，不等价于当前库的默认作用域配置。

依据：[ALTER DATABASE SCOPED CONFIGURATION](https://learn.microsoft.com/en-us/sql/t-sql/statements/alter-database-scoped-configuration-transact-sql)。

### Q73

**正确答案：B。** 有数据损失的修复应视为特殊恢复手段，需要明确评估；完整性错误不能当作普通性能告警。

- **A 排除：** 可能先造成不必要的数据损失。
- **B 正确：** 恢复通常比有数据损失的修复更可控。
- **C 排除：** 索引维护不能作为所有完整性损坏的统一修复。
- **D 排除：** 优化器操作不修复物理/逻辑完整性错误。

依据：[DBCC CHECKDB](https://learn.microsoft.com/en-us/sql/t-sql/database-console-commands/dbcc-checkdb-transact-sql)。

### Q74

**正确答案：D。** 用 DMV 确认等待者与阻塞来源，再结合会话、事务和锁信息追查头部阻塞源；不要仅凭一行数据直接终止会话。

- **A 排除：** 此 DMV 关注正在执行的请求，空闲但持有事务的会话还需结合其他 DMV 检查。
- **B 排除：** 锁等待不是物理损坏的证明。
- **C 排除：** 将请求会话与其阻塞来源倒置。
- **D 正确：** 正数 blocking_session_id 指向阻塞该请求的会话，等待类型补充锁等待信息。

依据：[sys.dm_exec_requests](https://learn.microsoft.com/en-us/sql/relational-databases/system-dynamic-management-objects/sys-dm-exec-requests-transact-sql)、[SQL Server 阻塞诊断](https://learn.microsoft.com/en-us/troubleshoot/sql/database-engine/performance/understand-resolve-blocking)。

## 补充与进阶 9：配置与管理任务自动化

### Q75

**正确答案：B。** 平台选择决定自动化机制；还需配置执行身份、目标和监视。

- **A 排除：** SQL Database 不提供该实例服务。
- **B 正确：** 支持多 SQL Database 的任务调度与目标定义。
- **C 排除：** 触发器不是跨库定时调度机制，也不自动覆盖新增库。
- **D 排除：** 自动调优不执行题设自定义维护脚本及目标组规则。

依据：[Elastic Jobs](https://learn.microsoft.com/en-us/azure/azure-sql/database/elastic-jobs-overview)。

### Q76

**正确答案：B。** 题设要求保留服务器动态目标，只排除一个库：在原组增加 SqlDatabase/Exclude 成员。配置后检查 target_group_members，确认服务器包含项与单库排除项都存在。

- **A 排除：** Include 会包含该库，方向与要求相反。
- **B 正确：** 以单库排除成员覆盖服务器的动态包含范围。
- **C 排除：** 会移除整台服务器的动态覆盖，其他库也不再满足要求。
- **D 排除：** 目标组名称不产生排除语义，仍需在原组设置 Exclude 成员。

依据：[Elastic Jobs T-SQL 目标组配置](https://learn.microsoft.com/en-us/azure/azure-sql/database/elastic-jobs-tsql-create-manage)。

### Q77

**正确答案：B、C。** 可靠自动化需要幂等与目标级运行记录，重试次数不能代替正确的失败处理。

- **A 排除：** 上次可能已提交，重试可能重复副作用。
- **B 正确：** 支持故障后重复执行而不重复业务效果。
- **C 正确：** 总体状态不能代替目标级结果与诊断。
- **D 排除：** 不足以定位部分失败及未达预期的目标。

依据：[Elastic Jobs](https://learn.microsoft.com/en-us/azure/azure-sql/database/elastic-jobs-overview)。

### Q78

**正确答案：C。** 未触发与触发后失败不同，先确认调度执行链，再排查步骤。

- **A 排除：** 服务停止时作业不能按该服务的计划触发。
- **B 排除：** 重试设置不启动已停止的调度服务。
- **C 正确：** 调度器必须可用，计划也必须有效。
- **D 排除：** 作业名称不改变调度器可用性。

依据：[SQL Server Agent](https://learn.microsoft.com/en-us/ssms/agent/sql-server-agent)。

### Q79

**正确答案：B。** Elastic Jobs 日期和时间采用 UTC；维护窗口应明确时区并核对实际触发记录。

- **A 排除：** 对应北京时间 17:00。
- **B 正确：** 北京时间固定为 UTC+8，减去八小时。
- **C 排除：** 不能假设服务端调度沿用浏览器时区。
- **D 排除：** 对应次日北京时间 01:00。

依据：[Elastic Jobs](https://learn.microsoft.com/en-us/azure/azure-sql/database/elastic-jobs-overview)。

### Q80

**正确答案：D。** 自动任务按其实际身份运行；先建立最小权限，再验证依赖访问。

- **A 排除：** 管理员会话权限不代表定时步骤的执行身份权限。
- **B 排除：** CmdExec 代理不是修复 T-SQL 步骤数据库授权的方式。
- **C 排除：** 修改运行频率不修复权限缺口。
- **D 正确：** 手工会话身份可能与作业不同。

依据：[SQL Server Agent](https://learn.microsoft.com/en-us/ssms/agent/sql-server-agent)。

### Q81

**正确答案：D。** 区分 parent 与 dependsOn：顶层子资源通过 parent 引用父资源时，name 只写子名称；父子关系也形成隐式依赖。

- **A 排除：** 只建立执行依赖；name 为 appdb 时没有表达完整父子资源名称。
- **B 排除：** parent 需要父资源符号，而不是名称字符串。
- **C 排除：** scope 用于部署作用域，不替代该子资源的 parent。
- **D 正确：** parent 引用资源符号，同时确定父资源和隐式依赖。

依据：[Bicep 子资源名称与 parent](https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/child-resource-name-type)。

### Q82

**正确答案：A。** 先识别资源层级：az sql db create 操作数据库；-s 指向既有逻辑服务器，--service-objective S0 指定数据库服务目标。

- **A 正确：** db create 创建数据库，S0 是 DTU 模型中的服务目标。
- **B 排除：** 创建逻辑服务器使用 server create，不是 db create。
- **C 排除：** S0 是数据库服务目标，不是逻辑服务器计算规格。
- **D 排除：** 该命令未指定复制源，数据库复制使用 db copy。

依据：[Azure CLI az sql db create](https://learn.microsoft.com/en-us/cli/azure/sql/db?view=azure-cli-latest#az-sql-db-create)。

### Q83

**正确答案：A、C。** 题设限定服务器动态目标和数据库作用域凭据：区分 master 中的发现权限与各目标库的执行权限。若直接指定单库，不应一律追加动态枚举要求。

- **A 正确：** 执行用户负责目标库内的任务权限。
- **B 排除：** 枚举与执行职责不同，db_owner 超出执行特定过程的需求。
- **C 正确：** 逻辑服务器目标需动态展开，刷新凭据负责发现数据库。
- **D 排除：** 凭据保存认证信息，目标库仍需要可认证且有适当权限的用户。

依据：[Elastic Jobs](https://learn.microsoft.com/en-us/azure/azure-sql/database/elastic-jobs-overview)。

### Q84

**正确答案：A。** 辨认 cmdlet 和参数范围：Set 修改既有库，-ElasticPoolName 指定池。入池前需核对同服务器、容量与服务配置兼容条件。

- **A 正确：** Set-AzSqlDatabase 可通过 ElasticPoolName 移动既有数据库入池。
- **B 排除：** 该命令修改既有库，题设弹性池也已存在。
- **C 排除：** ElasticPoolName 指同一服务器内的池，不是服务器名称。
- **D 排除：** 该参数明确选择弹性池，不是独立库服务目标。

依据：[Set-AzSqlDatabase](https://learn.microsoft.com/en-us/powershell/module/az.sql/set-azsqldatabase)。

## 补充与进阶 10：规划与配置高可用和灾难恢复

### Q85

**正确答案：B。** 跨区域异步复制提高恢复能力，但需要明确切换策略及可接受损失。

- **A 排除：** 侦听器解决连接重定向，不把异步复制变成同步提交。
- **B 正确：** 必须把复制延迟纳入恢复目标和故障决策。
- **C 排除：** 可读不证明所有主库提交均已复制。
- **D 排除：** 可用区保护与跨区域复制状态不同。

依据：[活动异地复制](https://learn.microsoft.com/en-us/azure/azure-sql/database/active-geo-replication-overview)。

### Q86

**正确答案：C。** 计划演练要验证切换前状态、应用重试和切换后数据一致性。

- **A 排除：** 可读不等于复制已追平。
- **B 排除：** 没有利用计划切换时可等待同步的条件。
- **C 正确：** 计划切换与紧急强制切换条件不同。
- **D 排除：** 改连不等于将复制关系中的辅助库安全提升为主库。

依据：[SQL Database 故障转移组](https://learn.microsoft.com/en-us/azure/azure-sql/database/failover-group-sql-db)。

### Q87

**正确答案：D。** HA/DR 验收必须包含应用连接与业务请求，不能止于数据库角色变更。

- **A 排除：** 可能继续连接旧区域，绕过故障转移组侦听器。
- **B 排除：** DNS 正确不能证明新主库的访问路径和授权可用。
- **C 排除：** 切换仍可能有瞬态失败，需正确的重连处理。
- **D 正确：** 数据库角色切换不等于应用端已能重连。

依据：[SQL Database 故障转移组](https://learn.microsoft.com/en-us/azure/azure-sql/database/failover-group-sql-db)。

### Q88

**正确答案：A。** 先确认备份时间与差异基础，再恢复完整、差异和后续连续日志。中间保持 NORECOVERY，在覆盖目标点的日志上使用 STOPAT，最后 RECOVERY；晚于目标点的数据备份不能用来倒退恢复。

- **A 正确：** 数据备份早于目标，先建立基础，再按日志链重放到目标点并上线。
- **B 排除：** 不能在日志已重放到目标后再倒回应用较早的差异备份。
- **C 排除：** 在中间步骤 RECOVERY 会结束当前还原序列。
- **D 排除：** 差异备份不能脱离对应完整备份作为还原起点。

依据：[SQL Server 时间点还原](https://learn.microsoft.com/en-us/sql/relational-databases/backup-restore/restore-a-sql-server-database-to-a-point-in-time-full-recovery-model)。

### Q89

**正确答案：C。** 恢复模式、基础备份和日志备份是共同条件，目标只能覆盖已建立的有效恢复链。

- **A 排除：** SIMPLE 不支持所需日志备份链。
- **B 排除：** 切换后还需建立可用于日志链的备份基础。
- **C 正确：** 仅改模式不能凭空补出过去的日志链。
- **D 排除：** 差异备份不能提供任意时刻的日志重放。

依据：[SQL Server 完整恢复过程](https://learn.microsoft.com/en-us/sql/relational-databases/backup-restore/complete-database-restores-full-recovery-model)。

### Q90

**正确答案：C。** 同时满足恢复点和上线状态：STOPAT 控制日志应用终点，RECOVERY 完成恢复。需要保留后续还原步骤时才保持 NORECOVERY。

- **A 排除：** 未指定 STOPAT，会重放到日志末尾，包含误操作。
- **B 排除：** 停在目标点但保持还原状态，尚未满足立即上线。
- **C 正确：** STOPAT 限定目标点，RECOVERY 完成序列并上线。
- **D 排除：** 10:15 晚于误操作提交时间。

依据：[SQL Server 时间点还原](https://learn.microsoft.com/en-us/sql/relational-databases/backup-restore/restore-a-sql-server-database-to-a-point-in-time-full-recovery-model)。

### Q91

**正确答案：C。** 分别设计可用区、区域和逻辑误操作三个层面的恢复机制。

- **A 排除：** 可用区是同一区域内的故障边界。
- **B 排除：** 区域内冗余不自动提供跨区域主库。
- **C 正确：** 可用区与区域是不同故障边界。
- **D 排除：** 同区域资源可能共同受区域故障影响，仍需独立设计。

依据：[SQL Database 业务连续性](https://learn.microsoft.com/en-us/azure/azure-sql/database/business-continuity-high-availability-disaster-recover-hadr-overview)。

### Q92

**正确答案：A。** 恢复方案应包含密钥和证书的可用性与受控保管，不能只保存数据备份文件。

- **A 正确：** 备份可读性依赖相应证书/密钥。
- **B 排除：** 不能凭备份文件重建缺失解密材料。
- **C 排除：** 私钥缺失仍可能无法解密备份。
- **D 排除：** 同名不等于相同密钥材料。

依据：[SQL Server 备份加密与恢复先决条件](https://learn.microsoft.com/en-us/sql/relational-databases/backup-restore/backup-encryption)。

### Q93

**正确答案：A。** 自动切换要同时满足同步提交、自动模式、SYNCHRONIZED、群集仲裁及健康/故障策略条件。题设已明确这些条件，区别于只开启同步提交或异步辅助的场景。

- **A 正确：** 仍依赖健康检测、模式和群集等先决条件。
- **B 排除：** 已同步的 AG 副本不按日志传送方式手工补日志。
- **C 排除：** 自动切换仍依赖群集仲裁与健康条件。
- **D 排除：** 正常 AG 故障转移不是同一库的双主写入。

依据：[Always On 可用性组](https://learn.microsoft.com/en-us/sql/database-engine/availability-groups/windows/overview-of-always-on-availability-groups-sql-server)。

### Q94

**正确答案：C。** 方案要按实例/数据库边界、存储、连接和灾备目标选择，Azure VM 还需检查支持的存储与网络架构。

- **A 排除：** 这是把 AG 的副本模型套到传统 FCI。
- **B 排除：** 实例故障转移不等于自动跨区域存储复制。
- **C 正确：** 保护层级和存储架构不同。
- **D 排除：** 常规 AG 主要保护选定用户数据库，实例依赖需另行处理。

依据：[Always On 故障转移群集实例](https://learn.microsoft.com/en-us/sql/sql-server/failover-clusters/windows/always-on-failover-cluster-instances-sql-server)。

### Q95

**正确答案：C。** 应监视备份、复制和还原各阶段延迟，并明确手工切换及数据损失窗口。

- **A 排除：** 这是同步副本思路，不是日志备份/复制/还原链。
- **B 排除：** 不是日志传送的事务日志备份还原机制。
- **C 正确：** 这些步骤共同维持辅助库数据。
- **D 排除：** 日志传送不是多主冲突合并。

依据：[日志传送](https://learn.microsoft.com/en-us/sql/database-engine/log-shipping/about-log-shipping-sql-server)。

### Q96

**正确答案：B。** 按备份、复制、还原分段诊断，而不是只看辅助库总体落后。

- **A 排除：** 复制正常而还原落后，应先检查辅助端还原阶段。
- **B 正确：** 区分有意延迟与还原失败。
- **C 排除：** 不能直接修复辅助库还原作业失败或有意延迟。
- **D 排除：** 可能破坏连续还原链。

依据：[日志传送](https://learn.microsoft.com/en-us/sql/database-engine/log-shipping/about-log-shipping-sql-server)。

### Q97

**正确答案：C。** 题眼是“额外完整备份且不改变差异基础”：选 COPY_ONLY。URL 是目标介质；认证、压缩和校验和与是否改变差异基础是不同维度。

- **A 排除：** 生成差异备份，不是题设要求的额外完整备份。
- **B 排除：** 压缩不阻止普通完整备份改变差异基础。
- **C 正确：** 仅复制完整备份独立于常规序列，不改变差异基础。
- **D 排除：** 校验和用于检测介质/数据问题，不改变完整备份的基础语义。

依据：[仅复制备份](https://learn.microsoft.com/en-us/sql/relational-databases/backup-restore/copy-only-backups-sql-server)、[备份到 Azure Blob URL](https://learn.microsoft.com/en-us/sql/relational-databases/backup-restore/sql-server-backup-to-url)。

### Q98

**正确答案：A。** 恢复时间点和目标库需明确，恢复后验证及生产切换是单独步骤。

- **A 正确：** 不是无条件原地撤销当前库的所有操作。
- **B 排除：** SQL Database PITR 通常生成恢复数据库，不原地撤销全部操作。
- **C 排除：** 不一定回到指定历史时间点。
- **D 排除：** 修改保留策略不产生目标时间的恢复数据库。

依据：[Azure SQL 自动备份](https://learn.microsoft.com/en-us/azure/azure-sql/database/automated-backups-overview)。

### Q99

**正确答案：A。** RTO 应覆盖关键恢复路径及应用验证；先量化瓶颈，再调整策略并复测。

- **A 正确：** 目标要以实际流程耗时检验。
- **B 排除：** 这主要影响数据损失窗口，不能证明 RTO 达标。
- **C 排除：** 修改另一个指标不改善实际恢复时间。
- **D 排除：** 不反映从故障到业务恢复的实际耗时。

依据：[SQL Database 业务连续性](https://learn.microsoft.com/en-us/azure/azure-sql/database/business-continuity-high-availability-disaster-recover-hadr-overview)。

### Q100

**正确答案：A。** HA/DR 的完成标准应包含数据、实例与外部依赖、应用访问及恢复目标。

- **A 正确：** 数据库角色就绪只证明一部分。
- **B 排除：** 数据库完整性检查不验证这些外部依赖。
- **C 排除：** 读取成功不足以证明写入和完整业务路径恢复。
- **D 排除：** 数据追平不等于应用端恢复。

依据：[Always On 可用性组](https://learn.microsoft.com/en-us/sql/database-engine/availability-groups/windows/overview-of-always-on-availability-groups-sql-server)。

## 复盘方式

对照[题目分布与混合卷](questions.md)统计分领域及每卷答对数，结合信心标记解释结果。多选题按本题集规则全对得 1 分，否则 0 分；这不是微软正式考试评分方法。每道错题或猜题至少回答：

1. 漏掉了哪个条件，或混淆了哪两种能力？
2. 为什么正确选项满足所有条件，而其他选项不满足？
3. 改变什么条件，会使另一种方案合理？

将两个优先补学领域及下一次复测安排写入 [REVIEW.md](../../docs/review.md)。题目覆盖平台选择、安全、性能、自动化和恢复场景；仍需按[官方完整大纲](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-300)检查细分技能，不能仅凭题量或重复题高分判断可通过考试。
