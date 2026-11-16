# DP-300 原创中文练习题集

> 自动生成：题库内容只在 [bank.json](bank.json) 维护，运行 `pnpm build` 更新本文件。

[返回备考指引](../../docs/exams/dp-300.md) · [答案与逐项解析](answers.md)

本题集按 [DP-300 官方大纲](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-300)的五个能力域自行编写，参考大纲版本为 2026-10-27，技术资料核对日期为 2026-11-16。共 **100 道原创题**（86 道单选、14 道多选），用于中文摸底和定向补学；不是微软官方模考、真题或第三方题库摘录。

题库内容版本：`a2e4dcbb159b3549`。

未注明题型的题均为单选；多选题会明确要求选择两项。第一遍不查资料，另记答案与信心等级（确定 / 犹豫 / 猜测），做完再打开解析。Q01–Q30 保留为基础卷；Q31–Q100 为补充与进阶题，包含 T-SQL/运维场景 阅读及五组连续案例。可按下表分成两套 50 题混合卷，每套建议预留 100–120 分钟；时间为练习建议，不是正式考试规格。

## 题目分布

| 领域 | 官方权重 | 本套题号 | 题量 |
| --- | --- | --- | --- |
| 规划与实现数据平台资源 | 15–20% | Q01–Q06、Q31–Q42 | 18 |
| 实现安全环境 | 20–25% | Q07–Q12、Q43–Q58 | 22 |
| 监视、配置与优化数据库 | 20–25% | Q13–Q18、Q59–Q74 | 22 |
| 配置与管理任务自动化 | 15–20% | Q19–Q24、Q75–Q84 | 16 |
| 规划与配置高可用和灾难恢复 | 20–25% | Q25–Q30、Q85–Q100 | 22 |

题量按五个领域分配，新增题补充了下列主要考点；这不代表逐项穷尽所有产品限制、命令参数或大纲细节，也不复刻真实考试的题型或难度。完成后，用[官方完整大纲](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-300)检查遗漏，再将作答记录与两个最弱领域写入[复盘模板](../../docs/review.md)，不要填写在本生成文件中。

## 两套 50 题混合卷

A、B 卷题目不重复，各领域各取一半，连续案例组保持完整。同一案例的后续题沿用首题前提，请成组阅读。

| 领域 | A 卷题号 | B 卷题号 | 每卷题量 |
| --- | --- | --- | --- |
| 规划与实现数据平台资源 | Q01、Q02、Q03、Q31、Q32、Q33、Q34、Q35、Q36 | Q04、Q05、Q06、Q37、Q38、Q39、Q40、Q41、Q42 | 9 |
| 实现安全环境 | Q07、Q08、Q09、Q43、Q44、Q45、Q46、Q47、Q48、Q49、Q50 | Q10、Q11、Q12、Q51、Q52、Q53、Q54、Q55、Q56、Q57、Q58 | 11 |
| 监视、配置与优化数据库 | Q13、Q14、Q15、Q62、Q63、Q64、Q65、Q66、Q67、Q68、Q71 | Q16、Q17、Q18、Q59、Q60、Q61、Q69、Q70、Q72、Q73、Q74 | 11 |
| 配置与管理任务自动化 | Q19、Q20、Q23、Q75、Q76、Q77、Q78、Q79 | Q21、Q22、Q24、Q80、Q81、Q82、Q83、Q84 | 8 |
| 规划与配置高可用和灾难恢复 | Q25、Q26、Q29、Q88、Q89、Q90、Q91、Q92、Q93、Q94、Q95 | Q27、Q28、Q30、Q85、Q86、Q87、Q96、Q97、Q98、Q99、Q100 | 11 |

## 新增考点导航

| 领域 | 新增题主要主题 | 连续案例 |
| --- | --- | --- |
| 规划与实现数据平台资源 | SQL Database / MI / VM、弹性池、Serverless、Hyperscale、Arc、Fabric、分区分片、压缩与迁移 | A：Q31–Q33，零售迁移 |
| 实现安全环境 | Entra、对象级权限 T-SQL、TDE、Always Encrypted、Private Link、RLS、Ledger、对称密钥、Change Tracking 与 CDC | B：Q43–Q45，多租户安全 |
| 监视、配置与优化数据库 | Query Store、基线、DMV、阻塞、执行计划、统计信息、索引、PSP、MAXDOP 与完整性检查 | C：Q59–Q61，发布后性能回归 |
| 配置与管理任务自动化 | Agent、Elastic Jobs 目标/凭据与幂等、UTC、Bicep parent、Azure CLI 部署排障、Azure PowerShell 入池 | D：Q75–Q77，跨库维护 |
| 规划与配置高可用和灾难恢复 | RPO/RTO、备份链、PITR/STOPAT、LTR、COPY_ONLY/URL 备份、故障转移组、AG、FCI 与日志传送 | E：Q85–Q87，区域灾备 |

## 一、规划与实现数据平台资源

### Q01

某业务依赖跨数据库查询和 SQL Server Agent，希望尽量少改代码并由平台维护数据库引擎；不需要 OS 管理权限。应优先评估哪种服务？

- A. Azure SQL Database 配合 Elastic Jobs
- B. Azure SQL Managed Instance
- C. SQL Server on Azure VM 配合自动修补
- D. Azure SQL Database 的单服务器弹性池

### Q02

应用必须安装自定义 OS 驱动并精确控制 SQL Server 补丁时间。应选择哪种部署？

- A. Azure SQL Managed Instance
- B. SQL Server on Azure VM
- C. SQL database in Fabric
- D. Azure SQL Database

### Q03

同一逻辑服务器上有数十个小型租户库，各库峰值错开，逐库预留峰值算力成本高。应优先评估什么？

- A. 为每个租户库按峰值单独预配 vCore
- B. 同一逻辑服务器上的弹性池
- C. 将每个租户库分别迁到 Business Critical
- D. 为每个租户库增加异地只读副本

### Q04

