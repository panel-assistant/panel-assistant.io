---
title: Lenovo Smart Clock 2 (CD-24502F)
description: Como experimentar o perfil comunitário do Lenovo Smart Clock 2 (CD-24502F, Helios) com Android 10 Go de origem.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Use este perfil comunitário num Lenovo Smart Clock 2 (`LenovoCD-24502F`, placa `Helios`) que já tenha preparado por sua conta. O perfil baseia-se no firmware de origem `1.2.2`. O projeto não o testou num relógio real.

O Panel Assistant não fornece ferramentas para desbloquear o relógio ou gravar o firmware. Os dados USB passam pelos contactos da base magnética. Não há porta USB. O relógio não tem acesso root, câmara frontal, relés nem rádio Zigbee ou Thread.

<a id="first-activation"></a>

## Primeira ativação

1. Com o relógio ao alcance da mão, siga o [procedimento do catálogo comunitário](/pt-pt/reference/profiles/community/#trying-a-community-profile-safely) para importar, verificar e ativar `docs/profiles/unofficial/community-lenovo-smart-clock-2.yaml`. O perfil requer o Panel Assistant 1.1. O [catálogo](/pt-pt/reference/profiles/community/#catalogue) inclui uma ligação para a pasta do ficheiro.
2. Depois de reiniciar, confirme que a página Perfis mostra `Unofficial Lenovo Smart Clock 2 (CD-24502F)` como ativo e não o perfil Genérico.
3. Teste a redução do brilho, a desativação e a reativação do ecrã tanto na interface do painel como no Home Assistant.
4. Verifique se as leituras de luz e proximidade variam. Depois, teste os botões de volume e o interruptor deslizante na traseira que silencia o microfone.
5. Antes de deixar o relógio sem supervisão, experimente voltar ao perfil anterior. Na página Perfis, em **Os seus painéis**, escolha **Automático**, confirme que o perfil muda e volte a escolher este perfil.

A opção **Repor o último perfil que funcionou**, em **Recuperação**, não está disponível enquanto estiver selecionado um perfil para o relógio. Escolha **Automático** em alternativa.

<a id="webview-and-memory"></a>

## WebView e memória

Atualize o WebView do sistema, `com.android.webview`, com uma compilação `armeabi-v7a` de 32 bits. A versão de origem está desatualizada. Evite compilações antigas do Bromite, pois apresentam regressões no funcionamento com proxies inversos.

O renderizador integrado usa o mesmo WebView, pelo que também precisa desta atualização. O projeto não confirmou nenhuma compilação nem método de instalação neste relógio.

Use painéis de controlo leves, como um relógio de cabeceira ou cartões em mosaico compactos adaptados ao ecrã de 480×800. Com 1 GB de RAM, usar um painel de controlo exigente ou ter um painel aberto em simultâneo com uma transmissão de vídeo de uma câmara pode levar o Android a fechar aplicações.

<a id="vendor-packages"></a>

## Pacotes do fabricante

Com o Panel Assistant como iniciador, pode desativar em segurança os seguintes pacotes de origem:

- `com.google.assistant.launcher`
- `com.google.android.apps.mediashell` (recetor Cast)
- `com.google.assistant.core`
- `com.google.assistant.display.android.updater`
- `com.google.android.marvin.talkback`
- `com.lenovo.mdm.admin.agent` (`lenovoAdminAgent`) e `com.tonly.helios.ota` (`AsseccoryOTA`, atualização OTA da base)

Mantenha `com.google.oem` ativo, a menos que tenha confirmado que o relógio não o utiliza.

<a id="hardware-and-software"></a>

## Hardware e software

|                             |                                                                                                                                                            |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Identificação do perfil     | Modelo `lenovocd-24502f`                                                                                                                                   |
| SoC                         | MediaTek MT8167S (`mt8167s-som`)                                                                                                                           |
| Android                     | Android 10 Go (API 29, `QP1A.190711.020`, `user/release-keys`, `ro.config.low_ram=true`)                                                                   |
| ABI do espaço de utilizador | Apenas `armeabi-v7a` de 32 bits (`ro.product.cpu.abilist64` está vazio). As aplicações `arm64-v8a` não funcionam                                           |
| Ecrã                        | 480×800 WVGA, 4,0 polegadas, `ro.sf.lcd_density=240`                                                                                                       |
| RAM                         | 1 GB (`low_ram`)                                                                                                                                           |
| Root                        | Nenhum (`su_form: none`, `app_can_su: false`)                                                                                                              |
| Sensores                    | Sensores Android de luz ambiente e proximidade de duas fontes (`stk3x1x` / `ltr559`), e acelerómetro para toque e adiamento do alarme (`mc3416` / `da213`) |
| Controlos físicos           | Aumentar volume, reduzir volume e interruptor deslizante traseiro para silenciar o microfone, ativo a nível baixo (`KEY_MICMUTE`, código de tecla 248)     |
| Câmara / relés / rádios     | Sem câmara frontal (`camera: false`), sem relés integrados e sem rádio Zigbee ou Thread                                                                    |
| Desligar o ecrã             | `brightness-zero` por predefinição (o Android 10 Go de origem também permite a suspensão normal)                                                           |

O repositório de certificados do sistema inclui `ISRG Root X1` (`6187b673.0`), mas não inclui `ISRG Root X2` (`8794b4e3.0`).
