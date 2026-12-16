---
title: Lenovo Smart Display 7, 8 e 10
description: Notas de evidência para os perfis comunitários disponíveis apenas por importação dos Lenovo Smart Display 7 (ivy), 8 (amber) e 10 (blueberry) preparados pelo proprietário.
sourceCommit: 7ecc99a0a7fea1356f88108b00aede55206eacf4
---

:::caution
Estes perfis comunitários, disponíveis apenas por importação, resultam da análise estática de compilações `userdebug` do Android Things 8.1 (`OIMK` / `OIMC`) preparadas pelo proprietário. Pertencem exclusivamente ao catálogo comunitário. Não vêm incluídos na aplicação, não são selecionados automaticamente e o projeto não os validou em hardware. O Panel Assistant não fornece ferramentas de desbloqueio do bootloader, EDL ou gravação de firmware. A preparação, a recuperação e a manutenção de ROM estão fora do âmbito do projeto.
:::

Os ecrãs inteligentes Lenovo com Android Things cujo serviço na nuvem foi abandonado dividem-se em duas famílias de hardware. Ambas têm um espaço de utilizador Android 8.1 (API 27) exclusivamente `armeabi-v7a` de 32 bits e partilham o comportamento dos periféricos do Android Things. Os modelos de 8 e 10 polegadas (`amber` e `blueberry`) usam Qualcomm Snapdragon 624 e o modelo de 7 polegadas (`ivy`) usa MediaTek MT8167S.