开发数据库一天只使用几次，可接受暂停后的恢复延迟；所选 General Purpose 配置支持自动暂停。应评估哪个计算选项？

- A. General Purpose 预配计算并保留相同 vCore
- B. General Purpose Serverless，启用自动暂停
- C. General Purpose 弹性池并让该库无连接
- D. Business Critical 预配计算并定时缩容

### Q05

准备把 SQL Server 迁入 Azure。以下关于迁移方案的判断，哪些正确？（选择两项）

- A. 源库兼容级别与目标相同，就无需检查实例级依赖
- B. 在线同步仍需设计最终切换、写入边界与应用验证
- C. 把原生 .bak 上传后就能直接还原到任意 SQL Database 单库
- D. 目标平台、源版本与停写窗口共同影响迁移路径

### Q06

希望在自有 Kubernetes 基础设施运行 Azure 风格的托管 SQL 数据服务。应评估什么？

- A. SQL Server enabled by Azure Arc，仅注册既有 SQL Server
- B. Azure SQL Managed Instance，部署到 Azure 虚拟网络
- C. SQL Server on Azure VM，接入 Azure Arc 管理
- D. SQL Managed Instance enabled by Azure Arc

## 二、实现安全环境

### Q07

数据库用户已加入自定义角色 report_role。该角色只允许读取 dbo.MonthlySales 视图，不应获得其他表或视图的读取权限。哪条授权符合要求？

- A. `ALTER ROLE db_datareader ADD MEMBER report_role;`
- B. `GRANT SELECT ON OBJECT::dbo.MonthlySales TO report_role;`
- C. `GRANT SELECT ON SCHEMA::dbo TO report_role;`
- D. `GRANT EXECUTE ON OBJECT::dbo.MonthlySales TO report_role;`

### Q08

某用户拥有 Azure 资源 Contributor，能调整数据库资源，却无法执行 SELECT。应优先检查什么？

- A. 仅增加 Azure 角色为 SQL DB Contributor
- B. 数据库内用户映射、角色和有效 SELECT 权限
- C. 仅为应用出口 IP 增加数据库防火墙规则
- D. 仅在逻辑服务器配置 Entra 管理员

### Q09

要求数据库文件及相关备份在静态存储中加密，应用 SQL 逻辑保持不变。哪项最直接匹配？

- A. 只强制数据库连接使用 TLS
- B. 只对敏感列配置动态数据掩码
- C. 只配置 Always Encrypted 的少量敏感列
- D. 透明数据加密 TDE

### Q10

敏感列要求数据库管理员无法仅凭数据库权限读取明文，授权客户端持有密钥并使用兼容驱动。应采用什么？

- A. Always Encrypted
- B. 只启用动态掩码
- C. 只启用 TDE
- D. 只启用 TLS

### Q11

Azure SQL Database 必须通过虚拟网络私有地址访问，并禁止公共端点访问。应执行哪些措施？（选择两项）

- A. 仅开启 Allow Azure services
- B. 创建私有终结点并正确配置 DNS
- C. 显式禁用公共网络访问
- D. 把连接串服务器名换成裸私有 IP

### Q12

同一 Orders 表包含多个租户，要求数据库自动按可信租户上下文过滤可见行。应使用什么？

- A. 动态数据掩码配合普通 SELECT 权限
- B. 行级安全 RLS
- C. TDE 配合每租户不同的连接字符串
- D. 让应用在每条查询自行追加 WHERE TenantId

## 三、监视、配置与优化数据库

### Q13

发布后某查询突然变慢，希望比较发布前后计划和运行统计。首选哪个功能？

- A. 只查询当前 sys.dm_exec_query_stats 缓存统计
- B. 只查看 Azure Monitor 的数据库 CPU 曲线
- C. 发布后才新建 Extended Events 会话
- D. Query Store 的历史计划与运行统计

### Q14

慢请求等待锁，多个会话显示相同 blocking_session_id。最合理的第一步是什么？

- A. 统一加 NOLOCK
- B. 沿阻塞链定位头部阻塞会话和未提交事务
- C. 先重建所有索引
- D. 立即 KILL 所有等待会话

### Q15

SQL Server 大量导入后，计划估计行数明显偏离实际行数。应优先检查什么？

- A. 先为目标查询固定当前执行计划
- B. 只按索引碎片率重组所有索引
- C. 先清空整个实例计划缓存再直接上线
- D. 相关统计信息的更新时间和数据分布

### Q16

查询频繁通过 CustomerId 过滤，并只返回 OrderDate、Total。希望减少 Key Lookup，应该评估什么？

- A. 只建立 OrderDate 为键的非聚集索引
- B. 只给 Total 建非聚集索引并保留原投影
- C. CustomerId 键索引，INCLUDE OrderDate、Total
- D. 只重建当前 CustomerId 索引并保持列定义不变

### Q17

希望判断一次调优是否有效，应保留哪些证据？（选择两项）

- A. 相近负载下的延迟、CPU、逻辑读等前后指标
- B. 清空缓存后的首次执行直接对比修改前的热缓存结果
- C. 相同语义的结果集、执行计划、参数和并发条件
- D. 只比较最短耗时，忽略执行次数和结果集变化

### Q18

SQL Server 要检查数据库对象的逻辑和物理完整性，哪条命令最直接？

- A. UPDATE STATISTICS
- B. CHECKPOINT
- C. DBCC FREEPROCCACHE
- D. DBCC CHECKDB

## 四、配置与管理任务自动化

### Q19

需要在 Azure SQL Database 多个数据库上定时执行 T-SQL 维护脚本。优先评估什么？

- A. 在 SQL Database 中配置 SQL Server Agent 作业
- B. 给每个目标库创建触发器等待夜间执行
- C. 给弹性池启用自动调优并注册维护脚本
- D. Elastic Jobs

### Q20

SQL Server on VM 的一个 Agent 作业昨天成功、今天失败。首要查看什么？

- A. 先修改计划时间，假定脚本和身份都正确
- B. 失败步骤的作业历史、输出和执行上下文
- C. 只比较管理员手工执行时的成功结果
- D. 先提升作业所有者为 sysadmin 后删除失败历史

