# 认证练习台

[在线练习 AZ-104](https://lilinzezzzzzz.github.io/azure-cert-prep/?exam=az-104) · [在线练习 DP-300](https://lilinzezzzzzz.github.io/azure-cert-prep/?exam=dp-300)

面向 Microsoft Azure 认证考试的独立中文练习工具，支持 AZ-104 和 DP-300，每门各 100 道原创题。包含定向练习、每门两套 50 题模拟卷、错题与犹豫题复习，以及成绩复盘。作答和进度保存在当前浏览器，使用时无需账号或 Azure 凭据。

| 题库 | 题目 | 答案与解析 |
| --- | --- | --- |
| AZ-104 | [阅读题目](content/az-104/questions.md) | [查看答案与解析](content/az-104/answers.md) |
| DP-300 | [阅读题目](content/dp-300/questions.md) | [查看答案与解析](content/dp-300/answers.md) |

题目与解析依据 Microsoft Learn 的公开资料编写，具体来源见各题解析。本项目独立维护，与 Microsoft 无隶属、赞助或背书关系。Microsoft 和 Azure 是 Microsoft 集团公司的商标。

## 本地运行

使用 [.nvmrc](.nvmrc) 指定的 Node.js 24，以及 `package.json` 指定的 pnpm。首次运行时安装依赖。

```sh
nvm install
pnpm install --frozen-lockfile
pnpm dev
```

打开终端显示的 [本机页面](http://127.0.0.1:4173/)。可在页面用“考试题库”切换，或直接打开 [DP-300](http://127.0.0.1:4173/?exam=dp-300)。不带参数时默认使用 AZ-104。

如需在后台运行本机构建，请先执行 `pnpm build`，再用 `./frontend.sh start`。该脚本还支持 `status`、`restart` 和 `stop`。前台和后台默认都使用 `127.0.0.1:4173`，一次启动其中一种。可在启动命令前设置 `QUIZ_PORT=4180` 来更换端口。

进度保存在当前浏览器、当前来源地址的 localStorage。两门考试分别保存场次、错题、标记和成绩，切换考试不清除另一门进度；各自最多保留一个进行中场次。切换不暂停模考计时，回来时超时会自动交卷。刷新与重新启动服务可以继续；清理站点数据、使用隐私窗口、换浏览器或换端口不会共享原记录。模拟考试退出页面后倒计时仍继续，到期后再次进入会自动交卷。保存失败时页面会明确提示。

## 使用方式

- **定向练习**：按领域、基础/进阶范围选题，提交本题后看解析；支持题号跳转和犹豫标记。
- **模拟考试**：A/B 卷各 50 题，设置练习时长，交卷后查看答案和领域表现。
- **错题复习**：按最近一次已评判结果筛选错题，也可复习手动标记的犹豫题。案例题随时展示共同前提。

本地练习计分为每题 1 分，多选须全部选对且不多选。模拟卷未答计错；练习与错题复习只统计已提交题。本题集不是微软官方模考，评分不换算为正式考试成绩。

## 项目结构

```text
content/az-104/ 或 content/dp-300/
  bank.json          题库唯一维护源，纳入 Git
  questions.md       自动生成的题目阅读版，纳入 Git
  answers.md         自动生成的答案阅读版，纳入 Git
docs/                学习计划、注册流程、复盘记录及开发说明
  exams/             AZ-104 / AZ-305 / DP-300 学习指引
frontend/            React、TypeScript、Vite 与 Semi Design
  src/pages/         总览、练习设置、作答和复盘
  src/components/    可复用的 UI
  src/quiz/          题库读取、计分规则和浏览器存储
  public/data/       构建生成的题库 JSON
  dist/              可部署的静态产物
scripts/             题库转换、检查及本机静态服务
tests/               题库契约、计分、计时和存储恢复测试
```

学习资料从 [文档入口](docs/README.md)开始；开发与数据约定见 [开发说明](docs/development.md)。

## 维护与检查

```sh
pnpm build:bank # 校验 bank.json 并生成 Markdown 与前端题库 JSON
pnpm build      # 生成题库、检查 TypeScript 并构建静态站点
pnpm test       # 构建后运行 Node 测试
pnpm check      # 检查同步、文档、语法和类型，构建后运行测试
```

修改题目时只编辑对应的 [AZ-104 bank.json](content/az-104/bank.json) 或 [DP-300 bank.json](content/dp-300/bank.json)，保持题号稳定，再执行 `pnpm build:bank`。其中包含题干、选项、答案、解析、参考链接、领域、A/B 卷及案例配置；各题库的两份 Markdown 与 `frontend/public/data/<exam-id>.json` 均自动生成。`pnpm check` 会拒绝过期或被手工修改的 Markdown，不会直接覆盖这些修改。

题库内容版本由构建计算，JSON 字段重排不会改变版本。AZ-104 格式迁移保持既有版本 `69176a370677e2cb` 和完整前端数据一致，浏览器里的作答进度、标记与历史成绩无需重置。真正修改题目内容后会生成新版本，旧记录仍按页面既有的版本变化提示处理。

## 静态部署

运行 `pnpm build`，可将 `frontend/dist/` 发布到静态托管服务。构建产物包含页面、样式、JavaScript、两门题库和许可声明，支持托管在仓库子路径下。在线站点和本机地址分别保存浏览器进度。

在 GitHub 仓库的 **Settings → Pages** 中将 **Source** 选为 **GitHub Actions**。[Pages 工作流](.github/workflows/pages.yml) 会在 `main` 更新时安装锁定依赖、构建并发布 `frontend/dist/`，也可从 **Actions** 手动运行。发布状态和站点地址在 **Settings → Pages** 查看。

## 许可证

- 软件源代码和使用、开发说明按 [MIT](LICENSE) 授权。
- 原创题目、选项、答案和解析按 [CC BY 4.0](content/LICENSE) 授权，适用于两门题库中的 JSON、Markdown 阅读版及网站上展示的题库内容。转载或改编时请署名 **lilinzezzzzzz／认证练习台**，附来源和许可证链接，并标明修改。
- 第三方依赖沿用各自的许可证。构建时会生成 `frontend/dist/THIRD_PARTY_NOTICES.txt`，与站点一起发布。
