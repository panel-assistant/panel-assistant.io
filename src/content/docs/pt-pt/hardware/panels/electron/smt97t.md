---
title: SMT97T
description: Características do Electron SMT97T, um painel de parede de 9,7 polegadas com Rockchip rk3566, dois relés e um LED RGB controlado diretamente pela aplicação, identificado pela cadeia de compilação ZX-SMT97.
vendor: Electron (ELC)
model: SMT97T
soc: Rockchip RK3566
android: '13'
screen: 9,7 pol.
support: Apenas o relato de um proprietário
root: Por confirmar
webview_ships_with: 'Por confirmar'
webview_can_reach: 'Por confirmar'
sold_as:
  - brand: ELC
    name: 'SMT97T'
evidence: [owners]
sidebar:
  label: SMT97T
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Pergunte ao fornecedor como ativar a depuração USB na sua versão exata do firmware. Peça-lhe que confirme que o painel tem uma porta USB de dados. Uma porta de carregamento pode não transmitir dados.

Se a depuração USB estiver disponível, utilize o [instalador USB](/pt-pt/install/install-over-usb/) com um computador e um cabo USB de dados.

Este painel requer a versão 1.0.5 ou posterior da aplicação do painel, que acrescenta o perfil `zx-smt97`.

Estas informações sobre o painel de 9,7 polegadas da **Electron** (ELC) provêm do [relato de um proprietário sobre o hardware](https://github.com/panel-assistant/ha-integration/issues/37).

<a id="initial-debugging-access"></a>

## Acesso inicial à depuração

- **ADB pela rede na porta TCP 5555 sem computador:** por confirmar. Ainda não se conhece nenhum método.
- **Procedimento inicial de depuração USB:** por confirmar. Consulte o fornecedor.
- **Root:** por confirmar. As verificações de root exigem uma ligação ADB que já esteja a funcionar.

<a id="what-the-owner-reported"></a>

## O que o proprietário relatou

|                         |                                                                                                       |
| ----------------------- | ----------------------------------------------------------------------------------------------------- |
| Identificação do perfil | Modelo e dispositivo `rk3566_t`; firmware `ZX-SMT97-R128V1.2A-GG-9.7-J4.62-20250106`                  |
| SoC                     | Rockchip rk3566                                                                                       |
| Android                 | 13 (API 33), compilação `userdebug`, SELinux em modo permissivo                                       |
| Painel de controlo      | Funciona na orientação vertical, incluindo um cartão com imagem da câmara em direto                   |
| Brilho e suspensão      | Funcionam a partir do Home Assistant. O botão de alimentação ainda não é comunicado ao Home Assistant |
| LED RGB                 | Funciona, incluindo a cor e os efeitos                                                                |
| Sensor de luz           | Só apresenta leituras em incrementos grandes                                                          |
| Proximidade             | Sem leituras. O gesto de passar a mão não reativa o painel                                            |
| Altifalante e microfone | Funcionam, incluindo a deteção local da palavra de ativação                                           |
| Relés                   | **Dois**, GPIO 4 (relé 1) e GPIO 5 (relé 2) em `/dev/gpio_control`                                    |

O [SMT156](/pt-pt/hardware/panels/electron/smt156/) indica o mesmo modelo e dispositivo. No SMT97T, o nome do firmware (`ro.build.display.id`) começa por `ZX-SMT97`.

<a id="relays"></a>

## Relés

A partir da versão 1.0.5, a aplicação do painel comuta ambos os relés sem root nem ferramenta auxiliar. Ainda ninguém confirmou este funcionamento num SMT97T a executar o Panel Assistant. Os relés só aparecem no Home Assistant se a interface de relés do fabricante, `/dev/gpio_control`, estiver presente.

[Informe-nos](https://github.com/panel-assistant/android/issues/new/choose) se ambos os relés comutam e comunicam o respetivo estado.
