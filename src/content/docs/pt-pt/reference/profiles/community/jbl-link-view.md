---
title: JBL Link View (opal)
description: Notas de hardware e configuração do perfil comunitário, disponível apenas por importação, para unidades JBL Link View (opal) preparadas pelo proprietário com Android Things 8.1.
sourceCommit: 66c7a14ae012829528501ef8de96124fd96344d9
---

:::caution
Este perfil comunitário, disponível apenas por importação, resulta da análise estática do firmware de unidades JBL Link View preparadas pelo proprietário (`opal`, Android Things 8.1.0 `OIMK.211005.001`). O perfil não vem incluído na aplicação, não é selecionado automaticamente e o projeto não o validou em hardware. O Panel Assistant não fornece ferramentas de desbloqueio do bootloader, EDL ou gravação de firmware.
:::

O JBL Link View (`opal`) é um ecrã inteligente de mesa de 8,0 polegadas com dois altifalantes estéreo de 10 W e uma câmara frontal de 5 MP atrás de uma tampa de privacidade deslizante. Usa Android Things 8.1.0 (`OIMK.211005.001`) num Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`) com espaço de utilizador exclusivamente `armeabi-v7a` de 32 bits.

|                             |                                                                                                                                                                                                                      |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Identificação do perfil     | Modelo `iot_msm8x53_som`, dispositivo `msm8x53_som` e `ro.oem.product.brand` igual a `jbl`                                                                                                                           |
| SoC                         | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), oito núcleos Cortex-A53                                                                                                                                             |
| Android                     | Android Things 8.1.0 (API 27, `OIMK.211005.001`)                                                                                                                                                                     |
| ABI do espaço de utilizador | Apenas `armeabi-v7a` de 32 bits (`ro.product.cpu.abilist64` vazio)                                                                                                                                                   |
| Ecrã                        | 800×1280 MIPI-DSI, na horizontal, 8,0 polegadas, `ro.sf.lcd_density=200` (`ro.display.defaultrotation=270`)                                                                                                          |
| Root                        | Não é necessário (`su_form: none`, `app_can_su: false`)                                                                                                                                                              |
| Sensores                    | Luz ambiente no Android (`TYPE_LIGHT`) via `ro.hardware.sensors=iot` (`com.google.android.things.sparrow.oem`)                                                                                                       |
| Câmara / áudio              | Câmara frontal de 5 MP com tampa de privacidade no rebordo do ecrã, conjunto de dois microfones digitais e dois altifalantes estéreo de 10 W. O perfil só declarará suporte de captação após testes em hardware real |
| Relés / rádios              | Sem relés integrados e sem rádio Zigbee ou Thread                                                                                                                                                                    |
| Desligar o ecrã             | `brightness-zero` (brilho a `0` e sobreposição preta de ecrã inteiro, com despertar por toque)                                                                                                                       |

<a id="brand-disambiguation-on-iot_msm8x53_som"></a>

## Distinguir a marca em dispositivos `iot_msm8x53_som`

O JBL Link View partilha `ro.product.model=iot_msm8x53_som` e `ro.product.device=msm8x53_som` com os Lenovo Smart Display 8 e 10 (`amber` / `blueberry`). O perfil exige `ro.oem.product.brand=JBL` juntamente com as duas propriedades de base para excluir os Lenovo Smart Display e as placas `iot_msm8x53_som` sem marca.

<a id="android-things-oimk-quirks-and-keep-list"></a>

## Particularidades do Android Things `OIMK` e pacotes a manter

- **Desligar o ecrã:** `OIMK.211005.001` recusa as chamadas normais do Android `PowerManager.goToSleep()` e `lockNow()`. Para desligar o ecrã, o perfil põe a retroiluminação a `0` e aplica uma sobreposição preta de ecrã inteiro com despertar por toque (`brightness-zero`).
- **Mantenha `com.google.android.things.sparrow.oem`:** este pacote inclui o controlador PIO do Android Things em espaço de utilizador para o sensor de luz ambiente e os botões físicos. Nunca desative `sparrow.oem`, pois isso impede o funcionamento do sensor de luz ambiente.
- **Ganho dos dois microfones digitais em `mixer_paths.xml`:** o ficheiro original `/system/etc/mixer_paths.xml` omite `DEC1 Volume` e `DEC2 Volume` em `speaker-dmic-endfire-TERT_MI2S_TX`. O ganho de captação fica a 0 dB, demasiado baixo para a palavra de ativação ou para o controlo por voz com o Assist. As instalações `userdebug` preparadas pelo proprietário precisam de acrescentar `DEC1 Volume=108` e `DEC2 Volume=108` para obter um ganho utilizável.
- **`tzdata` desatualizado:** o ficheiro de origem `/system/usr/share/zoneinfo/tzdata` usa as regras de 2021. Nas regiões onde a hora de verão mudou desde então, a hora apresentada pode ficar adiantada ou atrasada uma hora até o proprietário atualizar o ficheiro.

<a id="webview-and-tls-trust"></a>

## WebView e confiança TLS

O espaço de utilizador é exclusivamente `armeabi-v7a` de 32 bits e, na API 27, `config_webview_packages.xml` só aceita `com.android.webview`. A versão AOSP de origem está desatualizada e o repositório de certificados de raiz do sistema inclui `ISRG Root X1` (`6187b673.0`), mas não inclui `ISRG Root X2` (`8794b4e3.0`). Atualize `com.android.webview` para uma compilação `armeabi-v7a` compatível com a API 27, até Chromium 138, ou use o renderizador integrado `armeabi-v7a`.

<a id="first-activation"></a>

## Primeira ativação

Siga o [procedimento do catálogo comunitário](/pt-pt/reference/profiles/community/) para importar `docs/profiles/unofficial/community-jbl-link-view.yaml`, previsto para o Panel Assistant 1.1, e para validar e ativar o perfil enquanto alguém pode ver e tocar no ecrã. Depois de reiniciar:

1. Confirme que a página **Perfis** mostra `Unofficial JBL Link View (opal)` como ativo e que a aplicação não voltou ao perfil Generic.
2. Verifique a redução do brilho, o desligar do ecrã com `brightness-zero` e o despertar por toque, tanto na interface do painel como no Home Assistant.
3. Confirme que as leituras de luz ambiente respondem a mudanças de iluminação e que `com.google.android.things.sparrow.oem` continua ativo.
4. Teste **Reverter** antes de depender do perfil sem alguém presente.
