# Azure 认证练习台

基于仓库内 100 道 AZ-104 原创中文题，本地运行的刷题与模拟考试页面。支持定向练习、两套 50 题模拟卷、错题与犹豫题复习、成绩复盘，以及浏览器内进度保存。

## 本地运行

需要 Node.js 24 和 pnpm 10，Node 版本由 nvm 和 [.nvmrc](.nvmrc) 管理，pnpm 版本记录在 `package.json`。项目无第三方运行依赖，无需安装项目依赖包。

```sh
nvm install              # 首次准备 Node 版本
./frontend.sh start       # 后台启动，自动加载 nvm
./frontend.sh status      # 查看进程、地址与就绪状态
./frontend.sh restart     # 重启，默认沿用已记录端口
./frontend.sh stop        # 优雅停止
```

打开终端显示的 [本机页面](http://127.0.0.1:4173)。服务默认只监听 `127.0.0.1`，启动时从 `content/az-104/bank.json` 校验并生成 Markdown 阅读版和前端题库数据。后台进程记录和日志分别位于 `.runtime/frontend.pid` 与 `.runtime/frontend.log`，均不提交 Git。

自定义端口使用 `QUIZ_PORT=4180 ./frontend.sh start`；之后 `status`、`stop` 和不带新端口的 `restart` 使用记录中的端口。脚本仅管理自己启动并通过身份校验的本项目进程，端口被手工 `pnpm dev` 或其他程序占用时会报错，不会结束占用者。`status` 返回 0 表示运行就绪、3 表示未运行、1 表示异常。

需要前台开发时仍可执行 `nvm use`、`pnpm dev`，使用 Ctrl+C 停止该前台进程。

进度保存在当前浏览器、当前地址的 localStorage。刷新与重新启动服务可以继续；清理站点数据、使用隐私窗口、换浏览器或换端口不会共享原记录。模拟考试退出页面后倒计时仍继续，到期后再次进入会自动交卷。保存失败时页面会明确提示。

## 使用方式

- **定向练习**：按领域、基础/进阶范围选题，提交本题后看解析；支持题号跳转和犹豫标记。
- **模拟考试**：A/B 卷各 50 题，设置练习时长，交卷后查看答案和领域表现。
- **错题复习**：按最近一次已评判结果筛选错题，也可复习手动标记的犹豫题。案例题随时展示共同前提。

本地练习计分为每题 1 分，多选须全部选对且不多选。模拟卷未答计错；练习与错题复习只统计已提交题。本题集不是微软官方模考，评分不换算为正式考试成绩。

## 项目结构

```text
content/az-104/
  bank.json          题库唯一维护源，纳入 Git
  questions.md       自动生成的题目阅读版，纳入 Git
  answers.md         自动生成的答案阅读版，纳入 Git
docs/                学习计划、注册流程、复盘记录及开发说明
  exams/             AZ-104 / AZ-305 / DP-300 学习指引
web/                 页面、样式与浏览器代码
  data/              启动/构建生成的 JSON，不手工编辑、不提交
scripts/             题库转换、检查及本机静态服务
tests/               题库契约、计分、计时和存储恢复测试
```

学习资料从 [文档入口](docs/README.md)开始；开发与数据约定见 [开发说明](docs/development.md)。

## 维护与检查

```sh
pnpm build   # 校验 bank.json，生成 Markdown 和前端 JSON
pnpm test    # Node 原生测试
pnpm check   # JSON/Markdown 同步、文档链接、语法与测试检查
```

修改题目时只编辑 [bank.json](content/az-104/bank.json)，保持题号稳定，再执行 `pnpm build`。其中包含题干、选项、答案、解析、参考链接、领域、A/B 卷及案例配置；两份 Markdown 与 `web/data/az-104.json` 均自动生成。`pnpm check` 会拒绝过期或被手工修改的 Markdown，不会直接覆盖这些修改。

题库内容版本由构建计算，JSON 字段重排不会改变版本。本次格式迁移保持既有版本 `69176a370677e2cb` 和完整前端数据一致，浏览器里的作答进度、标记与历史成绩无需重置。真正修改题目内容后会生成新版本，旧记录仍按页面既有的版本变化提示处理。
