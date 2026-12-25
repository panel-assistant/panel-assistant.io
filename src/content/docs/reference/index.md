---
title: Reference
description: Technical reference for the panel app, covering its Home Assistant entities, device profiles, security posture and how to build it.
sidebar:
  label: Overview
  order: 0
---

You do not need these pages to install Panel Assistant.

## Control and security

- [Control and Home Assistant reference](/reference/api/): the entities and services that automate a panel. It also covers the panel's own web pages and endpoints on its HTTP port (8888 by default).
- [Security posture](/reference/security/): who the panel trusts, what it opens on your network and how to limit access.

## Device profiles

- [Community panel profiles](/reference/profiles/community/): drafts you import by hand, mostly for panels without a built-in profile. First check the [supported panels](/install/supported-panels/).
  - [Echo Show 5 Gen 2 (LineageOS)](/reference/profiles/community/echo-show-5-gen2/)
  - [JBL Link View (opal)](/reference/profiles/community/jbl-link-view/)
  - [Lenovo Smart Clock 2 (CD-24502F)](/reference/profiles/community/lenovo-smart-clock-2/)
  - [Lenovo Smart Display 7, 8 and 10](/reference/profiles/community/lenovo-smart-display/)
  - [Lenovo ThinkSmart View (LineageOS)](/reference/profiles/community/lenovo-thinksmart-view/)
  - [Sunworld YC-SM55P](/reference/profiles/community/sunworld-yc-sm55p/)
- [Runtime panel profiles](/reference/profiles/): what a profile is, and how to write, test and activate your own.
- [Profile format and compatibility](/reference/profiles/format/): schema-2 fields and rules.
- [Testing and troubleshooting profiles](/reference/profiles/testing/): hardware tests and recovery steps.
- [Sharing and contributing profiles](/reference/profiles/sharing/): how to share one safely and propose it for the panel app.
- [Device-profile architecture](/reference/profiles/architecture/): how the app picks a profile.

## The code

- [Development environment](/reference/development-environment/): toolchain, build scripts and signing for forks.
- [Code tour on DeepWiki](https://deepwiki.com/panel-assistant/android).
