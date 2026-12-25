---
title: Sonoff NSPanel Pro
description: Características de hardware dos Sonoff NSPanel Pro 86P e 120P originais, painéis com Rockchip PX30 e rádio Zigbee integrado.
vendor: Sonoff
panelIndex: true
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
sidebar:
  label: Visão geral
  order: 0
---

[Ative o adb](#gaining-adb-and-root-access) na aplicação eWeLink do telemóvel e, em seguida, [instale a aplicação do painel](/pt-pt/install/installing-ha-paneld/).

Esta página abrange o **[86P](/pt-pt/hardware/panels/sonoff/nspanel-pro-86p/)** e o **[120P](/pt-pt/hardware/panels/sonoff/nspanel-pro-120p/)**, mas não o **[NSPanel Pro Gen2 86](/pt-pt/hardware/panels/sonoff/nspanel-pro-gen2-86/)** com dois relés.

<a id="gaining-adb-and-root-access"></a>

## Obter acesso adb e root

:::caution
**Num 120P, a alimentação do painel pela porta USB iniciou uma atualização de fábrica que apagou as aplicações e as definições.** No 120P, experimente primeiro o método da eWeLink. Utilize USB apenas se estiver preparado para voltar a configurar o painel.
:::

O adb permite que um computador ou o Home Assistant instale aplicações no painel. **Não há palavra-passe para o adb**. Antes de qualquer passo que inclua um comando `adb`, [instale o adb no computador](/pt-pt/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

<a id="1-turn-on-adb"></a>

### 1. Ativar o adb

**Firmware 1.3.2 ou posterior, ou se não souber qual é a sua versão:**

1. Associe o painel à sua conta eWeLink.
2. Na **aplicação eWeLink** do telemóvel, e não no painel, abra as _Definições do dispositivo_ do painel.
3. Toque oito vezes em **ID do dispositivo** ou até aparecer o _Modo de programador_.
4. Ative aí o adb.

Em algumas versões do firmware, este procedimento também ativa o adb pela rede, pelo que pode manter a caixa fechada.

Para verificar, execute `adb connect <panel-ip>:5555` no computador. Consulte o endereço do painel na lista de dispositivos ligados ao router.

Se a ligação for estabelecida, ignore os comandos do passo 2. Caso contrário, siga os passos de ligação por USB para firmware antigo. No 120P, estes passos podem apagar as aplicações e as definições do painel.

**Firmware antigo:** utilize a porta USB no interior da caixa.

1. Desligue a alimentação elétrica no disjuntor. Mantenha-a desligada enquanto o painel estiver ligado a um computador.
2. No 86P, retire os parafusos traseiros e desligue o conector do ecrã tátil. A porta fica atrás da tampa traseira e da placa de circuitos.
3. Ligue o computador por USB. No 120P, esta operação pode apagar as aplicações e as definições do painel.

A porta do 120P também fica no interior da caixa, mas o passo 2 descreve apenas o 86P.

**Apenas se a aplicação eWeLink não disponibilizar o modo de programador** (segundo relatos sobre algumas versões do firmware a partir da 1.4), force o arranque em modo de recuperação. **Este procedimento apaga as aplicações e as definições do painel.** Também repõe o firmware da partição de recuperação, muitas vezes a versão mais antiga que vinha de fábrica.

1. Transfira o [Ultra Small Launcher](https://blakadder.com/nspanel-pro-sideload/#install-a-launcher) para o computador.
2. Desligue a alimentação elétrica no disjuntor, abra a caixa e ligue um computador por USB. Mantenha a alimentação elétrica desligada enquanto o computador estiver ligado ao painel.
3. Desligue e volte a ligar a alimentação do painel **cinco vezes** durante a animação de arranque da Sonoff. Nunca utilize o disjuntor para o fazer enquanto a caixa estiver aberta.
4. Durante o arranque em modo de recuperação, execute `adb install ultra-small-launcher.apk`.
5. Após o reinício, defina esse iniciador (aplicação do ecrã inicial) como predefinido.
6. Aceda a _Definições, Sistema, Acerca do tablet, Número da compilação_, toque sete vezes no número da compilação e ative a depuração USB.

<a id="2-switch-to-network-adb"></a>

### 2. Passar para o adb pela rede

Execute estes comandos no computador enquanto o adb estiver a funcionar por USB:

```bash
adb tcpip 5555
adb shell ip -o a            # find the panel IP
adb connect <panel-ip>:5555
adb shell su 0 setprop persist.adb.tcp.port 5555   # keep network adb on after a restart
```

Para instalar uma aplicação sua, execute `adb -s <panel-ip>:5555 install your-app.apk`.

<a id="3-root"></a>

### 3. Acesso root

O acesso root é opcional. A aplicação do painel [instala-se e funciona sem ele](/pt-pt/hardware/guides/root-access/#what-root-is-for). Neste painel, o acesso root permite à aplicação desligar completamente a retroiluminação.

O acesso root é permanente, mesmo após uma reposição das definições de fábrica. Os painéis com acesso root registados na eWeLink também [perdem definitivamente algumas funcionalidades da nuvem](/pt-pt/hardware/guides/firmware-backup-and-restore/#per-panel-notes).

Para obter acesso root, a aplicação do painel precisa de uma instalação permanente do `su`, o programa que concede acesso root às aplicações. A versão testada é **SuperSU `su` 2.76**:

```bash
adb root
adb disable-verity          # only if remount is refused; this reboots the panel
adb remount                 # or: adb shell mount -o remount,rw /system
adb push su /system/xbin/su
adb shell chmod 06755 /system/xbin/su
```

Não desative as aplicações eWeLink (`com.eWeLinkNSPro.dev`, `com.eWeLinkControlPanel`) até que o adb e o `su` funcionem ambos de forma fiável. Também precisa de outra forma de ir para o ecrã inicial e voltar atrás, como as ações de navegação da aplicação do painel. No firmware 4.x, desativar `com.eWeLinkControlPanel` pode deixar o gateway Zigbee desligado, a menos que o [interruptor do router Zigbee](#zigbee-gateway) esteja ligado.

Fontes: guias de [instalação manual](https://blakadder.com/nspanel-pro-sideload/) e [opções ocultas](https://blakadder.com/nspanel-pro-secrets/) de blakadder.

<a id="webview-update-this-first"></a>

## WebView: atualizar primeiro

O WebView do sistema apresenta o painel de controlo. As instalações e atualizações da aplicação do painel iniciadas no Home Assistant podem instalar um WebView compatível e verificado.

Se a atualização ficar por concluir, escolha **Tentar novamente** na reparação de atualização do painel. O [método manual alternativo](/pt-pt/hardware/guides/update-the-webview/#manual-fallback) é a atualização por adb.

Um 86P com firmware 3.5.1 vinha com o Chromium 107 (`107.0.5304.105`), demasiado antigo para um painel de controlo atual do Home Assistant. Após uma atualização por adb, executa o Chromium 138. Verifique primeiro a versão instalada.

<a id="variants-86p-and-120p"></a>

## Variantes: 86P e 120P

|                               | 86P                                                                   | 120P                                                                                                |
| ----------------------------- | --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Ecrã                          | Quadrado de **480×480**, cerca de 4 pol., 160 dpi, apenas na vertical | **750×1334** na vertical, 240 dpi (valor substituído por 250), com orientação horizontal disponível |
| Chip                          | Rockchip **PX30**                                                     | Rockchip **RK3326-S**, da mesma família                                                             |
| `ro.product.version`          | `NSPanel86P_x.y.z` ou `s6_android_x.y.z`                              | `NSPanel120P_x.y.z`                                                                                 |
| Imagens completas de firmware | Até à versão **3.0.0** e versão **4.0.12**                            | Apenas **4.0.12**                                                                                   |

Ambos têm:

- Android 8.1 (API 27), arm64-v8a, 2 GB de RAM e cerca de 3,5 GB de armazenamento em `/data`
- Zigbee 3.0, Wi-Fi e Bluetooth, mas sem NFC, infravermelhos, Ethernet ou ligação móvel
- um microfone e um altifalante compatíveis com o [assistente de voz](/pt-pt/manage/voice-assistant/)

Ambos comunicam `px30_evb` como modelo. Para os distinguir, verifique o tamanho do ecrã ou execute `adb shell getprop ro.product.version`.

<a id="firmware-quirks-by-version"></a>

### Particularidades do firmware por versão

Em ambos os modelos, a opção mais prudente é manter a versão **4.0.12**. Teste qualquer versão mais recente num único painel primeiro. A gravação só foi testada em hardware até à versão **4.4.0**.

Esta tabela utiliza os números de versão apresentados na aplicação eWeLink, não os de `ro.product.version`.

| Firmware              | O que muda                                                                                                                                                                                                                                          | O que fazer                                                                                                                                       |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1.4 e posteriores** | Há relatos de que o modo de programador foi removido, mas alguns proprietários confirmam que funciona nas versões 1.7.0 e 3.4.0. As versões 4.x examinadas ainda o incluem                                                                          | [Experimente primeiro a aplicação eWeLink](#gaining-adb-and-root-access). O método alternativo **apaga as aplicações e as definições do painel**. |
| **4.0.0**             | Inclui a loja de aplicações F-Droid                                                                                                                                                                                                                 | Confirme se tanto **APP** como **OS** indicam a versão 4.0.0 ou posterior.                                                                        |
| **4.5.1 e 4.5.2**     | Muitos proprietários referem reinícios repetidos em ambos os modelos, a intervalos de cerca de 10 a 60 minutos. Não reproduzimos o problema                                                                                                         | Utilize a versão 4.0.12 ou teste uma versão posterior num único painel.                                                                           |
| **4.5.3**             | Deteção automática de dispositivos Matter. Atualiza o firmware do sistema no 120P, mas apenas as aplicações no 86P                                                                                                                                  | Não há indícios de reinícios repetidos específicos desta versão.                                                                                  |
| **4.6.0**             | Portal Web local em `nspanelpro.local`. Abrange a exportação por MQTT Discovery para o Home Assistant e a ponte Matter, ambas [introduzidas na versão 4.1.0](/pt-pt/hardware/firmware/nspanel-pro/)                                                 | A versão 4.6.2 atualiza apenas as aplicações.                                                                                                     |
| **4.7.0**             | Controlo do interruptor BASIC-1GS no ecrã. [Alguns proprietários referem](https://forum.ewelink.cc/t/nspanel-pro-v4-7-0-feeback/208789) problemas de ligação dos subdispositivos, ainda por verificar                                               | Um reinício resolveu o problema para alguns proprietários, mas não para todos.                                                                    |
| **4.8.0**             | Rotação do ecrã, mais dispositivos Zigbee e controlo do Smart Security a partir do Home Assistant. A equipa da eWeLink [descreveu uma opção de atualização automática](https://forum.ewelink.cc/t/nspanel-pro-roadmap-and-co-created-future/206240) | Desconhece-se a estabilidade. Verifique a definição de atualização automática, caso contrário o painel poderá atualizar-se sozinho.               |
| **4.9.x**             | `com.eWeLinkControlPanel` acrescenta um gateway Bluetooth BTHome                                                                                                                                                                                    | Se o painel executar um proxy Bluetooth, desative essa aplicação. Leia primeiro [quando é seguro fazê-lo](#3-root).                               |

Consulte o [histórico de alterações da Sonoff](https://sonoff.tech/en-us/blogs/news/sonoff-nspanel-pro-version-update-information-and-faq) para ver as notas de lançamento e a página [Firmware do NSPanel Pro](/pt-pt/hardware/firmware/nspanel-pro/) para transferir e gravar o firmware. Antes de alterar o firmware, leia [Cópia de segurança e restauro do firmware](/pt-pt/hardware/guides/firmware-backup-and-restore/#per-panel-notes). Não utilize `rkdeveloptool` neste painel.

Utilize o firmware do modelo exato. O Tuya S6E e o T6E têm hardware diferente e a compatibilidade com estes modelos continua por verificar. Seaky avisa que uma atualização da Sonoff [pode impedir o arranque de uma variante diferente do T6E](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643). Relatos de proprietários: [S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614475852) e [S6](https://github.com/seaky/nspanel_pro_roottool_apk/issues/3#issuecomment-2141513944).

<a id="zigbee-gateway"></a>

## Gateway Zigbee

Com a aplicação do painel instalada, o painel pode funcionar como **router** Zigbee e ampliar a sua rede ZHA ou Zigbee2MQTT existente. É necessário o firmware **2.2.0 ou posterior**, que inclui o software de gateway Zigbee da própria Sonoff. Sem esse software, o interruptor abaixo não aparece.

1. Permita a entrada de dispositivos na rede no ZHA ou Zigbee2MQTT.
2. Ligue `switch.<panel>_zigbee_router`.
3. No firmware 4.x, selecione também **Pedir entrada na rede** no separador Configurar da aplicação do painel. Nestas versões, ligar o interruptor por si só não inicia a procura de uma rede.

O painel aparece então como router no ZHA ou Zigbee2MQTT. Se não tiver aderido à rede ao fim de 15 minutos, tente novamente ou desligue o interruptor. As tentativas repetidas de adesão podem consumir muitos recursos da CPU.

No firmware 3.x e anteriores, a aplicação do painel pode desligar o interruptor se o gateway funcionar mal. O sensor `sensor.<panel>_zigbee_gateway_health` indica o estado do gateway. Se não reconhecer a estrutura do gateway numa versão 4.x, indica `unknown`.

A aplicação do painel suporta a estrutura do gateway da versão 4.0.12. Uma versão 4.x posterior poderá exigir uma atualização da aplicação. Fontes da comunidade: casos [241](https://github.com/seaky/nspanel_pro_tools_apk/issues/241), [244](https://github.com/seaky/nspanel_pro_tools_apk/issues/244) e [255](https://github.com/seaky/nspanel_pro_tools_apk/issues/255) sobre as ferramentas de seaky.

Não está documentado nenhum router de fronteira Thread para este painel.

**Utilização elevada da CPU no firmware de fábrica 3.8.0:** um proprietário [confirmou uma falha no supervisor Zigbee do fabricante](https://github.com/panel-assistant/android/issues/34) num 120P. A falha pode ocupar um núcleo inteiro da CPU e impedir a recuperação do Zigbee. Um reinício só ajuda temporariamente.

A comunidade não encontrou a falha nas versões 4.0.12 e 4.6.0. A aplicação do painel pode avisá-lo quando deteta esta falha. Consulte [Ajustar o desempenho](/pt-pt/manage/performance/) antes de tentar uma reparação.

**Se utilizava o NSPanelTools:** remova-o antes de ativar os controlos do ecrã e dos sensores do Panel Assistant. Se o NSPanelTools instalou um gateway em `/vendor`, este permanece instalado e o Panel Assistant pode utilizá-lo.

Se preferir executar um coordenador Zigbee2MQTT ou ZHA completo no painel, consulte [seaky/nspanel_pro_zigbee](https://github.com/seaky/nspanel_pro_zigbee). Este substitui o gateway do fabricante.

<a id="sensors-light-and-proximity-are-app-direct"></a>

## Sensores: leitura direta da luz e da proximidade pela aplicação

A aplicação do painel lê os sensores de luz e proximidade sem acesso root. Existe também um acelerómetro, mas não há sensores de temperatura ou humidade.

Execute a configuração guiada da proximidade, pois as leituras variam consoante a unidade, o modelo e o firmware. Um valor elevado em repouso é normal.

- **Firmware antigo:** leituras com vários níveis de proximidade.
- **Desde uma versão entre a 3.0.0 e a 3.4 (os relatos divergem) até à 4.0.12:** na maioria dos casos, apenas perto ou longe. Um proprietário de um 86P ainda tinha leituras com vários níveis de proximidade na versão 3.7.0.
- **4.0.12:** o 86P volta a ter leituras com vários níveis de proximidade. O 120P continua a indicar apenas perto ou longe.

Fontes: casos [142](https://github.com/seaky/nspanel_pro_tools_apk/issues/142), [144](https://github.com/seaky/nspanel_pro_tools_apk/issues/144), [171](https://github.com/seaky/nspanel_pro_tools_apk/issues/171) e [262](https://github.com/seaky/nspanel_pro_tools_apk/issues/262) sobre as ferramentas de seaky.

## LED

Não foi encontrado nenhum LED RGB controlável.

<a id="performance-expectations"></a>

## Desempenho esperado

Este é o painel com o [desempenho mais modesto](/pt-pt/hardware/#performance-comparison) entre os que têm suporte completo. Os painéis de controlo grandes com muitos cartões, imagens grandes ou gráficos com históricos longos podem sofrer interrupções e recarregar-se. Comece pelo filtro automático de entidades do painel de controlo descrito em [Ajustar o desempenho](/pt-pt/manage/performance/).

<a id="also-sold-as"></a>

## Também vendido como

NSPanel Pro 86, NSPanel Pro 120, NSPanel Pro Gen1, SN_3326S, SN-RKPX30-NSP-01, nspanel-pro-ver120.