### Q21

Azure CLI 执行资源组部署 sql-rollout 后报告失败，部分资源已创建。要只读查看这次部署中每个资源操作的状态并定位失败，应选哪条命令？

- A. `az deployment operation group list -g rg-study -n sql-rollout`
- B. `az sql db list -g rg-study -s sqlstudy`
- C. `az deployment group validate -g rg-study --template-file main.bicep`
- D. `az deployment group what-if -g rg-study --template-file main.bicep`

### Q22

一个自动维护脚本因网络超时被重试，可能再次处理同一批数据。脚本应优先具备什么特性？

- A. 每次重试都无条件执行相同 INSERT
- B. 按业务键或批次识别已完成操作，允许安全重试
- C. 仅增大作业超时并取消所有事务边界
- D. 以是否收到邮件作为唯一的已处理标记

### Q23

SQL Server on Windows 的 Agent 作业需每晚运行，并在作业失败时通知值班人员。应配置哪两项？（选择两项）

- A. 配置可用的 Database Mail/操作员，并设置作业失败通知
- B. 只建立一个严重级别告警，不设置该作业的失败通知
- C. 只创建操作员对象，不给作业配置通知条件
- D. 为作业关联并启用相应计划，确认 Agent 服务可用

### Q24

希望一份数据库维护任务覆盖新增的符合条件的 SQL Database，而不逐库手工追加任务。应研究哪个配置？

- A. 包含服务器或弹性池的动态目标组
- B. 在作业步骤中固定维护今天导出的数据库清单
- C. 仅把目标设置为当前一个业务数据库
- D. 仅提高作业代理并发容量等级

## 五、规划与配置高可用和灾难恢复

### Q25

业务允许最多丢失 5 分钟的数据，并要求 30 分钟内恢复服务。RPO 和 RTO 分别是什么？

- A. RPO 30 分钟，RTO 5 分钟
- B. RPO 0 分钟，RTO 30 分钟
- C. RPO 5 分钟，RTO 5 分钟
- D. RPO 5 分钟，RTO 30 分钟

### Q26

Azure SQL Database 中有人误删业务数据，删除操作也已复制到异地副本。应优先评估什么？

- A. 对已包含误删操作的异地副本执行计划切换
- B. 只恢复现有库的查询计划到发布前版本
- C. PITR 到误删前的可用时间点，再验证并取回数据
- D. 只恢复数据库最近一次完整备份而不判断目标时间

### Q27

Azure SQL Database 使用平台自动备份，合规要求保留年度完整备份 7 年，超过短期 PITR 保留窗口。应配置哪项策略？

- A. 长期备份保留策略 LTR
- B. 将短期备份保留 STR 设置为 7 年
- C. 启用活动异地复制并保留辅助库
- D. 将备份存储冗余改为 Geo 冗余

### Q28

SQL Database 的多个数据库需跨区域协调切换，并希望应用使用稳定的读写侦听器名称。应评估什么？

- A. 为每个库独立配置活动异地复制并继续直连服务器名
- B. 只启用数据库区域冗余并保留原连接串
- C. 只开启异地冗余备份并定时执行导出
- D. Azure SQL Database 故障转移组

### Q29

SQL Server 使用完整恢复模式，希望还原到今天 10:05。通常需要哪些备份材料？（选择两项）

- A. 仅最后一份差异备份即可独立作为还原起点
- B. 目标点之前的完整备份及适用差异备份
- C. 覆盖目标时间点的连续日志备份链
- D. 仅复制当前 .ldf 就等价于可用的日志备份链

### Q30

如何最有力地证明备份能支持业务恢复？

- A. 隔离环境实际还原，核验数据、耗时与应用访问
- B. 仅执行 RESTORE VERIFYONLY 并保留成功日志
- C. 仅启用 BACKUP CHECKSUM 并记录文件大小
- D. 只确认完整备份与日志备份作业均返回成功

## 补充与进阶 6：规划与实现数据平台资源

### Q31

案例 A：一家零售企业要把本地 SQL Server 迁入 Azure，应用依赖 SQL Server Agent 和实例内跨库查询，不需要 OS 自定义组件；停写窗口不超过 15 分钟。平台希望尽量减少维护。应首先评估哪个目标？

- A. Azure SQL Database 单库，原样保留实例内作业与跨库依赖
- B. SQL Server on Azure VM，继续承担 OS 与实例维护
- C. Azure SQL Database 弹性池，把各库纳入同一资源预算
- D. Azure SQL Managed Instance

### Q32

沿用案例 A。源环境满足 Managed Instance link 支持条件，希望迁移前持续同步到 MI，并在追平后切换。应评估什么？

- A. 只把一个完整备份还原到目标，再立即开放两端写入
- B. Managed Instance link，持续同步并演练切换
- C. 只导出 BACPAC，等待源业务继续写入后直接切换
- D. 只配置应用读写分离连接，省略数据库同步

### Q33

沿用案例 A。数据库同步已追平，业务准备切换。哪一项验收安排最合理？

- A. 源端继续接受写入，直接把全部客户端改连目标
- B. 只验证目标库数据库状态为 ONLINE
- C. 只验证源端计数与目标端计数相同后立即下线源库
- D. 收敛源写入、确认同步、验证目标数据与应用

### Q34

一个 Azure SQL Database 预计增长至数十 TB，希望存储自动增长，并通过可独立配置计算的命名只读副本扩展报表读取。应优先评估哪个服务层级？

- A. Hyperscale
- B. General Purpose 预配计算
- C. Business Critical 预配计算
- D. Standard DTU 弹性池

### Q35

准备把按日期增长的大表分区。哪些认识正确？（选择两项）

- A. 分区方案可把同一表的分区直接映射到不同独立数据库
- B. 在分区键上使用任意标量函数仍保证分区消除
- C. 谓词能利用分区键时可能发生分区消除
- D. 分区函数定义边界，分区方案关联存储映射

