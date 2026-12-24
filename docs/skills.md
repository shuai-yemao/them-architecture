# THEM Architecture 技能清单

共 34 个注册入口。点击名称可读到输入要求、操作边界和输出格式。优先从 [app-architecture](../skills/app-architecture/SKILL.md) 试用。

| 名称 | ID | 适用场景 |
|---|---|---|
| [应用架构](../skills/app-architecture/SKILL.md) | `app-architecture` | 梳理主循环、任务调度和应用层的控制流。 |
| [MCU 平台接口](../skills/platform_mcu/SKILL.md) | `platform_mcu` | 检查外设资源接口，找出泄漏到上层的 HAL 类型。 |
| [操作系统接口](../skills/platform_os/SKILL.md) | `platform_os` | 设计线程、消息队列与同步原语的公共契约。 |
| [板级设备接口](../skills/platform_bsp/SKILL.md) | `platform_bsp` | 定义板载设备的抽象接口和调用约束。 |
| [平台公共对象](../skills/platform_common/SKILL.md) | `platform_common` | 统一对象句柄、生命周期和错误返回约定。 |
| [中间件接口](../skills/platform_middleware/SKILL.md) | `platform_middleware` | 定义上层可用的中间件能力与平台边界。 |
| [运行时适配](../skills/impl_os/SKILL.md) | `impl_os` | 将平台任务和同步接口映射到实际运行时。 |
| [MCU 驱动适配](../skills/impl_mcu/SKILL.md) | `impl_mcu` | 核对 MCU 接口与芯片 SDK 的外设实现。 |
| [板级资源绑定](../skills/impl_board/SKILL.md) | `impl_board` | 检查外设实例、板级句柄及初始化顺序。 |
| [器件驱动适配](../skills/impl_bsp/SKILL.md) | `impl_bsp` | 设计同类器件的驱动实例和句柄绑定。 |
| [中间件移植](../skills/impl_middleware/SKILL.md) | `impl_middleware` | 检查平台接口实现与第三方组件移植层。 |
| [系统服务](../skills/service_system/SKILL.md) | `service_system` | 梳理系统启动、运行与退出阶段的职责。 |
| [电池服务](../skills/service_battery/SKILL.md) | `service_battery` | 检查电量采集、状态更新和异常处理。 |
| [背光服务](../skills/service_backlight/SKILL.md) | `service_backlight` | 整理亮度变化、超时和恢复的控制逻辑。 |
| [日历服务](../skills/service_calendar/SKILL.md) | `service_calendar` | 检查时间读取、校准与日期切换逻辑。 |
| [诊断服务](../skills/service_diagnosis/SKILL.md) | `service_diagnosis` | 梳理故障检测、记录、恢复和通知条件。 |
| [日志服务](../skills/service_log/SKILL.md) | `service_log` | 规划日志分级、缓存、输出与丢弃策略。 |
| [升级服务](../skills/service_ota/SKILL.md) | `service_ota` | 审查升级状态机、失败处理与回滚条件。 |
| [电源服务](../skills/service_power/SKILL.md) | `service_power` | 梳理休眠、唤醒与外设供电时序。 |
| [传感器服务](../skills/service_sensor/SKILL.md) | `service_sensor` | 检查采样周期、数据换算与异常上报。 |
| [存储服务](../skills/service_storage/SKILL.md) | `service_storage` | 审查参数保存、掉电恢复和写入边界。 |
| [看门狗服务](../skills/service_watchdog/SKILL.md) | `service_watchdog` | 核对任务健康状态与喂狗条件。 |
| [芯片 SDK 接入](../skills/vendor_mcu/SKILL.md) | `vendor_mcu` | 核对厂商启动文件、外设库与工程配置。 |
| [实时系统接入](../skills/vendor_rtos/SKILL.md) | `vendor_rtos` | 核对内核裁剪、移植层和时钟配置。 |
| [LVGL 图形库](../skills/vendor_lvgl/SKILL.md) | `vendor_lvgl` | 检查显示刷新、输入设备和图形库移植点。 |
| [通信协议栈](../skills/vendor_stack/SKILL.md) | `vendor_stack` | 梳理协议栈移植依赖和收发入口。 |
| [FatFs 文件系统](../skills/vendor_fatfs/SKILL.md) | `vendor_fatfs` | 检查块设备接口、挂载流程和文件系统配置。 |
| [Flash 抽象层](../skills/vendor_fal/SKILL.md) | `vendor_fal` | 核对 Flash 设备、擦写粒度与分区表。 |
| [FlashDB 数据库](../skills/vendor_flashdb/SKILL.md) | `vendor_flashdb` | 检查数据库分区、初始化和持久化边界。 |
| [串口命令行](../skills/vendor_letter_shell/SKILL.md) | `vendor_letter_shell` | 核对 Letter Shell 的移植入口和命令注册。 |
| [算法库接入](../skills/vendor_algorithm/SKILL.md) | `vendor_algorithm` | 梳理算法依赖、输入输出和移植约束。 |
| [最小固件裁剪](../skills/vendor-minimal-firmware/SKILL.md) | `vendor-minimal-firmware` | 从芯片厂商示例中提取最小可构建工程。 |
| [固件架构规划](../skills/embedded-architecture-planner/SKILL.md) | `embedded-architecture-planner` | 从需求和代码提取模块边界、资源预算和接口。 |
| [嵌入式工程脚手架](../skills/embedded-project-scaffold/SKILL.md) | `embedded-project-scaffold` | 基于厂商手册和示例创建最小嵌入式工程。 |

[快速上手](getting-started.md) · [旧入口对照](migration.md)
