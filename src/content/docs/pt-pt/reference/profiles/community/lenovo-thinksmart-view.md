---
title: Lenovo ThinkSmart View (LineageOS)
description: Evidência que sustenta o perfil comunitário do Lenovo ThinkSmart View de um colaborador, no qual foi instalado o LineageOS 15.1 (Android 8.1).
sourceCommit: 34b88776010eed59748deb0e3401eff345549535
---

:::caution
Este perfil comunitário só está disponível por importação. Baseia-se no diagnóstico de um colaborador e nos testes do ecrã que fez junto ao painel, descritos no GitHub em [#130](https://github.com/panel-assistant/android/issues/130). Aplica-se a um Lenovo ThinkSmart View no qual foi instalado o LineageOS 15.1 (Android 8.1) em vez do firmware original da Lenovo. A aplicação não inclui nem seleciona automaticamente o perfil e o projeto não o validou.
:::

O painel do relato é um Lenovo ThinkSmart View com a identidade Android `lenovo starview` / `starfire`, a executar uma imagem comunitária do LineageOS 15.1 (Android 8.1) com acesso root. O perfil Generic consegue reduzir o brilho depois de concedida a permissão **Modify system settings** (Modificar definições do sistema). Quando o brilho do Android é reduzido a zero, o ecrã continua visivelmente iluminado, pois este firmware não disponibiliza nenhum dispositivo da classe de retroiluminação do Linux. Um teste com uma pessoa junto ao painel confirmou que `KEYCODE_SLEEP` põe o Android em suspensão completa.

|                         |                                                                                                                                                                                                                                                              |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Identificação do perfil | Modelo `lenovo starview` e dispositivo `starfire` no rascunho `0.3.0` indicado na ligação; a revisão `0.4.0` do perfil (para a aplicação do painel 1.1.0+) também exige `ro.lineage.device=starfire`, pelo que o firmware Lenovo de origem nunca corresponde |
| SoC                     | Qualcomm Snapdragon 624 / MSM8953, oito núcleos Cortex-A53 (apenas espaço de utilizador `armeabi-v7a` de 32 bits)                                                                                                                                            |
| Android                 | LineageOS 15.1 (Android 8.1, API 27), userdebug, SELinux em modo permissivo                                                                                                                                                                                  |
| Firmware relatado       | `lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys`                                                                                                                                                                                      |
| Ecrã                    | 1280×800, 8,0 polegadas (`ro.sf.lcd_density=260`), cerca de 189 ppi                                                                                                                                                                                          |
| RAM / armazenamento     | 1,8 GB / 7,8 GB no painel do relato                                                                                                                                                                                                                          |
| Root                    | O `su` do tipo Android acessível à aplicação e o auxiliar de root do ha-paneld estavam ativos no relato                                                                                                                                                      |
| Sensores                | Os sensores Android de luz ambiente e de proximidade aparecem no perfil preliminar exportado. A Lenovo indica ambos para este produto                                                                                                                        |
| LED                     | Não existe um LED RGB do painel suportado. As entradas de LED do Linux no diagnóstico não são declaradas como luzes disponíveis para o utilizador                                                                                                            |
| Ecrã desligado          | `keyevent`. Foi demonstrado que `KEYCODE_SLEEP` põe efetivamente o Android em suspensão                                                                                                                                                                      |

<a id="screen-and-wake-behaviour"></a>

## Comportamento do ecrã e da reativação

O perfil [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) muda o método para desligar o ecrã de `brightness-zero` para `keyevent`. Assim, o controlo **Ecrã** (**Screen**) do Home Assistant pede que o Android entre em suspensão, em vez de reduzir o brilho para o mínimo visível do firmware. O rascunho `0.3.0` indicado na ligação corresponde a `lenovo starview` / `starfire` sem uma verificação de propriedade LineageOS; a revisão `0.4.0` do perfil (para a aplicação do painel 1.1.0+) acrescenta `ro.lineage.device=starfire`, pelo que o firmware Lenovo de origem nunca corresponde.

O teste no equipamento confirmou o comportamento local. Tocar no ecrã não reativa o painel em suspensão. Qualquer um dos dois botões físicos de volume consegue reativá-lo. Com o perfil ativo, o colaborador confirmou depois que o Home Assistant consegue reduzir o brilho do painel, desligá-lo por completo e voltar a reativá-lo ([#130](https://github.com/panel-assistant/android/issues/130#issuecomment-5606586655)). O comando direto `KEYCODE_WAKEUP` não reativou o painel com este firmware. O método de reativação por `keyevent` do ha-paneld também usa brevemente um wakelock sem privilégios.

O painel deve estar configurado sem PIN, padrão nem palavra-passe. Quando o painel está protegido, o método `keyevent` reduz o brilho e recusa a suspensão. Num dispositivo montado na parede, um ecrã de bloqueio após a reativação pode impedir a retoma da utilização normal.

<a id="sensors-and-other-hardware"></a>

## Sensores e outro hardware

O perfil preliminar do dispositivo exportado incluía observações de luz ambiente e de proximidade do Android. A ficha técnica da Lenovo indica os mesmos sensores. O perfil declara por isso o controlador de sensores normal do Android, sem limiares nem calibração específicos do dispositivo. Depois da ativação, confirme que ambos os valores respondem a alterações reais.

A Lenovo indica hardware de câmara e microfone para configurações do ThinkSmart View, mas nenhum dos dois métodos de captura foi demonstrado neste firmware comunitário. Ambos permanecem desativados nesta revisão. O perfil também não utiliza os nomes de GPIO nem de LED do Linux que aparecem no diagnóstico, pois não foi demonstrado nenhum método suportado para disponibilizar um LED ao utilizador.

<a id="first-activation"></a>

## Primeira ativação

Siga o [procedimento do catálogo comunitário](/pt-pt/reference/profiles/community/) para importar [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) (o rascunho `0.3.0` indicado na ligação não tem a verificação `ro.lineage.device=starfire` acrescentada na revisão `0.4.0` do perfil para a aplicação do painel 1.1.0+), validá-lo e ativá-lo enquanto há alguém à frente do painel. Depois de reiniciar:

1. Confirme que o perfil ativo é `Unofficial Lenovo ThinkSmart View (LineageOS)` e que o painel não voltou ao perfil Generic.
2. Desligue o **Ecrã** no Home Assistant e confirme que o Android entra em suspensão completa.
3. Ligue o **Ecrã** no Home Assistant e confirme que o painel de controlo volta a aparecer sem passar por um ecrã de bloqueio. Se isso falhar, use um botão físico de volume para recuperar o acesso.
4. Confirme que um toque por si só não reativa o painel, como no teste original no equipamento.
5. Verifique se os valores de luz ambiente e de proximidade respondem a alterações físicas.
6. Enquanto ainda estiver alguém junto ao painel, teste o procedimento de recuperação do catálogo comunitário antes de confiar no perfil sem acompanhamento.

O relato do colaborador abrange os passos 2 e 3 no firmware indicado. É isso que consta de `tested_firmware`.
