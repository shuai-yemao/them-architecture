# THEM Architecture 快速上手

## 温度采样的分层审查

准备好工程目录、采样入口及其引用的头文件。在新会话里选择 THEM Architecture，附上相关文件或路径。以下三个请求可以分别使用。

### 1. 应用架构

> 追踪温度采样从应用到驱动的调用路径，标出跨层依赖，先不改代码。

参考入口 [app-architecture](../skills/app-architecture/SKILL.md)

### 2. MCU 平台接口

> 审查平台接口是否暴露了芯片或 RTOS 类型，列出文件和替代接口。

参考入口 [platform_mcu](../skills/platform_mcu/SKILL.md)

### 3. 板级资源绑定

> 对照板级初始化顺序和传感器服务，检查资源绑定与错误返回。

参考入口 [impl_board](../skills/impl_board/SKILL.md)

## 核对第一个示例

一张调用路径表，每行列出文件、调用方、被调用方和跨层问题。若只有头文件，应把运行时绑定标为未知。

找一个调用点，确认表中的接口签名和实际类型一致。

需要目标工程与头文件。只有实际构建验证才需要匹配的编译器和 SDK。

[全部技能](skills.md) · [协作和依赖](../README.md)
