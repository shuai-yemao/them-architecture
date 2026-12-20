# THEM Architecture

**当前版本 1.1.1** · [自动发布与恢复](docs/release.md)

从现有固件梳理分层边界，定位跨层依赖。

[安装](docs/installation.md) · [快速上手](docs/getting-started.md) · [技能清单](docs/skills.md) · [迁移](docs/migration.md) · [排障](docs/troubleshooting.md) · [开发](docs/development.md) · [更新记录](CHANGELOG.md) · [MIT 许可](LICENSE)

![功能示意 · 温度采样的分层审查](assets/previews/architecture.png)

沿着一次外设调用，追踪应用、服务、平台接口和板级适配之间的数据流。结合工程目录、头文件和实际调用点，找出上层直接依赖 HAL 的位置，给出可分步验证的调整建议。

## 在 Codex 中安装

首次添加正式市场，只需运行一次。已有旧版请先看[迁移表](docs/migration.md)。

```sh
codex plugin marketplace add shuai-yemao/them-architecture --ref main
```

在「插件 → 浏览目录」搜索 **THEM Architecture**，确认开发者 TNSH，选择「安装插件」。新建会话，选择该插件并试试下面的请求。

> 追踪温度采样从应用到驱动的调用路径，标出跨层依赖，先不改代码。

一张调用路径表，每行列出文件、调用方、被调用方和跨层问题。若只有头文件，应把运行时绑定标为未知。

[查看 32 个技能及适用场景](docs/skills.md) · [更多示例](docs/getting-started.md)

## 依赖与协作

以下组合由你按任务选择，不会自动安装其他插件。

| 任务 | 插件 | 能力依据 | 使用条件或缺少时的处理 |
|---|---|---|---|
| 温度采样的分层审查 | 本插件可独立使用 | [app-architecture](skills/app-architecture/SKILL.md) | 需要目标工程与头文件。只有实际构建验证才需要匹配的编译器和 SDK。 |
| 板级端口与封装 | [THEM Hardware](https://github.com/shuai-yemao/them-hardware#readme)（可选） | [schematic-pinmap-analyzer](https://github.com/shuai-yemao/them-hardware/blob/main/skills/schematic-pinmap-analyzer/SKILL.md) | 提供原理图和引脚表，缺少依据的绑定保持待确认 |
| 项目级架构规划 | [THEM Project Management](https://github.com/shuai-yemao/them-project-management#readme)（可选） | [embedded-architecture-planner](https://github.com/shuai-yemao/them-project-management/blob/main/skills/embedded-architecture-planner/SKILL.md) | 手工提供资源预算和系统边界 |

## 更新与常见问题

**如何更新？** 在「插件 → 市场」找到 THEM Architecture，点击「升级」，新建会话核对版本和技能。

**为何仍看到旧版？** 先核对市场是否固定在 develop，再检查是否选中了旧插件。参考[安装排障](docs/troubleshooting.md)。

THEM 是 **TNSH's Embedded** 的缩写。THEM Architecture 为嵌入式固件项目提供 App、Service、Platform、Impl 与 Vendor 分层设计和实现 Skills。

此仓库从 MCU Workbench 的 `them-architecture` 插件拆分，现有 32 个入口的旧版去向见迁移表。共享参考文件作为本地快照随仓库维护；`references/shared-sources.json` 记录快照路径和 SHA-256。插件校验和测试只读取此仓库，不依赖原仓库或其他插件。

## Cursor 本地插件

将仓库克隆到 Cursor 的本地插件目录，然后重新加载窗口：

```sh
git clone https://github.com/shuai-yemao/them-architecture.git ~/.cursor/plugins/local/them-architecture
```

如目录已存在，进入仓库运行 `git pull` 更新，然后在 Cursor 执行 **Developer: Reload Window**。确认 Customize 中能看到本插件及其 Skills。Cursor 必须允许本地插件导入。

### 本地验证

```sh
npm install
npm test
npm run validate
npm run validate:links
```

Node.js 18 或更高版本用于运行验证脚本；Jest 作为开发依赖。

## 功能

- 32 个嵌入式软件架构 Skills，覆盖应用架构、Service、Platform、Impl、Vendor 与最小固件。
- Codex 与 Cursor manifest 及插件 descriptor 校验。
- 本地 Skill map 校验，拒绝重复 Skill ID、缺失 Skill 文件和越界路径。
- Markdown 本地链接闭包验证与共享参考快照 hash 校验。
- LVGL 知识图谱与版本基线资料。

## 更新记录

### 1.0.0 — 2026-12-02

- 从冻结源提交 `98cbc31ce23fafe41393599cd817d0e37d325d19` 提取插件 Git 历史，保留原有两个插件提交。
- 建立独立仓库 `shuai-yemao/them-architecture`，保留插件内部 ID 和 Skill ID。
- 增加本地 README、MIT 许可证、manifest/Skill map/链接校验和测试入口。
- Codex 单插件 marketplace 注册使用 `THEM Architecture` 显示名；Cursor 插件协议要求 `name` 使用小写 kebab-case ID，因此保留 `mcu-workbench-architecture`，并在 README 与单插件 marketplace 描述中标注 THEM Architecture。移除依赖根仓库 catalog 和 projection 的脚本。

## 许可

本仓库采用 [MIT License](LICENSE)。

## 硬件 Skills 迁移

`prd-to-hardware-solution`、`schematic-pinmap-analyzer`、`parsed-chip-datasheet` 已迁入 THEM Hardware 插件，Skill ID 保持原样。

## 常用命令

Cursor commands: `/use-arch-app-architecture`, `/use-arch-vendor-minimal-firmware`.

In Codex, explicitly invoke the canonical Skills with `$app-architecture` or `$vendor-minimal-firmware`, followed by your request.
