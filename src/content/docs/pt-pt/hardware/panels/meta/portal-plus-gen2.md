---
title: Meta Portal+ (2.ª geração)
description: Características e ligações de configuração do Meta Portal+ (2.ª geração), o Portal de 14 pol. de 2021, ainda por testar com o Panel Assistant.
vendor: Meta
model: Portal+ (2.ª geração)
soc: Não divulgado
android: '10'
screen: 14 pol., 2160 × 1440
support: Por testar
root: Sem acesso root; espera-se que a opção ADB da Meta seja suficiente
webview_ships_with: 'Por verificar neste modelo'
webview_can_reach: 'Por verificar — o firmware só aceita o WebView da Meta, pelo que só a Meta pode atualizar a versão. Esta conclusão baseia-se na análise do firmware e ainda não foi confirmada num dispositivo'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal+ (2.ª geração)
  order: 3
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

**Por testar com o Panel Assistant.**

Siga os passos para o [Portal 10" (2.ª geração)](/pt-pt/hardware/panels/meta/portal-10-gen2/), já testado. Espera-se que também se apliquem a este modelo, pois ambos usam o mesmo software da Meta em Android 10.

<a id="setup-and-use"></a>

## Configuração e utilização

1. Leia [Antes de comprar](/pt-pt/hardware/panels/meta/portal-10-gen2/#before-you-buy). É necessário manter a sessão da conta Meta iniciada e, por predefinição, perde-se o acesso ao ADB ao reiniciar.
2. [Ative o ADB](/pt-pt/hardware/panels/meta/portal-10-gen2/#enabling-adb).
3. [Instale o Panel Assistant](/pt-pt/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
4. Opcional, com o perfil da família Meta Portal: em **Configurar**, nas definições avançadas de **Sistema**, ative **Manter o ADB por USB ativo**. Após reiniciar, esta opção pode reativar a depuração por USB, mas não a depuração pela rede.
5. [Envie-nos o nome de código do dispositivo](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md) indicado pelo seu Portal. Ainda não vimos o nome de código deste modelo em primeira mão.

A aplicação [escolhe o perfil](/pt-pt/hardware/panels/meta/#how-to-tell-which-model-you-have) automaticamente. Se o seu Portal+ indicar `cipher` ou `omni`, a aplicação usa o perfil da família Meta Portal. Nos restantes casos, usa o perfil Genérico.

A investigação da comunidade indica `cipher` para este modelo. Nas versões anteriores à 1.1.0-rc2, o Panel Assistant não desativa a verificação de aplicações da Meta em `cipher`, pelo que as atualizações da aplicação podem ser recusadas.

Como último recurso, espera-se que a [reposição de fábrica](/pt-pt/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset) do modelo de 10 pol. também funcione neste modelo. Apaga tudo e, para voltar a configurar o dispositivo, é necessário iniciar sessão na conta Meta.

## Hardware

|             | Portal+ (2.ª geração)                                                 |
| ----------- | --------------------------------------------------------------------- |
| Ecrã        | 14 pol., 2160×1440, horizontal, suporte inclinável                    |
| SoC         | Não divulgado                                                         |
| Câmara      | 12 MP, campo de visão de 131°                                         |
| Áudio       | Quatro microfones, dois altifalantes e um subwoofer                   |
| Privacidade | Botão para desligar a câmara e o microfone, tampa de câmara integrada |
| Rede        | Wi-Fi de banda dupla, Bluetooth 5.1                                   |

Para comparar, consulte as [especificações do modelo de 10 pol.](/pt-pt/hardware/panels/meta/portal-10-gen2/#specifications). O modelo com ecrã rotativo de 15,6 pol. é o [Portal+ (1.ª geração)](/pt-pt/hardware/panels/meta/portal-gen1/).

## Firmware

O [catálogo de firmware](/pt-pt/hardware/firmware/builds/meta-portal-plus-gen2/) apresenta as compilações e as ligações de transferência.

A investigação da comunidade indica o firmware `4051355900018050`, com o kernel `4.9.227-perf+`, como alvo testado para a CVE-2026-43499. O Panel Assistant não depende desta vulnerabilidade e não a testámos. Consulte [as limitações e a fonte](/pt-pt/hardware/panels/meta/#cve-2026-43499-and-community-provisioning).

<a id="sources"></a>

## Fontes

- [Reviewed](https://www.reviewed.com/smarthome/content/facebook-portal-plus-review) e [Stuff](https://www.stuff.tv/review/facebook-portal-review-brilliant-at-the-basics): ecrã, câmara, controlos de privacidade e comunicações sem fios.
- [Meta for Developers: Configuração do Portal para aplicações Android](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/): versão do Android e procedimento ADB.
