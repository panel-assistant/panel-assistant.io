---
title: Recursos da marca
description: O logótipo e o ícone do Panel Assistant, em todos os formatos e tamanhos habituais.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Qualquer serviço, página ou aplicação pode usar estes ficheiros. Pode criar ligações para os ficheiros ou transferi-los a partir de `https://panel-assistant.io/brand/`. Os caminhos dos ficheiros são fixos.

![O logótipo do Panel Assistant sobre fundo branco](/brand/wordmark-on-light-96.jpg)

![O logótipo do Panel Assistant sobre fundo escuro](/brand/wordmark-on-dark-96.jpg)

<a id="files"></a>

## Ficheiros

Acrescente o nome de um ficheiro a `/brand/`, por exemplo `/brand/icon-square-256.png`.

O logótipo é o ícone com o nome ao lado. `N` indica a largura do ícone ou a altura da moldura do dispositivo no logótipo. Use 16, 24, 32, 48, 64, 96, 128, 180, 192, 256, 384, 512 ou 1024.

O fundo escuro dos ficheiros JPEG é `#0F1113`.

| Recurso                                             | Transparente                                                                   | Sobre fundo branco ou escuro                              |
| --------------------------------------------------- | ------------------------------------------------------------------------------ | --------------------------------------------------------- |
| Ícone sem margens, 4:3                              | `icon-tight.svg`, `icon-tight-N.png`, `icon-tight-N.webp`                      | `icon-tight-N-on-white.jpg`, `icon-tight-N-on-dark.jpg`   |
| Ícone quadrado, com uma margem pequena              | `icon-square.svg`, `icon-square-N.png`, `icon-square-N.webp`                   | `icon-square-N-on-white.jpg`, `icon-square-N-on-dark.jpg` |
| Ícone de avatar, com margem para o recorte circular | `icon-avatar.svg`, `icon-avatar-N.png`, `icon-avatar-N.webp`                   | `icon-avatar-N-on-white.jpg`, `icon-avatar-N-on-dark.jpg` |
| Logótipo para fundo escuro                          | `wordmark-on-dark.svg`, `wordmark-on-dark-N.png`, `wordmark-on-dark-N.webp`    | `wordmark-on-dark-N.jpg` (fundo escuro)                   |
| Logótipo para fundo claro                           | `wordmark-on-light.svg`, `wordmark-on-light-N.png`, `wordmark-on-light-N.webp` | `wordmark-on-light-N.jpg` (fundo branco)                  |

O logótipo tem cerca de `6.67 N` de largura.

<a id="the-icon"></a>

## O ícone

Não altere as cores do ícone, não lhe acrescente um contorno nem o coloque sobre uma forma preenchida própria.

A moldura do dispositivo é `#607D8B`, com uma linha fina em `#CFD8DC`. O ecrã é `#10284A` e apresenta a casa.

<a id="setting-the-name-yourself"></a>

## Compor o nome manualmente

Os ficheiros do logótipo já seguem estas regras. Para compor o nome manualmente, use o tipo de letra [Sora](https://fonts.google.com/specimen/Sora) com peso 500 e espaçamento entre letras de -1,5 px para um tamanho de letra de 40 px. Coloque o nome à direita do símbolo (a moldura do dispositivo), com a linha de base alinhada com a base da casa.

Para um símbolo com altura `H`, mantenha estas proporções:

- **Tamanho de letra:** `0.71 H`. As maiúsculas ficam com cerca de `0.53 H` de altura.
- **Espaço entre o símbolo e o nome:** `0.18 H`.
- **Parte do símbolo abaixo da linha de base:** `0.233 H`. Em CSS, `vertical-align: -0.233 × H`.

<a id="pinning-a-version"></a>

## Fixar uma versão

Cada compilação do site volta a gerar os ficheiros. Para fixar a versão de uma cópia, anote o commit indicado em [/build.json](https://panel-assistant.io/build.json) no momento da transferência. Pode gerar os mesmos ficheiros a partir desse commit do [repositório](https://github.com/panel-assistant/panel-assistant.io).

Os ficheiros originais são `src/brand/icon.svg` e `src/brand/name.svg`.

<a id="licences"></a>

## Licenças

O ícone inclui o símbolo do Home Assistant, que continua a ser propriedade do projeto Home Assistant. A [licença Apache 2.0](https://github.com/panel-assistant/panel-assistant.io/blob/main/LICENSE) deste projeto não abrange esse símbolo.

O tipo de letra Sora é disponibilizado ao abrigo da SIL Open Font Licence 1.1. Os ficheiros do logótipo contêm o nome em contornos vetoriais e não incluem o tipo de letra.
