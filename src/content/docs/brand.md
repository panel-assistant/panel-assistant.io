---
title: Brand assets
description: The Panel Assistant wordmark and icon, in every usual format and size.
---

Link to or download the files from `https://panel-assistant.io/brand/`. The file paths are fixed.

![The Panel Assistant wordmark on a white surface](/brand/wordmark-on-light-96.jpg)

![The Panel Assistant wordmark on a dark surface](/brand/wordmark-on-dark-96.jpg)

## Files

Add a file name to `/brand/`, for example `/brand/icon-square-256.png`.

`N` is the icon width, or the mark height in a wordmark: 16, 24, 32, 48, 64, 96, 128, 180, 192, 256, 384, 512 or 1024.

The dark JPEG surface is `#0F1113`.

| Asset                            | Transparent                                                                    | On white or dark                                          |
| -------------------------------- | ------------------------------------------------------------------------------ | --------------------------------------------------------- |
| Tight icon, 4:3                  | `icon-tight.svg`, `icon-tight-N.png`, `icon-tight-N.webp`                      | `icon-tight-N-on-white.jpg`, `icon-tight-N-on-dark.jpg`   |
| Square icon, small margin        | `icon-square.svg`, `icon-square-N.png`, `icon-square-N.webp`                   | `icon-square-N-on-white.jpg`, `icon-square-N-on-dark.jpg` |
| Avatar icon, for a circular crop | `icon-avatar.svg`, `icon-avatar-N.png`, `icon-avatar-N.webp`                   | `icon-avatar-N-on-white.jpg`, `icon-avatar-N-on-dark.jpg` |
| Wordmark for a dark surface      | `wordmark-on-dark.svg`, `wordmark-on-dark-N.png`, `wordmark-on-dark-N.webp`    | `wordmark-on-dark-N.jpg` (on dark)                        |
| Wordmark for a light surface     | `wordmark-on-light.svg`, `wordmark-on-light-N.png`, `wordmark-on-light-N.webp` | `wordmark-on-light-N.jpg` (on white)                      |

A wordmark is about `6.67 N` wide.

## The icon

Do not recolour the icon, outline it, or put it on a filled shape of its own.

The device frame is `#607D8B` with a `#CFD8DC` hairline. The screen is `#10284A`, with the house on it.

## Setting the name yourself

Use [Sora](https://fonts.google.com/specimen/Sora) at weight 500, with -1.5 px tracking at 40 px. Put the name right of the mark, its baseline on the bottom edge of the house.

Keep these ratios for a mark `H` high:

- **Font size:** `0.71 H`. Capitals are then about `0.53 H` high.
- **Gap between mark and name:** `0.18 H`.
- **Mark below the baseline:** `0.233 H`. In CSS, `vertical-align: -0.233 × H`.

## Pinning a version

Every site build rebuilds the files. To pin a copy, record the commit in [/build.json](https://panel-assistant.io/build.json). You can build the same files from that commit of [the repository](https://github.com/panel-assistant/panel-assistant.io).

The masters are `src/brand/icon.svg` and `src/brand/name.svg`.

## Licences

The icon includes the Home Assistant mark, which remains the property of the Home Assistant project. This project's licence does not cover that mark.

Sora is published under the SIL Open Font Licence 1.1. The wordmark files hold the name as outlines, not the font.
