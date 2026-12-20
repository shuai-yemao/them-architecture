# THEM Architecture

**当前版本 1.1.0** · [自动发布与恢复](docs/release.md)

THEM 是 **TNSH's Embedded** 的缩写。THEM Architecture 为嵌入式固件项目提供 App、Service、Platform、Impl 与 Vendor 分层设计和实现 Skills。

此仓库从 MCU Workbench 的 `them-architecture` 插件拆分，保留原 plugin ID 与 32 个 Skill ID。共享参考文件作为本地快照随仓库维护；`references/shared-sources.json` 记录快照路径和 SHA-256。插件校验和测试只读取此仓库，不依赖原仓库或其他插件。

## 使用

### Codex

将本仓库作为单插件 marketplace source 加入 Codex：

```sh
codex plugin marketplace add shuai-yemao/them-architecture
```

随后在 Codex 的 Plugins 页面安装 `them-architecture`。此仓库中的 `.agents/plugins/marketplace.json` 只注册本插件。

### Cursor 本地插件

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

## Core Skill commands

Cursor commands: `/use-arch-app-architecture`, `/use-arch-vendor-minimal-firmware`.

In Codex, explicitly invoke the canonical Skills with `$app-architecture` or `$vendor-minimal-firmware`, followed by your request.