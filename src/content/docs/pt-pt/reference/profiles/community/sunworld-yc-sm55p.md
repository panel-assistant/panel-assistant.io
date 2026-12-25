---
title: Sunworld YC-SM55P
description: Como escolher um perfil para o Sunworld YC-SM55P de 5,5 polegadas com placa Portworld P76S01 e o que falta confirmar.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

No painel, abra **Definições → Acerca do tablet** e consulte o **Número da compilação**. Se começar por `P76S01-`, a aplicação do painel 1.0.10 ou posterior reconhece o painel sem precisar de importar um perfil. O perfil integrado é `sunworld-p76s01` e abrange o YC-SM55P e o YC-SM08P de 8 polegadas.

O perfil comunitário abaixo é importado manualmente e não foi validado pelo projeto. Baseia-se no relato de um proprietário e numa imagem de firmware do fabricante disponibilizada no GitHub [#129](https://github.com/panel-assistant/android/issues/129).

<a id="try-the-community-profile"></a>

## Experimentar o perfil comunitário

Experimente primeiro o perfil integrado. Antes de importar o perfil comunitário, confirme que o seu painel é o YC-SM55P de 5,5 polegadas. O perfil comunitário também pode corresponder a outro painel P76S01.

1. Transfira o ficheiro para a sua versão:
   - Aplicação do painel 1.1: [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml).
   - Aplicação do painel 1.0: [revisão `0.1.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml).
2. Com alguém junto ao painel que possa vê-lo e tocar-lhe, siga os [passos para experimentar um perfil comunitário](/pt-pt/reference/profiles/community/#trying-a-community-profile-safely).
3. Quando a aplicação do painel regressar, confirme que o perfil em execução é `Unofficial Sunworld YC-SM55P (P76S01)` na revisão que experimentou.
4. Verifique o brilho, o desligar do ecrã e a reativação por toque, tanto no painel como no Home Assistant.
5. Verifique as teclas de volume, o áudio e o microfone, se existir.
6. Antes de deixar o painel sem vigilância, teste o regresso ao perfil anterior.
   - Aplicação do painel 1.0: use **Reverter** no separador **Perfil**, quando disponível.
   - Panel Assistant 1.1 com a aplicação do painel 1.1: procure o painel em **Os seus painéis**. Escolha **Automático** ou o perfil que o painel usava antes.

<a id="motion-sensor"></a>

## Sensor de movimento

No Panel Assistant 1.1, o perfil integrado lê a entrada de deteção de movimento. O perfil comunitário não a lê. As leituras em tempo real provêm de um YC-SM08P.

Para escolher quando o ecrã entra em suspensão, consulte [Suspensão do ecrã](/pt-pt/manage/adaptive-proximity/#screen-sleep).

A aplicação `com.portworld.humansensor` da Portworld também pode controlar o ecrã. Com `persist.sys.humansensor.switch=true`, suspende o ecrã 30 segundos depois de deixar de detetar movimento. Quando o Panel Assistant controla o ecrã, mantenha essa propriedade definida como `false` ou desative a aplicação.

<a id="hardware-not-confirmed"></a>

## Hardware por confirmar

O proprietário diz que o painel não tem câmara nem sensor de proximidade. O firmware do fabricante lista os seguintes componentes, que não estão confirmados nem constam do perfil comunitário:

- Sensor de temperatura e humidade AHT20
- Sensor de luz e proximidade EM3071x
- Câmara GC2145

<a id="panel-facts"></a>

## Dados do painel

|                                                    |                                                                                                                                           |
| -------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Critérios de correspondência do perfil comunitário | Modelo `rk3576s_u`, dispositivo `rk3576s_u` e versão do produto `1.0.0`                                                                   |
| Placa                                              | Portworld YC-P76S01                                                                                                                       |
| Variantes                                          | `YC-SM55P` de 5,5 polegadas (`P76S01-…-55P-…`) e `YC-SM08P` de 8 polegadas (`P76S01-…-SM08P-…`)                                           |
| YC-SM08P também vendido como                       | Wiren Board «Wall panel 8 inches Portworld», ALLNET «Touch Display Tablet 8 Zoll» e herry-24 «Android Panel 8 Zoll POR-Serie»             |
| SoC                                                | Rockchip RK3576S, quatro núcleos Cortex-A72 e quatro Cortex-A53                                                                           |
| Android                                            | Android 14 (API 34), userdebug, apenas `arm64-v8a`                                                                                        |
| WebView                                            | Apenas `com.google.android.webview`                                                                                                       |
| Firmware relatado                                  | `P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01`                                                                                         |
| Imagem do fabricante inspecionada                  | `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`                                                                                             |
| Ecrã                                               | 720×1280, 5,5 polegadas, 240 dpi lógicos no painel referido                                                                               |
| RAM / armazenamento                                | 3,8 GB / 62,5 GB no painel referido                                                                                                       |
| Root                                               | Magisk instalado pelo proprietário. Segundo o relato, o `su` acessível à aplicação e o auxiliar de root ha-paneld estavam ativos          |
| Toque / teclas                                     | Toque capacitivo CHSC e teclas normais de volume do Android                                                                               |
| Entrada de deteção de movimento                    | `/sys/ex_ctl/human`: `"0"` = movimento detetado, `"1"` = sem movimento. As leituras brutas terminam em `\n\0`. Remova ambos os caracteres |
| LED                                                | Sem LED RGB do painel                                                                                                                     |
| Desligar o ecrã                                    | Perfil comunitário: `brightness-zero`. Retroiluminação PWM confirmada. O corte da alimentação do painel não foi testado                   |

Para comunicar os resultados, siga as indicações em [O que registar](/pt-pt/reference/profiles/testing/#what-to-record).
