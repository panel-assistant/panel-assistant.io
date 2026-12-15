---
title: Sunworld YC-SM55P
description: Evidência que sustenta o perfil comunitário do Sunworld YC-SM55P de 5,5 polegadas de um colaborador, com placa Portworld P76S01.
sourceCommit: 0e4a4f53bbbf411d2d2bf33d4075cdfe59fa633e
---

:::caution
Este perfil comunitário está disponível apenas por importação e baseia-se no relatório de diagnóstico de um colaborador e numa imagem de firmware do fabricante fornecida através do GitHub [#129](https://github.com/panel-assistant/android/issues/129). Não vem incluído na aplicação, não é selecionado automaticamente nem foi validado pelo projeto.
:::

O painel do relato é vendido como Sunworld YC-SM55P de 5,5 polegadas e usa a placa Portworld YC-P76S01. Executa Android 14 num Rockchip RK3576S e o proprietário deu-lhe acesso root com Magisk. A imagem do fabricante submetida confirma o hardware da placa, ecrã, toque e teclas, sem depender apenas do sistema Android em execução.

|                                   |                                                                                                                                             |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Identificação do perfil           | modelo `rk3576s_u`, dispositivo `rk3576s_u` e versão do produto `1.0.0`                                                                     |
| SoC                               | Rockchip RK3576S, quatro núcleos Cortex-A72 e quatro Cortex-A53                                                                             |
| Android                           | Android 14 (API 34), userdebug                                                                                                              |
| Firmware relatado                 | `P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01`                                                                                           |
| Imagem do fabricante inspecionada | `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`                                                                                               |
| Ecrã                              | 720×1280, 5,5 polegadas; 240 dpi lógicos no painel do relato                                                                                |
| RAM / armazenamento               | 3,8 GB / 62,5 GB no painel do relato                                                                                                        |
| Root                              | Magisk instalado pelo proprietário; o `su` do tipo Android acessível à aplicação e o auxiliar de root do ha-paneld estavam ativos no relato |
| Toque / teclas                    | Toque capacitivo CHSC e teclas normais de volume do Android                                                                                 |
| LED                               | Sem LED RGB do painel. O LED de atividade eMMC do firmware não é uma luz de painel para o utilizador e não é alterado                       |
| Desligar o ecrã                   | `brightness-zero`; a retroiluminação PWM está confirmada, mas não foi testado um método que desligue efetivamente a alimentação do painel   |

<span id="why-it-is-import-only"></span>

## Porque só está disponível por importação

O firmware identifica-se como `rk3576s_u` com a versão de produto `1.0.0`. São valores genéricos de compilação Rockchip, em vez de uma identificação única de produto comercial, pelo que incluir este perfil na aplicação arriscaria selecioná-lo num painel P76S01 diferente. A importação manual deixa essa escolha a um proprietário que pode confirmar o produto que tem à sua frente.

O perfil deliberadamente não declara uma densidade física do ecrã. O anúncio comercial indica uma diagonal de 5,5 polegadas, mas as dimensões do painel no firmware parecem ser dados genéricos da placa, em vez de uma medição fiável do produto acabado.

<span id="hardware-still-to-confirm"></span>

## Hardware ainda por confirmar

A imagem do fabricante contém entradas de árvore de dispositivos para temperatura e humidade AHT20, luz e proximidade EM3071x e uma câmara GC2145. Também aparecem entradas correspondentes nos barramentos I2C em funcionamento, mas um nó da árvore de dispositivos não prova que um componente esteja instalado, seja disponibilizado ao Android ou possa ser usado pelo ha-paneld. O autor do relato diz que o produto acabado não tem câmara nem sensor de proximidade, pelo que este rascunho não declara nenhum desses dispositivos opcionais.

O firmware também inclui utilitários Portworld de arranque e deteção de pessoas. Não são desativados nesta revisão porque o seu objetivo e efeito neste produto exato ainda não foram verificados.

<span id="first-activation"></span>

## Primeira ativação

Siga o [procedimento do catálogo comunitário](/pt-pt/reference/profiles/community/) para a versão instalada para verificar e experimentar [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml). Tenha alguém junto ao painel que o possa ver e tocar. Quando a aplicação do painel regressar:

1. Confirme que o perfil em execução é `Unofficial Sunworld YC-SM55P (P76S01)` na revisão que experimentou. Verifique que a aplicação não restaurou o perfil anterior.
2. Verifique o brilho, o desligar do ecrã e a reativação por toque, tanto na interface do painel como no Home Assistant.
3. Verifique as teclas de volume, a reprodução de áudio e o microfone, se a unidade comercial o incluir.
4. Registe se estão fisicamente disponíveis dados de luz ambiente, proximidade, temperatura, humidade ou câmara. Uma entrada de dispositivo no barramento I2C não prova que esteja instalado.
5. Enquanto ainda está alguém junto ao painel, verifique e teste a recuperação antes de confiar no perfil sem acompanhamento. Na aplicação do painel 1.0 publicada, use <span lang="en">**Rollback**</span> (Reverter) no separador <span lang="en">**Profile**</span> (Perfil), quando disponível. Nas compilações de desenvolvimento do Panel Assistant 1.1 com uma aplicação do painel compatível, escolha o painel de teste em <span lang="en">**Panel tools**</span> (Ferramentas do painel) e verifique <span lang="en">**Recovery**</span> (Recuperação). Uma atribuição central ou política de perfil predefinido pode sobrepor-se à recuperação ou impedi-la.

Acrescente uma compilação de firmware a `tested_firmware` apenas depois de testar a revisão exata nessa compilação e registar o resultado. Declare um dispositivo opcional apenas quando um teste real confirmar que está instalado e pode ser utilizado.