### Q36

SQL Server 分区函数定义为 `CREATE PARTITION FUNCTION pfOrderDate(date) AS RANGE RIGHT FOR VALUES ('2026-01-01');`。边界值 2026-01-01 归属哪侧？

- A. 边界右侧分区
- B. 自动丢弃边界行
- C. 边界左侧分区
- D. 同时写入两侧

### Q37

某历史明细表 I/O 开销较高而 CPU 有余量，希望降低页数与存储占用。应评估什么，并验证哪种代价？

- A. 仅调低索引填充因子以减少数据页
- B. 只更新统计信息以改变行的物理存储格式
- C. 试用行/页压缩，比较空间、I/O 与 CPU
- D. 直接压缩并假定所有 CPU 与 I/O 指标都会下降

### Q38

租户数据需要按 TenantId 分散到多个独立数据库，应用还要把请求路由到正确数据库。这个设计主要属于什么？

- A. 在单个数据库内为 Orders 表建立日期分区
- B. 把所有租户库加入同一弹性池即可自动分发数据
- C. 为单个库配置只读副本并把写请求轮询发送
- D. 按 TenantId 做数据库分片与请求路由

### Q39

团队希望在 Fabric 中运行事务型 SQL 应用，并让操作数据与 OneLake 分析衔接。应评估什么？

- A. Fabric Warehouse，直接替代事务型应用数据库
- B. SQL database in Microsoft Fabric
- C. 仅创建 OneLake 中的 Delta 表并沿用原事务连接
- D. 只创建 Power BI 语义模型并让应用执行事务写入

### Q40

两个 Azure SQL Managed Instance 满足数据库 copy/move 支持条件，希望复制用户库后仍保留源库在线。应该选择什么？

- A. 执行 move，完成后继续让源库接受写入
- B. 执行 PITR，并认为它始终复制操作完成时的最新状态
- C. 仅建立 MI link，就认为得到已完成的独立 copy
- D. 执行 copy，完成后核验目标库和依赖

### Q41

选择 SQL Server on Azure VM 后，团队需要明确哪些运维责任？（选择两项）

- A. 验证监控、容量与恢复演练
- B. 启用 VM 自动修补后，就无需任何 SQL Server 补丁验证
- C. 只要 VM 快照存在，就可保证任意秒级数据库时间点还原
- D. 安排 OS/SQL 补丁、备份和 HA，并验证自动化配置

### Q42

SQL Database 弹性池中所有数据库在同一时段达到高峰，池资源持续接近上限。哪项处理最合理？

- A. 核对池与单库指标，评估扩池或拆出热点库
- B. 只提高每库资源上限，池总容量保持不变
- C. 只缩短自动暂停延迟，让弹性池在峰值暂停
- D. 只把各库日志备份冗余改为异地冗余

## 补充与进阶 7：实现安全环境

### Q43

案例 B：SaaS 的 Azure SQL Database 通过应用托管身份访问，多租户共享表；要求私网连接、最小权限，并记录敏感表访问。首先如何让应用免保存 SQL 密码？

- A. 为托管身份建立 Entra 数据库用户并授权
- B. 仅为应用身份分配 Azure SQL DB Contributor
- C. 为应用配置 SQL 登录，并把密码放入 Key Vault
- D. 只设置服务器的 Entra 管理员，不创建应用用户

### Q44

沿用案例 B。应用用连接池和 SESSION_CONTEXT 传递 TenantId，RLS 根据它过滤。哪项设计最重要？

- A. 仅在第一次创建连接时设置一次 TenantId
- B. 允许请求直接指定任意 TenantId 后交给 RLS
- C. 只在应用查询中追加 TenantId，移除数据库安全策略
- D. 由可信应用验证租户并正确初始化连接上下文

### Q45

沿用案例 B。安全团队要追查敏感表的数据库事件，并集中分析。应优先配置什么？

- A. 仅启用 Query Store 并按查询文本筛选敏感表
- B. 数据库审计，配置事件范围、目的地与保留
- C. 仅启用 Change Tracking 并保存同步版本
- D. 仅启用 Defender 告警并保留触发的安全事件

### Q46

某客服用户可查询客户表，但界面应对手机号部分遮蔽；不要求抵御具有高权限或可推断数据的查询者。最直接的功能是什么？

- A. 仅使用 Always Encrypted，授权客户端正常解密
- B. 动态数据掩码 DDM
- C. 仅使用 RLS，允许客服读取所属部门的行
- D. 仅使用 TDE 并保持客服 SELECT 权限

### Q47

关于 TDE 与 Always Encrypted，哪些说法正确？（选择两项）

- A. TDE 加密数据库后，所有合法 SELECT 都只返回密文
- B. TDE 不阻止已授权的 SQL 查询读取明文
- C. Always Encrypted 需要兼容客户端和正确的密钥权限
- D. 不使用 enclave 时，随机化加密列仍可任意执行范围比较

### Q48

SQL Server 2022 on Windows 的应用要对 Always Encrypted 列执行受支持的更丰富计算；允许数据库服务器端的密钥与明文只在受信的安全 enclave 内被处理。应评估哪项能力？

- A. 只把 Always Encrypted 列改成确定性加密
- B. 只启用 TDE 并继续使用普通未加密列
- C. Always Encrypted with secure enclaves
- D. 只增加普通非聚集索引并保留原加密配置

### Q49

Azure SQL Database 已创建私有终结点，但应用仍连接到公共地址。优先排查什么？

- A. 只为当前公共出口 IP 增加服务器防火墙规则
- B. 只把客户端重定向连接策略改为代理策略
- C. 实际客户端的 DNS 解析、私有区域链接和转发
- D. 直接把连接串主机改为私有终结点的裸 IP

### Q50

数据库用户通过 Entra 认证连接成功，但执行特定存储过程报权限不足。最合理的下一步是什么？

