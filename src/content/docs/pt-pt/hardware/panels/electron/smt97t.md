---
title: SMT97T
description: Características do Electron SMT97T, um painel de parede de 9,7 polegadas com Rockchip rk3566, dois relés e um LED RGB controlado diretamente pela aplicação, identificado pela cadeia de compilação ZX-SMT97.
vendor: Electron (ELC)
model: SMT97T
soc: Rockchip RK3566
android: '13'
screen: 9,7 pol.
support: Apenas relato de proprietário
root: Por confirmar
webview_ships_with: 'Por confirmar'
webview_can_reach: 'Por confirmar'
sold_as:
  - brand: ELC
    name: 'SMT97T'
evidence: [owners]
sidebar:
  label: SMT97T
---

:::note
Esta página e o perfil `zx-smt97` da aplicação do painel baseiam-se no [relato de um proprietário sobre o hardware](https://github.com/panel-assistant/ha-integration/issues/37). O perfil é incluído na versão 1.0.5 da aplicação do painel. O suporte dos relés baseia-se na descrição da interface do fabricante feita pelo proprietário e ainda não foi confirmado num aparelho a executar o Panel Assistant.
:::

O SMT97T é um painel de parede de 9,7 polegadas da **Electron** (ELC) com Android 13. Indica exatamente o mesmo modelo e dispositivo `rk3566_t` que o [SMT156](/pt-pt/hardware/panels/electron/smt156/). A aplicação do painel distingue-os pela cadeia de compilação do firmware, `ro.build.display.id`, que começa por `ZX-SMT97`.

<a id="initial-debugging-access"></a>

## Acesso inicial à depuração

**ADB pela rede na porta TCP 5555 sem computador: por confirmar.** O relato do proprietário não mostra como ativar a depuração pela primeira vez num painel novo.

**Também não está confirmado como ativar inicialmente a depuração USB.** Peça ao fornecedor as instruções de depuração para o seu firmware exato e a confirmação de que existe uma porta USB de dados. Se o painel permitir a depuração USB, utilize o [instalador USB](/pt-pt/install/install-over-usb/).

As verificações de root exigem uma ligação ADB que já esteja a funcionar. O acesso root e o acesso inicial à depuração são questões distintas.

<a id="what-the-owner-reported"></a>

## O que o proprietário relatou

|                         |                                                                                                                                                                        |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Identificação do perfil | Modelo e dispositivo `rk3566_t`; firmware `ZX-SMT97-R128V1.2A-GG-9.7-J4.62-20250106`                                                                                   |
| SoC                     | Rockchip rk3566                                                                                                                                                        |
| Android                 | 13 (API 33), compilação `userdebug`, SELinux em modo permissivo                                                                                                        |
| Painel de controlo      | Funciona na orientação vertical, incluindo um cartão com imagem da câmara em direto                                                                                    |
| Brilho e suspensão      | Funcionam a partir do Home Assistant. Ainda não há relato de que o Home Assistant receba os eventos do botão físico de alimentação                                     |
| LED RGB                 | Funciona, incluindo a cor e os efeitos                                                                                                                                 |
| Sensor de luz           | Só apresenta leituras em incrementos grandes                                                                                                                           |
| Proximidade             | Sem leituras. O gesto de passar a mão não reativa o painel                                                                                                             |
| Altifalante e microfone | Funcionam, incluindo a deteção local da palavra de ativação                                                                                                            |
| Relés                   | **Dois**, nos GPIO 4 e 5 do dispositivo `/dev/gpio_control` do fabricante, acessível a uma aplicação comum. A aplicação do painel controla-os a partir da versão 1.0.5 |

<a id="relays"></a>

## Relés

Os relés não são disponibilizados como uma classe sysfs, ao contrário dos do [NSPanel Pro Gen2](/pt-pt/hardware/panels/sonoff/nspanel-pro-gen2-86/). A aplicação de relés do fabricante comuta-os através de um ioctl em `/dev/gpio_control`, passando o número GPIO como argumento. O relé 1 corresponde ao GPIO 4 e o relé 2 ao GPIO 5. Qualquer utilizador pode ler e escrever no nó de dispositivo, pelo que a aplicação do painel o controla com código nativo próprio, sem root nem processo auxiliar. Os relés só aparecem no Home Assistant se esse nó estiver presente. O perfil SMT97 não pode ser selecionado noutro hardware.

Se tem um SMT97T, pode ajudar com um [relato de erro ou relatório de suporte](https://github.com/panel-assistant/android/issues/new/choose), sobretudo se confirmar que ambos os relés comutam e comunicam o respetivo estado.
