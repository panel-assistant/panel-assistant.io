---
title: Sonoff NSPanel Pro Gen2 86
description: Características do Sonoff NSPanel Pro Gen2 86, o NSPanel Pro de dois relés com a mesma plataforma Rockchip e a mesma série de versões de firmware que o 86P.
vendor: Sonoff
model: NSPanel Pro Gen2 86
soc: Rockchip RK3326-S
android: '11'
screen: 3,95 pol., 480 × 480
support: Owner report only
root: Sim, compilação userdebug com su (relato de um proprietário)
webview_ships_with: '131.0.6778.200 em duas unidades de um proprietário. Não se confirmou se era a versão de fábrica.'
webview_can_reach: 'Não estabelecido para este modelo'
evidence: [firmware, documented, platform]
ownerReports:
  - schemaVersion: 1
    id: android-227-two-relay-units
    source: https://github.com/panel-assistant/android/issues/227
    observed: '2026-11-30'
    model:
      manufacturer: Sonoff
      name: NSPanel Pro Gen2 86 (dois relés)
    firmware:
      build: ns_relay_4.6.0 e ns_relay_4.7.0 (duas unidades), produto PX30_Android11, userdebug
      android: '11'
    software:
      appVersion: 1.0.6
      appBuild: '2841'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: built-in
      id: nspanel-pro-gen2
      revision: 1.0.1
    results:
      - behavior: dashboard
        outcome: untested
        notes: O relato descreve o hardware e a proximidade, sem informação sobre o painel de controlo.
      - behavior: proximity
        outcome: fails
        notes: Funcionava como sensor binário do Android com o perfil do NSPanel Pro de primeira geração. Depois de a versão 1.0.6 mudar ambas as unidades para o perfil Gen2, a calibração guardada deixou de se aplicar e não foi possível concluir a configuração guiada. O valor bruto em /sys/class/st_psensor/psensor_value varia com a distância.
    limitations:
      - A aplicação de painel da Sonoff removia o serviço de acessibilidade do Panel Assistant ao iniciar. Por isso, o proprietário mantém a aplicação da Sonoff desativada.
sidebar:
  label: NSPanel Pro Gen2 86
  order: 3
---

