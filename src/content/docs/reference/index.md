---
title: Reference
description: Technical reference for the panel app, covering its Home Assistant entities, device profiles, security posture and how to build it.
sidebar:
  label: Overview
  order: 0
---

You do not need these pages to install or use Panel Assistant.

## Interfaces

- [Control and Home Assistant reference](/reference/api/): entities, services, and the panel's pages and endpoints on its HTTP port (8888 by default).
- [Security posture](/reference/security/): trust model and attack surface.

## Device profiles

- [Community panel profiles](/reference/profiles/community/): for panels the app does not bundle.
  - [Echo Show 5 Gen 2 (LineageOS)](/reference/profiles/community/echo-show-5-gen2/)
  - [JBL Link View (opal)](/reference/profiles/community/jbl-link-view/)
  - [Lenovo Smart Clock 2 (CD-24502F)](/reference/profiles/community/lenovo-smart-clock-2/)
  - [Lenovo Smart Display 7, 8 and 10](/reference/profiles/community/lenovo-smart-display/)
  - [Lenovo ThinkSmart View (LineageOS)](/reference/profiles/community/lenovo-thinksmart-view/)
  - [Sunworld YC-SM55P](/reference/profiles/community/sunworld-yc-sm55p/)
- [Runtime panel profiles](/reference/profiles/): how to write, test and activate one.
- [Profile format and compatibility](/reference/profiles/format/): schema-2 fields and rules.
- [Testing and troubleshooting profiles](/reference/profiles/testing/): hardware tests and recovery steps.
- [Sharing and contributing profiles](/reference/profiles/sharing/): bundling requirements.
- [Device-profile architecture](/reference/profiles/architecture/): how the app picks a profile.

## The code

- [Development environment](/reference/development-environment/): toolchain, build scripts and signing for forks.
- [Code tour on DeepWiki](https://deepwiki.com/panel-assistant/android).
