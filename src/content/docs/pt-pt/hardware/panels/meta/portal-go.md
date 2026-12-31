---
title: Meta Portal Go
description: O que esperar ao usar o Panel Assistant no Meta Portal Go, o Portal de 2021 com bateria e ecrã de 10,1 pol. Ainda por testar.
vendor: Meta
model: Portal Go
soc: Não divulgado
android: '10'
screen: 10,1 pol., 1280 × 800
support: Por testar
root: Sem acesso root; espera-se que a opção ADB da Meta seja suficiente
webview_ships_with: 'Por verificar neste modelo'
webview_can_reach: 'Por verificar — o firmware só aceita o WebView da Meta, pelo que só a Meta pode atualizar a versão. Esta informação foi obtida a partir do firmware e ainda não foi confirmada num dispositivo'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal Go
  order: 4
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

**Por testar:** o Panel Assistant ainda não foi executado num Portal Go. As ligações abaixo levam às instruções para o [Portal 10" (2.ª geração)](/pt-pt/hardware/panels/meta/portal-10-gen2/), o modelo que testámos. A maioria deverá aplicar-se também a este modelo, pois ambos usam o mesmo software da Meta no Android 10.

Há dois aspetos que podem ser diferentes no Portal Go:

- **Nas versões anteriores à 1.1.0-rc2, as atualizações da aplicação podem ser recusadas.** Essas versões não desativam a verificação de aplicações da Meta, a proteção de ecrã nem a barra de deslizar para cima nos dispositivos com o nome de código `terry`. A investigação da comunidade atribui este nome de código ao modelo.
- **A reposição de fábrica pode não funcionar.** O primeiro passo é desligar o dispositivo da corrente e este modelo tem bateria. A reposição apaga tudo e, para voltar a configurar o dispositivo, é preciso iniciar sessão na Meta.

<a id="setup"></a>

## Configuração

1. Leia [Antes de comprar](/pt-pt/hardware/panels/meta/portal-10-gen2/#before-you-buy). Mantenha a sessão iniciada na conta Meta. Caso contrário, poderá não conseguir voltar a ativar o ADB.
2. [Ative o ADB](/pt-pt/hardware/panels/meta/portal-10-gen2/#enabling-adb) para que o computador possa instalar a aplicação através de um cabo de dados USB-C. A porta USB-C fica atrás de uma tampa de borracha.
3. [Instale o Panel Assistant](/pt-pt/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
4. Opcional: ative **Manter o ADB por USB ativo** nas definições avançadas de **Sistema** da página **Configurar** do painel. Após um reinício, esta opção pode reativar a depuração por USB, mas não a depuração pela rede.

Consulte também [o que funciona](/pt-pt/hardware/panels/meta/portal-10-gen2/#what-works), as [limitações atuais](/pt-pt/hardware/panels/meta/portal-10-gen2/#current-limitations), as [atualizações](/pt-pt/hardware/panels/meta/portal-10-gen2/#updates), a [privacidade](/pt-pt/hardware/panels/meta/portal-10-gen2/#privacy) e a [reposição de fábrica](/pt-pt/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset).

<a id="camera-voice-and-battery"></a>

## Câmara, voz e bateria

Nada disto foi verificado num Portal Go.

- **Câmara e assistente de voz:** ambos estão inicialmente desativados. Pode ativá-los em **Configurar** se o Android indicar que há uma câmara e um microfone.
- **Bateria:** o Home Assistant deverá receber sensores de nível, estado de carregamento, temperatura e estado de saúde da bateria, bem como um sensor binário **Ligado à alimentação externa**. Para isso, são necessários o Panel Assistant 1.1 e um painel que indique `terry`.

Se tiver um Portal Go, [envie-nos](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md) o [nome de código que o dispositivo indica](/pt-pt/hardware/panels/meta/#how-to-tell-which-model-you-have).

## Hardware

|             | Portal Go                                                       |
| ----------- | --------------------------------------------------------------- |
| Ecrã        | 10,1 pol., 1280×800                                             |
| SoC         | Não divulgado                                                   |
| Câmara      | Ultra grande angular de 12 MP                                   |
| Áudio       | Quatro microfones, dois altifalantes e um altifalante de graves |
| Alimentação | Bateria de 44 Wh e base de carregamento                         |
| Android     | 10                                                              |
| Lançamento  | 2021                                                            |

## Firmware

[Compilações e transferências do Portal Go](/pt-pt/hardware/firmware/builds/meta-portal-go/).

A investigação da comunidade indica `terry`, com firmware `5051355900018050` e kernel `4.9.227-perf+`, como alvo testado para a CVE-2026-43499. O Panel Assistant não precisa de explorar esta vulnerabilidade, não a explora e não a testou. Consulte a [nota de segurança](/pt-pt/hardware/panels/meta/#cve-2026-43499-and-community-provisioning).

<a id="sources"></a>

## Fontes

- [Tech Advisor](https://www.techadvisor.com/article/744754/portal-go-everything-you-need-to-know-about-the-portable-portal.html) e [especificações técnicas da Meta](https://www.meta.com/gb/portal/products/portal-go/tech-specs/): ecrã, câmara, áudio e bateria.
- [Meta for Developers](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/): versão do Android, ADB e porta USB-C.
