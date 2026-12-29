---
title: Sonoff NSPanel Pro Gen2 86
description: Características do Sonoff NSPanel Pro Gen2 86, o NSPanel Pro de dois relés com a mesma plataforma Rockchip e a mesma série de versões de firmware que o 86P.
vendor: Sonoff
model: NSPanel Pro Gen2 86
soc: Rockchip RK3326-S
android: '11'
screen: 3,95 pol., 480 × 480
support: Apenas relato de um proprietário
root: Sim, compilação userdebug com su (relato de um proprietário)
webview_ships_with: '131.0.6778.200 no firmware 4.10.0 (relato de um proprietário)'
webview_can_reach: '155.0.8059.39 com adb install (relato de um proprietário)'
evidence: [firmware, documented, platform]
ownerReports:
  - schemaVersion: 1
    id: android-227-two-relay-units
    source: https://github.com/panel-assistant/android/issues/227
    observed: '2026-11-30'
    model:
      manufacturer: Sonoff
      name: NSPanel Pro Gen2 86 (dual relay)
    firmware:
      build: ns_relay_4.6.0 and ns_relay_4.7.0 (two units), product PX30_Android11, userdebug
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
sourceCommit: 66b4ebf9ce957be3eed6b683657d90175f0bbaff
---

<a id="initial-debugging-access"></a>

## Acesso inicial à depuração

1. Ative o **modo de programador do eWeLink** na aplicação eWeLink do telemóvel, não no painel. Siga os [passos para o firmware 1.3.2 e versões posteriores](/pt-pt/hardware/panels/sonoff/#gaining-adb-and-root-access), pois a localização da porta USB do Gen2 não está documentada.
2. Ficam ativos o **ADB pela rede na porta TCP 5555** e a depuração por USB. Ambos voltam a ficar ativos após cada reinício.
3. [Instale pela rede](/pt-pt/install/installing-ha-paneld/#over-the-network).

Este procedimento de depuração foi confirmado por análise do firmware internacional da versão `4.8.0` à `4.9.6`, sem testes num painel. As verificações deste procedimento em painéis reais baseiam-se apenas em relatos de proprietários com as versões `4.6.0` e `4.7.0`. Se o painel bloquear, consulte [Recuperar um painel bloqueado](/pt-pt/hardware/guides/rescue-a-stuck-panel/).

<a id="what-works"></a>

## O que funciona

- **Instalação:** um proprietário relatou que, antes da versão 1.0.5 da aplicação do painel, a instalação decorreu sem problemas e a aplicação funcionou. Há também um proprietário com a versão 1.0.6 instalada em dois painéis.
- **Relés:** a aplicação do painel do Panel Assistant, na versão 1.0.5 ou posterior, reconhece o Gen2 e comanda ambos os relés. Aparecem como `switch.<panel>_relay_1` e `_relay_2`.
- **Zigbee:** a aplicação do painel não permite controlar o Zigbee no Gen2. Perde a opção do 86P de [ativar o router Zigbee](/pt-pt/hardware/panels/sonoff/#zigbee-gateway), que alarga o alcance de uma rede Zigbee.
- **Proximidade (ativação do ecrã ao aproximar-se):** use a versão 1.0.7 ou posterior da aplicação do painel e execute a [configuração guiada](/pt-pt/manage/adaptive-proximity/#guided-setup). Essa versão acrescenta os sensores de luz e de proximidade ao perfil Gen2 e pode reutilizar uma calibração compatível guardada anteriormente.
- **Proximidade na versão 1.0.6:** um proprietário não conseguiu concluir a configuração em dois painéis após a passagem do perfil de primeira geração para o Gen2. Nenhum dos relatos de proprietários aqui apresentados abrange a versão 1.0.7.

Se o seu Gen2 se comportar de outra forma, envie um [relato de erro ou relatório de suporte](https://github.com/panel-assistant/android/issues/new/choose).

<a id="specifications"></a>

## Especificações

Vendido para caixas de parede europeias de 86 mm como NSPanel Pro Gen2, em preto (NSPanel86PB-Relay) e em branco (NSPanel86PW-Relay). O modelo anterior, o 86P, corre Android 8.1.

|               |                                                                                                                                                                |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC           | Rockchip **RK3326-S**, 4× Cortex-A35 até 1,5 GHz e Mali-G31 (segundo a Sonoff)                                                                                 |
| Ecrã          | **Quadrado de 480×480**, 3,95 pol. (segundo a Sonoff)                                                                                                          |
| RAM           | 2 GB (segundo a Sonoff)                                                                                                                                        |
| Armazenamento | eMMC de 32 GB (segundo a Sonoff)                                                                                                                               |
| Android       | **11** (API 30), compilação `userdebug` com `su`, SELinux em modo permissivo (relato de um proprietário)                                                       |
| Relés         | **Dois**, 5 A por canal e 10 A de carga resistiva total (segundo a Sonoff)                                                                                     |
| Comunicações  | **Zigbee 3.0** (Silicon Labs EFR32**MG24**, enquanto o [86P](/pt-pt/hardware/panels/sonoff/nspanel-pro-86p/) usa um MG21), Wi-Fi de banda dupla e Bluetooth LE |
| Áudio         | **Microfone** e **altifalante** (segundo a Sonoff). O microfone passou no teste de voz nas duas unidades de um proprietário                                    |
| Sensores      | Luz e proximidade (segundo a Sonoff)                                                                                                                           |
| Fonte         | [Página do produto Sonoff](https://sonoff.tech/products/sonoff-nspanel-pro-gen2-dual-channel-relay-smart-home-control-panel-86-type)                           |

<a id="reported-by-an-owner"></a>

## Relato de um proprietário

No [android #227](https://github.com/panel-assistant/android/issues/227), fxsml comunicou os seguintes dados de duas unidades.

|                                                              | Gen2 86 (ambas as unidades)                                                                                    |
| ------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------- |
| Firmware                                                     | `ns_relay_4.6.0` numa unidade e `ns_relay_4.7.0` na outra                                                      |
| Produto                                                      | `PX30_Android11`                                                                                               |
| Luz e proximidade                                            | `2-0048` com `ls_stk3acx` e `ps_stk3acx` (Sensortek)                                                           |
| Toque                                                        | `1-002e` com `chsc_cap_touch`                                                                                  |
| Sinal de proximidade                                         | O sensor do Android devolve 0 ou 1. O valor bruto em `/sys/class/st_psensor/psensor_value` varia num intervalo |
| [System WebView](/pt-pt/hardware/guides/update-the-webview/) | Versão 131.0.6778.200 instalada                                                                                |

O valor de proximidade em repouso difere entre as unidades, pelo que só interessa a variação em relação a esse valor.

Outro proprietário, pete1, [relata no fórum da eWeLink](https://forum.ewelink.cc/t/209666) que o firmware `4.10.0` inclui o WebView 131.0.6778.200. Substituiu-o pela versão 155.0.8059.39 com `adb install` e a aplicação Home Assistant deixou de encerrar inesperadamente.
