---
title: Lenovo ThinkSmart View (LineageOS)
description: Configure o perfil comunitário para um Lenovo ThinkSmart View com o firmware substituído pelo LineageOS 15.1 (Android 8.1).
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Importe este perfil comunitário para que o Home Assistant possa desligar o ecrã por completo e voltar a ligá-lo. Se apenas reduzir o brilho a zero, o ecrã continua visivelmente iluminado. O perfil destina-se apenas a um ThinkSmart View que já execute o LineageOS 15.1 (Android 8.1), não ao firmware de origem da Lenovo.

O projeto não validou este perfil e a aplicação do painel nunca o seleciona automaticamente. Um colaborador [partilhou este perfil](https://github.com/panel-assistant/android/issues/130) e [confirmou](https://github.com/panel-assistant/android/issues/130#issuecomment-5606586655) que o Home Assistant consegue reduzir o brilho do painel, desligá-lo por completo e reativá-lo. O teste foi feito com o firmware indicado em [Detalhes do hardware](#hardware-details).

<a id="first-activation"></a>

## Primeira ativação

Mantenha-se à frente do painel durante todo o procedimento.

1. Remova qualquer PIN, padrão ou palavra-passe e não volte a definir nenhum destes métodos de bloqueio. Se algum estiver definido, desligar o **Ecrã** apenas reduz o brilho do painel, pois este poderia ficar preso no ecrã de bloqueio ao ser reativado.
2. Transfira [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) para a versão 1.1.0-rc1 ou posterior da aplicação do painel. Se usar a versão 1.0 da aplicação do painel, transfira o [rascunho anterior `0.3.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml), que não verifica se o LineageOS está instalado.
3. Importe, verifique e ative o ficheiro seguindo os [passos para perfis comunitários](/pt-pt/reference/profiles/community/#trying-a-community-profile-safely).
4. Depois de reiniciar, confirme que o perfil ativo é `Unofficial Lenovo ThinkSmart View (LineageOS)` e não Generic. Só é possível reduzir o brilho se a aplicação do painel tiver a [permissão **Modificar definições do sistema**](/pt-pt/home-assistant/repairs/#panel-permissions).
5. Desligue o **Ecrã** no Home Assistant e confirme que o painel entra em suspensão completa. Tocar no ecrã não deve reativá-lo.
6. Ligue o **Ecrã** e confirme que o painel de controlo volta a aparecer sem passar por um ecrã de bloqueio. Se o ecrã continuar desligado, prima qualquer um dos botões de volume.
7. Verifique se os valores de luz ambiente e de proximidade respondem a alterações reais.
8. Antes de deixar o painel sem supervisão, teste o regresso ao perfil anterior. Este é o último dos passos para perfis comunitários.

<a id="which-firmware-matches"></a>

## Firmware compatível

O perfil disponível na ligação destina-se à versão 1.1 ou posterior da aplicação do painel e só corresponde a `lenovo starview` / `starfire` se a propriedade `ro.lineage.device=starfire` estiver definida. O firmware de origem da Lenovo nunca corresponde a este perfil. O rascunho anterior `0.3.0` para a versão 1.0 da aplicação do painel não faz esta verificação.

Para verificar a versão instalada, execute `adb shell getprop ro.lineage.device`. O comando tem de devolver `starfire`.

<a id="hardware-details"></a>

## Detalhes do hardware

|                     |                                                                                                                                                                                       |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Identidade Android  | modelo `lenovo starview`, dispositivo `starfire`                                                                                                                                      |
| SoC                 | Qualcomm Snapdragon 624 / MSM8953, oito núcleos Cortex-A53 (apenas espaço de utilizador `armeabi-v7a` de 32 bits)                                                                     |
| Android             | LineageOS 15.1 (Android 8.1, API 27), userdebug, SELinux em modo permissivo                                                                                                           |
| Firmware relatado   | `lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys`                                                                                                               |
| Ecrã                | 1280×800, 8,0 polegadas (`ro.sf.lcd_density=260`), cerca de 189 ppi                                                                                                                   |
| RAM / armazenamento | 1,8 GB / 7,8 GB no painel referido                                                                                                                                                    |
| Root                | Segundo o relato, estavam ativos o `su` acessível à aplicação e o auxiliar de root ha-paneld                                                                                          |
| Sensores            | Luz ambiente e proximidade, sem calibração nem limiares específicos do dispositivo. Não foi confirmada a resposta a alterações reais                                                  |
| LED                 | Nenhum suportado                                                                                                                                                                      |
| Ecrã desligado      | `keyevent`: `KEYCODE_SLEEP` põe efetivamente o Android em suspensão. `brightness-zero` (brilho a zero) deixa o ecrã visivelmente iluminado                                            |
| Reativação          | Pelo Home Assistant ou por qualquer um dos botões de volume. O toque ou o comando `KEYCODE_WAKEUP` por si só não reativam o painel                                                    |
| Câmara e microfone  | Indicados pela Lenovo, sem funcionamento comprovado neste caso e ausentes do perfil. As definições **Câmara** e **Assistente de voz**, se disponíveis, estão inicialmente desativadas |
