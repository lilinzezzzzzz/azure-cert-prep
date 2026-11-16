# 注册 Learn 与开通 Azure 免费试用

[返回总览](study-plan.md) · 官方资料核对日期：2026-11-16。以下为操作指引，未代为注册或开通订阅；实际按钮名称、资格与权益以注册页面为准。

## 先注册哪个

**现在先登录 Learn；准备集中做实验时，再开通 Azure 免费试用。** 两者可使用同一个个人 Microsoft 账号，但开通 Learn 档案不会自动获得 Azure 订阅。

| 项目 | 用途 | 免费范围 |
| --- | --- | --- |
| Microsoft Learn | 学课程、保存进度、参加官方练习评估 | 自学课程不限新用户免费；阅读课程不要求登录 |
| Azure 免费试用 | 创建 VM、存储、网络等实验资源 | 符合资格的新客户领取限时额度，资源用量受套餐限制 |
| AZ-104 正式考试 | 取得认证 | 通常另付考试费；云服务试用额度不是考试券 |

Learn 学习免费与登录功能见[官方 FAQ](https://learn.microsoft.com/zh-cn/training/support/faq)；云服务权益见下文。

## 一、注册或登录 Microsoft Learn

1. 打开 [Microsoft Learn](https://learn.microsoft.com/zh-cn/)，点击右上角“登录”。
2. 使用你长期持有的**个人 Microsoft 账号**。已有账号直接登录；没有账号时，按登录页的“创建账号”提示完成注册与验证。
3. 首次登录后按提示创建 Learn 个人资料；已有资料则直接使用，避免重复创建学习档案。
4. 在头像菜单进入“设置”，核对显示名称和常用联系邮箱。**报考所用的法定姓名必须与证件一致**，不要将其与显示名称混淆。
5. 先打开 [AZ-104 新版官方模考](https://aka.ms/az104-pa)完成摸底，具体方法见 [AZ-104 指引](exams/az-104.md)；再按薄弱点从 [AZ-104 官方课程](https://learn.microsoft.com/zh-cn/training/courses/az-104t00)选择对应自学模块。直达链接打不开时，从 [AZ-104 认证页](https://learn.microsoft.com/zh-cn/credentials/certifications/azure-administrator/)进入新版 Practice Assessment。

**完成标志：** 能进入个人资料，学习后能查看自己的进度。此阶段不需要开通 Azure 订阅或绑定银行卡。

账号与档案设置参考：[管理 Microsoft Learn 个人资料](https://learn.microsoft.com/zh-cn/training/support/learn-profile-manage)。

## 二、开通 Azure 新用户免费试用

先确认未来几周有时间做实验，再启动试用。以下指 **Azure 国际版**；其免费账户优惠不包含由世纪互联运营的 Azure 中国区。

### 准备材料与权益

- 个人 Microsoft 账号、可接收验证的手机号，以及符合注册要求的信用卡/借记卡（非预付卡）。国家/地区应与真实账单地址一致。
- 当前新客户优惠为 **200 美元额度，最多 30 天有效**；每名新客户限一个免费账户套餐。已有 Microsoft 账号不等于已领取过 Azure 试用，最终资格由 Azure 判定。
- 某些服务还有 12 个月或持续提供的免费用量，但只覆盖指定服务、层级与配额，并非所有配置都免费。
- 验证银行卡时可能出现约 1 美元或等值货币的临时预授权，之后撤销。

权益、地区与注册材料参考：[Azure 免费账户及 FAQ](https://azure.microsoft.com/zh-cn/free/)。

### 开通步骤

1. 打开上述免费账户入口，选择 **“免费试用 Azure”**，核对当前展示的权益与条款。
2. 建议使用与 Learn 相同的个人 Microsoft 账号登录。
3. 按页面要求填写真实身份、联系及账单资料，完成手机号与银行卡验证。
4. 提交前核对所选方案为免费试用，并阅读条款；若页面只提供即付即用或提示不符合试用资格，先确认原因，不直接按免费试用继续操作。
5. 开通完成后进入 [Azure 门户](https://portal.azure.com/)，搜索“订阅 / Subscriptions”，确认能看到刚开通的试用订阅。
6. 打开该订阅的概览或“成本管理 + 计费”，核对方案、剩余额度和到期信息，记下试用到期日。

**完成标志：** 能看到试用订阅及对应权益。仅能登录门户、但没有可用订阅，还不能视为试用开通成功。

## 三、第一次做 AZ-104 实验

1. 确认当前选中的是自己的练习订阅，单独建立资源组，例如 `rg-az104-lab`。
2. 在门户搜索“免费服务 / Free services”，从入口选择练习资源；创建前再次核对区域、SKU、数量及价格，免费入口不代表所有可选配置都免费。
3. 对照 [AZ-104 最小练习](exams/az-104.md)逐项操作，用测试数据验证结果，在 [REVIEW.md](review.md)记录结论。
4. 实验结束后清理不再需要的资源；删除整个练习资源组前，核对其中只有可丢弃的实验资源。

操作参考：[创建免费账户包含的服务](https://learn.microsoft.com/zh-cn/azure/cost-management-billing/manage/create-free-services)。

## 四、额度用尽或到期怎么办

**免费试用不会自动转成付费订阅。** 额度用尽或 30 天结束后，若不主动升级，试用订阅及服务会被禁用。升级成即付即用后，超出免费用量的资源可产生费用；升级前先检查仍在运行的资源。

如果后续需要付费继续实操，可设置预算提醒，但提醒不会自动停止资源。不要把“12 个月部分服务免费”理解为“所有实验都能免费做一年”。费用边界参考：[避免免费账户产生费用](https://learn.microsoft.com/zh-cn/azure/cost-management-billing/manage/avoid-charges-free-account)。

到期后仍可继续免费学习 Learn 课程与复习知识；只需另行安排需要 Azure 资源的实操。
