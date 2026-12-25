---
title: Lenovo Smart Display 7, 8 e 10
description: Perfis comunitários para os Lenovo Smart Display 7 (ivy), 8 (amber) e 10 (blueberry) preparados pelo proprietário.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Estes perfis só funcionam em ecrãs cujo proprietário já tenha instalado uma compilação `userdebug` do Android Things 8.1. O software de origem bloqueado não é suportado e nenhum dos perfis lhe corresponde. O Panel Assistant não desbloqueia estes ecrãs nem grava firmware neles.

Os perfis resultam da análise do firmware e não foram testados em hardware. A aplicação do painel nunca os seleciona automaticamente.

<a id="import-the-profile"></a>

## Importar o perfil

Ambos os perfis requerem o Panel Assistant 1.1.

1. Compare os dados do seu painel com os da linha **Todos os valores têm de corresponder** abaixo, sem distinguir maiúsculas de minúsculas. O botão **Verificar** do passo 3 não faz esta comparação.

   A [página da comunidade](/pt-pt/reference/profiles/community/#trying-a-community-profile-safely) indica onde encontrar os principais dados. Para obter `oem_product_name`, execute `adb shell getprop ro.oem.product.name`.

2. Transfira o ficheiro para o seu modelo de [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial).
3. Siga os [passos para importar um perfil comunitário](/pt-pt/reference/profiles/community/#trying-a-community-profile-safely).
4. Ative o perfil apenas enquanto puder ver o painel e tocar-lhe.

<a id="models-and-match-rules"></a>

## Modelos e regras de correspondência

|                                      | Smart Display 8 (`amber`) e 10 (`blueberry`)                                                                                                                                                                      | Smart Display 7 (`ivy`)                                                                                                                                  |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Ficheiro de perfil                   | `community-lenovo-smart-display-8-10.yaml`                                                                                                                                                                        | `community-lenovo-smart-display-7.yaml`                                                                                                                  |
| Referências dos modelos              | `SD-8501F` (8"), `SD-X701B` / `SD-X701F` (10")                                                                                                                                                                    | `CD-17302F` (7")                                                                                                                                         |
| Todos os valores têm de corresponder | `model: iot_msm8x53_som` + `device: msm8x53_som` + `oem_product_brand: lenovo` + `oem_product_name: sd-8501f`, `sd-x701b` ou `sd-x701f` + `build_display` a começar por `oimk` + `build_type: userdebug` ou `eng` | `model: iot_mt8167s_xl` + `device: mt8167s_xl` + `oem_product_name: cd-17302f` + `build_display` a começar por `oimc` + `build_type: userdebug` ou `eng` |
| Chip                                 | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), 8× Cortex-A53                                                                                                                                                    | MediaTek `MT8167S` (placa `mt8516`)                                                                                                                      |
| Android                              | Android Things 8.1 (`OIMK`, API 27)                                                                                                                                                                               | Android Things 8.1 (`OIMC`, API 27)                                                                                                                      |
| Ecrã                                 | 800×1280 (8,0") ou 1200×1920 (10,1")                                                                                                                                                                              | 600×1024 (7,0")                                                                                                                                          |

Nos três modelos:

- **Aplicações:** apenas `armeabi-v7a` de 32 bits.
- **Sensor de luz:** `TYPE_LIGHT` através de `com.google.android.things.sparrow.oem` (VCNL4200 no modelo 7).
- **Desligar o ecrã:** o firmware recusa a suspensão normal, pelo que o perfil usa `brightness-zero`. A retroiluminação apaga-se por completo. Toque no ecrã para o despertar. Nos modelos 8 e 10, se optar por cortar a alimentação do ecrã, também desativa o despertar por toque.
- **WebView:** apenas `com.android.webview`, até ao Chromium 138.

Uma unidade de 8 polegadas pode identificar-se como `Lenovo Smart Display 10`. O mesmo perfil abrange ambos os tamanhos.

Duas versões não correspondem aos perfis:

- **M10 japonês (`SD-X501F`):** não consegue reproduzir som através de um altifalante.
- **Smart Display 7 com `ivy-aosp81`:** precisa de uma cópia própria do perfil. Adapte as regras de correspondência, o método para desligar o ecrã, as recomendações sobre pacotes e o limite de versão do WebView. Esta compilação suporta a suspensão normal do Android.

<a id="packages-you-can-disable"></a>

## Pacotes que pode desativar

Nunca desative `com.google.android.things.sparrow.oem`. Sem este pacote, o sensor de luz e os botões de volume deixam de funcionar. Nos modelos 8 e 10, mantenha também `com.google.assistant.gallium.client.androidthingshost` ativo.

Pode desativar estes pacotes em segurança nos três modelos:

- `com.google.android.apps.mediashell`
- `com.google.android.things.checkin`
- `com.google.android.things.customcheckin`

Só pode desativar estes pacotes em segurança em alguns modelos:

- **Smart Display 8 e 10:** `com.google.assistant.gallium.dragonglass.platform.androidthings.system`
- **Smart Display 7:** `com.google.android.apps.quartz` e `com.google.assistant.core`

<a id="known-problems"></a>

## Problemas conhecidos

- **WebView desatualizado:** [atualize o WebView](/pt-pt/hardware/guides/update-the-webview/). O renderizador integrado da aplicação também o usa. O guia não indica nenhuma compilação confirmada para estes ecrãs.
- **Certificados da Let's Encrypt:** o sistema não inclui `ISRG Root X2`. O proxy inverso deve apresentar o certificado predefinido com uma cadeia de certificação que termine em `ISRG Root X1`.
- **Volume do microfone demasiado baixo para o controlo por voz nos modelos 8 e 10:** edite `/system/etc/mixer_paths.xml`. Adicione `DEC1 Volume=108` e `DEC2 Volume=108` a `speaker-dmic-endfire-TERT_MI2S_TX`.
- **O teclado virtual não aparece:** no `SD-X701B` de 10 polegadas com `OIMK`, o teclado da Lenovo pode não aparecer. Use outra aplicação de teclado ou faça a configuração por ADB através de Wi-Fi.
- **Relógio adiantado ou atrasado uma hora:** a hora de verão pode estar incorreta até atualizar `/system/usr/share/zoneinfo/tzdata`.
