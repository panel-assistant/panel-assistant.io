---
title: Lenovo Smart Clock 2 (CD-24502F)
description: Notas de hardware e configuração do perfil comunitário, disponível apenas por importação, para o Lenovo Smart Clock 2 (CD-24502F, Helios) com Android 10 Go de origem.
sourceCommit: 66c7a14ae012829528501ef8de96124fd96344d9
---

:::caution
Este perfil comunitário, disponível apenas por importação, resulta da análise estática do firmware de origem do Lenovo Smart Clock 2 (`CD-24502F`, `Helios`, `1.2.2`). O perfil não vem incluído na aplicação, não é selecionado automaticamente e o projeto não o validou em hardware. O Panel Assistant não fornece ferramentas de desbloqueio do bootloader, BROM/EDL ou gravação de firmware.
:::

O Lenovo Smart Clock 2 (`LenovoCD-24502F`, placa `Helios`) é um relógio inteligente de mesa de 4,0 polegadas que executa Android 10 Go de origem (`QP1A.190711.020`, `ro.config.low_ram=true`) com 1 GB de RAM e um espaço de utilizador exclusivamente `armeabi-v7a` de 32 bits. A caixa de origem não tem uma porta USB externa. Os dados USB passam pelos contactos de mola da base magnética na traseira, e o firmware de origem `user/release-keys` não disponibiliza `su`. O perfil destina-se exclusivamente a uma configuração sem root como iniciador e quiosque, preparada pelo proprietário.

|                             |                                                                                                                                                                    |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Identificação do perfil     | Modelo `lenovocd-24502f`                                                                                                                                           |
| SoC                         | MediaTek MT8167S (`mt8167s-som`)                                                                                                                                   |
| Android                     | Android 10 Go (API 29, `QP1A.190711.020`, `user/release-keys`, `ro.config.low_ram=true`)                                                                           |
| ABI do espaço de utilizador | Apenas `armeabi-v7a` de 32 bits (`ro.product.cpu.abilist64` vazio)                                                                                                 |
| Ecrã                        | 480×800 WVGA, 4,0 polegadas, `ro.sf.lcd_density=240`                                                                                                               |
| RAM                         | 1 GB (`low_ram`)                                                                                                                                                   |
| Root                        | Nenhum (`su_form: none`, `app_can_su: false`)                                                                                                                      |
| Sensores                    | Luz ambiente e proximidade no Android, com dois componentes possíveis (`stk3x1x` / `ltr559`), e acelerómetro para toque e adiamento do alarme (`mc3416` / `da213`) |
| Controlos físicos           | Aumentar volume, reduzir volume e interruptor deslizante traseiro de silenciar o microfone, ativo a nível baixo (`KEY_MICMUTE`, código 248)                        |
| Câmara / relés / rádios     | Sem câmara frontal (`camera: false`), sem relés integrados e sem rádio Zigbee ou Thread                                                                            |
| Desligar o ecrã             | `brightness-zero` como predefinição conservadora. O Android 10 Go de origem também permite a suspensão normal do Android                                           |

<a id="memory-webview-and-tls-trust"></a>

## Memória, WebView e confiança TLS

Com 1 GB de RAM e as restrições do Android 10 Go para pouca memória, painéis de controlo exigentes do Home Assistant ou o uso simultâneo do WebView e da transmissão de câmaras podem levar o sistema a terminar processos por falta de memória. Use painéis de controlo leves, como um relógio de cabeceira ou cartões compactos adaptados ao ecrã 480×800.

Todos os APK, pacotes do renderizador integrado e auxiliares nativos têm de fornecer binários `armeabi-v7a`. Os binários `arm64-v8a` de 64 bits não funcionam. O AOSP `com.android.webview` de origem na API 29 está desatualizado e o repositório de certificados de raiz do sistema inclui `ISRG Root X1` (`6187b673.0`), mas não inclui `ISRG Root X2` (`8794b4e3.0`). Atualize `com.android.webview` em `armeabi-v7a`, evitando compilações antigas do Bromite com regressões em proxies inversos, ou use o renderizador integrado `armeabi-v7a`.

<a id="vendor-packages"></a>

## Pacotes do fabricante

Quando o proprietário escolhe o Panel Assistant como iniciador, é possível desativar ou limitar os seguintes pacotes de origem em segurança:

- `com.google.assistant.launcher`
- `com.google.android.apps.mediashell` (recetor Cast)
- `com.google.assistant.core`
- `com.google.android.updater`
- `com.google.android.marvin.talkback`
- `lenovoAdminAgent` e `AsseccoryOTA` (atualização OTA da base)

Mantenha `com.google.oem` ativo, a menos que tenha confirmado que a unidade não o utiliza.

<a id="first-activation"></a>

## Primeira ativação

Siga o [procedimento do catálogo comunitário](/pt-pt/reference/profiles/community/) para importar `docs/profiles/unofficial/community-lenovo-smart-clock-2.yaml`, previsto para o Panel Assistant 1.1, e para validar e ativar o perfil enquanto alguém pode ver e tocar no relógio. Depois de reiniciar:

1. Confirme que a página **Perfis** mostra `Unofficial Lenovo Smart Clock 2 (CD-24502F)` como ativo e que a aplicação não voltou ao perfil Generic.
2. Verifique a redução do brilho, o desligar do ecrã e a reativação na interface do painel e no Home Assistant.
3. Verifique se as leituras de luz ambiente e proximidade respondem a alterações reais. Teste ainda os botões de volume e o interruptor de silenciar o microfone na traseira.
4. Teste **Reverter** antes de depender do perfil sem alguém presente.