- A. 只授予该用户 Azure SQL Server Contributor
- B. 只把客户端出口加入服务器级 IP 允许列表
- C. 只把过程重新编译后由原用户重试
- D. 执行身份、过程 EXECUTE 与依赖权限链

### Q51

SQL Server 中 reportUser 同时属于 roleA 和 roleB，两角色均获授 dbo.Sales 的 SELECT，没有 DENY。管理员执行 `REVOKE SELECT ON OBJECT::dbo.Sales FROM roleA;` 后，该用户能否读取该表？

- A. 不可读，REVOKE 会同时撤回全部角色的授权
- B. 仍可读，roleB 的 SELECT 授权仍有效
- C. 不可读，REVOKE 等价于对用户显式 DENY
- D. 仅断开并重新连接后才自动获得 roleB 权限

### Q52

团队要求证明交易记录没有被管理员悄悄篡改，应考虑哪项能力？

- A. 只使用 system-versioned temporal table 保存历史
- B. 只使用 CDC 记录业务表变更
- C. Ledger 与受保护的数据库摘要验证
- D. 只将数据库审计日志保存在同一管理员可修改的位置

### Q53

SQL Server 2022 的 AppKey 对称密钥由 AppCert 证书保护，证书与主密钥均已可用，AppKey 尚未在当前会话打开。调用 ENCRYPTBYKEY 前应先执行哪条语句？

- A. `CLOSE SYMMETRIC KEY AppKey;`
- B. `ALTER DATABASE Sales SET ENCRYPTION ON;`
- C. `OPEN SYMMETRIC KEY AppKey DECRYPTION BY CERTIFICATE AppCert;`
- D. `OPEN MASTER KEY DECRYPTION BY PASSWORD='<主密钥密码>';`

### Q54

appUser 与自定义角色 app_exec 已存在，角色尚无权限且用户尚未加入。要求通过该角色只允许执行 dbo.usp_ProcessOrders，不直接授予用户权限。应执行哪两条语句？（选择两项）

- A. `GRANT EXECUTE ON OBJECT::dbo.usp_ProcessOrders TO app_exec;`
- B. `ALTER ROLE db_datawriter ADD MEMBER appUser;`
- C. `ALTER ROLE app_exec ADD MEMBER appUser;`
- D. `GRANT EXECUTE TO app_exec;`

### Q55

SQL Server 的 Sales 库尚未启用 Change Tracking，dbo.Orders 已有主键。同步程序只需识别自上次版本后变更的主键，不要求保留每次更新前后的列值。哪组配置启用所需功能？

- A. 只执行 `ALTER TABLE dbo.Orders ENABLE CHANGE_TRACKING;`
- B. 只执行 `ALTER DATABASE Sales SET CHANGE_TRACKING = ON;`
- C. `ALTER DATABASE Sales SET CHANGE_TRACKING = ON;`，随后在 Sales 中执行 `ALTER TABLE dbo.Orders ENABLE CHANGE_TRACKING;`
- D. 将数据库恢复模式改为 FULL，并开始日志备份

### Q56

Azure SQL Database 采用 VNet service endpoint 与 VNet 规则后，哪种认识正确？

- A. 可按子网限制来源，但仍不同于 Private Endpoint
- B. 服务终结点使逻辑服务器自动获得子网中的私有 IP
- C. VNet 规则允许指定子网后便无需 SQL 身份认证
- D. 启用服务终结点会自动禁止所有其他已允许来源

### Q57

SQL Server 数据库迁到新实例后，基于 SQL 登录的数据库用户无法正常映射；旧登录的 SID 与新登录不同。应优先考虑什么？

- A. 只创建同名 SQL 登录，允许系统生成新 SID
- B. 只将数据库用户加入 db_datareader
- C. 核对 SID，保留原 SID 或修复用户登录映射
- D. 仅把应用连接的初始数据库改为 master

### Q58

SQL Server 已为 dbo.Orders 配置 CDC 捕获实例 dbo_Orders，所需列为 int 或 nvarchar(100)、均被捕获，LSN 范围有效。要求取得区间内每次更新的前后值，包括同一主键的多次更新。应使用什么？

- A. `cdc.fn_cdc_get_all_changes_dbo_Orders(@from_lsn, @to_lsn, N'all update old')`
- B. `cdc.fn_cdc_get_all_changes_dbo_Orders(@from_lsn, @to_lsn, N'all')`
- C. `CHANGETABLE(CHANGES dbo.Orders, @last_sync_version)`
- D. 只读取 dbo.Orders 的当前行并比较最后更新时间

## 补充与进阶 8：监视、配置与优化数据库

### Q59

案例 C：订单系统发布后，同一查询的 p95 延迟明显升高，CPU 也上涨；Query Store 已捕获发布前后的数据。哪些分析最有价值？（选择两项）

- A. 结合实际参数、执行次数、负载变化分析
- B. 比较同一查询的计划与各时间窗口运行统计
- C. 只根据 CPU 升高就强制每个查询使用同一索引
- D. 只比较不同参数下最快一次执行，不看时间窗口

### Q60

沿用案例 C。已确认一个新计划导致回归，旧计划在相近负载表现稳定，需要先缓解且暂不改代码。应评估什么？

- A. 先清空实例所有计划缓存并观察是否随机换回旧计划
- B. 用 Query Store 强制已验证的旧计划并监视
- C. 把数据库整体降兼容级别，不检查其他查询
- D. 对该查询始终使用 OPTION(RECOMPILE)

### Q61

沿用案例 C。目标查询实际计划显示估计 10 行、实际 100 万行，数据近期大量增长。下一步最合理是什么？

- A. 仅按当前碎片率重组相关索引
- B. 检查统计信息、数据倾斜及谓词
- C. 只提高 MAXDOP 并保留原估计数据
- D. 先固定估计 10 行的新计划

### Q62

某查询执行计划出现大量 Key Lookup，且返回许多行。哪种判断最合理？

- A. 评估覆盖索引、返回列与过滤选择性，并比较整体成本
- B. 强制任何情况下都使用 Index Seek
- C. 给所有列都加单列索引
- D. Key Lookup 在所有情形都必须消除

