---
title: Meta Portal+ (2.ª geração)
description: Características do Meta Portal+ (2.ª geração), um Portal de 14 pol. de 2021, e o que esperar do Panel Assistant com base nos testes do Portal 10 pol. (2.ª geração).
vendor: Meta
model: Portal+ (2.ª geração)
soc: Não divulgado
android: '10'
screen: 14 pol., 2160 × 1440
support: Untested
root: Sem acesso root; espera-se que a opção ADB da Meta seja suficiente
webview_ships_with: 'Por verificar neste modelo'
webview_can_reach: 'Por verificar — no firmware de fábrica do Portal 10 pol. (2.ª geração), confirmou-se que só o WebView da Meta é permitido. Neste modelo, a restrição está por verificar.'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal+ (2.ª geração)
  order: 3
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**Por testar.** O Panel Assistant ainda não foi executado num Portal+ (2.ª geração) e o projeto ainda não observou o nome de código que o Android indica neste modelo. A aplicação atribui-lhe o perfil da família Meta Portal se indicar `cipher`, o nome de código atribuído a este modelo pela investigação da comunidade, ou `omni`. Nos restantes casos, usa o perfil Genérico.
:::

O Portal+ (2.ª geração) é o Portal de ecrã grande de 2021. Tem um ecrã horizontal de 14 pol. num suporte inclinável e substitui o [Portal+ (1.ª geração)](/pt-pt/hardware/panels/meta/portal-gen1/), com ecrã rotativo de 15,6 pol. A Meta não publicou o processador, mas o dispositivo usa o mesmo software Portal em Android 10 que o Portal 10" (2.ª geração). As diferenças relevantes para o uso como painel são o ecrã maior e mais nítido e a câmara.

|             | Portal+ (2.ª geração)                                                 | Portal 10" (2.ª geração), medido    |
| ----------- | --------------------------------------------------------------------- | ----------------------------------- |
| Ecrã        | 14 pol., 2160×1440, horizontal, suporte inclinável                    | 10,1 pol., 1280×800                 |
| SoC         | Não divulgado                                                         | Qualcomm QCS605                     |
| Câmara      | 12 MP, campo de visão de 131°                                         | Sensor de 13 MP                     |
| Privacidade | Botão para desligar a câmara e o microfone, tampa de câmara integrada | Seletor deslizante de três posições |
| Rede        | Wi-Fi de banda dupla e Bluetooth 5.1                                  | Wi-Fi e Bluetooth LE                |
| Android     | 10                                                                    | 10                                  |
| Lançamento  | 2021                                                                  | 2019                                |

<a id="setup-and-use"></a>

## Configuração e utilização

<span lang="en">Everything below was measured on the [Portal 10" (2nd gen)](/pt-pt/hardware/panels/meta/portal-10-gen2/) and is expected to apply here, because this model runs the same Meta software on the same Android 10 platform.</span> O comportamento descrito ainda não foi verificado neste modelo. Leia cada secção dessa página:

- [Antes de comprar](/pt-pt/hardware/panels/meta/portal-10-gen2/#before-you-buy), sobre a necessidade de manter a sessão da conta Meta iniciada e de reativar o ADB após reiniciar.
- [Ativar o ADB](/pt-pt/hardware/panels/meta/portal-10-gen2/#enabling-adb) e [instalar o Panel Assistant](/pt-pt/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
- [O que funciona](/pt-pt/hardware/panels/meta/portal-10-gen2/#what-works) e [limitações atuais](/pt-pt/hardware/panels/meta/portal-10-gen2/#current-limitations).
- [Atualizações](/pt-pt/hardware/panels/meta/portal-10-gen2/#updates), [privacidade](/pt-pt/hardware/panels/meta/portal-10-gen2/#privacy) e [reposição de fábrica](/pt-pt/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset).

No primeiro arranque, a aplicação do painel escolhe o perfil com base nos dados comunicados pelo Portal. Consulte [como a aplicação do painel reconhece um Portal](/pt-pt/hardware/panels/meta/#how-to-tell-which-model-you-have). O nome de código do dispositivo que este modelo comunica é a informação mais útil que um proprietário pode [enviar](https://github.com/panel-assistant/android/issues).

## Firmware

A investigação da comunidade indica o Portal+ (2.ª geração) com o nome de código `cipher`, firmware `4051355900018050` e kernel `4.9.227-perf+` como alvo testado para a CVE-2026-43499. Consulte a [nota sobre segurança e configuração da família](/pt-pt/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) para conhecer os possíveis benefícios, os limites e a fonte. O Panel Assistant ainda não testou este exploit de forma independente.

Consulte o [catálogo de firmware do Portal+ (2.ª geração)](/pt-pt/hardware/firmware/builds/meta-portal-plus-gen2/) para ver as compilações indexadas, os URLs de transferência originais da Meta e as cópias no Internet Archive.

<a id="sources"></a>

## Fontes

- [Análise da Reviewed](https://www.reviewed.com/smarthome/content/facebook-portal-plus-review) e [análise da Stuff](https://www.stuff.tv/review/facebook-portal-review-brilliant-at-the-basics), sobre o ecrã, a câmara, os controlos de privacidade e as comunicações sem fios.
- [Meta for Developers — Configuração do Portal para aplicações Android](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/), sobre a versão do Android e o procedimento ADB.
