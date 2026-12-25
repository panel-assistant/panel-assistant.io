---
title: Meta Portal (1.ª geração) e Portal+ (1.ª geração)
description: O Facebook Portal e o Portal+ de 2018 com Android 9, as diferenças entre ambos e como experimentar o Panel Assistant.
vendor: Meta
model: Portal (1.ª geração), Portal+ (1.ª geração)
soc: Qualcomm Snapdragon 835 (MSM8998)
android: '9'
screen: 10,1 polegadas, 1280 × 800; Portal+ 15,6 polegadas, 1920 × 1080
support: Não testado
root: Sem acesso root documentado; a Meta documenta um interruptor ADB e a instalação não foi testada
webview_ships_with: 'Não determinado para este modelo'
webview_can_reach: 'Apenas o do fabricante: o firmware só aceita o WebView da Meta. Esta informação foi obtida por análise do firmware e ainda não foi confirmada numa unidade física. Não se sabe qual é a versão mais recente que a Meta disponibiliza para este modelo'
released: '2018'
sold_as_note: 'Ecrã horizontal de 10,1 polegadas, 1280×800; dois altifalantes de gama completa'
covers:
  - name: 'Portal+ (1st gen)'
    note: 'Ecrã de 15,6 polegadas, 1920×1080, que roda entre horizontal e vertical; dois tweeters e um woofer de 4 polegadas'
evidence: [documented]
sidebar:
  label: Portal (1.ª geração)
  order: 5
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**Não testado.** Ainda ninguém executou o Panel Assistant num Portal ou Portal+ de 1.ª geração (2018). A instalação e os controlos de hardware ainda precisam de testes.

<a id="if-you-want-to-try-one"></a>

## Se quiser experimentar um destes modelos

1. Antes de comprar, verifique o [ano de lançamento e o ecrã](/pt-pt/hardware/panels/meta/#models-and-support). O modelo de 10 polegadas (2.ª geração) tem um ecrã do mesmo tamanho, mas distingue-se pela etiqueta **WD50JM** e pelo interruptor deslizante de privacidade com três posições.
2. Leia a secção [antes de comprar](/pt-pt/hardware/panels/meta/portal-10-gen2/#before-you-buy) sobre a conta Meta e o ADB após reiniciar, bem como os passos para a [reposição de fábrica](/pt-pt/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset). Estas indicações referem-se ao modelo de 10 polegadas (2.ª geração), que tem hardware diferente, pelo que deve verificar cada uma no seu dispositivo.
3. Para permitir que o computador instale a aplicação, ative **Definições › Depuração › ADB ativado**. A Meta documenta esta opção para ambos os modelos. Siga os [passos para ativar o ADB](/pt-pt/hardware/panels/meta/portal-10-gen2/#enabling-adb), verificados numa unidade de 2.ª geração.
4. Experimente a [instalação por USB](/pt-pt/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant), ainda não testada nestes modelos.
5. [Envie um relatório de hardware](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md) com o nome de código do dispositivo e a versão do Android indicados no diagnóstico da aplicação do painel.

<a id="how-the-two-differ"></a>

## Diferenças entre os dois

|              | Portal (1.ª geração)                                                     | Portal+ (1.ª geração)                                       |
| ------------ | ------------------------------------------------------------------------ | ----------------------------------------------------------- |
| Ecrã         | 10,1 polegadas, 1280×800, horizontal                                     | 15,6 polegadas, 1920×1080, roda entre horizontal e vertical |
| Altifalantes | Dois altifalantes de gama completa, 10 W                                 | Dois tweeters e um woofer de 4 polegadas                    |
| Câmara       | 12 MP, campo de visão de 140°                                            | Igual                                                       |
| Microfones   | Quatro                                                                   | Igual                                                       |
| Privacidade  | Botão que desliga a câmara e os microfones; tampa de objetiva de encaixe | Igual                                                       |
| Rádios       | Wi-Fi e Bluetooth                                                        | Igual                                                       |
| Processador  | Qualcomm Snapdragon 835 (MSM8998)                                        | Igual                                                       |

O Portal+ tem uma base fixa, pelo que é adequado para uma secretária ou prateleira, mas não para montagem na parede.

<a id="what-to-expect"></a>

## O que esperar

- **Android.** Ambos os modelos executam o Android 9, acima da versão mínima de 8.0 exigida pelo Panel Assistant.
- **Sensores.** Segundo os proprietários, há um sensor de luz ambiente, mas não há sensor de movimento, pelo que não deve contar com a reativação por movimento.
- **Perfis.** O Panel Assistant 1.1 tem um perfil para cada modelo, ainda por confirmar numa unidade física. Os proprietários relatam que ambos os modelos se identificam como `aloha`, pelo que a aplicação do painel também verifica o nome do hardware:

| O que o Android indica                     | Perfil                |
| ------------------------------------------ | --------------------- |
| Hardware `ohana`                           | Portal (1.ª geração)  |
| Dispositivo e hardware `aloha`             | Portal+ (1.ª geração) |
| Nenhum dos dois, num Portal de 1.ª geração | Família Meta Portal   |

## Firmware

Compilações e transferências para cada modelo:

- [Portal (1.ª geração)](/pt-pt/hardware/firmware/builds/meta-portal-10-gen1/)
- [Portal+ (1.ª geração)](/pt-pt/hardware/firmware/builds/meta-portal-plus-gen1/)

A comunidade relata ter testado uma técnica de exploração da vulnerabilidade CVE-2026-43499 em ambos os modelos com o firmware `1041515800015050`. O Panel Assistant não precisa dessa técnica, não a utiliza nem a testou. Consulte [as compilações, os riscos e a fonte](/pt-pt/hardware/panels/meta/#cve-2026-43499-and-community-provisioning).

<a id="sources"></a>

## Fontes

- [TechCrunch, outubro de 2018](https://techcrunch.com/2018/10/08/facebook-portal/)
- [Análise da GearBrain](https://www.gearbrain.com/facebook-portal-smart-display-review-2627815886.html)
- [Meta: configuração do Portal para aplicações Android](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)
