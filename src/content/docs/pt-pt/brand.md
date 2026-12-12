---
title: Recursos da marca
description: O logótipo e o ícone do Panel Assistant, disponíveis em endereços estáveis nos formatos e tamanhos habituais, com as regras para os combinar.
---

O logótipo e o ícone do Panel Assistant estão disponíveis em `https://panel-assistant.io/brand/` como um conjunto fixo de ficheiros com endereços previsíveis. Qualquer serviço, página ou aplicação pode usar esses ficheiros sem criar os seus próprios. A aplicação e a integração do Home Assistant copiam os seus ícones e logótipos deste conjunto.

![O logótipo do Panel Assistant sobre fundo branco](/brand/wordmark-on-light-96.jpg)

![O logótipo do Panel Assistant sobre fundo escuro](/brand/wordmark-on-dark-96.jpg)

<a id="files"></a>

## Ficheiros

Cada ficheiro está em `/brand/`, seguido de um dos nomes abaixo. `N` pode ser 16, 24, 32, 48, 64, 96, 128, 180, 192, 256, 384, 512 ou 1024. Indica a largura do ícone ou a altura do símbolo no logótipo. Os ficheiros PNG e WEBP têm transparência. Os ficheiros JPEG não admitem transparência, pelo que têm fundo branco ou escuro (`#0F1113`).

| Recurso                                                                                              | Transparente                                                                   | Com fundo                                                 |
| ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | --------------------------------------------------------- |
| Ícone ajustado à moldura do dispositivo, em formato 4:3                                              | `icon-tight.svg`, `icon-tight-N.png`, `icon-tight-N.webp`                      | `icon-tight-N-on-white.jpg`, `icon-tight-N-on-dark.jpg`   |
| Ícone quadrado, com a moldura num quadrado e uma margem pequena                                      | `icon-square.svg`, `icon-square-N.png`, `icon-square-N.webp`                   | `icon-square-N-on-white.jpg`, `icon-square-N-on-dark.jpg` |
| Ícone de avatar, com a moldura dentro do círculo inscrito e uma margem livre para o recorte circular | `icon-avatar.svg`, `icon-avatar-N.png`, `icon-avatar-N.webp`                   | `icon-avatar-N-on-white.jpg`, `icon-avatar-N-on-dark.jpg` |
| Logótipo para fundo escuro, com o nome em cor clara                                                  | `wordmark-on-dark.svg`, `wordmark-on-dark-N.png`, `wordmark-on-dark-N.webp`    | `wordmark-on-dark-N.jpg` (fundo escuro)                   |
| Logótipo para fundo claro, com o nome em cor escura                                                  | `wordmark-on-light.svg`, `wordmark-on-light-N.png`, `wordmark-on-light-N.webp` | `wordmark-on-light-N.jpg` (fundo branco)                  |

Com largura `N`, o ícone ajustado à moldura mede `N` por `0.75 N`. Quando o símbolo tem altura `N`, o logótipo tem cerca de `6.67 N` de largura.

<a id="the-lock-up"></a>

## Composição do logótipo

O nome usa o tipo de letra [Sora](https://fonts.google.com/specimen/Sora) com peso 500 e espaçamento reduzido entre letras (-1,5 px a 40 px). Fica à direita do símbolo, com a linha de base alinhada com a base da casa. Ao lado de um símbolo com altura `H`:

- o nome tem `0.71 H` de altura (40 para um símbolo de 56);
- o espaço entre o símbolo e o nome é de `0.18 H` (10 para uma altura de 56);
- o símbolo desce `0.233 H` abaixo da linha de base, o que corresponde à parte da moldura que fica sob a casa, pelo que, em CSS, o símbolo usa `vertical-align: -0.233 × H` ao lado do nome.

Os ficheiros do logótipo já incluem o nome com esta composição. Se compuser o nome, mantenha estas proporções e o tipo de letra. Não reajuste as proporções do símbolo e do nome a olho.

<a id="the-icon"></a>

## O ícone

O símbolo representa a moldura de um dispositivo em `#607D8B`, com um contorno fino em `#CFD8DC` à volta de um ecrã em `#10284A` e a casa sobre o ecrã. Use-o tal como está. Não altere as cores, não acrescente um contorno nem o coloque sobre uma forma preenchida usada como fundo próprio. Para um avatar circular, use os ficheiros de avatar, que deixam margem para o recorte.

<a id="taking-a-copy"></a>

## Guardar uma cópia

Cada compilação do site gera estes ficheiros a partir dos originais no repositório do site, `src/brand/icon.svg` e `src/brand/name.svg`. Para poder reproduzir uma cópia, registe a compilação do site de onde a obteve. O ficheiro [/build.json](https://panel-assistant.io/build.json) identifica o commit, a partir do qual pode gerar os mesmos ficheiros no [repositório](https://github.com/panel-assistant/panel-assistant.io).

O ícone inclui o símbolo do Home Assistant, que continua a ser propriedade do projeto Home Assistant e está excluído da licença deste projeto. O Sora é publicado sob a SIL Open Font Licence 1.1. O nome é disponibilizado como contornos vetoriais, pelo que o tipo de letra não é redistribuído nestes ficheiros.
