# DP-300 原创中文练习：答案与解析

> 自动生成：题库内容只在 [bank.json](bank.json) 维护，运行 `pnpm build` 更新本文件。

[返回题目](questions.md) · [返回备考指引](../../docs/exams/dp-300.md)

先完成题目，再阅读本文件。下面的答案针对题设条件成立；条件改变时需要重新判断。解析依据所链接的微软技术文档编写，核对日期为 2026-11-16，未实际部署本套题中的云资源进行验证。

题库内容版本：`db4d6ff381fb9cc1`。

## 一、规划与实现数据平台资源

### Q01

**正确答案：B。** 先识别实例依赖，再判断托管程度；本题优先选择 MI，并另行检查具体功能限制。

- **A 排除：** 是对象存储，不能运行该关系数据库应用。
- **B 正确：** 提供实例级兼容能力，适合此类迁移。
- **C 排除：** 不能直接照搬实例内跨库与 Agent 依赖。
- **D 排除：** 可实现兼容，但需承担更多实例与 OS 维护。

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

- **A 排除：** 会保留题设希望减少的闲置容量。
- **B 正确：** 多个数据库共享资源预算并允许设置单库限制。
- **C 排除：** 不改变计算资源分配。
- **D 排除：** 不满足租户的写入需求。

依据：[弹性池](https://learn.microsoft.com/en-us/azure/azure-sql/database/elastic-pool-overview)。

### Q04

**正确答案：B。** 自动暂停依赖服务层级、配置和连接活动；暂停后存储费用仍可能产生。

- **A 排除：** 主要服务灾备和读取，不负责空闲暂停。
- **B 正确：** 按需求伸缩，满足条件时暂停计算。
- **C 排除：** LTR 不控制空闲计算计费。
- **D 排除：** 无法利用题设的长期空闲。

依据：[无服务器计算](https://learn.microsoft.com/en-us/azure/azure-sql/database/serverless-tier-overview)。

### Q05

**正确答案：B、D。** 迁移选型需同时考虑兼容性与停机目标；先评估，再演练数据与应用验证。

- **A 排除：** 文件名不能说明兼容性与停机要求。
- **B 正确：** 决定同步、切换和验收安排。
- **C 排除：** SQL Database 不提供任意原生 .bak 还原路径。
- **D 正确：** 这些影响目标平台与迁移路径。

依据：[Azure SQL 平台选择](https://learn.microsoft.com/en-us/azure/azure-sql/azure-sql-iaas-vs-paas-what-is-overview)。

### Q06

**正确答案：D。** Arc 数据服务适用于此类混合部署；仍需确认支持矩阵、基础设施责任和生命周期。

- **A 排除：** 是 Azure 托管服务，不能直接安装到自有集群。
- **B 排除：** 不能由此获得数据库引擎。
- **C 排除：** SSMS 是管理客户端，不是数据服务。
- **D 正确：** 可在所选 Kubernetes 基础设施上运行相关数据服务。

依据：[Azure Arc 数据服务](https://learn.microsoft.com/en-us/azure/azure-arc/data/overview)。

## 二、实现安全环境

### Q07

**正确答案：B。** 将权限授予业务角色，再管理成员；避免用管理员角色解决普通读取需求。

- **A 排除：** 拥有远超读取视图的权限。
- **B 正确：** 权限范围与职责相符。
- **C 排除：** 扩大到管理边界之外。
- **D 排除：** 提供写能力且不能准确表达读取需求。

依据：[Azure SQL 安全概述](https://learn.microsoft.com/en-us/azure/azure-sql/database/security-overview)。

### Q08

**正确答案：B。** Azure 控制面角色不自动替代 SQL 引擎内的用户、角色和对象权限。

- **A 排除：** 资源容量不解决授权失败。
- **B 正确：** 资源管理权限与数据库数据访问权限是不同边界。
- **C 排除：** 标签不授予 SQL 数据权限。
- **D 排除：** Query Store 不是登录授权机制。

依据：[Azure SQL 安全概述](https://learn.microsoft.com/en-us/azure/azure-sql/database/security-overview)。

### Q09

**正确答案：D。** TDE 解决静态数据保护；合法查询返回的明文仍受数据库权限控制。

- **A 排除：** 主要改变查询结果的显示。
- **B 排除：** 控制可访问的数据行。
- **C 排除：** 用于访问路径和性能。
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

- **A 排除：** 保护静态数据，不执行租户行过滤。
- **B 正确：** 可通过安全谓词限制行访问。
- **C 排除：** 隐藏列显示内容而不按租户过滤行。
- **D 排除：** 减少存储占用，不表达访问规则。

依据：[行级安全](https://learn.microsoft.com/en-us/sql/relational-databases/security/row-level-security)。

## 三、监视、配置与优化数据库

### Q13

**正确答案：D。** Query Store 支持回溯计划回归，仍需核实是否已启用并有相应时间段的数据。

- **A 排除：** 缓存可能已淘汰，无法保证历史完整。
- **B 排除：** 不能直接比较该查询的计划变化。
- **C 排除：** 主要用于安全事件记录。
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

- **A 排除：** 不是查询优化器的估计输入。
- **B 排除：** 与基数估计无关。
- **C 排除：** 不解释数据分布估计偏差。
- **D 正确：** 优化器依赖统计信息估计行数。

依据：[统计信息](https://learn.microsoft.com/en-us/sql/relational-databases/statistics/statistics)。

### Q16

**正确答案：C。** 索引设计应围绕实际查询和负载，用执行计划与读写指标验证收益。

- **A 排除：** 可能增加扫描，不能直接满足目标。
- **B 排除：** 优化器不保证合并，且有维护成本。
- **C 正确：** 可覆盖过滤与投影，但需评估写成本。
- **D 排除：** 不改变查询访问路径。

依据：[索引设计](https://learn.microsoft.com/en-us/sql/relational-databases/sql-server-index-design-guide)。

### Q17

**正确答案：A、C。** 调优结论需要基线和可比条件；正确性与写入成本也要验证。

- **A 正确：** 使比较具备可解释性。
- **B 排除：** 样本选择会掩盖回归与抖动。
- **C 正确：** 避免把参数与负载差异误当优化收益。
- **D 排除：** 不能复核资源与延迟变化。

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

- **A 排除：** 不能访问该托管服务的底层 OS。
- **B 排除：** SQL Database 不提供 SQL Server Agent。
- **C 排除：** 不会定时执行维护脚本。
- **D 正确：** 面向一个或多个 SQL Database 目标执行计划任务。

依据：[Elastic Jobs](https://learn.microsoft.com/en-us/azure/azure-sql/database/elastic-jobs-overview)。

### Q20

**正确答案：B。** 先定位作业步骤及上下文，再区分脚本错误、权限、网络或资源问题。

- **A 排除：** 未建立该设置与故障的因果关系。
- **B 正确：** 可定位实际错误及权限边界。
- **C 排除：** 名称不能解释运行失败。
- **D 排除：** 影响过大且丢失诊断线索。

依据：[SQL Server Agent](https://learn.microsoft.com/en-us/ssms/agent/sql-server-agent)。

### Q21

**正确答案：A。** 将资源部署定义与数据变更脚本分清，并审查模板参数和部署影响。

- **A 正确：** 描述目标资源及其配置，适合可重复部署。
- **B 排除：** 不描述资源部署。
- **C 排除：** 检查数据库完整性而非部署资源。
- **D 排除：** 难以可靠重现和审查差异。

依据：[Bicep 声明式部署](https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/overview)。

### Q22

**正确答案：B。** Elastic Jobs 可能重试；任务应考虑幂等、事务及执行历史，而非假定只运行一次。

- **A 排除：** 等待不能解决重复副作用。
- **B 正确：** 避免重试放大副作用。
- **C 排除：** 可能重复数据。
- **D 排除：** 会隐藏任务不完整。

依据：[Elastic Jobs](https://learn.microsoft.com/en-us/azure/azure-sql/database/elastic-jobs-overview)。

### Q23

**正确答案：A、D。** 计划解决何时执行，通知解决失败如何发现；还应检查 Agent 服务和运行日志。

- **A 正确：** 确保失败可被发现，需实际验证投递。
- **B 排除：** 不定义调度与通知。
- **C 排除：** TDE 不调度或通知作业。
- **D 正确：** 定义任务运行时机。

依据：[SQL Server Agent](https://learn.microsoft.com/en-us/ssms/agent/sql-server-agent)。

### Q24

**正确答案：A。** 动态目标便于覆盖新库，但需验证枚举权限和排除范围，避免意外触达。

- **A 正确：** 可按逻辑服务器或弹性池枚举目标，并设置排除项。
- **B 排除：** 重试不扩大目标范围。
- **C 排除：** 新库不会自动被列入。
- **D 排除：** 与目标枚举无关。

依据：[Elastic Jobs](https://learn.microsoft.com/en-us/azure/azure-sql/database/elastic-jobs-overview)。

## 五、规划与配置高可用和灾难恢复

### Q25

**正确答案：D。** 先明确恢复点和恢复时间，再评估备份、复制、切换及应用重连。

- **A 排除：** 副本也需验证满足目标。
- **B 排除：** 保留期与恢复目标是不同概念。
- **C 排除：** 将两个指标交换了。
- **D 正确：** 分别对应数据损失窗口和恢复耗时目标。

依据：[SQL Database 业务连续性](https://learn.microsoft.com/en-us/azure/azure-sql/database/business-continuity-high-availability-disaster-recover-hadr-overview)。

### Q26

**正确答案：C。** 复制应对可用性问题，时间点还原可应对保留窗口内的逻辑误操作，恢复后还需核验与取回数据。

- **A 排除：** 逻辑错误也已传播。
- **B 排除：** 不恢复已删数据。
- **C 正确：** 可获得逻辑错误发生前的数据副本。
- **D 排除：** 审计不自动还原数据。

依据：[Azure SQL 自动备份](https://learn.microsoft.com/en-us/azure/azure-sql/database/automated-backups-overview)。

### Q27

**正确答案：A。** 长期保留与短期 PITR 用途不同，应配置策略并演练读取所需历史恢复点。

- **A 正确：** 面向多年备份保留。
- **B 排除：** 副本不是七年历史备份。
- **C 排除：** 保存查询历史而非完整业务备份。
- **D 排除：** 不影响备份保留。

依据：[长期备份保留](https://learn.microsoft.com/en-us/azure/azure-sql/database/long-term-retention-overview)。

### Q28

**正确答案：D。** 故障转移组基于复制提供切换机制；应验证连接重试、网络与数据库依赖。

- **A 排除：** 不处理跨区域切换。
- **B 排除：** 不提供运行中的复制和侦听器。
- **C 排除：** 备份本身不提供在线侦听器切换。
- **D 正确：** 提供组管理与侦听器终结点。

依据：[SQL Database 故障转移组](https://learn.microsoft.com/en-us/azure/azure-sql/database/failover-group-sql-db)。

### Q29

**正确答案：B、C。** 时间点恢复需要完整基础与连续日志链；还需评估尾日志、密钥及目标时间可达性。

- **A 排除：** 不能替代可读取的备份媒体和日志链。
- **B 正确：** 为还原提供基础。
- **C 正确：** 用于按顺序重放到所需时间点。
- **D 排除：** 计划不包含可还原的业务数据。

依据：[SQL Server 完整恢复过程](https://learn.microsoft.com/en-us/sql/relational-databases/backup-restore/complete-database-restores-full-recovery-model)。

### Q30

**正确答案：A。** 恢复演练应从备份可用性延伸到业务验证，不只检查备份任务状态。

- **A 正确：** 验证了恢复过程与结果。
- **B 排除：** 文件可能不可读或链不完整。
- **C 排除：** 不能证明可还原及满足 RTO。
- **D 排除：** 大小不能证明业务数据可用。

依据：[SQL Server 完整恢复过程](https://learn.microsoft.com/en-us/sql/relational-databases/backup-restore/complete-database-restores-full-recovery-model)。

## 补充与进阶 6：规划与实现数据平台资源

### Q31

**正确答案：D。** 平台选择要同时满足兼容与责任要求；MI 是优先评估对象，不代表所有实例特性都无需验证。

- **A 排除：** 不能直接保留 Agent。
- **B 排除：** 能承载但增加题设希望减少的维护。
- **C 排除：** 数据仓库并非此类实例迁移的直接等价目标。
- **D 正确：** 最符合实例依赖与托管目标，仍需兼容性评估。

依据：[Azure SQL 平台选择](https://learn.microsoft.com/en-us/azure/azure-sql/azure-sql-iaas-vs-paas-what-is-overview)。

### Q32

**正确答案：B。** Link 可减少最终停写时间，但网络、版本、实例对象及切换步骤需单独准备。

- **A 排除：** 不满足可验证切换与回退要求。
- **B 正确：** 基于分布式可用性组实现近实时复制，可用于迁移。
- **C 排除：** 不能捕获之后的持续变更。
- **D 排除：** 数据库复制不等于所有实例对象迁移。

依据：[Managed Instance link](https://learn.microsoft.com/en-us/azure/azure-sql/managed-instance/managed-instance-link-feature-overview)。

### Q33

**正确答案：D。** 低停机迁移需要明确写入边界、验证和回退条件；复制建立成功不等于迁移验收完成。

- **A 排除：** 不能假定迁移机制会自动合并冲突。
- **B 排除：** 不证明内容和应用依赖完整。
- **C 排除：** 会失去切换期间的重要证据。
- **D 正确：** 避免切换期间出现额外写入与遗漏。

依据：[Managed Instance link](https://learn.microsoft.com/en-us/azure/azure-sql/managed-instance/managed-instance-link-feature-overview)。

### Q34

**正确答案：A。** Hyperscale 是架构选择；迁移前仍要检查成本、限制和目标负载适配。

- **A 正确：** 采用不同架构支持高容量及计算、存储扩展。
- **B 排除：** 影响恢复窗口，不改变服务架构。
- **C 排除：** 属于身份管理。
- **D 排除：** 属于安全记录，不扩展计算和存储。

依据：[Hyperscale](https://learn.microsoft.com/en-us/azure/azure-sql/database/service-tier-hyperscale)。

### Q35

**正确答案：C、D。** 表分区可以改善管理和特定访问模式，不能替代查询与索引设计。

- **A 排除：** 分区与跨库分片不同。
- **B 排除：** 不使用分区键的查询可能仍访问多个分区。
- **C 正确：** 收益取决于谓词、计划及分区设计。
- **D 正确：** 它们是 SQL Server 分区实现的重要组成。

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

- **A 排除：** 不改变数据页存储。
- **B 排除：** 不解决存储压缩。
- **C 正确：** 压缩可降低页数，但增加压缩和解压成本。
- **D 排除：** 不能保证 CPU 降低。

依据：[数据压缩](https://learn.microsoft.com/en-us/sql/relational-databases/data-compression/data-compression)。

### Q38

**正确答案：D。** 分片扩大数据分布边界；分区不自动提供跨库租户路由。

- **A 排除：** 属于加密维护。
- **B 排除：** 通常仍在同一数据库内管理分区。
- **C 排除：** 属于索引覆盖设计。
- **D 正确：** 跨数据库分配数据，需要路由与跨分片处理设计。

依据：[表和索引分区](https://learn.microsoft.com/en-us/sql/relational-databases/partitions/partitioned-tables-and-indexes)、[Azure SQL 分片与弹性数据库工具](https://learn.microsoft.com/en-us/azure/azure-sql/database/elastic-scale-introduction)。

### Q39

**正确答案：B。** Fabric SQL database 与 Warehouse、分析终结点不同；需按事务需求及具体限制选型。

- **A 排除：** 报表不提供相同的事务数据库能力。
- **B 正确：** 面向事务负载并与 Fabric 分析体验集成。
- **C 排除：** 两者职责与管理边界不同。
- **D 排除：** 文件上传不会启动事务数据库引擎。

依据：[Fabric SQL database](https://learn.microsoft.com/en-us/fabric/database/sql/overview)。

### Q40

**正确答案：D。** 区分 copy 与 move 的源库结果，并检查区域、更新策略、密钥等支持条件；原有 PITR 备份不会随操作搬迁。

- **A 排除：** 改名不会执行跨实例数据库复制。
- **B 排除：** 不能把用户数据库复制等同于实例依赖和备份链的全部迁移。
- **C 排除：** move 完成后会移除源库，不满足保留要求。
- **D 正确：** copy 完成后保留源库；仍需验证目标和依赖。

依据：[MI 数据库 copy/move](https://learn.microsoft.com/en-us/azure/azure-sql/managed-instance/database-copy-move-how-to)。

### Q41

**正确答案：A、D。** IaaS 提供控制权，同时需要建立可验证的维护、保护和恢复安排。

- **A 正确：** 虚拟机运行不等于数据库运维目标已满足。
- **B 排除：** VM 中的 OS 和 SQL 运维需要用户安排。
- **C 排除：** 不能把 PaaS 责任模型直接搬到 VM。
- **D 正确：** IaaS 可利用工具自动化，但责任仍需明确。

依据：[Azure SQL 平台选择](https://learn.microsoft.com/en-us/azure/azure-sql/azure-sql-iaas-vs-paas-what-is-overview)。

### Q42

**正确答案：A。** 弹性池共享资源，峰值重叠时也可能耗尽；要观察池与单库两个层面。

- **A 正确：** 从共享资源瓶颈出发制定容量调整。
- **B 排除：** 单库限制变化不会自动增加池总预算。
- **C 排除：** 可能加剧资源争用。
- **D 排除：** 不解决资源饱和。

依据：[弹性池](https://learn.microsoft.com/en-us/azure/azure-sql/database/elastic-pool-overview)。

## 补充与进阶 7：实现安全环境

### Q43

**正确答案：A。** 身份认证、数据库用户与最小权限需配套；还应检查身份对象和服务端配置。

- **A 正确：** 托管身份令牌不替代数据库内授权。
- **B 排除：** 不提供合法的访问边界。
- **C 排除：** 控制面角色不等于数据权限。
- **D 排除：** 暴露高权限凭据。

依据：[数据库用户](https://learn.microsoft.com/en-us/sql/relational-databases/security/authentication-access/create-a-database-user)。

### Q44

**正确答案：D。** RLS 谓词依赖可信输入；共享连接必须正确初始化上下文，并按风险约束直接访问。

- **A 排除：** 可冒用其他租户。
- **B 排除：** 客户端显示不能约束数据库访问。
- **C 排除：** RLS 依赖可信任的执行身份或上下文。
- **D 正确：** 防止前一请求上下文泄漏和身份伪造。

依据：[行级安全](https://learn.microsoft.com/en-us/sql/relational-databases/security/row-level-security)。

### Q45

**正确答案：B。** 审计需要匹配事件范围、存储和保留要求，并验证实际记录，不是启用开关即可保证合规。

- **A 排除：** 可能漏掉数据库层的成功访问。
- **B 正确：** 记录所需事件并供集中审阅。
- **C 排除：** 加密不自动提供事件审计。
- **D 排除：** 统计不等价于安全审计。

依据：[Azure SQL 审计](https://learn.microsoft.com/en-us/azure/azure-sql/database/auditing-overview)。

### Q46

**正确答案：B。** DDM 适合减少暴露，不应当作对抗恶意高权限查询的安全边界。

- **A 排除：** 保护静态文件，不对合法查询做显示掩码。
- **B 正确：** 在查询结果中为非特权用户遮蔽显示。
- **C 排除：** 解决区域复制和切换。
- **D 排除：** 改变存储表示而非返回显示。

依据：[动态数据掩码](https://learn.microsoft.com/en-us/sql/relational-databases/security/dynamic-data-masking)。

### Q47

**正确答案：B、C。** 按威胁模型选择加密层：磁盘保护、链路保护和客户端列加密各有边界。

- **A 排除：** 行过滤需要独立的访问规则。
- **B 正确：** TDE 重点是静态存储加密。
- **C 正确：** 客户端身份和密钥权限是重要边界。
- **D 排除：** 驱动支持影响加解密与参数处理。

依据：[Always Encrypted](https://learn.microsoft.com/en-us/sql/relational-databases/security/encryption/always-encrypted-database-engine)。

### Q48

**正确答案：C。** Secure enclave 是明确的信任与计算边界变化，需检查平台、证明机制和查询支持。

- **A 排除：** 破坏敏感数据保护要求。
- **B 排除：** 不是等价的保密计算。
- **C 正确：** 扩展保密计算能力，但支持情况依平台、版本与配置。
- **D 排除：** 查询支持还受加密方案及功能限制。

依据：[Always Encrypted](https://learn.microsoft.com/en-us/sql/relational-databases/security/encryption/always-encrypted-database-engine)。

### Q49

**正确答案：C。** 从实际应用环境检查 DNS 和路由；仅有私有终结点资源不证明流量已走私网。

- **A 排除：** 与解析路径无关。
- **B 排除：** 不会修复 DNS。
- **C 正确：** 正确配置需要让正常服务器 FQDN 解析到私有路径。
- **D 排除：** 该服务要求使用正确 FQDN。

依据：[Azure SQL Private Link](https://learn.microsoft.com/en-us/azure/azure-sql/database/private-endpoint-overview)。

### Q50

**正确答案：D。** 认证回答是谁，授权回答能做什么；应修正具体权限。

- **A 排除：** 权限扩大且掩盖根因。
- **B 排除：** 与对象授权无关且削弱保护。
- **C 排除：** 不能解决已连接后的对象授权。
- **D 正确：** 连接成功表明需要聚焦授权。

依据：[Azure SQL 安全概述](https://learn.microsoft.com/en-us/azure/azure-sql/database/security-overview)。

### Q51

**正确答案：B。** 排查权限要检查所有来源；区分 GRANT、REVOKE 与 DENY 的语义。

- **A 排除：** REVOKE 移除指定授权，不是全面拒绝。
- **B 正确：** 权限可能来自多个来源。
- **C 排除：** 不会消除角色或直接授权。
- **D 排除：** 不改变权限来源。

依据：[Azure SQL 安全概述](https://learn.microsoft.com/en-us/azure/azure-sql/database/security-overview)。

### Q52

**正确答案：C。** Ledger 提供篡改可发现性，需妥善保存和验证摘要；它不替代授权、备份或隐私保护。

- **A 排除：** 不提供历史防篡改验证。
- **B 排除：** 改变显示，不能证明历史完整性。
- **C 正确：** 提供可加密验证的防篡改证据。
- **D 排除：** 与完整性证明无关。

依据：[Ledger](https://learn.microsoft.com/en-us/sql/relational-databases/security/ledger/ledger-overview)。

### Q53

**正确答案：C。** 审计有助于追踪活动，但日志访问、保留和审阅流程同样重要。

- **A 排除：** 可能暴露其他租户活动。
- **B 排除：** 合规还依赖策略与实际控制。
- **C 正确：** 日志本身也应受保护。
- **D 排除：** 扩大数据泄漏风险。

依据：[Azure SQL 审计](https://learn.microsoft.com/en-us/azure/azure-sql/database/auditing-overview)。

### Q54

**正确答案：A、C。** 先授予最小对象权限，再验证过程中的权限链与动态 SQL 等边界。

- **A 正确：** 验证过程权限和依赖边界是否满足。
- **B 排除：** 扩大直接修改面。
- **C 正确：** 角色可集中表达职责与成员。
- **D 排除：** 远超职责所需。

依据：[Azure SQL 安全概述](https://learn.microsoft.com/en-us/azure/azure-sql/database/security-overview)。

### Q55

**正确答案：C。** 发现和分类帮助识别保护对象，实际安全能力仍需分别实施。

- **A 排除：** 标签不自动创建掩码规则。
- **B 排除：** 备份仍可能含敏感数据。
- **C 正确：** 分类是治理输入，不自动替代保护措施。
- **D 排除：** 标签不等于 Always Encrypted。

依据：[Azure SQL 安全概述](https://learn.microsoft.com/en-us/azure/azure-sql/database/security-overview)。

### Q56

**正确答案：A。** 区分网络来源限制、私有地址、认证和数据授权，不能互相替代。

- **A 正确：** 服务终结点与 Private Link 的网络模型不同。
- **B 排除：** 私有终结点才对应此类私有地址。
- **C 排除：** 用户和权限仍需配置。
- **D 排除：** 网络通达不等于身份与授权。

依据：[Azure SQL 安全概述](https://learn.microsoft.com/en-us/azure/azure-sql/database/security-overview)。

### Q57

**正确答案：C。** 跨实例迁移需处理登录与用户映射；可在确认身份后使用 ALTER USER ... WITH LOGIN 等机制。

- **A 排除：** 不能修复 SID 关联。
- **B 排除：** 会造成数据损失且不解决映射。
- **C 正确：** 登录名相同并不保证 SID 相同。
- **D 排除：** 不修复身份映射。

依据：[数据库用户](https://learn.microsoft.com/en-us/sql/relational-databases/security/authentication-access/create-a-database-user)。

### Q58

**正确答案：A。** 确认身份实际存在及执行路径所需权限，避免通过扩大 SQL 管理员权限掩盖目录配置问题。

- **A 正确：** 用户创建依赖有效身份及相应授权。
- **B 排除：** 资源大小不补足目录权限。
- **C 排除：** 目录对象解析不是开放网络即可解决。
- **D 排除：** 不解决对象解析或权限问题。

依据：[数据库用户](https://learn.microsoft.com/en-us/sql/relational-databases/security/authentication-access/create-a-database-user)。

## 补充与进阶 8：监视、配置与优化数据库

### Q59

**正确答案：A、B。** 先把回归限定到查询、计划和负载，再决定是否临时强制已知良好计划或进一步优化。

- **A 正确：** 避免把业务流量改变误当计划问题。
- **B 正确：** 有助定位计划回归与资源变化。
- **C 排除：** 无法代表整体延迟和分布。
- **D 排除：** 会丢失线索并造成重新编译开销。

依据：[Query Store](https://learn.microsoft.com/en-us/sql/relational-databases/performance/monitoring-performance-by-using-the-query-store)。

### Q60

**正确答案：B。** 计划强制应基于证据并监视失败或负载变化，不能保证长期始终最优。

- **A 排除：** 破坏比较依据，不提供稳定计划。
- **B 正确：** 可作为计划回归的针对性缓解手段。
- **C 排除：** 可能使其他计划更差。
- **D 排除：** 缺乏与此回归的直接证据。

依据：[Query Store](https://learn.microsoft.com/en-us/sql/relational-databases/performance/monitoring-performance-by-using-the-query-store)。

### Q61

**正确答案：B。** 从估计与实际差异追查输入，验证修正后的计划和业务负载表现。

- **A 排除：** 统计信息与数据分布仍可能变化。
- **B 正确：** 估计偏差可能影响连接方式与内存授予。
- **C 排除：** 不能直接解释计划内部估计偏差。
- **D 排除：** 与数据库执行成本无关。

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

- **A 排除：** 不能揭示死锁参与者。
- **B 正确：** 可采集死锁等引擎事件。
- **C 排除：** 不能替代死锁图。
- **D 排除：** 无法解释锁依赖环。

依据：[Extended Events](https://learn.microsoft.com/en-us/sql/relational-databases/extended-events/extended-events)。

### Q65

**正确答案：B。** 连接空闲不代表事务关闭；处理源头时还应评估回滚时间和业务影响。

- **A 排除：** 会话状态不等于事务结束。
- **B 正确：** 需要检查事务及应用提交/回滚路径。
- **C 排除：** 等待会话与阻塞源不同。
- **D 排除：** 超时设置不保证正确结束源事务。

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

- **A 正确：** 需要判断是否存在整体资源争用。
- **B 排除：** 不改变内存授予。
- **C 正确：** 估计误差会影响授予与溢出。
- **D 排除：** 溢出不代表物理损坏。

依据：[智能查询处理](https://learn.microsoft.com/en-us/sql/relational-databases/performance/intelligent-query-processing-details)。

### Q68

**正确答案：C。** 资源治理适合区分负载预算；需检查版本、版本类别及策略效果，不应直接套用到不支持的平台。

- **A 排除：** 资源管理不是查询改写。
- **B 排除：** 等待更久不能限制争用。
- **C 正确：** 将连接分类并为不同负载设置资源策略。
- **D 排除：** 增加权限不隔离资源。

依据：[Resource Governor](https://learn.microsoft.com/en-us/sql/relational-databases/resource-governor/resource-governor)。

### Q69

**正确答案：D。** 仍应监视调优状态与业务表现；具体可用选项因 SQL Database、MI 等平台而异。

- **A 排除：** 调优需要观测负载。
- **B 排除：** 不是调优回退方式。
- **C 排除：** 不符合自动调优验证机制。
- **D 正确：** 自动验证和回退是其重要机制。

依据：[自动调优](https://learn.microsoft.com/en-us/azure/azure-sql/database/automatic-tuning-overview)。

### Q70

**正确答案：A。** 维护应由实际证据驱动，并评估资源、日志、锁与维护窗口。

- **A 正确：** 按收益安排重组、重建或不操作。
- **B 排除：** 查询、阻塞和容量问题不一定由碎片引起。
- **C 排除：** 可能影响业务和日志容量。
- **D 排除：** 小索引不一定受益。

依据：[索引设计](https://learn.microsoft.com/en-us/sql/relational-databases/sql-server-index-design-guide)。

### Q71

**正确答案：A、B。** 升级需要评估功能条件和计划回归，可借 Query Store 保留基线与观察变化。

- **A 正确：** 升级可能改变计划，基线有助验证和定位回归。
- **B 正确：** 功能受版本、级别和配置共同影响。
- **C 排除：** 可能出现计划与性能变化。
- **D 排除：** 客户端版本不决定引擎兼容级别。

依据：[智能查询处理](https://learn.microsoft.com/en-us/sql/relational-databases/performance/intelligent-query-processing-details)。

### Q72

**正确答案：C。** 配置应落在适当作用域；还需理解查询提示、资源治理等其他配置的影响。

- **A 排除：** TDE 不是并行度配置机制。
- **B 排除：** 影响范围覆盖其他库。
- **C 正确：** 可在数据库边界表达相应设置。
- **D 排除：** 不设置并行度。

依据：[ALTER DATABASE SCOPED CONFIGURATION](https://learn.microsoft.com/en-us/sql/t-sql/statements/alter-database-scoped-configuration-transact-sql)。

### Q73

**正确答案：B。** 有数据损失的修复应视为特殊恢复手段，需要明确评估；完整性错误不能当作普通性能告警。

- **A 排除：** 会扩大风险。
- **B 正确：** 恢复通常比有数据损失的修复更可控。
- **C 排除：** 可能丢失数据和业务一致性。
- **D 排除：** 统计信息更新不修复物理一致性错误。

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

- **A 排除：** 不提供统一调度和运行记录。
- **B 正确：** 支持多 SQL Database 的任务调度与目标定义。
- **C 排除：** 该平台不提供 Agent 服务。
- **D 排除：** 标签不负责执行任务。

依据：[Elastic Jobs](https://learn.microsoft.com/en-us/azure/azure-sql/database/elastic-jobs-overview)。

### Q76

**正确答案：B。** 自动枚举需要配套排除规则和权限验证，执行前检查预期目标范围。

- **A 排除：** 不会约束实际执行目标。
- **B 正确：** 动态纳入并不等于所有库都应该处理。
- **C 排除：** 可能已经产生副作用。
- **D 排除：** 没有该隐含业务规则。

依据：[Elastic Jobs](https://learn.microsoft.com/en-us/azure/azure-sql/database/elastic-jobs-overview)。

### Q77

**正确答案：B、C。** 可靠自动化需要幂等与目标级运行记录，重试次数不能代替正确的失败处理。

- **A 排除：** 破坏业务数据。
- **B 正确：** 降低重试造成重复副作用的风险。
- **C 正确：** 部分目标失败不能被总体表象掩盖。
- **D 排除：** 会使运维无法识别任务缺失。

依据：[Elastic Jobs](https://learn.microsoft.com/en-us/azure/azure-sql/database/elastic-jobs-overview)。

### Q78

**正确答案：C。** 未触发与触发后失败不同，先确认调度执行链，再排查步骤。

- **A 排除：** 扩大权限且不能启动调度。
- **B 排除：** 不恢复调度器运行。
- **C 正确：** 调度器必须可用，计划也必须有效。
- **D 排除：** 不改变运行条件。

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

- **A 排除：** 不影响执行权限。
- **B 排除：** 权限扩大且掩盖具体缺口。
- **C 排除：** 无法修复授权失败。
- **D 正确：** 手工会话身份可能与作业不同。

依据：[SQL Server Agent](https://learn.microsoft.com/en-us/ssms/agent/sql-server-agent)。

### Q81

**正确答案：D。** 资源依赖与参数应在模板中表达，并通过部署操作记录核查失败位置。

- **A 排除：** 可保存不表示部署成功。
- **B 排除：** 文本顺序不是完整依赖模型。
- **C 排除：** 资源名不创建依赖。
- **D 正确：** 声明式依赖支持正确的资源部署顺序。

依据：[Bicep 声明式部署](https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/overview)。

### Q82

**正确答案：A。** 声明式部署仍需处理部分成功和错误状态；重试前确认影响范围。

- **A 正确：** 失败不保证所有已创建资源自动回滚。
- **B 排除：** 不改变实际资源状态。
- **C 排除：** 越过任务范围且可能破坏业务。
- **D 排除：** 可能误判现状并造成重复操作。

依据：[Bicep 声明式部署](https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/overview)。

### Q83

**正确答案：A、C。** 作业代理配置、目标身份和 SQL 权限需一起验证；避免用个人高权限凭据。

- **A 正确：** 降低自动化凭据和授权范围。
- **B 排除：** 控制面高权限也不等于具体数据权限。
- **C 正确：** 连接、目标发现和 SQL 授权均应按实际身份验证。
- **D 排除：** 破坏访问控制。

依据：[Elastic Jobs](https://learn.microsoft.com/en-us/azure/azure-sql/database/elastic-jobs-overview)。

### Q84

**正确答案：A。** 自动化验收应覆盖目标级状态和预期变化，特别注意部分失败与无操作成功。

- **A 正确：** 汇总状态不足以证明业务结果完整。
- **B 排除：** 触发不等于任务效果。
- **C 排除：** 存在不等于执行成功。
- **D 排除：** 通知配置也可能出错。

依据：[Elastic Jobs](https://learn.microsoft.com/en-us/azure/azure-sql/database/elastic-jobs-overview)。

## 补充与进阶 10：规划与配置高可用和灾难恢复

### Q85

**正确答案：B。** 跨区域异步复制提高恢复能力，但需要明确切换策略及可接受损失。

- **A 排除：** 异步复制不能做此保证。
- **B 正确：** 必须把复制延迟纳入恢复目标和故障决策。
- **C 排除：** 不符合活动复制机制。
- **D 排除：** 逻辑误操作仍可能传播到副本。

依据：[活动异地复制](https://learn.microsoft.com/en-us/azure/azure-sql/database/active-geo-replication-overview)。

### Q86

**正确答案：C。** 计划演练要验证切换前状态、应用重试和切换后数据一致性。

- **A 排除：** 名称不证明同步和健康。
- **B 排除：** 可能发生数据损失。
- **C 正确：** 计划切换与紧急强制切换条件不同。
- **D 排除：** 无助于安全切换并削弱恢复能力。

依据：[SQL Database 故障转移组](https://learn.microsoft.com/en-us/azure/azure-sql/database/failover-group-sql-db)。

### Q87

**正确答案：D。** HA/DR 验收必须包含应用连接与业务请求，不能止于数据库角色变更。

- **A 排除：** 不证明应用连接路径可用。
- **B 排除：** 短暂连接中断需要应用正确处理。
- **C 排除：** 不会恢复业务。
- **D 正确：** 数据库角色切换不等于应用端已能重连。

依据：[SQL Database 故障转移组](https://learn.microsoft.com/en-us/azure/azure-sql/database/failover-group-sql-db)。

### Q88

**正确答案：A。** 中间步骤通常保持 NORECOVERY，最终才执行恢复；具体 STOPAT 和尾日志安排需按目标确定。

- **A 正确：** 差异依赖正确基础，日志链必须连续。
- **B 排除：** 顺序与恢复链要求不符。
- **C 排除：** 恢复上线会结束当前还原序列。
- **D 排除：** 缺少数据基础和前续日志。

依据：[SQL Server 完整恢复过程](https://learn.microsoft.com/en-us/sql/relational-databases/backup-restore/complete-database-restores-full-recovery-model)。

### Q89

**正确答案：C。** 恢复模式、基础备份和日志备份是共同条件，目标只能覆盖已建立的有效恢复链。

- **A 排除：** 简单恢复不支持所需日志备份恢复链。
- **B 排除：** 复制文件不能替代有效备份策略。
- **C 正确：** 仅改模式不能凭空补出过去的日志链。
- **D 排除：** 差异备份不是任意时刻的日志链。

依据：[SQL Server 完整恢复过程](https://learn.microsoft.com/en-us/sql/relational-databases/backup-restore/complete-database-restores-full-recovery-model)。

### Q90

**正确答案：C。** 目标时间必须在可恢复链内，还需考虑时区、尾日志和实际数据验证。

- **A 排除：** 不撤销已提交误操作。
- **B 排除：** 不控制恢复时间。
- **C 正确：** 可将恢复停止在指定的可达时间点。
- **D 排除：** 不会指定日志重放终点。

依据：[SQL Server 完整恢复过程](https://learn.microsoft.com/en-us/sql/relational-databases/backup-restore/complete-database-restores-full-recovery-model)。

### Q91

**正确答案：C。** 分别设计可用区、区域和逻辑误操作三个层面的恢复机制。

- **A 排除：** HA 与长期历史恢复不同。
- **B 排除：** 区域级灾难仍需考虑。
- **C 正确：** 可用区与区域是不同故障边界。
- **D 排除：** 应用仍需重试与恢复设计。

依据：[SQL Database 业务连续性](https://learn.microsoft.com/en-us/azure/azure-sql/database/business-continuity-high-availability-disaster-recover-hadr-overview)。

### Q92

**正确答案：A。** 恢复方案应包含密钥和证书的可用性与受控保管，不能只保存数据备份文件。

- **A 正确：** 备份可读性依赖相应证书/密钥。
- **B 排除：** 可能根本无法恢复。
- **C 排除：** 不能作此假设。
- **D 排除：** 加密材料影响整个备份访问。

依据：[SQL Server 备份加密与恢复先决条件](https://learn.microsoft.com/en-us/sql/relational-databases/backup-restore/backup-encryption)。

### Q93

**正确答案：A。** 同步状态与故障转移条件必须一起核对，还需处理登录、任务和侦听器等依赖。

- **A 正确：** 仍依赖健康检测、模式和群集等先决条件。
- **B 排除：** 这些依赖通常需另外安排。
- **C 排除：** 自动故障转移还有额外要求。
- **D 排除：** 常规可用性组并非任意多主写入。

依据：[Always On 可用性组](https://learn.microsoft.com/en-us/sql/database-engine/availability-groups/windows/overview-of-always-on-availability-groups-sql-server)。

### Q94

**正确答案：C。** 方案要按实例/数据库边界、存储、连接和灾备目标选择，Azure VM 还需检查支持的存储与网络架构。

- **A 排除：** 传统 FCI 使用共享存储方案。
- **B 排除：** 集群故障转移不等于备份策略。
- **C 正确：** 保护层级和存储架构不同。
- **D 排除：** 不能这样假设。

依据：[Always On 故障转移群集实例](https://learn.microsoft.com/en-us/sql/sql-server/failover-clusters/windows/always-on-failover-cluster-instances-sql-server)。

### Q95

**正确答案：C。** 应监视备份、复制和还原各阶段延迟，并明确手工切换及数据损失窗口。

- **A 排除：** 不是查询代理机制。
- **B 排除：** 不传送事务日志。
- **C 正确：** 这些步骤共同维持辅助库数据。
- **D 排除：** 日志传送不是多主合并复制。

依据：[日志传送](https://learn.microsoft.com/en-us/sql/database-engine/log-shipping/about-log-shipping-sql-server)。

### Q96

**正确答案：B。** 按备份、复制、还原分段诊断，而不是只看辅助库总体落后。

- **A 排除：** 不直接定位还原作业。
- **B 正确：** 区分有意延迟与还原失败。
- **C 排除：** 不能直接解决辅助端还原失败。
- **D 排除：** 破坏恢复链。

依据：[日志传送](https://learn.microsoft.com/en-us/sql/database-engine/log-shipping/about-log-shipping-sql-server)。

### Q97

**正确答案：C。** 备份到云存储仍需检查授权、网络、加密、保留和实际还原。

- **A 排除：** 还需备份操作、身份和调度。
- **B 排除：** CSV 不包含完整数据库恢复所需内容。
- **C 正确：** 原生备份可写到受支持的 URL 目标。
- **D 排除：** 标签不执行备份。

依据：[SQL Server 备份到 URL](https://learn.microsoft.com/en-us/sql/relational-databases/backup-restore/sql-server-backup-to-url)。

### Q98

**正确答案：A。** 恢复时间点和目标库需明确，恢复后验证及生产切换是单独步骤。

- **A 正确：** 不是无条件原地撤销当前库的所有操作。
- **B 排除：** 不能作这种保证。
- **C 排除：** 与 PITR 过程不同。
- **D 排除：** 不属于业务数据还原。

依据：[Azure SQL 自动备份](https://learn.microsoft.com/en-us/azure/azure-sql/database/automated-backups-overview)。

### Q99

**正确答案：A。** RTO 应覆盖关键恢复路径及应用验证；先量化瓶颈，再调整策略并复测。

- **A 正确：** 目标要以实际流程耗时检验。
- **B 排除：** 两个指标独立。
- **C 排除：** 不能改变实际能力。
- **D 排除：** 不反映真实恢复耗时。

依据：[SQL Database 业务连续性](https://learn.microsoft.com/en-us/azure/azure-sql/database/business-continuity-high-availability-disaster-recover-hadr-overview)。

### Q100

**正确答案：A。** HA/DR 的完成标准应包含数据、实例与外部依赖、应用访问及恢复目标。

- **A 正确：** 数据库角色就绪只证明一部分。
- **B 排除：** 证据不足。
- **C 排除：** 其他依赖可能使业务仍中断。
- **D 排除：** 不符合演练目的。

依据：[Always On 可用性组](https://learn.microsoft.com/en-us/sql/database-engine/availability-groups/windows/overview-of-always-on-availability-groups-sql-server)。

## 复盘方式

对照[题目分布与混合卷](questions.md)统计分领域及每卷答对数，结合信心标记解释结果。多选题按本题集规则全对得 1 分，否则 0 分；这不是微软正式考试评分方法。每道错题或猜题至少回答：

1. 漏掉了哪个条件，或混淆了哪两种能力？
2. 为什么正确选项满足所有条件，而其他选项不满足？
3. 改变什么条件，会使另一种方案合理？

将两个优先补学领域及下一次复测安排写入 [REVIEW.md](../../docs/review.md)。题目覆盖平台选择、安全、性能、自动化和恢复场景；仍需按[官方完整大纲](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-300)检查细分技能，不能仅凭题量或重复题高分判断可通过考试。
