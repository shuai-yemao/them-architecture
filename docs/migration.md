# THEM Architecture 迁移与回退

历史基线 [6462b2b](https://github.com/shuai-yemao/them-architecture/tree/6462b2b) 为 `mcu-workbench-architecture@them-architecture`，正式身份为 `them-architecture@them-architecture`。原有 42 个入口，现有 32 个。下表给出每个旧入口的去向，拆分后的推荐起点只覆盖相应任务。

1. 记录来源 URL、分支、安装版本、启用状态和自定义改动。保留可恢复的旧版本副本或提交。已使用正式来源可直接升级。
2. 同名市场若固定在 develop，先在独立环境验证 main。保留开发来源的用户可跳过切换。若客户端拒绝同名来源，先备份并确认其他插件不依赖它，再手动移除旧注册，按安装页重新添加。
3. 核对新会话的版本、图标和下表中的常用技能。避免新旧身份同时响应，失败时停用新来源、恢复已保存的旧提交与启用状态。不要删除项目文件。

| 旧 ID | 迁移方式 | 当前入口 |
|---|---|---|
| `app-architecture` | 本插件保留 | `app-architecture` |
| `chip-driver-manual` | [THEM Hardware](https://github.com/shuai-yemao/them-hardware) | `chip-driver-manual` |
| `chip-resource-finder` | [THEM Hardware](https://github.com/shuai-yemao/them-hardware) | `chip-resource-finder` |
| `embedded-architecture-planner` | [THEM Project Management](https://github.com/shuai-yemao/them-project-management) | `embedded-architecture-planner` |
| `embedded-coding-standard` | [THEM Project Management](https://github.com/shuai-yemao/them-project-management) | `embedded-coding-standard` |
| `embedded-minimal-project-builder` | [THEM Project Management](https://github.com/shuai-yemao/them-project-management) | `embedded-minimal-project-builder` |
| `embedded-prd-to-logic` | [THEM Project Management](https://github.com/shuai-yemao/them-project-management) | `embedded-prd-to-logic` |
| `embedded-project-scaffold` | [THEM Project Management](https://github.com/shuai-yemao/them-project-management) | `embedded-project-scaffold` |
| `impl_board` | 本插件保留 | `impl_board` |
| `impl_bsp` | 本插件保留 | `impl_bsp` |
| `impl_mcu` | 本插件保留 | `impl_mcu` |
| `impl_middleware` | 本插件保留 | `impl_middleware` |
| `impl_os` | 本插件保留 | `impl_os` |
| `parsed-chip-datasheet` | [THEM Hardware](https://github.com/shuai-yemao/them-hardware) | `parsed-chip-datasheet` |
| `platform_bsp` | 本插件保留 | `platform_bsp` |
| `platform_common` | 本插件保留 | `platform_common` |
| `platform_mcu` | 本插件保留 | `platform_mcu` |
| `platform_middleware` | 本插件保留 | `platform_middleware` |
| `platform_os` | 本插件保留 | `platform_os` |
| `prd-to-hardware-solution` | [THEM Hardware](https://github.com/shuai-yemao/them-hardware) | `prd-to-hardware-solution` |
| `schematic-pinmap-analyzer` | [THEM Hardware](https://github.com/shuai-yemao/them-hardware) | `schematic-pinmap-analyzer` |
| `service_backlight` | 本插件保留 | `service_backlight` |
| `service_battery` | 本插件保留 | `service_battery` |
| `service_calendar` | 本插件保留 | `service_calendar` |
| `service_diagnosis` | 本插件保留 | `service_diagnosis` |
| `service_log` | 本插件保留 | `service_log` |
| `service_ota` | 本插件保留 | `service_ota` |
| `service_power` | 本插件保留 | `service_power` |
| `service_sensor` | 本插件保留 | `service_sensor` |
| `service_storage` | 本插件保留 | `service_storage` |
| `service_system` | 本插件保留 | `service_system` |
| `service_watchdog` | 本插件保留 | `service_watchdog` |
| `vendor-minimal-firmware` | 本插件保留 | `vendor-minimal-firmware` |
| `vendor_algorithm` | 本插件保留 | `vendor_algorithm` |
| `vendor_fal` | 本插件保留 | `vendor_fal` |
| `vendor_fatfs` | 本插件保留 | `vendor_fatfs` |
| `vendor_flashdb` | 本插件保留 | `vendor_flashdb` |
| `vendor_letter_shell` | 本插件保留 | `vendor_letter_shell` |
| `vendor_lvgl` | 本插件保留 | `vendor_lvgl` |
| `vendor_mcu` | 本插件保留 | `vendor_mcu` |
| `vendor_rtos` | 本插件保留 | `vendor_rtos` |
| `vendor_stack` | 本插件保留 | `vendor_stack` |

新增入口和分工见[完整清单](skills.md)。

硬件资料和工程规划已拆出，按需安装对应插件。旧项目的调用路径应按上表逐个更新。
