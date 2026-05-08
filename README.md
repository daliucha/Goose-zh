> **🦆 goose has moved!** This project has moved from `block/goose` to the [Agentic AI Foundation (AAIF)](https://aaif.io/) at the Linux Foundation. Some links and references are still being updated — please bear with us during the transition.

<div align="center">

# goose

_your native open source AI agent — desktop app, CLI, and API — for code, workflows, and everything in between_

<p align="center">
  <a href="https://opensource.org/licenses/Apache-2.0"
    ><img src="https://img.shields.io/badge/License-Apache_2.0-blue.svg"></a>
  <a href="https://discord.gg/goose-oss"
    ><img src="https://img.shields.io/discord/1287729918100246654?logo=discord&logoColor=white&label=Join+Us&color=blueviolet" alt="Discord"></a>
  <a href="https://github.com/aaif-goose/goose/actions/workflows/ci.yml"
     ><img src="https://img.shields.io/github/actions/workflow/status/aaif-goose/goose/ci.yml?branch=main" alt="CI"></a>
  <a href="https://insights.linuxfoundation.org/project/goose"><img src="https://insights.linuxfoundation.org/api/badge/health-score?project=goose"></a>
</p>
</div>

goose is a general-purpose AI agent that runs on your machine. Not just for code — use it for research, writing, automation, data analysis, or anything you need to get done.

A native desktop app for macOS, Linux, and Windows. A full CLI for terminal workflows. An API to embed it anywhere. Built in Rust for performance and portability.

goose works with 15+ providers — Anthropic, OpenAI, Google, Ollama, OpenRouter, Azure, Bedrock, and more. Use API keys or your existing Claude, ChatGPT, or Gemini subscriptions via [ACP](https://goose-docs.ai/docs/guides/acp-providers). Connect to 70+ extensions via the [Model Context Protocol](https://modelcontextprotocol.io/) open standard.

goose is part of the [Agentic AI Foundation (AAIF)](https://aaif.io/) at the Linux Foundation.

# Get started

**[Download the desktop app](https://goose-docs.ai/docs/getting-started/installation)** for macOS, Linux, and Windows.

Or install the CLI:

```bash
curl -fsSL https://github.com/aaif-goose/goose/releases/download/stable/download_cli.sh | bash
```

# Goose-zh 中文包说明

这个仓库在原版 goose 的基础上，增加了一套面向桌面端的中文本地化包，目标是让 macOS 桌面应用尽可能以中文显示，而不是只覆盖部分文案。

当前这份中文包主要包含：

- 桌面端导航、侧边栏、设置页、聊天会话标题等基础中文化
- 欢迎语、模型切换弹窗、快捷键设置、本地模型下载与管理等高频界面中文化
- Recipes / Prompts / 参数输入 / 子配方等编辑界面的中文化
- 自动根据系统语言选择 `zh-CN` / `zh-Hans-CN` 本地化
- 打包时自动准备 `goosed`，避免桌面应用启动时缺少内嵌后端二进制

说明：

- 中文化重点在 `ui/desktop/src/i18n/messages/zh-CN.json` 和 `ui/desktop/src/i18n/messages/zh.json`
- 当前目标是“能直接用的中文桌面包”，不是对上游全部文案的 100% 完全翻译
- 如果你继续补充翻译，改完词典后重新编译并打包即可

# 中文包使用说明

## 直接启动已打包的 macOS App

如果你已经在本地打好了桌面包，可以直接启动：

```bash
open /absolute/path/to/ui/desktop/out/Goose-darwin-arm64/Goose.app
```

以本仓库当前目录结构为例：

```bash
open /Users/biggreentea/Desktop/dongyu2026/xiangmu/Goose-zh/src/ui/desktop/out/Goose-darwin-arm64/Goose.app
```

## 重新编译中文文案并重新打包

进入桌面端目录：

```bash
cd ui/desktop
```

如果你本机使用 Homebrew 的 `node@24`，可以直接执行：

```bash
export PATH="/opt/homebrew/opt/node@24/bin:$PATH"
node scripts/i18n-compile.js
corepack pnpm exec electron-forge package
```

打包完成后，应用会出现在：

```bash
ui/desktop/out/Goose-darwin-arm64/Goose.app
```

## 中文文案主要维护位置

中文词典文件：

```bash
ui/desktop/src/i18n/messages/zh-CN.json
ui/desktop/src/i18n/messages/zh.json
```

如果你修改了桌面端里新增的 i18n key，记得先重新编译消息文件，再重新打包验证界面。

# Quick links
- [Quickstart](https://goose-docs.ai/docs/quickstart)
- [Installation](https://goose-docs.ai/docs/getting-started/installation)
- [Tutorials](https://goose-docs.ai/docs/category/tutorials)
- [Documentation](https://goose-docs.ai/docs/category/getting-started)
- [Governance](https://github.com/aaif-goose/goose/blob/main/GOVERNANCE.md)
- [Custom Distributions](https://github.com/aaif-goose/goose/blob/main/CUSTOM_DISTROS.md) — build your own goose distro with preconfigured providers, extensions, and branding

## Need help?
- [Diagnostics & Reporting](https://goose-docs.ai/docs/troubleshooting/diagnostics-and-reporting)
- [Known Issues](https://goose-docs.ai/docs/troubleshooting/known-issues)

# a little goose humor 🪿

> Why did the developer choose goose as their AI agent?
> 
> Because it always helps them "migrate" their code to production! 🚀

# goose around with us
- [Discord](https://discord.gg/goose-oss)
- [YouTube](https://www.youtube.com/@goose-oss)
- [LinkedIn](https://www.linkedin.com/company/goose-oss)
- [Twitter/X](https://x.com/goose_oss)