### Q63

查询用 `WHERE YEAR(OrderDate)=2026` 过滤普通 OrderDate 索引列。希望提高使用日期范围访问路径的机会，首先评估哪个改写？

- A. 删除 WHERE 后让应用筛选
- B. `WHERE OrderDate LIKE '2026%'`
- C. `WHERE OrderDate >= '2026-01-01' AND OrderDate < '2027-01-01'`
- D. 为 WHERE 加 NOLOCK

### Q64

需要捕获 SQL Server 死锁事件及死锁图，便于定位相互持锁的语句。优先使用什么？

- A. 只查看 Query Store 聚合运行统计
- B. Extended Events 的死锁事件与事件目标
- C. 只轮询 sys.dm_exec_requests 的瞬时快照
- D. 只打开执行计划图中的 Key Lookup 算子

### Q65

SQL Server 的阻塞源处于 sleeping 状态，但持有开放事务。应该怎样理解？

- A. sleeping 表示当前无请求，因此不可能持有事务锁
- B. 会话虽无当前请求，未提交事务仍可能持锁
- C. 只 KILL 下游等待会话即可提交源事务
- D. 仅增大客户端查询超时即可释放源锁

### Q66

团队已有一个 Database watcher，在 2026-11-16 核查其生命周期。按微软当前公告，哪种安排正确？

- A. 只要不编辑 watcher 就能在退役后无限期继续采集
- B. 继续为新项目新建 watcher，保证未来会正式发布 GA
- C. 退役后所有 Azure Data Explorer 资源会自动删除且停止计费
- D. 可继续使用既有 watcher，但应在 2027-04-30 退役前转向 Database Hub 并验证监视与告警

### Q67

SQL Server 出现内存授予等待及排序溢出，哪两项检查最相关？（选择两项）

- A. 检查并发、等待与相关查询的资源消耗
- B. tempdb 空间充足即可排除内存授予不足
- C. 检查实际计划的估计/实际行数与内存授予
- D. 仅增大客户端超时，便可认定内存问题已经解决

### Q68

在支持 Resource Governor 的 SQL Server 上，报表负载挤占 OLTP 资源，希望分类并约束资源使用。应配置什么？

- A. 只把报表查询 MAXDOP 调为 1
- B. 只拆分为两个登录，不配置分类器与工作负荷组
- C. 分类器、工作负荷组与资源池
- D. 只设置实例 max server memory

### Q69

SQL Database 自动调优执行了一项建议，但验证发现性能退化。该能力通常如何处理？

- A. 所有自动调优动作执行一次后都永久保留
- B. 只记录调优历史，回归时必须由 DBA 手工回退
- C. 只重新生成建议，不处理已应用的回归操作
- D. 验证收益，并在无收益或回归时回退相应操作

### Q70

团队打算每晚无差别重建所有索引，数据库写入压力较高。更合理的维护策略是什么？

- A. 结合页数、使用负载、碎片与维护开销选择操作
- B. 仅按固定碎片阈值对所有索引每日 REBUILD
- C. 只运行 UPDATE STATISTICS 并视为所有索引均已重建
- D. 持续 SHRINK 后再 REBUILD，保证日常空间最小

### Q71

SQL Server 2022 的 Sales 库兼容级别为 140，数据库作用域 PARAMETER_SENSITIVE_PLAN_OPTIMIZATION 已显式设为 OFF，PARAMETER_SNIFFING 为 ON。要允许符合条件的查询使用 PSP，应调整哪两项？（选择两项）

- A. `ALTER DATABASE Sales SET COMPATIBILITY_LEVEL = 160;`
- B. 在 Sales 中执行 `ALTER DATABASE SCOPED CONFIGURATION SET PARAMETER_SENSITIVE_PLAN_OPTIMIZATION = ON;`
- C. 在 Sales 中执行 `ALTER DATABASE SCOPED CONFIGURATION SET PARAMETER_SNIFFING = OFF;`
- D. 将 Sales 的 AUTO_UPDATE_STATISTICS 设置为 OFF

### Q72

在目标 SQL Server 业务库的上下文中，希望默认 MAXDOP 为 4，尽量不影响同实例其他库。应优先选哪条语句？

- A. `EXEC sp_configure 'max degree of parallelism', 4; RECONFIGURE;`
- B. 仅在一条报表查询后添加 `OPTION(MAXDOP 4)`
- C. `ALTER DATABASE SCOPED CONFIGURATION SET MAXDOP = 4;`
- D. 仅把工作负荷组的 MAX_DOP 设置为 4

### Q73

DBCC CHECKDB 报告损坏且提示 REPAIR_ALLOW_DATA_LOSS，手头存在可验证备份。最合理的处理方向是什么？

- A. 先执行 REPAIR_ALLOW_DATA_LOSS，再评估备份能否恢复
- B. 优先评估从良好备份还原，并保留损坏证据
- C. 只执行索引 REBUILD 并忽略 CHECKDB 的分配错误
- D. 仅更新统计信息并清空计划缓存后继续生产

### Q74

SQL Server 查询 `SELECT session_id, blocking_session_id, wait_type FROM sys.dm_exec_requests WHERE blocking_session_id > 0;` 返回 (61, 58, LCK_M_X)。哪种解释正确？

- A. 只要此查询没有返回某个 sleeping 会话，就证明它没有未提交事务
- B. LCK_M_X 证明数据库文件已物理损坏
- C. 会话 58 一定被会话 61 阻塞
- D. 会话 61 正等待由会话 58 阻塞的请求，应沿链检查 58 的事务和锁

## 补充与进阶 9：配置与管理任务自动化

### Q75

案例 D：运维团队要每晚对多个 SQL Database 执行 T-SQL 维护，自动纳入符合条件的新库，排除测试库，并能追踪失败。应优先采用什么？

- A. 在每个 SQL Database 内创建 SQL Server Agent 作业
- B. Elastic Jobs 与服务器/池动态目标组
- C. 只在现有每个库安装一个 DDL 触发器
- D. 只启用每个数据库的自动调优策略

