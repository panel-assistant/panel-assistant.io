---
title: Brand assets
description: The Panel Assistant wordmark and icon, in every usual format and size.
---

Any service, page or app can use these files. Link to or download them from `https://panel-assistant.io/brand/`. The file paths are fixed.

![The Panel Assistant wordmark on a white surface](/brand/wordmark-on-light-96.jpg)

![The Panel Assistant wordmark on a dark surface](/brand/wordmark-on-dark-96.jpg)

## Files

Add a file name to `/brand/`, for example `/brand/icon-square-256.png`.

A wordmark is the icon with the name beside it. `N` is the width of an icon, or the height of the device frame in a wordmark. Use 16, 24, 32, 48, 64, 96, 128, 180, 192, 256, 384, 512 or 1024.

The dark JPEG background is `#0F1113`.

| Asset                                      | Transparent                                                                    | On white or dark                                          |
| ------------------------------------------ | ------------------------------------------------------------------------------ | --------------------------------------------------------- |
| Tight icon, 4:3                            | `icon-tight.svg`, `icon-tight-N.png`, `icon-tight-N.webp`                      | `icon-tight-N-on-white.jpg`, `icon-tight-N-on-dark.jpg`   |
| Square icon, small margin                  | `icon-square.svg`, `icon-square-N.png`, `icon-square-N.webp`                   | `icon-square-N-on-white.jpg`, `icon-square-N-on-dark.jpg` |
| Avatar icon, with room for a circular crop | `icon-avatar.svg`, `icon-avatar-N.png`, `icon-avatar-N.webp`                   | `icon-avatar-N-on-white.jpg`, `icon-avatar-N-on-dark.jpg` |
| Wordmark for a dark background             | `wordmark-on-dark.svg`, `wordmark-on-dark-N.png`, `wordmark-on-dark-N.webp`    | `wordmark-on-dark-N.jpg` (on dark)                        |
| Wordmark for a light background            | `wordmark-on-light.svg`, `wordmark-on-light-N.png`, `wordmark-on-light-N.webp` | `wordmark-on-light-N.jpg` (on white)                      |

A wordmark is about `6.67 N` wide.

## The icon

Do not recolour the icon, outline it, or put it on a filled shape of its own.

The device frame is `#607D8B` with a thin `#CFD8DC` line. The screen is `#10284A`, with the house on it.

## Setting the name yourself

The ready-made wordmark files already follow these rules. To set the name yourself, use [Sora](https://fonts.google.com/specimen/Sora) at weight 500, with -1.5 px letter spacing at 40 px. Put the name right of the mark (the device frame), its baseline on the bottom edge of the house.

Keep these ratios for a mark `H` high:

- **Font size:** `0.71 H`. Capitals are then about `0.53 H` high.
- **Gap between mark and name:** `0.18 H`.
- **Mark below the baseline:** `0.233 H`. In CSS, `vertical-align: -0.233 × H`.

## Pinning a version

Every site build rebuilds the files. To pin a copy, note the commit that [/build.json](https://panel-assistant.io/build.json) names when you download it. You can build the same files from that commit of [the repository](https://github.com/panel-assistant/panel-assistant.io).

The masters are `src/brand/icon.svg` and `src/brand/name.svg`.

## Licences

The icon includes the Home Assistant mark, which remains the property of the Home Assistant project. This project's [Apache 2.0 licence](https://github.com/panel-assistant/panel-assistant.io/blob/main/LICENSE) does not cover that mark.

Sora is published under the SIL Open Font Licence 1.1. The wordmark files hold the name as outlines, not the font.
