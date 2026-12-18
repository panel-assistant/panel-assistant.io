---
title: Meta Portal (1.ª geração) e Portal+ (1.ª geração)
description: Dados de hardware do Facebook Portal e Portal+ de 2018, os Portals de primeira geração na plataforma Android 9 da Meta, as diferenças entre ambos e o que se sabe sobre executar o Panel Assistant nestes modelos.
vendor: Meta
model: Portal (1.ª geração), Portal+ (1.ª geração)
soc: Não divulgado
android: '9'
screen: 10,1 polegadas, 1280 × 800; Portal+ 15,6 polegadas, 1920 × 1080
support: Não testado
root: Sem acesso root documentado; a Meta documenta um interruptor ADB e a instalação não foi testada
webview_ships_with: 'Não determinado para este modelo'
webview_can_reach: 'Não determinado — a restrição de origem a fornecedores Meta foi verificada no Portal de 10 polegadas (2.ª geração), não neste modelo'
released: '2018'
sold_as_note: 'Ecrã horizontal de 10,1 polegadas, 1280×800; dois altifalantes de gama completa'
covers:
  - name: 'Portal+ (1.ª geração)'
    note: 'Ecrã de 15,6 polegadas, 1920×1080, que roda entre horizontal e vertical; dois tweeters e um woofer de 4 polegadas'
evidence: [documented]
sidebar:
  label: Portal (1.ª geração)
  order: 5
sourceCommit: 0e4a4f53bbbf411d2d2bf33d4075cdfe59fa633e
---

:::note
**Não testado.** Ainda não foi executado o Panel Assistant em nenhum Portal de 1.ª geração. Os proprietários relatam que ambos os modelos se identificam como `aloha`, a plataforma Android 9 da Meta. No Panel Assistant 1.1, cada modelo tem um perfil próprio, ainda por confirmar numa unidade física. A aplicação escolhe o perfil do Portal (1.ª geração) quando o Android indica `ohana` como hardware e o do Portal+ (1.ª geração) quando indica `aloha` como dispositivo e hardware. Um Portal de 1.ª geração que não corresponda a nenhum dos dois recebe o perfil da família Meta Portal. A instalação e os controlos de hardware ainda precisam de testes nestes modelos. O [Portal de 10 polegadas (2.ª geração)](/pt-pt/hardware/panels/meta/portal-10-gen2/) usa uma plataforma diferente.
:::

O Facebook anunciou o Portal e o Portal+ em conjunto em outubro de 2018, como os seus primeiros ecrãs inteligentes para videochamadas. Foram colocados à venda nos Estados Unidos em novembro por $199 e $349. Partilham câmara, microfones e controlos de privacidade e executam o mesmo software Meta baseado no Android. Diferem no ecrã e no som. Os vendedores anunciam muitas vezes todas as gerações simplesmente como «Portal», pelo que deve verificar o ano de lançamento e o ecrã antes de comprar.

<span id="how-the-two-differ"></span>

## Diferenças entre os dois

|                     | Portal (1.ª geração)                                                      | Portal+ (1.ª geração)                                               |
| ------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| Ecrã                | 10,1 polegadas, 1280×800, horizontal                                      | 15,6 polegadas, 1920×1080 (1080p), roda entre horizontal e vertical |
| Altifalantes        | Dois altifalantes de gama completa, 10 W                                  | Dois tweeters e um woofer de 4 polegadas                            |
| Câmara              | 12 MP, campo de visão de 140°, enquadramento e zoom automáticos           | Igual                                                               |
| Microfones          | Quatro                                                                    | Igual                                                               |
| Privacidade         | Botão que desliga a câmara e os microfones e tampa de objetiva de encaixe | Igual                                                               |
| Rádios              | Wi-Fi e Bluetooth                                                         | Igual                                                               |
| Android             | 9                                                                         | 9                                                                   |
| Processador         | Não divulgado                                                             | Não divulgado                                                       |
| Preço de lançamento | $199                                                                      | $349                                                                |

<span id="what-this-means-for-a-panel"></span>

## O que isto significa para um painel

- **ADB.** A documentação de programadores da Meta inclui os modelos de 1.ª geração juntamente com os posteriores para o interruptor <span lang="en">**Settings › Debug › ADB Enabled**</span> (Definições › Depuração › ADB ativado). O interruptor está documentado para estes modelos, mas a instalação da aplicação do painel continua sem testes. Consulte [ativar ADB](/pt-pt/hardware/panels/meta/portal-10-gen2/#enabling-adb) para os passos medidos numa unidade de 2.ª geração.
- **Android 9** está acima do mínimo Android 8.0 do Panel Assistant.
- **Sensores.** Os proprietários relatam um sensor de luz ambiente e nenhum sensor de movimento, pelo que não se espera reativação por movimento como a que o software Meta faz na 2.ª geração.
- **O suporte do Portal+.** O ecrã do Portal+ roda numa base fixa, o que o torna um dispositivo de secretária ou prateleira, em vez de parede.
- **A conta Meta, o ADB após reiniciar e a reposição de fábrica.** As observações em [antes de comprar](/pt-pt/hardware/panels/meta/portal-10-gen2/#before-you-buy) são do modelo de 10 polegadas (2.ª geração). Verifique esses comportamentos separadamente numa unidade de 1.ª geração.

Se tem um destes dispositivos, o nome de código e a versão Android que indica no diagnóstico da aplicação do painel são os dados mais úteis a [enviar](https://github.com/panel-assistant/android/issues).

## Firmware

A investigação da comunidade indica ambos os modelos de 1.ª geração em `aloha`, firmware `1041515800015050`, kernel `4.4.153+`, como alvos testados para CVE-2026-43499. Consulte [a nota de segurança e preparação da família](/pt-pt/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) para possíveis benefícios, limitações e a fonte; o Panel Assistant não testou esta exploração de forma independente.

Cada modelo tem um catálogo de firmware com compilações indexadas, URLs de transferência originais da Meta e cópias no Internet Archive:

- [Firmware do Portal (1.ª geração)](/pt-pt/hardware/firmware/builds/meta-portal-10-gen1/).
- [Firmware do Portal+ (1.ª geração)](/pt-pt/hardware/firmware/builds/meta-portal-plus-gen1/).

<span id="sources"></span>

## Fontes

- [TechCrunch, outubro de 2018](https://techcrunch.com/2018/10/08/facebook-portal/): lançamento, preços, câmara, microfones, ecrã rotativo e woofer do Portal+, botão e tampa de privacidade e base Android.
- [Análise GearBrain](https://www.gearbrain.com/facebook-portal-smart-display-review-2627815886.html): tamanhos e resoluções dos ecrãs, câmara, altifalantes e Bluetooth.
- [Meta for Developers: configuração do Portal para aplicações Android](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/): procedimento ADB e nível Android de cada modelo.