|                         | Smart Display 8 (`amber`) e 10 (`blueberry`)                                                                                                                                                      | Smart Display 7 (`ivy`)                                                                                                                                                                        |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Ficheiro de perfil      | `community-lenovo-smart-display-8-10.yaml` (previsto para o Panel Assistant 1.1, em [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial)) | `community-lenovo-smart-display-7.yaml` (previsto para o Panel Assistant 1.1, em [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial)) |
| Referências dos modelos | `SD-8501F` (8"), `SD-X701B` / `SD-X701F` (10"), `SD-X501F` (M10 japonês, sem amplificador para altifalantes)                                                                                      | `CD-17302F` (7")                                                                                                                                                                               |
| Identificação do perfil | `model: iot_msm8x53_som` + `device: msm8x53_som` + `oem_product_brand: lenovo`                                                                                                                    | `model: iot_mt8167s_xl` + `device: mt8167s_xl`, ou `oem_product_name: cd-17302f`, ou `model: cd-17302f`                                                                                        |
| SoC                     | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), 8× Cortex-A53                                                                                                                                    | MediaTek `MT8167S` (placa `mt8516`)                                                                                                                                                            |
| Android / ABI           | Android Things 8.1 (`OIMK`, API 27, `userdebug`), apenas `armeabi-v7a`                                                                                                                            | Android Things 8.1 (`OIMC`, API 27, `userdebug`) ou ROM comunitária `ivy-aosp81`, apenas `armeabi-v7a`                                                                                         |
| Ecrã                    | 800×1280 (8,0", `amber`) ou 1200×1920 (10,1", `blueberry`)                                                                                                                                        | 600×1024 (7,0", `ivy`)                                                                                                                                                                         |
| Luz ambiente            | `TYPE_LIGHT` do Android através de `com.google.android.things.sparrow.oem`                                                                                                                        | `TYPE_LIGHT` através do VCNL4200, com `com.google.android.things.sparrow.oem` (`OIMC`) ou o controlador `ivy-aosp81`                                                                           |
| Desligar o ecrã         | `brightness-zero` (retroiluminação a 0 e sobreposição preta com despertar por toque)                                                                                                              | `brightness-zero` em `OIMC`. A suspensão normal do Android está disponível em `ivy-aosp81`                                                                                                     |
| WebView / TLS           | Apenas `com.android.webview` (`armeabi-v7a`, até Chromium 138) ou renderizador integrado. `ISRG Root X1` presente, `ISRG Root X2` ausente                                                         | Apenas `com.android.webview` (`armeabi-v7a`, até Chromium 138) ou renderizador integrado. `ISRG Root X1` presente, `ISRG Root X2` ausente                                                      |

<a id="scope-and-owner-provisioned-boundary"></a>

## Âmbito e preparação pelo proprietário

O Panel Assistant não desbloqueia o bootloader, não executa carregadores EDL nem grava partições do sistema. Estes perfis só se aplicam depois de o proprietário preparar no seu equipamento um sistema Android Things 8.1 `userdebug` (`OIMK` / `OIMC`) ou um sistema comunitário integralmente AOSP (`ivy-aosp81`). O firmware de origem bloqueado não é suportado.

<a id="screen-off-and-wake-behaviour"></a>

## Desligar e despertar o ecrã

Nas compilações `OIMK` e `OIMC` do Android Things, `PowerManagerService` recusa todos os pedidos de suspensão (`goToSleep()` e `lockNow()`). Desligar a alimentação do ecrã Himax MIPI-DSI em `amber` e `blueberry` também impede o despertar por toque. Ambos os perfis comunitários usam `brightness-zero`, que põe o brilho da retroiluminação a `0`. O ecrã fica completamente escuro com a sobreposição preta em ecrã inteiro e o toque continua disponível para o despertar. Os proprietários que usam o sistema comunitário integralmente AOSP (`ivy-aosp81`) no modelo de 7 polegadas podem optar localmente pela suspensão normal do Android.

<a id="keep-list-and-package-disable-recommendations"></a>

## Pacotes a manter e pacotes que se podem desativar

Ambos os perfis incluem opções e recomendações de desativação para pacotes de interface e telemetria da Google e do Android Things que não são usados. Mantêm ativo o serviço de periféricos do fabricante.

- **Nunca desative `com.google.android.things.sparrow.oem`:** em `OIMK` e `OIMC`, `sparrow.oem` inclui o controlador PIO do Android Things em espaço de utilizador para o sensor de luz ambiente, incluindo o VCNL4200 no `ivy`, e para os botões físicos de volume. Desativar o pacote impede o funcionamento do sensor e dos botões. Em `OIMK`, mantenha também `com.google.assistant.gallium.client.androidthingshost` ativo.
- **Podem ser desativados em `amber` / `blueberry` (`OIMK`):** `com.google.assistant.gallium.dragonglass.platform.androidthings.system`, `com.google.android.apps.mediashell`, `com.google.android.things.checkin` e `com.google.android.things.customcheckin`.
- **Podem ser desativados em `ivy` (`OIMC`):** `com.google.android.apps.quartz`, `com.google.assistant.core`, `com.google.android.apps.mediashell`, `com.google.android.things.checkin` e `com.google.android.things.customcheckin`.

<a id="hardware-notes-and-known-quirks"></a>

## Notas de hardware e particularidades conhecidas

- **Distinguir o modelo de 8 polegadas (`amber`) do de 10 (`blueberry`):** é frequente os proprietários usarem a imagem `OIMK` de 10 polegadas (`blueberry`) em unidades `amber` de 8 polegadas. Nesses casos, `ro.oem.product.model` devolve `Lenovo Smart Display 10` em ambos. O perfil verifica `ro.product.model=iot_msm8x53_som`, `ro.product.device=msm8x53_som` e `ro.oem.product.brand=Lenovo` para excluir dispositivos `iot_msm8x53_som` de outras marcas, e distingue os dois tamanhos pela resolução física (800×1280 ou 1200×1920).
- **Variante japonesa M10 sem som pelos altifalantes:** o `SD-X501F` combina a placa `blueberry` com um ecrã de 8 polegadas e não tem amplificador para altifalantes. Esta variante não pode reproduzir áudio pelos altifalantes.
- **Ganho do microfone em `amber` / `blueberry` (`mixer_paths.xml`):** o ficheiro original `/system/etc/mixer_paths.xml` deixa `DEC1 Volume` e `DEC2 Volume` por definir em `speaker-dmic-endfire-TERT_MI2S_TX`. O ganho predefinido de 0 dB é demasiado baixo para captar a palavra de ativação ou a voz para o Assist. Para usar captação de voz em compilações `userdebug`, o proprietário precisa de acrescentar `DEC1 Volume=108` e `DEC2 Volume=108` em `/system/etc/mixer_paths.xml`.
- **Espaço de utilizador exclusivamente `armeabi-v7a` de 32 bits e confiança TLS:** `ro.product.cpu.abilist64` está vazio nos três modelos, pelo que os APK e os pacotes nativos `arm64-v8a` de 64 bits não funcionam. No Android 8.1 (API 27), o System WebView pode ser atualizado apenas para compilações `armeabi-v7a` de `com.android.webview` até Chromium 138. Também pode usar o renderizador integrado `armeabi-v7a`. O repositório de certificados de raiz do sistema inclui `ISRG Root X1` (`6187b673.0`) e não inclui `ISRG Root X2` (`8794b4e3.0`). Os proxies inversos com certificados da Let's Encrypt devem apresentar o certificado predefinido com cadeia ancorada na `ISRG Root X1`.
- **Teclado virtual e base de dados de fusos horários:** nas unidades `SD-X701B` de 10 polegadas com `OIMK`, o teclado virtual da Lenovo pode não aparecer. Use outro método de introdução (IME) ou faça a configuração por ADB através de Wi-Fi. As compilações de origem `OIMK` (2021) e `OIMC` (2019) têm ficheiros `/system/usr/share/zoneinfo/tzdata` desatualizados. A hora apresentada pode ficar adiantada ou atrasada uma hora devido às regras da hora de verão, até o proprietário atualizar esses ficheiros.

<a id="first-activation"></a>

## Primeira ativação

Siga o [procedimento do catálogo comunitário](/pt-pt/reference/profiles/community/) para importar `community-lenovo-smart-display-8-10.yaml` ou `community-lenovo-smart-display-7.yaml` de [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial), previstos para o Panel Assistant 1.1. Confirme que a pré-visualização corresponde aos dados do seu dispositivo e ative o perfil enquanto pode ver e tocar no painel.
