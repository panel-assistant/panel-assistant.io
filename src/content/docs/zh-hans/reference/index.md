---
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
title: 参考
description: 面板应用的技术参考，涵盖 Home Assistant 实体、设备配置文件、安全状况及构建方式。
sidebar:
  label: 概览
  order: 0
---

安装 Panel Assistant 无需阅读这些页面。

<a id="control-and-security"></a>

## 控制与安全

- [控制与 Home Assistant 参考](/zh-hans/reference/api/)：用于实现面板自动化的实体和服务，以及面板在其 HTTP 端口（默认为 8888）上提供的网页和端点。
- [安全状况](/zh-hans/reference/security/)：面板信任谁、在您的网络上开放哪些服务，以及如何限制访问。

<a id="device-profiles"></a>

## 设备配置文件

- [社区面板配置文件](/zh-hans/reference/profiles/community/)：需手动导入的配置文件草稿，主要适用于没有内置配置文件的面板。请先查看[支持的面板](/zh-hans/install/supported-panels/)。
  - [Echo Show 5 Gen 2 (LineageOS)](/zh-hans/reference/profiles/community/echo-show-5-gen2/)
  - [JBL Link View（opal）](/zh-hans/reference/profiles/community/jbl-link-view/)
  - [Lenovo Smart Clock 2（CD-24502F）](/zh-hans/reference/profiles/community/lenovo-smart-clock-2/)
  - [Lenovo Smart Display 7、8 和 10](/zh-hans/reference/profiles/community/lenovo-smart-display/)
  - [Lenovo ThinkSmart View (LineageOS)](/zh-hans/reference/profiles/community/lenovo-thinksmart-view/)
  - [Sunworld YC-SM55P](/zh-hans/reference/profiles/community/sunworld-yc-sm55p/)
- [运行时面板配置文件](/zh-hans/reference/profiles/)：什么是配置文件，以及如何编写、测试和激活自己的配置文件。
- [配置文件格式与兼容性](/zh-hans/reference/profiles/format/)：schema-2 字段和规则。
- [配置文件测试与故障排查](/zh-hans/reference/profiles/testing/)：硬件测试及恢复步骤。
- [分享与贡献配置文件](/zh-hans/reference/profiles/sharing/)：如何安全地分享配置文件，并提议将其纳入面板应用。
- [设备配置文件架构](/zh-hans/reference/profiles/architecture/)：应用如何选择配置文件。

<a id="the-code"></a>

## 代码

- [开发环境](/zh-hans/reference/development-environment/)：工具链、构建脚本及分支项目的签名方法。
- [DeepWiki 代码导览](https://deepwiki.com/panel-assistant/android)。
