# AZ-104 原创中文练习：答案与解析

> 自动生成：题库内容只在 [bank.json](bank.json) 维护，运行 `pnpm build` 更新本文件。

[返回题目](questions.md) · [返回备考指引](../../docs/exams/az-104.md)

先完成题目，再阅读本文件。下面的答案针对题设条件成立；条件改变时需要重新判断。解析依据所链接的微软技术文档编写，核对日期为 2026-11-16，未实际部署本套题中的云资源进行验证。

题库内容版本：`69176a370677e2cb`。

## 一、身份与治理

### Q01

**正确答案：B。** 在资源组级分配 Virtual Machine Contributor，可限制管理范围并提供相应 VM 管理操作；该角色不授予 Azure RBAC 角色分配权限。这里讨论的是给定选项中的合适方案，不表示该角色只包含题目列出的三项操作。

- **A 排除：** 订阅级 Owner 的作用域和权限都超出需求，并能分配角色。
- **C 排除：** Reader 不提供启动、停止、调整大小所需的写入和操作权限。
- **D 排除：** 管理组级 Contributor 会覆盖更大范围，也不是针对 VM 的权限集合。

依据：[VM 内置角色](https://learn.microsoft.com/en-us/azure/role-based-access-control/built-in-roles/compute#virtual-machine-contributor)、[RBAC 作用域](https://learn.microsoft.com/en-us/azure/role-based-access-control/scope-overview)。

### Q02

**正确答案：D。** Azure RBAC 允许通过多个角色获得权限，上级作用域的权限向下继承。资源组级 Contributor 在该组生效，不会向上扩大作用域；订阅级 Reader 也不构成写入权限的显式拒绝。

- **A 排除：** Reader 的权限较少，不等于它会否决另一个角色授予的写入权限。
- **B 排除：** 子作用域授权不会反向扩展到整个订阅。
- **C 排除：** 题设没有拒绝分配等限制，不能把多角色视为互相抵消。

依据：[RBAC 作用域与继承](https://learn.microsoft.com/en-us/azure/role-based-access-control/scope-overview)。

### Q03

**正确答案：A。** Azure Policy 可检查部署资源的位置，并用 Deny 阻止不合规部署。拥有部署权限不代表可以绕过仍有效的策略；题设也排除了豁免和修改策略的行为。

- **B 排除：** 普通标签只是元数据，不会自动成为区域准入规则。
- **C 排除：** NSG 控制网络流量，不控制 VM 部署到哪个区域。
- **D 排除：** 成本读取角色既不能表达区域约束，也不能执行部署合规检查。

依据：[Azure Policy 概述](https://learn.microsoft.com/en-us/azure/governance/policy/overview)。

### Q04

**正确答案：C。** `CanNotDelete` 阻止控制平面的删除操作，正常更新仍由相应权限与资源支持条件决定。Owner 具备管理锁的能力，不代表锁还存在时可以直接无视它。

- **A 排除：** 删除请求仍受锁约束，不能用 Owner 角色直接覆盖。
- **B 排除：** `CanNotDelete` 不等于 `ReadOnly`，也不禁止读取。
- **D 排除：** 管理锁约束控制平面，不保证阻止通过 Blob 数据接口删除内容。

依据：[资源锁、继承及控制平面边界](https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/lock-resources)。

### Q05

**正确答案：B。** 资源组标签不会天然复制到组内资源。需要自动应用时，应配置相应标签策略或部署逻辑；已有资源的修复也需要单独考虑。

- **A 排除：** 没有“固定等待 24 小时后自动继承”的默认机制。
- **C 排除：** 存储冗余与标签传播是不同职责。
- **D 排除：** 增加创建者角色不会自动建立标签同步机制。

依据：[标签继承规则](https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/tag-resources#inherit-tags)。

### Q06

**正确答案：D。** Microsoft Entra User Administrator 直接对应用户和组的管理职责。Azure 订阅中的资源管理权限与 Entra 目录管理角色分属不同授权体系。

- **A 排除：** VM 管理角色不等于 Entra 用户管理角色。
- **B 排除：** 网络资源管理角色不授予目录用户创建权限。
- **C 排除：** Global Reader 以读取为目的，不提供所需用户管理写入权限。

依据：[Microsoft Entra 内置角色](https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/permissions-reference#user-administrator)。

### Q07

**正确答案：A。** Cost Management 预算用于监测和通知，不是自动的消费硬上限。题设明确没有绑定可停止资源的自动化；预算判断还涉及成本数据与评估延迟，不能当作实时断路器。

- **B 排除：** 预算本身不会自动释放所有 VM。
- **C 排除：** 超出预算不代表用量免费，仍按实际计费方案计算。
- **D 排除：** 预算不会自动撤销用户角色。

依据：[创建与管理预算](https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/tutorial-acm-create-budgets)。

## 二、存储

### Q08

**正确答案：C。** 用户委派 SAS 使用 Entra 凭据获取的委派密钥签名，可按 Blob、读取权限、到期时间和协议限制访问，符合题设的资源、权限和时间边界。SAS 本身仍需作为访问凭据妥善保护。

- **A 排除：** 分发账户密钥直接违反要求，口头约定也不能限制权限和时间。
- **B 排除：** 匿名访问违反题设，且开放范围与时长都过大。
- **D 排除：** 即使未直接交出账户密钥，读写删权限和一天有效期仍超出本题要求。

依据：[SAS 类型、权限与有效期](https://learn.microsoft.com/en-us/azure/storage/common/storage-sas-overview)。

### Q09

**正确答案：B。** ZRS 在主区域多个可用区间同步复制，符合本题的区域内跨区要求，且不增加跨区域副本。

- **A 排除：** LRS 不提供题设要求的主区域跨可用区同步复制。
- **C 排除：** GRS 的主区域使用本地冗余，再异步复制到次区域，不是本题要求的主区跨区方案。
- **D 排除：** GZRS 虽提供主区跨区复制，但还增加次区域副本，超出并违反“不增加跨区域副本”的条件。

依据：[Azure Storage 冗余](https://learn.microsoft.com/en-us/azure/storage/common/storage-redundancy)。

### Q10

**正确答案：D。** 生命周期策略可以按最后修改时间等条件，执行符合条件 Blob 的层级转换和删除。策略执行是后台过程，不保证阈值一到就立即处理，因此题设特意排除了瞬时执行要求。

- **A 排除：** 防火墙控制可访问来源，不执行按年龄转层或删除。
- **B 排除：** Reader 是读取权限，不是数据生命周期任务。
- **C 排除：** 冗余策略不决定 Blob 的层级和保留期限。

依据：[Blob 生命周期管理](https://learn.microsoft.com/en-us/azure/storage/blobs/lifecycle-management-overview)。

### Q11

**正确答案：A。** 版本控制保留历史内容。将指定旧版本复制为当前版本，可使原 Blob 名称再次返回所需内容；不是去修改不可变的历史版本本身。

- **B 排除：** 密钥轮换改变访问凭据，不改变 Blob 内容。
- **C 排除：** 元数据标签不能重建被覆盖的数据。
- **D 排除：** 冗余副本通常复制当前变更，不会通过改冗余类型自动回退内容。

依据：[Blob 版本与恢复](https://learn.microsoft.com/en-us/azure/storage/blobs/versioning-overview)。

### Q12

**正确答案：C。** Reader 提供管理平面读取，不自动授予通过 Entra 身份读取 Blob 数据的权限。在目标容器分配 Storage Blob Data Reader，符合只读及最小作用域需求。实际操作还需等待角色分配传播。

- **A 排除：** 订阅级 Owner 范围过大，也不能把管理权限与 Entra 数据权限直接画等号。
- **B 排除：** 相同 Reader 授权叠加不会变成另一个数据角色。
- **D 排除：** Network Contributor 不提供 Blob 数据读取权限。

依据：[分配 Blob 数据访问角色](https://learn.microsoft.com/en-us/azure/storage/blobs/assign-azure-role-data-access)。

### Q13

**正确答案：D。** 对题设中的普通 SMB 身份访问，需同时满足共享级授权和目录、文件级 Windows ACL。已有共享级 Reader 仅解决共享入口授权，不自动赋予每个目录的读取权限。

- **A 排除：** 冗余与文件目录授权无关。
- **B 排除：** 重复共享级角色不会补齐文件系统 ACL。
- **C 排除：** Blob 数据角色用于另一类存储数据访问，不替代 SMB 目录权限。

依据：[Azure Files 授权与访问控制](https://learn.microsoft.com/en-us/azure/storage/files/storage-files-authorization-overview)。

## 三、计算资源

### Q14

**正确答案：B。** 在同一部署内通过符号名称引用另一个新资源，会建立隐式依赖；ARM 按依赖关系部署，不按文件书写先后决定顺序。已有隐式依赖时，无需重复写相同的 `dependsOn`。

- **A 排除：** 声明位置不是部署顺序保证。
- **C 排除：** Bicep 支持隐式依赖，并非只能显式声明。
- **D 排除：** 该依赖可由部署引擎处理，不要求拆成手工步骤。

依据：[Bicep 资源依赖](https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/resource-dependencies)。

### Q15

**正确答案：A。** Incremental 模式不会仅因独立资源未列入模板就删除它。注意此结论针对“模板外资源”，不意味着模板内资源被省略的属性都能保留；重新部署时某些属性可能重置为默认值。

- **B 排除：** 把 Incremental 与删除模板外资源的行为混淆了。
- **C 排除：** 模板未列资源不是资源迁移指令。
- **D 排除：** 部署模式不会自动改变资源类型或把账户变为临时盘。

依据：[ARM 部署模式及增量更新边界](https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/deployment-modes)。

### Q16

**正确答案：D。** `Stopped` 仍可能保留宿主分配并继续实例计费；释放分配后才停止该实例计算用量计费。保留的托管磁盘等资源仍按各自计费规则产生费用。

- **A 排除：** 来宾操作系统关机不保证释放 Azure 计算资源分配。
- **B 排除：** 删除磁盘违反保留磁盘的要求，还会破坏数据。
- **C 排除：** 标签不改变 VM 的电源或分配状态。

依据：[VM 状态与计费](https://learn.microsoft.com/en-us/azure/virtual-machines/states-billing)。

### Q17

**正确答案：C。** 跨可用区部署可使计算实例避开单区故障的共同影响。题设已具备分流、无状态与合适的数据层，不能把这一结论外推为任意应用只要跨区放 VM 就完整实现高可用。

- **A 排除：** 标签不同不会改变三台 VM 同区故障的风险。
- **B 排除：** 更大单机仍是单一计算故障点。
- **D 排除：** 可用性集用于故障域、更新域分散，不等同于跨可用区布局。

依据：[VM 可用性选项](https://learn.microsoft.com/en-us/azure/virtual-machines/availability)。

### Q18

**正确答案：A。** Autoscale 可根据 CPU 指标触发实例数调整，并通过配置限制容量范围；还应合理设置评估窗口、冷却时间和缩容规则，避免频繁震荡。题设没有要求只靠邮件通知。

- **B 排除：** 只告警再人工处理，不满足自动增加实例的要求。
- **C 排除：** 实例命名与容量控制无关。
- **D 排除：** 磁盘升级不等于横向增加规模集实例。

依据：[VM 规模集自动缩放](https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/virtual-machine-scale-sets-autoscale-overview)。

### Q19

**正确答案：B。** ACI 可以直接运行容器，而无需维护宿主 VM 或采用更高层的编排集群，符合给定选项与这项独立任务的约束。真实选型若增加定时、重试或工作流要求，还需重新比较服务。

- **A 排除：** 团队需管理 VM 与操作系统，违反题设。
- **C 排除：** ACR 保存和分发镜像，不会仅因上传就运行批处理任务。
- **D 排除：** 自管集群增加题设明确不需要的维护责任。

依据：[ACI 概述](https://learn.microsoft.com/en-us/azure/container-instances/container-instances-overview)。

### Q20

**正确答案：C。** 把连接字符串标记为槽位专用设置，可让其在交换完成后留在所属槽位，而应用版本按交换流程变化。应在相关槽位正确设置各自的连接值。

- **A 排除：** 名称带 `Prod` 不等于已配置槽位专用属性。
- **B 排除：** 删除配置会影响连接，且不是保留生产配置的机制。
- **D 排除：** 资源锁不负责把配置值绑定到指定部署槽位。

依据：[App Service 槽位交换与专用设置](https://learn.microsoft.com/en-us/azure/app-service/deploy-staging-slots)。

## 四、虚拟网络

### Q21

**正确答案：D。** NSG 规则按优先级数字从小到大匹配，命中即停止该 NSG 内后续规则评估。该新连接满足优先级 100 的来源与端口条件。

- **A 排除：** 同一 NSG 内不是不分顺序地让 Deny 永远优先。
- **B 排除：** 数字越小，规则优先级越高。
- **C 排除：** 这是有序匹配，不是随机决策。

依据：[NSG 规则与优先级](https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview)。

### Q22

**正确答案：B。** 子网与 NIC 同时关联 NSG 时，需要分别通过两处检查；子网放行不会绕过 NIC 上的拒绝。不要把不同 NSG 的优先级合并排序成一张规则表。

- **A 排除：** 忽略了网卡 NSG 的独立过滤。
- **C 排除：** NSG 创建时间不是流量决策依据。
- **D 排除：** 规则条数不会决定哪个 NSG 覆盖另一个。

依据：[排查子网与网卡 NSG 阻断](https://learn.microsoft.com/en-us/troubleshoot/azure/virtual-network/virtual-network-troubleshoot-nsg-blocking-traffic)。

### Q23

**正确答案：A。** VNet 对等互连本身没有传递性。没有额外中转路由时，A–B 和 B–C 的存在不自动建立 A–C 的直接通路；本题可通过新增 A–C 对等互连解决。

- **B 排除：** 错把对等互连当成可自动中转的路由设备。
- **C 排除：** `Hub=true` 是普通元数据，不启用转发功能。
- **D 排除：** 管理平面 Reader 角色不会建立 VNet 数据通路。

依据：[VNet 对等互连 FAQ](https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-faq)。

### Q24

**正确答案：C。** 专用终结点访问依赖正确的名称解析。应让通常使用的 Blob 服务域名从该客户端解析为私有 IP；对应 Blob 私有 DNS 区域通常为 `privatelink.blob.core.windows.net`。自定义 DNS 还需正确转发或记录配置。

- **A 排除：** RBAC 数据权限不能修复域名解析，且题设权限已满足。
- **B 排除：** 互联网入站放行不解决客户端解析到错误目的地址的问题。
- **D 排除：** 普通标签不会修改 DNS。

依据：[Storage 专用终结点与 DNS](https://learn.microsoft.com/en-us/azure/storage/common/storage-private-endpoints)。

### Q25

**正确答案：B。** 对两个普通、同类且无特殊优先关系的匹配路由，最长前缀匹配优先；目标位于 `10.88.6.0/24` 内，所以采用该路由指定的下一跳。

- **A 排除：** 覆盖范围更大的 `/16` 不如 `/24` 精确。
- **C 排除：** 这不是在不同前缀路由之间自动做负载均衡。
- **D 排除：** 已有符合题设的具体路由，不会直接忽略它们而选默认路由。

依据：[Azure 路由选择](https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-udr-overview)。

### Q26

**正确答案：D。** IPv4 健康探测来源由 `AzureLoadBalancer` 服务标签表达。更高优先级、仅开放探测端口的规则可以在自定义拒绝前放行所需流量。真实排障还需检查各处 NSG、本机防火墙和探测监听，本题已限定故障点。

- **A 排除：** Internet 来源及应用 443 端口均未覆盖所需探测条件。
- **B 排除：** 放开所有流量超出“只开放必要探测”的要求。
- **C 排除：** 没有监听的目标端口仍无法成功响应探测。

依据：[Load Balancer 健康探测来源与防火墙要求](https://learn.microsoft.com/en-us/azure/load-balancer/load-balancer-custom-probe-overview)。

## 五、监视与维护

### Q27

**正确答案：A。** 对题设中支持诊断设置的资源，可选择资源日志类别及 Log Analytics 目标。资源日志并非全部默认收集到工作区；配置之后还需实际产生日志并考虑摄取延迟。

- **B 排除：** 活动日志与资源日志职责不同，不能假设前者包含全部数据平面信息。
- **C 排除：** 成本预算不负责采集业务或资源日志。
- **D 排除：** 本地笔记本的代理不会自动采集所有 PaaS 资源日志。

依据：[Azure Monitor 诊断设置](https://learn.microsoft.com/en-us/azure/azure-monitor/data-collection/diagnostic-settings)。

### Q28

**正确答案：C。** Action Group 封装接收人与动作配置，可以由多个告警规则复用。规则负责判断异常，操作组负责定义对应通知和自动动作。

- **A 排除：** 不满足集中维护与自动触发的目标。
- **B 排除：** 普通资源标签不会自动变成告警接收人。
- **D 排除：** 费用账单不能替代已经定义的异常告警及通知动作。

依据：[Action Groups 与复用](https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/action-groups)。

### Q29

**正确答案：D。** 使用支持的恢复方式创建独立 VM，并隔离测试网络，可以检查恢复点的应用和数据，同时保留现有生产 VM。恢复点存在与完成恢复验证是两回事；同名、同 IP 等冲突也需要通过隔离避免。

- **A 排除：** 替换现有生产盘违反“不替换现有生产 VM”的约束。
- **B 排除：** 删除生产 VM 明确违反题设，也不是独立恢复验证的前提。
- **C 排除：** 策略名称不证明恢复点可用，更不证明应用能恢复。

依据：[Azure VM 备份恢复选项](https://learn.microsoft.com/en-us/azure/backup/backup-azure-arm-restore-vms)。

### Q30

**正确答案：B。** Site Recovery 的 Test failover 用于恢复演练；在非生产网络中检查目标 VM，可验证恢复流程而不进行正式生产切换。结束后清理测试故障转移资源，保留演练观察记录。

- **A 排除：** 正式故障转移与生产 DNS 切换超出本次演练目标。
- **C 排除：** 停止复制并删除源 VM 会破坏生产与保护状态。
- **D 排除：** 预算不能证明复制的 VM 能在目标区域运行。

依据：[Azure Site Recovery 灾备演练](https://learn.microsoft.com/en-us/azure/site-recovery/azure-to-azure-tutorial-dr-drill)。

## 补充与进阶 6：身份与治理

### Q31

**正确答案：B。** 启用 SSPR 和完成用户验证方法注册是两个条件。用户需满足当前重置策略要求，不能用 Azure 资源角色替代身份验证。

- **A 排除：** 资源管理权限不代替 SSPR 验证方法。
- **B 正确：** 补齐策略所要求的方法才能完成对应验证。
- **C 排除：** VM 标签不参与密码重置验证。
- **D 排除：** 资源部署区域不解决用户注册缺口。

依据：[SSPR 工作机制](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-sspr-howitworks)。

### Q32

**正确答案：D。** 混合身份场景需要受支持的密码写回，将云端密码变更写回本地目录；仅启用云端界面不能保证本地密码同步更新。

- **A 排除：** 单向密码同步不等于云端重置向本地写回。
- **B 排除：** 单点登录与密码写回处理不同问题。
- **C 排除：** MFA 注册不配置本地目录密码更新。
- **D 正确：** 密码写回直接满足云端重置影响本地密码的目标。

依据：[SSPR 密码写回](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-sspr-writeback)。

### Q33

**正确答案：A。** B2B 协作可在本租户建立来宾对象，让外部用户使用其支持的现有身份参与协作；接受邀请并不自动赋予所有应用或 Azure 资源权限。

- **A 正确：** 身份协作和后续授权分别配置，满足原身份协作需求。
- **B 排除：** 额外新建内部账号与密码不符合复用原身份的约束。
- **C 排除：** VM 本地身份不能替代租户应用外部协作。
- **D 排除：** 改显示名称不把内部用户变成原外部身份。

依据：[B2B 协作来宾](https://learn.microsoft.com/en-us/entra/external-id/add-users-administrator)。

### Q34

**正确答案：C。** 动态成员资格根据规则和身份属性计算。属性变化触发重新评估，处理不保证瞬时；不能把手工增删当作动态组的覆盖机制。

- **A 排除：** 静态成员资格不会自动依据部门属性变化。
- **B 排除：** 命名不改变组的成员资格类型。
- **C 正确：** 规则和属性共同决定动态成员资格。
- **D 排除：** 动态组不能直接手工增删成员，需调整规则或属性。

依据：[动态组规则](https://learn.microsoft.com/en-us/entra/identity/users/groups-dynamic-membership)。

### Q35

**正确答案：B。** 基于组的许可分配把许可应用到用户成员，仍需检查后台处理和错误状态。Azure RBAC 角色与产品使用许可不是同一类授权。

- **A 排除：** Reader 是 Azure 资源读取权限，不是产品许可。
- **B 正确：** 组许可分配符合成员自动处理目标。
- **C 排除：** 标签不会分配产品许可。
- **D 排除：** Entra 组不通过资源组锁获得产品许可。

依据：[组许可分配](https://learn.microsoft.com/en-us/entra/identity/users/licensing-admin-center)。

### Q36

**正确答案：D。** 错误明确指向可分配许可不足，应先解决容量，再检查重新处理结果；重复提交不能凭空增加许可。

- **A 排除：** 重试无法凭空产生可分配许可。
- **B 排除：** 修复正常属性不能消除明确的许可库存不足。
- **C 排除：** Azure 资源角色不增加产品许可。
- **D 正确：** 消除错误对应的容量问题，并核实结果。

依据：[组许可错误处理](https://learn.microsoft.com/en-us/entra/identity/users/licensing-admin-center)。

### Q37

**正确答案：A。** 管理组位于订阅上层，可向下传播治理条件；这比在互不相关的资源上做独立标记更符合层级治理要求。

- **A 正确：** 管理组作用域可覆盖其后代订阅。
- **B 排除：** 单个订阅分配不覆盖其他平级订阅。
- **C 排除：** 资源组分配不能向上约束多个订阅。
- **D 排除：** 标签本身不产生统一策略继承。

依据：[管理组与继承](https://learn.microsoft.com/en-us/azure/governance/management-groups/overview)。

### Q38

**正确答案：C。** 资源组是管理容器，通常按生命周期组织。资源组位置用于保存其元数据，不强制所有组内资源与之同区；具体资源仍有自身区域和依赖限制。

- **A 排除：** 混淆资源组元数据位置与资源位置。
- **B 排除：** 一个资源在一个时点属于一个资源组。
- **C 正确：** 符合资源组的管理用途和区域边界。
- **D 排除：** 区域差异本身不强制拆分订阅。

依据：[Resource Manager 与资源组](https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/overview)。

### Q39

**正确答案：B。** Role Based Access Control Administrator 面向 Azure RBAC 访问管理，配合目标资源组作用域限制范围；角色分配权仍是需要谨慎授予的高权限。

- **A 排除：** 权限和作用域都超过需要。
- **B 正确：** 职责与作用域匹配角色分配管理。
- **C 排除：** Reader 不提供角色分配写入权限。
- **D 排除：** Contributor 不提供普通 Azure RBAC 角色分配权限，范围也过大。

依据：[委派 Azure 访问管理](https://learn.microsoft.com/en-us/azure/role-based-access-control/delegate-role-assignments-overview)。

### Q40

**正确答案：D。** NotActions 从该角色自身的允许集合中减去操作，不会阻止其他角色独立授权。显式拒绝分配是另一种机制。

- **A 排除：** 把单角色权限减法误认为全局拒绝。
- **B 排除：** 多角色授权不是互相抵消。
- **C 排除：** 账号重建不是权限计算规则。
- **D 正确：** R2 可提供 R1 未授予的权限。

依据：[角色定义与 NotActions](https://learn.microsoft.com/en-us/azure/role-based-access-control/role-definitions)。

### Q41

**正确答案：A。** Audit 用于记录不合规情况而不阻断请求。实际需要确保策略模式和检查字段适合目标资源。

- **A 正确：** 符合先观察、不阻断的目标。
- **B 排除：** Deny 会阻止匹配的不合规请求。
- **C 排除：** 自动修改不符合只统计的要求，名称也不是任意可修改属性。
- **D 排除：** 禁用评估不等于执行 Audit。

依据：[Azure Policy Audit](https://learn.microsoft.com/en-us/azure/governance/policy/concepts/effect-audit)。

### Q42

**正确答案：A、C。** Modify 的既有资源修复通过 remediation task 执行，并使用策略分配关联的托管身份获得资源修改权限。单纯发现不合规不是执行修复。

- **A 正确：** 修复身份需要相应写入权限。
- **B 排除：** 查看者 Reader 不等于修复身份的写入权限。
- **C 正确：** 修复任务负责处理已有不合规资源。
- **D 排除：** 评估本身不能替代明确的既有资源修复任务。
- **E 排除：** 禁用策略不会补写标签。

依据：[策略修复与身份](https://learn.microsoft.com/en-us/azure/governance/policy/how-to/remediate-resources)。

### Q43

**正确答案：C。** 资源组移动改变管理归属和资源 ID，不等于重建资源到另一个区域。依赖旧 ID 的脚本、面板和相关授权需要核查。

- **A 排除：** 资源组位置不决定被移动资源的物理区域。
- **B 排除：** 依赖旧 ID 的引用需要更新。
- **C 正确：** 区分了管理归属移动与区域迁移。
- **D 排除：** 资源组移动不是额外复制部署。

依据：[资源组及订阅移动](https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/move-resource-group-and-subscription)。

### Q44

**正确答案：B。** Advisor 可分析 VM 或规模集利用情况并给出调整大小、关闭等成本建议。建议需要结合业务峰值和恢复要求评估，不应自动等同于可以立即关闭生产资源。

- **A 排除：** 费用分析可帮助定位花费，但不等于基于利用率的规格建议。
- **B 正确：** 符合资源利用与成本优化分析目标。
- **C 排除：** 预算监测支出，不直接提供题设的利用率规格建议。
- **D 排除：** 命名合规不判断 VM 是否低利用率。

依据：[Advisor 计算成本建议](https://learn.microsoft.com/en-us/azure/advisor/advisor-cost-recommendations)。

### Q45

**正确答案：D。** ReadOnly 管理锁会影响某些表面看似读取或运维的控制平面 POST 操作，包括重启等。不要把锁简单理解成只禁写文件。

- **A 排除：** 部分控制平面 POST 操作同样会被只读锁阻止。
- **B 排除：** Owner 不能在锁仍存在时直接忽略约束。
- **C 排除：** 重启不自动移除父级锁。
- **D 正确：** 说明了 ReadOnly 锁对控制平面动作的实际边界。

依据：[管理锁的操作边界](https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/lock-resources)。

### Q46

**正确答案：A、C。** 按组和资源组分配不同职责，既便于成员管理，又把实验写入与生产只读分开。Contributor 不包含普通 RBAC 角色分配权。

- **A 正确：** 覆盖实验资源管理且限制在该组。
- **B 排除：** 给了全订阅管理及角色分配权限。
- **C 正确：** 满足生产查看权限。
- **D 排除：** 会把资源管理权限扩展到更大范围。
- **E 排除：** 目录用户管理不替代 Azure 资源授权。

依据：[RBAC 作用域](https://learn.microsoft.com/en-us/azure/role-based-access-control/scope-overview)。

### Q47

**正确答案：B。** RBAC 允许操作并不表示资源属性已满足治理策略；重复授权不会消除已命中的 Deny 条件。

- **A 排除：** 重复角色不改变区域策略。
- **B 正确：** 先满足有效区域约束，或由有权人员处理合法治理变更。
- **C 排除：** 资源 Owner 不因此绕过仍有效的继承策略。
- **D 排除：** 增量部署同样受适用的策略检查。

依据：[管理组治理继承](https://learn.microsoft.com/en-us/azure/governance/management-groups/overview)。

## 补充与进阶 7：存储

### Q48

**正确答案：C。** AzCopy copy 支持文件与目录上传，recursive 控制递归包含子目录。身份认证、数据授权与实际复制操作都需分别满足。

- **A 排除：** 源与目标方向相反，表达下载而非上传。
- **B 排除：** 显式关闭递归，不满足包含子目录。
- **C 正确：** 对应递归上传目录的操作。
- **D 排除：** 登录只完成身份认证，不触发数据复制。

依据：[AzCopy 上传](https://learn.microsoft.com/en-us/azure/storage/common/storage-use-azcopy-blobs-upload)。

### Q49

**正确答案：A、D。** 复制需读取源数据、写入目标数据。应分别检查两端数据授权，管理平面可见不等于 Blob 可读写；本题不涉及额外的标签复制权限。

- **A 正确：** 提供源数据读取。
- **B 排除：** 管理平面 Reader 不提供目标数据写入。
- **C 排除：** 网络角色不提供源 Blob 读取。
- **D 正确：** 提供目标 Blob 写入权限。
- **E 排除：** 目标只读不能创建或覆盖目标 Blob。

依据：[AzCopy 数据授权](https://learn.microsoft.com/en-us/azure/storage/common/storage-use-azcopy-authorize-azure-active-directory)。

### Q50

**正确答案：B。** 关联已存储访问策略的服务 SAS 可由服务端策略撤销或限制；这与未关联策略的独立 SAS、用户委派 SAS 的撤销方式不能混用。

- **A 排除：** 新凭据配置不自动撤销既有凭据。
- **B 正确：** 改变关联策略可以撤销或收紧这批 SAS。
- **C 排除：** 其他持有者仍可使用自己保存的 SAS。
- **D 排除：** 服务 SAS 的账户密钥签名授权不能当作该用户当前 RBAC 会话。

依据：[已存储访问策略](https://learn.microsoft.com/en-us/rest/api/storageservices/define-stored-access-policy)。

### Q51

**正确答案：C、D。** Storage 使用托管身份访问受支持的密钥存储，借助客户密钥保护账户加密密钥。还需满足 Key Vault 保护、密钥类型及具体配置前提。

- **A 排除：** 匿名数据访问与加密密钥管理无关。
- **B 排除：** 标签不是密钥存储且不应保存秘密。
- **C 正确：** 这是受支持的客户密钥保存位置。
- **D 正确：** 托管身份与密钥授权是配置链的一部分。
- **E 排除：** 访问层和密钥管理是独立配置。

依据：[Storage 客户管理密钥](https://learn.microsoft.com/en-us/azure/storage/common/customer-managed-keys-overview)。

### Q52

**正确答案：A。** 双密钥轮换应先把调用方迁到另一把有效密钥，确认不再依赖旧密钥后再重新生成。实际需检查所有调用方及关联 SAS，不保证仅修改一个客户端就全程无中断。

- **A 正确：** 先迁移调用方再废弃旧值，符合轮换依赖顺序。
- **B 排除：** 同时废弃两个值会让使用旧凭据的客户端失效。
- **C 排除：** 提前废弃客户端正在使用的凭据会造成访问失败。
- **D 排除：** 没有更新题目要求轮换的 key1。

依据：[存储账户密钥轮换](https://learn.microsoft.com/en-us/azure/storage/common/storage-account-keys-manage)。

### Q53

**正确答案：B、D。** 容器软删除与 Blob 软删除保护的删除层级不同。应事先启用并设置合适保留期；这两项不等于对账户删除或所有灾难场景的完整备份。

- **A 排除：** Reader 是权限，不是恢复机制。
- **B 正确：** 对应整个容器误删后的保留与恢复。
- **C 排除：** 冗余可能同步删除操作，不能替代该类历史保护。
- **D 正确：** 对应容器仍在时单个 Blob 的删除保护。
- **E 排除：** 名称更改不会恢复已删内容。

依据：[容器与 Blob 软删除](https://learn.microsoft.com/en-us/azure/storage/blobs/soft-delete-container-overview)。

### Q54

**正确答案：C。** Archive 是离线访问层。可通过更改层级或复制到在线层解冻，过程可能耗时，优先级也不等于零等待。

- **A 排除：** 权限不能消除离线层的数据恢复过程。
- **B 排除：** Archive 不能像在线层一样直接读数据。
- **C 正确：** 符合归档数据访问流程。
- **D 排除：** 内容类型不改变 Blob 所在访问层。

依据：[Archive 解冻](https://learn.microsoft.com/en-us/azure/storage/blobs/archive-rehydrate-overview)。

### Q55

**正确答案：A、D。** 对象复制依赖源账户的变更源以及两端 Blob 版本控制，按策略异步复制块 Blob。不能把它当作支持所有 Blob 类型的同步镜像。

- **A 正确：** 源变更源是该功能前提。
- **B 排除：** 目标变更源不替代源端跟踪。
- **C 排除：** 版本控制是前提而非必须关闭。
- **D 正确：** 两端都需要版本控制。
- **E 排除：** 该机制面向块 Blob，不支持任意 Blob 类型。

依据：[块 Blob 对象复制](https://learn.microsoft.com/en-us/azure/storage/blobs/object-replication-overview)。

### Q56

**正确答案：B。** 共享快照是时间点的只读视图，可用来恢复单个文件。只恢复目标文件可避免把其他已更新文件一起回滚。

- **A 排除：** 整共享回退可能影响题设要求保留的其他文件新内容。
- **B 正确：** 符合单文件恢复且保留其他文件最新状态的要求。
- **C 排除：** 快照只读，不能直接编辑。
- **D 排除：** 空文件不会自动重建历史内容，删除快照还丢失恢复来源。

依据：[Azure Files 共享快照](https://learn.microsoft.com/en-us/azure/storage/files/storage-snapshots-files)。

### Q57

**正确答案：D。** 经典文件共享软删除保留被删共享，可在有效保留期内取消删除。共享级软删除不是文件级历史恢复，也不能保护整个账户被删除。

- **A 排除：** 创建空资源不等同于恢复软删除实例。
- **B 排除：** Blob 软删除不恢复 Azure Files 共享。
- **C 排除：** 资源组名称不产生数据。
- **D 正确：** 题设满足共享级取消删除前提。

依据：[经典文件共享软删除](https://learn.microsoft.com/en-us/azure/storage/files/storage-files-prevent-file-share-deletion)。

### Q58

**正确答案：A、C。** 服务终结点与存储侧 VNet 规则需要配套配置；数据授权和网络授权仍是两个条件。这一路径使用服务公共终结点，不等于获得专用终结点的私有 IP。

- **A 正确：** 使所选子网采用对应服务终结点能力。
- **B 排除：** 只启用端点不等于存储侧拒绝其他来源。
- **C 正确：** 存储端必须认可该来源子网。
- **D 排除：** DNS 记录不替代服务终结点与网络授权。
- **E 排除：** 数据角色不能绕过网络拒绝。

依据：[Storage 虚拟网络规则](https://learn.microsoft.com/en-us/azure/storage/common/storage-network-security-virtual-networks)。

### Q59

**正确答案：B。** RA 表示可读取次区域副本，尚未故障转移时不能把只读次端点当作普通主写入端点；地理复制是异步的，需考虑最后同步状态。

- **A 排除：** 只读副本不直接提供普通写入。
- **B 正确：** 同时尊重读端点能力与异步复制边界。
- **C 排除：** 异步复制不能保证零滞后。
- **D 排除：** 密钥轮换不搬运未复制的数据。

依据：[地理冗余及次区域读取](https://learn.microsoft.com/en-us/azure/storage/common/storage-redundancy)。

## 补充与进阶 8：计算资源

### Q60

**正确答案：D。** 部署命令的 parameters 用于给模板参数赋值；标签、输出格式和结果查询都不会替代模板参数输入。这里是命令阅读题，未执行部署。

- **A 排除：** tags 不会向模板参数传值。
- **B 排除：** query 用于查询命令输出，不是部署参数赋值。
- **C 排除：** output 指定输出格式，不是环境参数。
- **D 正确：** 将 environment 模板参数设为 lab。

依据：[使用 CLI 部署 Bicep](https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/deploy-cli)。

### Q61

**正确答案：A。** 模块封装一组部署定义，通过参数接收差异，调用方还能使用输出连接其他资源。模块不是运行时网络路由机制。

- **A 正确：** 提供可复用定义与环境参数边界。
- **B 排除：** 难以实现同一部署定义的统一维护。
- **C 排除：** 名称不足以描述资源配置。
- **D 排除：** 标签不表达部署依赖或模块输入。

依据：[Bicep 模块](https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/modules)。

### Q62

**正确答案：C。** what-if 预测部署差异而不实际应用变更。它有展开和计算限制，预览结果不是应用功能、容量或部署必然成功的保证。

- **A 排除：** create 是实际部署动作，不只是差异预览。
- **B 排除：** 验证模板与预测逐项部署差异是不同目标。
- **C 正确：** 用于部署前变更预览。
- **D 排除：** 当前状态导出本身不提供目标部署差异。

依据：[部署 what-if](https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/deploy-what-if)。

### Q63

**正确答案：B。** Incremental 保留模板外资源，不意味着模板内资源按属性做增量补丁。重新应用资源定义时，省略属性可能恢复默认值。

- **A 排除：** 把保留模板外资源与保留所有属性混为一谈。
- **B 正确：** 准确指出增量模式的属性更新边界。
- **C 排除：** 部署模式不自动提供该备份承诺。
- **D 排除：** 同名资源仍可被模板更新。

依据：[增量部署的属性行为](https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/deployment-modes)。

### Q64

**正确答案：A、C。** Encryption at host 对应题设的主机静态加密范围，必须核对支持规格和配置前提。磁盘服务端加密与网络 TLS 不是相同边界。

- **A 正确：** 直接启用所需的主机级保护。
- **B 排除：** NSG 放行不执行主机加密。
- **C 正确：** 功能支持及前提是配置可成立的条件。
- **D 排除：** 不能把持久磁盘 SSE 的范围泛化到全部宿主数据。
- **E 排除：** 名称不改变加密配置。

依据：[磁盘与主机加密](https://learn.microsoft.com/en-us/azure/virtual-machines/disk-encryption)。

### Q65

**正确答案：D。** Azure 磁盘资源大小与操作系统分区、文件系统可用容量是不同层。磁盘变大后仍需让来宾系统使用新增空间；不要通过重新格式化破坏数据。

- **A 排除：** 重启本身不保证分区和文件系统使用新增空间。
- **B 排除：** 重新格式化会破坏现有数据，不是保留数据扩容的默认步骤。
- **C 排除：** 缓存策略不扩展分区容量。
- **D 正确：** 对应云盘扩容后的操作系统步骤。

依据：[Windows 磁盘与卷扩容](https://learn.microsoft.com/en-us/azure/virtual-machines/windows/expand-disks)。

### Q66

**正确答案：A。** 本地临时磁盘不提供题设所需的持久性，维护、迁移或重新部署等事件可能丢失其数据。持久盘也仍需备份等保护。

- **A 正确：** 把数据放到具备相应持久性和保护能力的位置。
- **B 排除：** 名称不改变存储介质性质。
- **C 排除：** 更大规格不把临时盘变成持久数据存储。
- **D 排除：** 标签不复制数据。

依据：[VM 磁盘及临时盘](https://learn.microsoft.com/en-us/azure/virtual-machines/managed-disks-overview)。

### Q67

**正确答案：C。** Resource Mover 面向支持资源的区域迁移，可协助处理依赖与迁移步骤。资源组归属变更不会自动改变资源物理区域，目标资源支持仍需核查。

- **A 排除：** 标签不能改变物理部署区域。
- **B 排除：** 资源组移动不等于区域迁移。
- **C 正确：** 匹配跨区域及依赖处理目标。
- **D 排除：** 显示名称不触发数据和资源迁移。

依据：[Azure Resource Mover](https://learn.microsoft.com/en-us/azure/resource-mover/overview)。

### Q68

**正确答案：B。** 可用性集通过更新域分散计划维护影响，故障域则面向底层共享故障风险；二者都不等于可用区。

- **A 排除：** 故障域侧重共享底层故障风险，不是该计划维护批次概念。
- **B 正确：** 更新域对应计划维护分批处理。
- **C 排除：** CPU 数量不决定更新域分组。
- **D 排除：** 可用性集不等于跨可用区。

依据：[VM 可用性集](https://learn.microsoft.com/en-us/azure/virtual-machines/availability-set-overview)。

### Q69

**正确答案：D。** Autoscale 的容量上限约束其扩容目标；规则满足不代表可以忽略上限。这里不讨论管理员另行修改配置或其他独立容量机制。

- **A 排除：** 把容量上限误当成非约束性提示。
- **B 排除：** 横向缩放规则不会自动改成规格升级。
- **C 排除：** 达到上限不要求删除规则或停止现有实例。
- **D 正确：** 符合自动缩放容量限制。

依据：[VMSS 自动缩放](https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/virtual-machine-scale-sets-autoscale-overview)。

### Q70

**正确答案：A、C。** 托管身份避免在应用内保存静态密码，但仍需相应仓库数据权限。题设限定 RBAC-only，因为启用 ABAC 仓库权限的注册表不沿用 AcrPull 的授权方式。

- **A 正确：** 建立平台可使用的身份。
- **B 排除：** 公开管理员密码泄露且远超拉取需要。
- **C 正确：** RBAC-only 模式下授予拉取权限。
- **D 排除：** 管理平面 Reader 不等于镜像数据访问。
- **E 排除：** 标签不安全地暴露秘密，也不是拉取授权配置。

依据：[ACR 身份与权限模式](https://learn.microsoft.com/en-us/azure/container-registry/container-registry-troubleshoot-login-authn-authz)。

### Q71

**正确答案：B。** 完整镜像引用由注册表登录服务器、仓库路径和标签组成。它不是普通网页 URL；实际还要确保镜像存在以及身份、网络可用。

- **A 排除：** 不足以明确本题指定的注册表与版本。
- **B 正确：** 正确表达 loginServer/repository:tag。
- **C 排除：** 不是运行平台所需镜像引用格式。
- **D 排除：** 字段顺序及分隔符错误。

依据：[ACR 注册表和镜像概念](https://learn.microsoft.com/en-us/azure/container-registry/container-registry-concepts)。

### Q72

**正确答案：C。** 同一容器组共享网络，容器可通过 localhost 及相应端口通信；对外发布端口是另一项配置。本题限定 Linux 多容器组。

- **A 排除：** 组内访问不要求每容器独立公网 IP。
- **B 排除：** 忽略了组内共享网络。
- **C 正确：** 符合 ACI 容器组的网络模型。
- **D 排除：** 名称相同不能替代监听且也不是配置方式。

依据：[ACI 容器组](https://learn.microsoft.com/en-us/azure/container-instances/container-instances-container-groups)。

### Q73

**正确答案：A。** Container Apps 的多 revision 与流量分配可支持渐进发布；流量权重属于平台配置，不由镜像标签文字自动实现。

- **A 正确：** 保留两个可服务版本并按权重分流。
- **B 排除：** 没有同时提供所需的两个活动版本。
- **C 排除：** 镜像标签命名不自动改变入口路由。
- **D 排除：** 两个服务的发布机制独立，站点槽位不控制 API revision。

依据：[Container Apps revision 与发布](https://learn.microsoft.com/en-us/azure/container-apps/revisions)。

### Q74

**正确答案：D。** 副本最小值决定是否保留常驻副本，同时需有适当触发规则才能从零激活。缩到零不是无条件的零总成本承诺。

- **A 排除：** 最少 3 副本不允许缩到零。
- **B 排除：** 名称不改变缩放规则。
- **C 排除：** 标签不激活容器副本。
- **D 正确：** 满足空闲缩零及后续激活的前提。

依据：[Container Apps 缩放](https://learn.microsoft.com/en-us/azure/container-apps/scale-app)。

### Q75

**正确答案：A、C。** 计划层级影响应用伸缩功能。题设选择的是自定义备份，需要相应存储目标与配置；不要与支持计划中的平台自动备份混淆。

- **A 正确：** Standard 可作为满足指标缩放需要的计划选择。
- **B 排除：** 计划能力需要先满足，不能靠规则绕过。
- **C 正确：** 对应自定义计划备份的存储和调度配置。
- **D 排除：** 自动备份不等于题设要求的自有存储目标配置。
- **E 排除：** 应用备份不保证覆盖任意外部数据库，应另核对支持及数据库保护。

依据：[App Service 自定义备份](https://learn.microsoft.com/en-us/azure/app-service/manage-backup)。

### Q76

**正确答案：B、D。** 域名映射解决请求到达哪个应用，证书绑定解决该域名的 TLS 身份与加密。二者不能互相替代。证书来源还需符合所选方式的条件。

- **A 排除：** 仅解析到服务不等于应用已接受该自定义主机名。
- **B 正确：** 建立域名解析、归属验证及应用映射。
- **C 排除：** 证书存在不代表完成自定义域名绑定。
- **D 正确：** 提供该域名所需 TLS 配置。
- **E 排除：** 证书需与实际访问域名匹配。

依据：[App Service 自定义域名 TLS](https://learn.microsoft.com/en-us/azure/app-service/configure-ssl-bindings)。

## 补充与进阶 9：虚拟网络

### Q77

**正确答案：C。** /27 总共 32 个地址，Azure 保留前四个与最后一个，共 5 个，所以可分配 27 个。实际服务还可能对最小子网和容量有额外要求。

- **A 排除：** 未扣除 Azure 保留地址。
- **B 排除：** 只扣两端地址，忽略 Azure 额外保留。
- **C 正确：** 32 减去 5 等于 27。
- **D 排除：** 不是普通 Azure 子网的固定扣减结果。

依据：[Azure 子网保留地址](https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-faq)。

### Q78

**正确答案：A。** NAT Gateway 可为关联子网提供显式互联网出站及稳定公网源地址。它不是公网入站发布机制，NSG 和路由条件仍需符合。

- **A 正确：** 匹配固定出口且不要求每台 VM 公网入站 IP。
- **B 排除：** DNS 记录不执行出站地址转换。
- **C 排除：** 标签不建立出站路径。
- **D 排除：** 未关联使用的地址不会自动成为 VM 出口。

依据：[NAT Gateway 出站与静态 IP](https://learn.microsoft.com/en-us/azure/nat-gateway/faq)。

### Q79

**正确答案：D。** Bastion 可通过目标 VM 的私有 IP 提供 RDP/SSH 管理连接，目标 VM 不需要自己的公网 IP。不能由此推断所有 Bastion 部署自身也都不需要公网 IP。

- **A 排除：** 违反目标 VM 不直接暴露管理端口的要求。
- **B 排除：** 仍直接发布互联网管理端口，不是所需门户管理方案。
- **C 排除：** 解析不替代可用的管理会话通路。
- **D 正确：** 符合目标 VM 私有管理连接要求。

依据：[Azure Bastion 连接 FAQ](https://learn.microsoft.com/en-us/azure/bastion/bastion-faq)。

### Q80

**正确答案：A、C。** ASG 对 NIC 做应用逻辑分组，NSG 再引用分组表达流量策略。ASG 不是 Entra 用户组，也不自带“全部允许”的网络规则。

- **A 正确：** 让 VM 网络接口属于明确的逻辑组。
- **B 排除：** 身份用户组与 ASG 网络成员是不同对象。
- **C 正确：** 用 ASG 表达 NSG 流量条件。
- **D 排除：** 缺少相应规则不会自动形成所需许可。
- **E 排除：** ASG 成员 NIC 存在同 VNet 等约束。

依据：[Application Security Groups](https://learn.microsoft.com/en-us/azure/virtual-network/application-security-groups)。

### Q81

**正确答案：B。** 创建区域和完成公共 DNS 委派是两步。需要让父级权威记录指向实际承载该域的名称服务器，并考虑 DNS 缓存与生效时间。

- **A 排除：** 资源管理角色不修改互联网父级委派。
- **B 正确：** 修复查询仍指向旧权威服务的根因。
- **C 排除：** 私有区域不替代公网域名委派。
- **D 排除：** VM 日志不控制注册商委派。

依据：[公共域委派到 Azure DNS](https://learn.microsoft.com/en-us/azure/dns/dns-delegate-domain-azure-dns)。

### Q82

**正确答案：C。** 私有 DNS 自动注册通过 VNet 链接开启，主要面向 VM 主 NIC 的记录，不自动覆盖任意 Azure 服务或所有 NIC。

- **A 排除：** 标签不启用自动注册。
- **B 排除：** 公网域委派不负责私有 VM 自动记录。
- **C 正确：** 对应 VM 自动注册功能的配置入口。
- **D 排除：** Blob 版本控制不是 DNS 功能。

依据：[Private DNS 自动注册](https://learn.microsoft.com/en-us/azure/dns/private-dns-autoregistration)。

### Q83

**正确答案：A。** VNet DNS 配置变化后，已有 VM 需获取更新后的配置，不能仅凭门户设置已保存就认定来宾系统已使用新解析器。也应检查缓存及解析链。

- **A 正确：** 刷新配置并验证来宾实际状态。
- **B 排除：** 角色不更新 DHCP 获取的 DNS 设置。
- **C 排除：** 磁盘加密不控制 DNS 配置。
- **D 排除：** 标签不改变 VM 网络租约。

依据：[管理 VNet DNS 配置](https://learn.microsoft.com/en-us/azure/virtual-network/manage-virtual-network)。

### Q84

**正确答案：D。** Load Balancer 通过前端、后端池及规则表达四层流量分发，探测决定后端新连接资格。DNS 本身不执行该端口映射。

- **A 排除：** 没有规则表达前端443到后端8443的流量关系。
- **B 排除：** 该四层 LB 配置不是 HTTP 路径重写机制。
- **C 排除：** DNS 不做端口映射或后端健康筛选。
- **D 正确：** 包含该负载均衡流量路径需要的关键对象。

依据：[Azure Load Balancer 概述](https://learn.microsoft.com/en-us/azure/load-balancer/load-balancer-overview)。

### Q85

**正确答案：B。** IP flow verify 根据流量方向、协议、地址和端口检查适用安全规则，返回允许/拒绝及相关规则。它不等于验证应用、DNS及完整网络路径都正常。

- **A 排除：** 路由下一跳检查不直接回答安全规则匹配问题。
- **B 正确：** 对应给定流量的规则匹配检查。
- **C 排除：** DNS 不计算给定五元组是否被 NSG 阻止。
- **D 排除：** CPU 不是安全规则匹配结果。

依据：[IP flow verify](https://learn.microsoft.com/en-us/azure/network-watcher/ip-flow-verify-overview)。

### Q86

**正确答案：C。** Next hop 用于查看指定目标的路由下一跳及相关路由表，适合确认流量是否被导向预期路径。它不单独证明 NVA 应用处理和回程也都正常。

- **A 排除：** 规则过滤检查不等于路由下一跳查询。
- **B 排除：** 应用进程状态不显示 Azure 所选路由。
- **C 正确：** 与需要查看的路由信息直接对应。
- **D 排除：** 镜像存在不决定 VM 到目标 IP 的路由。

依据：[Network Watcher Next hop](https://learn.microsoft.com/en-us/azure/network-watcher/next-hop-overview)。

### Q87

**正确答案：D。** 网络可达和 DNS 区域可见是两个条件。对等互连不自动使另一个 VNet 获得私有 DNS 区域链接；本题使用 Azure DNS，新增正确解析链接即可针对根因处理。

- **A 排除：** 把对等互连误当成 DNS 链接传播。
- **B 排除：** 密钥不改变解析结果。
- **C 排除：** 公网入站放行不修复私有域名解析。
- **D 正确：** 使 App VNet 能查询对应区域记录。

依据：[Private DNS VNet 链接](https://learn.microsoft.com/en-us/azure/dns/private-dns-virtual-network-links)。

### Q88

**正确答案：A、C。** Azure NIC 允许转发与来宾系统实际转发属于不同层，两者都可能阻断经 NVA 的流量。题设已排除其他常见路径条件。

- **A 正确：** 放开 Azure NIC 层面的转发能力。
- **B 排除：** 名称不改变数据包处理。
- **C 正确：** 让 NVA 系统真正承担转发。
- **D 排除：** 删除日志不启用转发。
- **E 排除：** DNS 注册不处理转发数据包。

依据：[Azure NIC IP forwarding](https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-network-interface)。

### Q89

**正确答案：B。** NSG 跟踪连接状态，规则更新作用于新连接，已有会话不必立刻断开。若目标是撤销现有会话，还需处理对应连接或会话。

- **A 排除：** 忽略了有状态流记录。
- **B 正确：** 能同时解释新连接拒绝和旧连接存续。
- **C 排除：** SSH 的 TCP 流量同样受安全规则约束。
- **D 排除：** 不能把重启 VM 当作规则生效的普遍前提。

依据：[NSG 状态与规则更新](https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview)。

### Q90

**正确答案：C。** HTTP/HTTPS 探测需要满足健康响应规则，302 登录跳转不能当作 HTTP 200。探测路径应反映服务所需的健康状态，且不能依赖交互认证。

- **A 排除：** 未监听端口无法正常响应。
- **B 排除：** 资源角色不修复应用 HTTP 响应。
- **C 正确：** 修复已知的探测响应问题。
- **D 排除：** 重定向不等同于要求的成功响应。

依据：[Load Balancer HTTP 探测](https://learn.microsoft.com/en-us/azure/load-balancer/load-balancer-custom-probe-overview)。

## 补充与进阶 10：监视与维护

### Q91

**正确答案：B。** 先按时间筛选，再按 Computer 分组计数。结果表示已采集到的心跳记录，不能仅凭该计数证明应用层完整健康。

- **A 排除：** 没有限制时间，也没有按计算机分组。
- **B 正确：** 同时完成时间筛选和分组计数。
- **C 排除：** 选择了早于窗口的数据，方向相反。
- **D 排除：** 取若干行不等于统计 15 分钟。

依据：[KQL 筛选与常用操作符](https://learn.microsoft.com/en-us/kusto/query/tutorials/learn-common-operators)。

### Q92

**正确答案：D。** summarize 按 Computer 分组后分别求均值，A 为 (10+30)/2=20，B 为 80。题设输入为示意，不表示真实工作区默认只有这三行。

- **A 排除：** 混淆了分组和所有数值总和。
- **B 排除：** 这是各组行数，不是 avg 的结果。
- **C 排除：** A 的 40 是和而非均值。
- **D 正确：** 正确按组分别计算平均值。

依据：[KQL summarize](https://learn.microsoft.com/en-us/kusto/query/summarize-operator)。

### Q93

**正确答案：A。** Azure 可提供平台级监视数据，来宾操作系统、性能计数器或应用数据还需相应采集配置和目的地。不能把一种监视信号外推为全部数据已采集。

- **A 正确：** 准确区分平台与来宾数据路径。
- **B 排除：** CPU 指标不证明应用日志采集完成。
- **C 排除：** 没有默认向任意工作区永久采集全部日志的承诺。
- **D 排除：** 标签不替代采集代理或规则。

依据：[VM 监视数据采集](https://learn.microsoft.com/en-us/azure/azure-monitor/vm/monitor-virtual-machine-data-collection)。

### Q94

**正确答案：C、D。** AMA 按关联的 Data Collection Rule 收集指定数据并发送到目标。数据源、关联关系和目标需要一致，装了代理不代表所有数据都自动入库。

- **A 排除：** 平台指标导出不等于收集来宾性能计数器。
- **B 排除：** 空规则未定义要收集和投递的数据。
- **C 正确：** 提供来宾采集执行组件。
- **D 正确：** 定义收什么、送哪里以及规则作用对象。
- **E 排除：** 代理安装不替代本题所需数据源与目的地规则。

依据：[AMA 与 DCR](https://learn.microsoft.com/en-us/azure/azure-monitor/vm/monitor-virtual-machine-data-collection)。

### Q95

**正确答案：B。** 告警处理规则可以按范围、过滤和计划抑制操作组，不必停止告警产生。需要核对适用范围及时区，避免影响窗口外资源。

- **A 排除：** 停用规则不满足继续评估并生成告警的要求。
- **B 正确：** 针对通知动作而非停止规则评估。
- **C 排除：** 会影响窗口外或其他资源的通知且不能按窗口恢复。
- **D 排除：** 普通标签本身不会执行通知抑制。

依据：[告警处理规则](https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-processing-rules)。

### Q96

**正确答案：D。** 不同聚合表达不同问题。这里使用算术平均，(95+55×4)/5=63；若业务要捕获峰值，应重新评估规则语义，而不是把平均值解释成最大值。

- **A 排除：** 忽略了规则选择的聚合方式。
- **B 排除：** Average 与 Max 是不同聚合。
- **C 排除：** DNS 不是这组数的统计前提。
- **D 正确：** 计算和当前聚合条件一致。

依据：[Azure Monitor 指标聚合](https://learn.microsoft.com/en-us/azure/azure-monitor/metrics/metrics-aggregation-explained)。

### Q97

**正确答案：A。** Azure VM Backup 使用 Recovery Services vault。Backup vault 与 Recovery Services vault 都属于备份体系，但支持的数据源和功能不能直接互换。

- **A 正确：** 符合该 Azure VM 备份工作负载的保管库类型。
- **B 排除：** 两种保管库支持的数据源不同，不能任意互换。
- **C 排除：** 复制灾备与 VM 备份的恢复点及保留策略不是同一个机制。
- **D 排除：** 普通容器不等于已建立 VM 保护策略和恢复点。

依据：[Azure Backup 保管库与数据源](https://learn.microsoft.com/en-us/azure/backup/backup-azure-backup-faq)。

### Q98

**正确答案：C。** 备份保留需要提前规划。调整策略可影响后续和仍存在的适用恢复点，但不会凭空重建已永久不存在且无副本的数据。

- **A 排除：** 延长保留期不是时光回溯或数据重建。
- **B 排除：** VM 名称不创造恢复点。
- **C 正确：** 分别处理未来策略与已经失去的数据。
- **D 排除：** 删除现有点只会减少可用恢复来源。

依据：[管理 Azure VM 备份与保留](https://learn.microsoft.com/en-us/azure/backup/backup-azure-manage-vms)。

### Q99

**正确答案：B。** RPO 衡量可接受的数据损失窗口，RTO 衡量恢复业务的时间目标。本次观测分别为12与30分钟，低于15与45分钟；一次演练通过不代表所有故障都保证通过。

- **A 排除：** 把数据损失窗口与恢复耗时对调。
- **B 正确：** 正确计算两种窗口并与目标比较。
- **C 排除：** VM 启动不能证明数据零损失。
- **D 排除：** 备份间隔与业务恢复耗时不是同一量。

依据：[灾难恢复目标](https://learn.microsoft.com/en-us/azure/reliability/disaster-recovery-overview)。

### Q100

**正确答案：D。** 恢复计算资源是过程的一部分。业务恢复目标应通过预先定义的关键路径和依赖检查确认，并记录数据时点、恢复用时与问题；不能只看基础设施状态。

- **A 排除：** VM 运行不证明应用、数据与依赖可用。
- **B 排除：** 任务完成不保证业务层验证通过。
- **C 排除：** 解析成功只是依赖链中的一个条件。
- **D 正确：** 把完成判据对齐到约定的业务恢复范围。

依据：[Site Recovery 演练与完整测试](https://learn.microsoft.com/en-us/azure/site-recovery/azure-to-azure-tutorial-dr-drill)。

## 复盘方式

对照[题目分布与混合卷](questions.md)统计分领域及每卷答对数，结合信心标记解释结果。多选题按本题集规则全对得 1 分，否则 0 分；这不是微软正式考试评分方法。每道错题或猜题至少回答：

1. 漏掉了哪个条件，或混淆了哪两种能力？
2. 为什么正确选项满足所有条件，而其他选项不满足？
3. 改变什么条件，会使另一种方案合理？

将两个优先补学领域及下一次复测安排写入 [REVIEW.md](../../docs/review.md)。新增题已补入 SSPR、外部用户、AzCopy、ACR、Container Apps、DNS、Bastion、KQL 和保管库/保留策略等主题；仍需按[官方完整大纲](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-104)检查细分技能，不能仅凭题量或重复题高分判断可通过考试。