### Q76

沿用案例 D。目标组 ProdGroup 已包含整个逻辑服务器 s1，需排除其中 TestDb。使用 jobs.sp_add_target_group_member 时，哪项成员配置正确？

- A. `@target_type=N'SqlDatabase', @membership_type=N'Include', @server_name=N's1.database.windows.net', @database_name=N'TestDb'`
- B. `@target_type=N'SqlDatabase', @membership_type=N'Exclude', @server_name=N's1.database.windows.net', @database_name=N'TestDb'`
- C. 从 ProdGroup 删除 s1 的服务器目标成员
- D. 把 s1/TestDb 添加到另一个名为 Excluded 的目标组

### Q77

沿用案例 D。为了让失败后能安全重试并可诊断，哪些做法正确？（选择两项）

- A. 每次重试都无条件重跑 INSERT，无需检查已处理范围
- B. 让脚本可安全重试，必要时记录处理批次
- C. 检查每个目标及步骤执行状态，并核验实际结果
- D. 只保留作业总体开始时间，不保留目标执行明细

### Q78

SQL Server Agent 服务停止后，某作业没有按计划执行。应首先做什么？

- A. 仅查询步骤中的 SQL 文本并忽略 Agent 服务
- B. 只修改作业重试次数，保持 Agent 服务停止
- C. 核实 Agent 服务、作业与计划启用状态
- D. 先将作业复制成新名字并保留同一停止服务

### Q79

Elastic Jobs 应在北京时间每天 09:00 运行，平台计划使用 UTC。对应 UTC 时间应设为什么？

- A. 每天 09:00 UTC
- B. 每天 01:00 UTC
- C. 无需转换，自动按浏览器时区执行
- D. 每天 17:00 UTC

### Q80

某 Agent T-SQL 步骤管理员手工运行成功，定时执行却报权限不足。应重点核对什么？

- A. 仅给管理员会话增加 VIEW SERVER STATE 后重试作业
- B. 只为 T-SQL 步骤新建 CmdExec 代理凭据
- C. 仅把作业计划改为运行一次并保留原身份
- D. 作业所有者、T-SQL 步骤上下文与有效权限

### Q81

Bicep 已在顶层声明逻辑服务器资源符号 sqlServer。现于顶层声明 Microsoft.Sql/servers/databases 子资源，name 只写 appdb。哪项属性能同时表达父子关系并建立隐式部署依赖？

- A. `dependsOn: [sqlServer]`，不设置 parent
- B. `parent: sqlServer.name`
- C. `scope: sqlServer`，不设置 parent
- D. `parent: sqlServer`

### Q82

Azure CLI 已登录正确订阅，逻辑服务器 sqlstudy 已存在于 rg-study，appdb 尚不存在。执行 `az sql db create -g rg-study -s sqlstudy -n appdb --service-objective S0` 的预期结果是什么？

- A. 在该逻辑服务器上创建 Standard S0 数据库 appdb
- B. 在 rg-study 中创建名为 appdb 的逻辑服务器
- C. 将现有 sqlstudy 逻辑服务器扩容为 S0
- D. 从 sqlstudy 上的其他数据库复制数据到 appdb

### Q83

Elastic Jobs 使用数据库作用域凭据，目标组包含整台逻辑服务器，需要运行时发现新增数据库，并在各目标库执行指定过程。按最小权限应配置哪两项？（选择两项）

- A. 为各目标库的作业执行用户授予所需过程的 EXECUTE
- B. 将用于发现目标的用户统一加入所有目标库的 db_owner
- C. 单独配置可在 master 中枚举数据库的刷新凭据
- D. 只在作业库创建凭据，不在目标库创建对应用户

### Q84

Azure PowerShell 已连接正确订阅，ep-study 与 appdb 位于同一逻辑服务器 sqlstudy，且满足入池条件。执行 `Set-AzSqlDatabase -ResourceGroupName rg-study -ServerName sqlstudy -DatabaseName appdb -ElasticPoolName ep-study` 会做什么？

- A. 将既有 appdb 移入 ep-study 弹性池
- B. 新建 ep-study 并复制 appdb 的数据进去
- C. 把 appdb 移到名为 ep-study 的其他逻辑服务器
- D. 把 appdb 保持为独立库并命名服务目标 ep-study

## 补充与进阶 10：规划与配置高可用和灾难恢复

### Q85

案例 E：订单应用使用 Azure SQL Database，要求区域故障后尽快切换，并在故障转移组侦听器后重连；业务需了解极端情况下的数据损失风险。应怎样解释跨区域复制？

- A. 故障转移组侦听器稳定，因此跨区域复制必为同步提交
- B. 异步复制有延迟，强制切换可能丢失未复制事务
- C. 只要辅助库可读，强制切换就不会丢失任何事务
- D. 区域冗余已启用，因此不再需要观察异地复制延迟

### Q86

沿用案例 E。进行计划内故障转移演练，希望避免数据损失。应先确保什么？

- A. 只检查辅助库可查询，不核对复制状态
- B. 无条件使用允许数据损失的强制切换
- C. 检查复制健康、同步条件并协调计划切换
- D. 只把应用连接串改为辅助库服务器名称

### Q87

沿用案例 E。数据库切换成功，但应用仍报连接错误。下一步最有价值的检查是什么？

- A. 仅重试原主服务器的固定连接名
- B. 只确认侦听器 DNS 已变更，不检查目标网络与身份
- C. 只重启应用一次，并关闭后续连接重试
- D. 侦听器连接串、DNS、目标网络/身份与重试

### Q88

SQL Server 使用完整恢复模式。现有周日 00:00 完整备份、周三 08:00 差异备份，以及其后连续且覆盖周三 15:00 的日志备份；差异基础匹配。要恢复到周三 15:00 并上线，应按什么顺序？

