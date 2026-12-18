---
title: Meta Portal Go
description: Características do Meta Portal Go, um Portal portátil de 2021 com bateria e ecrã de 10,1 pol., e o que esperar do Panel Assistant com base nos testes do Portal 10 pol. (2.ª geração).
vendor: Meta
model: Portal Go
soc: Não divulgado
android: '10'
screen: 10,1 pol., 1280 × 800
support: Untested
root: Sem acesso root; espera-se que a opção ADB da Meta seja suficiente
webview_ships_with: 'Por verificar neste modelo'
webview_can_reach: 'Por verificar — no firmware de fábrica do Portal 10 pol. (2.ª geração), confirmou-se que só o WebView da Meta é permitido. Neste modelo, a restrição está por verificar.'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal Go
  order: 4
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**Por testar.** O Panel Assistant ainda não foi executado num Portal Go e o projeto ainda não observou o nome de código que o Android indica neste modelo. No Panel Assistant 1.1, o Portal Go tem um perfil próprio. A aplicação seleciona-o quando o Portal indica `terry`, o nome de código atribuído a este modelo pela investigação da comunidade. O perfil ainda não foi confirmado numa unidade física e mantém a câmara e o microfone desativados até serem verificados neste modelo. Como o perfil declara a bateria, o painel disponibiliza no Home Assistant sensores de nível, estado de carregamento, temperatura e estado da bateria, e o sensor binário **Ligado à alimentação externa**.
:::

O Portal Go é o Portal portátil de 2021. Tem um ecrã de 10,1 pol. e 1280×800, como o Portal 10" (2.ª geração), uma bateria de 44 Wh e uma base de carregamento. Se for usado como painel de parede, fica normalmente na base. A bateria é relevante sobretudo porque um painel sempre ligado a mantém totalmente carregada. A documentação da Meta sobre ADB inclui este modelo, cuja porta USB-C fica atrás de uma tampa de borracha.

|             | Portal Go                                                       | Portal 10" (2.ª geração), medido |
| ----------- | --------------------------------------------------------------- | -------------------------------- |
| Ecrã        | 10,1 pol., 1280×800                                             | 10,1 pol., 1280×800              |
| SoC         | Não divulgado                                                   | Qualcomm QCS605                  |
| Câmara      | Ultra grande angular de 12 MP                                   | Sensor de 13 MP                  |
| Áudio       | Quatro microfones, dois altifalantes e um altifalante de graves | Dois microfones e um altifalante |
| Alimentação | Bateria de 44 Wh e base de carregamento                         | Adaptador de corrente            |
| Android     | 10                                                              | 10                               |
| Lançamento  | 2021                                                            | 2019                             |

<a id="setup-and-use"></a>

## Configuração e utilização

<span lang="en">Everything below was measured on the [Portal 10" (2nd gen)](/pt-pt/hardware/panels/meta/portal-10-gen2/) and is expected to apply here, because this model runs the same Meta software on the same Android 10 platform.</span> O comportamento descrito ainda não foi verificado neste modelo. Leia cada secção dessa página:

- [Antes de comprar](/pt-pt/hardware/panels/meta/portal-10-gen2/#before-you-buy), sobre a necessidade de manter a sessão da conta Meta iniciada e de reativar o ADB após reiniciar.
- [Ativar o ADB](/pt-pt/hardware/panels/meta/portal-10-gen2/#enabling-adb) e [instalar o Panel Assistant](/pt-pt/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
- [O que funciona](/pt-pt/hardware/panels/meta/portal-10-gen2/#what-works) e [limitações atuais](/pt-pt/hardware/panels/meta/portal-10-gen2/#current-limitations).
- [Atualizações](/pt-pt/hardware/panels/meta/portal-10-gen2/#updates), [privacidade](/pt-pt/hardware/panels/meta/portal-10-gen2/#privacy) e [reposição de fábrica](/pt-pt/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset).

No primeiro arranque, a aplicação do painel escolhe o perfil com base nos dados comunicados pelo Portal. Consulte [como a aplicação do painel reconhece um Portal](/pt-pt/hardware/panels/meta/#how-to-tell-which-model-you-have). O nome de código do dispositivo que este modelo comunica é a informação mais útil que um proprietário pode [enviar](https://github.com/panel-assistant/android/issues).

## Firmware

A investigação da comunidade indica o Portal Go com o nome de código `terry`, firmware `5051355900018050` e kernel `4.9.227-perf+` como alvo testado para a CVE-2026-43499. Consulte a [nota sobre segurança e configuração da família](/pt-pt/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) para conhecer os possíveis benefícios, os limites e a fonte. O Panel Assistant ainda não testou este exploit de forma independente.

Consulte o [catálogo de firmware do Portal Go](/pt-pt/hardware/firmware/builds/meta-portal-go/) para ver as compilações indexadas, os URLs de transferência originais da Meta e as cópias no Internet Archive.

<a id="sources"></a>

## Fontes

- [Tech Advisor, Portal Go](https://www.techadvisor.com/article/744754/portal-go-everything-you-need-to-know-about-the-portable-portal.html) e [Meta, especificações do Portal Go](https://www.meta.com/gb/portal/products/portal-go/tech-specs/), sobre o ecrã, a câmara, o áudio e a bateria.
- [Meta for Developers — Configuração do Portal para aplicações Android](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/), sobre a versão do Android, o procedimento ADB e a porta USB-C.
