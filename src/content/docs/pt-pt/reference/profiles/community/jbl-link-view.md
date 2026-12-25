---
title: JBL Link View (opal)
description: Importe e verifique o perfil comunitário para unidades JBL Link View (opal) preparadas pelo proprietário com Android Things 8.1.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Use este perfil comunitário num JBL Link View (`opal`) que já tenha preparado pessoalmente. A inclusão no catálogo não significa que a aplicação do painel funcione no ecrã tal como é vendido. O Panel Assistant não fornece ferramentas de desbloqueio ou de gravação de firmware.

O perfil resulta da análise estática do firmware `OIMK.211005.001` e o projeto não o testou em hardware.

<a id="try-the-profile"></a>

## Experimentar o perfil

Siga estes passos enquanto alguém puder ver o ecrã e tocar-lhe.

1. Siga o [procedimento do catálogo comunitário](/pt-pt/reference/profiles/community/#trying-a-community-profile-safely) para importar, validar e ativar `community-jbl-link-view.yaml`. Transfira o ficheiro de [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial). É necessário o Panel Assistant 1.1.
2. A aplicação do painel reinicia. Confirme que a página Perfis mostra `Unofficial JBL Link View (opal)` como ativo e que a aplicação não voltou ao perfil Genérico.
3. Verifique se consegue reduzir o brilho, desligar o ecrã e reativá-lo com um toque, tanto na interface do painel como no Home Assistant.
4. Confirme que as leituras de luz variam com a iluminação. Nunca desative `com.google.android.things.sparrow.oem`, pois controla o sensor de luz e os botões físicos.
5. Antes de deixar o painel sem supervisão, teste a reversão da alteração. Na página Perfis, em **Os seus painéis**, escolha **Automático**, confirme que o perfil muda e volte a escolher este perfil.

<a id="update-webview"></a>

## Atualizar o WebView

Atualize o WebView de origem, que está desatualizado e também é usado pelo renderizador integrado. Use uma compilação `armeabi-v7a` de `com.android.webview` para a API 27. Este firmware não aceita nenhum outro pacote. O Chromium 138 é a versão mais recente permitida por este perfil.

Os certificados do sistema incluem `ISRG Root X1` (`6187b673.0`), mas não `ISRG Root X2` (`8794b4e3.0`).

<a id="known-problems"></a>

## Problemas conhecidos

- **Volume baixo dos microfones:** de origem, o volume é demasiado baixo para a palavra de ativação ou para o controlo por voz com o Assist. Numa instalação `userdebug`, adicione `DEC1 Volume=108` e `DEC2 Volume=108` a `speaker-dmic-endfire-TERT_MI2S_TX` em `/system/etc/mixer_paths.xml`.
- **Hora incorreta:** o ficheiro `/system/usr/share/zoneinfo/tzdata` é de 2021. Se as regras da hora de verão na sua região tiverem mudado desde então, atualize-o para evitar que o relógio fique adiantado ou atrasado uma hora.

<a id="hardware-and-profile-facts"></a>

## Dados do hardware e do perfil

|                             |                                                                                                                                                                                              |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Identificação do perfil     | Modelo `iot_msm8x53_som`, dispositivo `msm8x53_som` e `ro.oem.product.brand` igual a `jbl`                                                                                                   |
| Não corresponde a           | Lenovo Smart Display 8 e 10 (`amber` / `blueberry`) ou uma placa `iot_msm8x53_som` sem marca                                                                                                 |
| SoC                         | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), oito núcleos Cortex-A53                                                                                                                     |
| Android                     | Android Things 8.1.0 (API 27, `OIMK.211005.001`)                                                                                                                                             |
| ABI do espaço de utilizador | Apenas `armeabi-v7a` de 32 bits (`ro.product.cpu.abilist64` vazio)                                                                                                                           |
| Ecrã                        | 800×1280 MIPI-DSI, na horizontal, 8,0 polegadas, `ro.sf.lcd_density=200` (`ro.display.defaultrotation=270`)                                                                                  |
| Root                        | Não é necessário (`su_form: none`, `app_can_su: false`)                                                                                                                                      |
| Sensores                    | Luz ambiente no Android (`TYPE_LIGHT`) via `ro.hardware.sensors=iot` (`com.google.android.things.sparrow.oem`)                                                                               |
| Câmara / áudio              | Câmara frontal de 5 MP com tampa de privacidade, dois microfones, dois altifalantes estéreo de 10 W (captação pela câmara e pelos microfones não declarada até ser testada em hardware real) |
| Relés / rádios              | Sem relés, Zigbee ou Thread                                                                                                                                                                  |
| Desligar o ecrã             | `brightness-zero`: brilho da retroiluminação a `0` e uma camada de despertar por toque, pois o firmware recusa o modo de suspensão do Android                                                |