- A. 完整 → 差异 → 连续日志至目标点 → RECOVERY
- B. 完整 → 连续日志至目标点 → 差异 → RECOVERY
- C. 完整 WITH RECOVERY → 差异 → 连续日志至目标点
- D. 差异 WITH NORECOVERY → 连续日志至目标点 → RECOVERY

### Q89

SQL Server 数据库处于简单恢复模式，业务现在要求按日志备份恢复到任意可用时间点。应如何规划？

- A. 保持 SIMPLE，仅每分钟执行一次日志备份
- B. 仅改为 FULL，从此无需任何新的数据备份
- C. 切换 FULL，建立数据备份基础并持续备份日志
- D. 保持 SIMPLE，增加差异备份并按任意秒数还原

### Q90

SQL Server 已用 NORECOVERY 还原完整与差异备份。最后一份日志 L1015.bak 覆盖 2026-11-16 10:00–10:15，误操作于 10:10 提交。要求停在 10:09 并立即上线，其他链路条件满足。应选哪条语句？

- A. `RESTORE LOG Sales FROM DISK=N'L1015.bak' WITH RECOVERY;`
- B. `RESTORE LOG Sales FROM DISK=N'L1015.bak' WITH STOPAT='2026-11-16T10:09:00', NORECOVERY;`
- C. `RESTORE LOG Sales FROM DISK=N'L1015.bak' WITH STOPAT='2026-11-16T10:09:00', RECOVERY;`
- D. `RESTORE LOG Sales FROM DISK=N'L1015.bak' WITH STOPAT='2026-11-16T10:15:00', RECOVERY;`

### Q91

SQL Database 区域冗余可以抵御可用区故障。它是否等价于跨区域灾备？

- A. 等价，因为可用区已经位于不同 Azure 区域
- B. 等价，只需开启 zone redundancy 就自动创建异地主库
- C. 不等价，应另行设计跨区域恢复策略
- D. 不等价，但仅保留同区域备份即可保证区域灾难恢复

### Q92

原生 SQL Server 完整备份成功，但用于加密备份的证书和私钥未保存在可恢复位置。主要风险是什么？

- A. 其他实例可能因缺少解密材料而无法还原
- B. 仅保留 .bak，恢复时 SQL Server 会自动重建原私钥
- C. 只导出证书公钥，不保留可恢复的私钥
- D. 只在新实例重新创建一个同名证书即可恢复

### Q93

SQL Server 2022 on Windows 的 AG 中，主/辅副本均配置 SYNCHRONOUS_COMMIT 和 AUTOMATIC，辅助库为 SYNCHRONIZED，WSFC 仲裁正常。主 SQL Server 服务发生满足故障转移策略的故障，辅助仍健康。预期是什么？

- A. 可自动切换到同步且健康的辅助副本
- B. 必须先还原最后一份日志，才能把同步副本提升为主
- C. 同步提交已满足，因此 WSFC 仲裁在切换时不再重要
- D. 切换后两个副本同时成为同一数据库的可写主库

### Q94

比较 SQL Server Always On AG 与传统 FCI，哪项判断最准确？

- A. 传统 FCI 的每个节点都独立保存并重做一套数据库副本
- B. 传统 FCI 自动把共享存储复制到另一区域，无需其他配置
- C. AG 保护数据库副本；传统 FCI 保护共享存储上的实例
- D. AG 保护整个实例，自动复制所有实例级登录与作业

### Q95

SQL Server 日志传送的典型处理链是什么？

- A. 主库同步提交事务，辅助节点在同一提交路径确认
- B. 主库只做差异备份，辅助库持续附加 MDF 文件
- C. 备份主库日志 → 复制文件 → 辅助库还原日志
- D. 主/辅两端都写入同一数据库，再按主键自动合并

### Q96

日志传送监视发现复制延迟正常，但辅助库最后还原时间持续落后。应先检查哪一阶段？

- A. 只重启主库日志备份作业，辅助端不作检查
- B. 辅助库还原作业、错误及配置的还原延迟
- C. 先只缩短主库日志备份周期
- D. 删除尚未还原的旧日志文件，让还原作业跳到最新文件

### Q97

SQL Server 2022 的日常完整/差异备份链正在使用。现需向已配置好认证的 Azure Blob URL 额外做一次完整备份供测试还原，不能改变现有差异基础。应为 `BACKUP DATABASE Sales TO URL=N'https://examstore.blob.core.windows.net/backup/Sales-test.bak'` 添加哪个选项？

- A. `WITH DIFFERENTIAL`
- B. `WITH COMPRESSION`，不加 COPY_ONLY
- C. `WITH COPY_ONLY`
- D. `WITH CHECKSUM`，不加 COPY_ONLY

### Q98

SQL Database 的 PITR 操作通常如何提供恢复结果？

- A. 新建恢复数据库，验证后安排数据取回或切换
- B. 直接把现有主库原地回滚到目标时间点
- C. 直接切换到已同步相同误操作的异地辅助库
- D. 将 LTR 保留期改到目标日期，不执行还原

### Q99

业务 RTO 30 分钟，但演练中仅数据库还原就耗时 45 分钟。怎样判断和改进？

- A. 现方案不达 RTO，调整恢复路径后重测
- B. 只提高日志备份频率，不再测量还原耗时
- C. 只把 RPO 改为 30 分钟，沿用原还原流程
- D. 仅把 RTO 的计时起点移到还原完成后

### Q100

灾备演练中数据库可访问，但遗漏了密钥、作业、网络及应用依赖。哪项结论最合理？

- A. 补齐依赖与端到端业务验证后再判断达标
- B. 只要 CHECKDB 通过，就认定网络、身份与作业都可用
- C. 只确认备库可执行 SELECT，就结束灾备演练
- D. 只检查复制延迟为零，不验证应用重连

---

作答完成后打开 [答案与逐项解析](answers.md)。本地练习自定义计分：每题 1 分，多选题须全部选对且不多选才得分；不模拟微软正式考试计分。100 题合计 100 分，每卷 50 分。猜对、犹豫和概念解释不清的题都应进入复盘。