:::note
**A Sonoff vende-o como um novo produto, assente na mesma plataforma.** O Gen2 86 é o modelo de dois relés da [gama NSPanel Pro](/pt-pt/hardware/panels/sonoff/). Usa a mesma série de versões de firmware que o [86P](/pt-pt/hardware/panels/sonoff/nspanel-pro-86p/), mas corre Android 11 em vez de 8.1. Desde a versão 1.0.5 da aplicação do painel, tem um perfil NSPanel Pro Gen2 próprio, que reconhece o nome de produto `PX30_Android11` e comanda os dois relés. Agradecemos a fxsml, que tem o Panel Assistant 1.0.6 instalado em duas unidades Gen2 e comunicou os resultados abaixo. Se o seu Gen2 se comportar de outra forma, pode ajudar com um [relato de erro ou relatório de suporte](https://github.com/panel-assistant/android/issues/new/choose).
:::

A Sonoff comercializa o NSPanel Pro Gen2 86 como um novo painel para caixas de parede europeias de 86 mm, em preto (NSPanel86PB-Relay) e em branco (NSPanel86PW-Relay). Em relação ao 86P, mudam alguns componentes da mesma plataforma: dois relés, um rádio Zigbee mais recente e a variante RK3326-S do chip Rockchip. Comece pela [página da família](/pt-pt/hardware/panels/sonoff/), que reúne a informação comum sobre acesso root, atualizações do WebView e o gateway Zigbee. Se encontrar diferenças no Gen2, vale a pena comunicá-las.

<a id="also-sold-as"></a>

## Acesso inicial à depuração

O firmware internacional examinado (da versão `4.8.0` à `4.9.6`) segue o mesmo procedimento do eWeLink para ativar o modo de programador que os [86P e 120P originais com firmware 4.x](/pt-pt/hardware/panels/sonoff/#gaining-adb-and-root-access). Ao ativar o modo de programador, ficam ativos o **ADB pela rede na porta TCP 5555** e a depuração por USB. A definição fica guardada em `vendor_storage` da Rockchip e volta a ser aplicada em cada reinício.

A verificação em dispositivos reais continua a basear-se em relatos de proprietários nas versões `4.6.0` e `4.7.0`. O comportamento da versão `4.8.0` à `4.9.6` foi verificado por análise do firmware, sem testes de bancada. Se o painel bloquear, consulte [Recuperar um painel bloqueado](/pt-pt/hardware/guides/rescue-a-stuck-panel/).

## Também vendido como

NSPanel Pro Gen2, NSPanel86PB-Relay, NSPanel86PW-Relay, NSPanel Pro Gen2 dual-channel relay smart home control panel, 86 type.

|               |                                                                                                                                                     |
| ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC           | Rockchip **RK3326-S**, 4× Cortex-A35 até 1,5 GHz e Mali-G31 (segundo a Sonoff)                                                                      |
| Ecrã          | **Quadrado de 480×480**, 3,95 pol. (segundo a Sonoff)                                                                                               |
| RAM           | 2 GB (segundo a Sonoff)                                                                                                                             |
| Armazenamento | eMMC de 32 GB (segundo a Sonoff)                                                                                                                    |
| Android       | **11** (API 30), compilação `userdebug` com `su`, SELinux em modo permissivo (relato de um proprietário)                                            |
| Relés         | **Dois**, 5 A por canal e 10 A de carga resistiva total (segundo a Sonoff). Comandados pelo perfil Gen2 desde a versão 1.0.5 da aplicação do painel |
| Comunicações  | **Zigbee 3.0** (Silicon Labs EFR32**MG24**, enquanto o 86P usa um MG21), Wi-Fi de banda dupla e Bluetooth LE                                        |
| Sensores      | Sensores de luz e de proximidade, altifalante e microfone (segundo a Sonoff)                                                                        |
| Fonte         | [Página do produto Sonoff](https://sonoff.tech/products/sonoff-nspanel-pro-gen2-dual-channel-relay-smart-home-control-panel-86-type)                |

<a id="reported-by-an-owner"></a>

## Relato de um proprietário

No [android #227](https://github.com/panel-assistant/android/issues/227), fxsml descreveu duas unidades Gen2 86 com relés, uma com firmware `ns_relay_4.6.0` e outra com `ns_relay_4.7.0`. As observações coincidem nas duas unidades e diferem em vários pontos do [NSPanel Pro original](/pt-pt/hardware/panels/sonoff/).

|                      | Gen2 86 (ambas as unidades)                                                                                     |
| -------------------- | --------------------------------------------------------------------------------------------------------------- |
| Firmware             | `ns_relay_4.6.0` e `ns_relay_4.7.0`                                                                             |
| Android              | 11 (API 30), `userdebug`, `su` disponível e SELinux em modo permissivo                                          |
| Produto              | `PX30_Android11`                                                                                                |
| Luz e proximidade    | `2-0048` com `ls_stk3acx` e `ps_stk3acx` (Sensortek), enquanto os painéis originais usam `2-0046` com `stk3a5x` |
| Toque                | `1-002e` com `chsc_cap_touch`                                                                                   |
| Sinal de proximidade | O sensor do Android devolve 0 ou 1. O valor bruto em `/sys/class/st_psensor/psensor_value` varia num intervalo  |
| WebView do sistema   | 131.0.6778.200 instalado. Não se determinou se era a versão de fábrica ou se tinha sido atualizado              |

O valor de referência do sensor de proximidade difere entre as duas unidades, tal como nos painéis originais. O que interessa é a variação em relação ao valor em repouso. Na unidade com firmware 4.7.0, o valor bruto foi cerca de 5 780 sem ninguém à frente, cerca de 7 950 com uma pessoa à distância de utilização e 28 000 a 36 000 com uma mão a cerca de 10 cm do sensor.

Na versão 1.0.6, não foi possível concluir a configuração guiada de proximidade em nenhuma das duas unidades após a passagem do perfil NSPanel Pro de primeira geração para o Gen2. A aplicação do painel 1.0.7 inclui a revisão 1.0.2 do perfil Gen2, que declara o microfone e os sensores de luz e de proximidade. A aplicação também pode reaproveitar uma calibração de proximidade compatível, guardada para o mesmo sensor no perfil anterior. O relato sobre as duas unidades é anterior a estas alterações.

<a id="what-carries-over-from-the-86p"></a>

## O que se mantém do 86P

A Sonoff usa a mesma série de versões de firmware para o Gen2 e os painéis originais. A versão 4.7.0 abrange ambos. Antes da versão 1.0.5 da aplicação do painel, o perfil NSPanel Pro era selecionado pelo nome de placa RK3326. A instalação, o painel de controlo, o controlo do ecrã e as funções comuns do NSPanel Pro funcionavam como no 86P, comportamento que um proprietário confirmou num Gen2. Desde a versão 1.0.5, o Gen2 tem um perfil próprio que acrescenta o controlo dos relés. A versão do Android, o chip dos sensores e o controlador tátil diferem dos do 86P, conforme indicado acima.
