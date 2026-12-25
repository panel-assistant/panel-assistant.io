---
title: Recuperar um painel bloqueado
description: Passos para recuperar um painel de parede Android bloqueado, a começar pela segurança elétrica e pelas soluções que preservam os dados.
sidebar:
  label: Recuperar um painel bloqueado
  order: 4
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Ecrã preto, ecrã inicial bloqueado ou atualização parada a meio? Leia primeiro as instruções de segurança abaixo.

Ligue um teclado USB e experimente a [Opção A](#option-a-plug-in-a-usb-keyboard). Se não resultar, use a [Opção B](#option-b-recover-over-adb) com um computador.

<a id="safety-and-cables-first"></a>

## Primeiro, a segurança elétrica e os cabos

:::danger
**Desligue o disjuntor da rede elétrica** e retire o painel da caixa de parede. Faça-o antes de abrir qualquer tampa traseira ou ligar o cabo USB de um computador ao painel. Se a porta USB ficar por trás da base de parede que fornece alimentação da rede elétrica, nunca ligue o painel à rede elétrica e à porta USB do computador ao mesmo tempo.
:::

- **Use um cabo USB que transfira dados.** O computador não consegue detetar o painel com um cabo que sirva apenas para carregar.
- **Use a porta OTG para ligar o computador.** Muitas vezes é uma porta USB-C ou micro-USB rebaixada.

<a id="stage-1-rescue-without-wiping"></a>

## Etapa 1. Recuperar sem apagar dados

<a id="option-a-plug-in-a-usb-keyboard"></a>

### Opção A. Ligar um teclado USB

Ligue qualquer teclado USB normal à porta USB ou OTG do painel. Se necessário, use um adaptador.

- **`Win + I`**: abra as Definições do Android (Android 14 ou posterior).
- **`Win + N`**: nos painéis mais antigos, abra o painel de notificações e clique no ícone de roda dentada para abrir as Definições.
- **`Alt + Tab`**: mude para outra aplicação se a atual estiver bloqueada.
- **`Win + Backspace`** e **`Win + Enter`**: volte atrás e regresse ao ecrã inicial, respetivamente.
- **Setas para cima e para baixo** e **Enter**: percorra os menus do modo de recuperação do Android.

<a id="option-b-recover-over-adb"></a>

### Opção B. Recuperar por ADB

O ADB envia comandos do computador para o painel. Instale o Android Platform Tools (`adb`) no computador:

- **Windows**: descarregue o [ZIP do Platform Tools](https://developer.android.com/tools/releases/platform-tools). Extraia-o para `C:\platform-tools` e abra o **PowerShell** nessa pasta.
- **macOS**: execute `brew install --cask android-platform-tools` no Terminal.
- **Linux (Debian/Ubuntu)**: execute `sudo apt install adb fastboot`.

Se a opção **Manter o ADB desativado** estiver ativa nas definições do próprio painel, desative-a. Enquanto o painel estiver ligado ao Home Assistant, esta opção bloqueia o ADB tanto pela rede como por USB.

Execute **um só** dos blocos abaixo, conforme o computador e a ligação que usa. O bloco define `TARGET`, que os comandos seguintes vão usar. Pode consultar o endereço IP do painel na lista de dispositivos do router.

Nestes painéis, o ADB pela rede já está ativo no arranque:

- Smatek S9E com `1.0.2` e `1.1.0`
- Sunworld YC-SM55P com Android 14 `V0.02` (o ADB por USB também está ativo)
- ZHICAI SMT1019 V2.0
- Sonoff NSPanel Pro com o modo de programador ativado

Nos restantes painéis, abra as Definições com a [Opção A](#option-a-plug-in-a-usb-keyboard) e [ative a depuração](/pt-pt/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).

**macOS e Linux, pela rede:**

```bash
PANEL_IP=192.168.1.50        # replace with your panel's IP address
TARGET="$PANEL_IP:5555"
adb connect "$TARGET"
adb devices
```

**macOS e Linux, por USB-OTG:**

```bash
adb devices
TARGET=YOUR_USB_SERIAL       # replace with the serial printed by adb devices
```

**Windows PowerShell, pela rede:**

```powershell
$PANEL_IP = "192.168.1.50"   # replace with your panel's IP address
$TARGET = "${PANEL_IP}:5555"
.\adb.exe connect $TARGET
.\adb.exe devices
```

**Windows PowerShell, por USB-OTG:**

```powershell
.\adb.exe devices
$TARGET = "YOUR_USB_SERIAL"  # replace with the serial printed by adb devices
```

O painel deve aparecer na lista com o estado `device`. Se aparecer como `unauthorized`, toque em **Permitir** no ecrã do painel. Se a lista estiver vazia, volte a verificar o cabo e a porta OTG.

Execute apenas o grupo de comandos correspondente ao problema. Nenhum destes comandos apaga dados das aplicações.

No Windows, use `.\adb.exe -s $TARGET` em vez de `adb -s "$TARGET"` e `$VAR = "value"` em vez de `VAR=value`.

```bash
# Wake a stuck black screen and raise brightness
adb -s "$TARGET" shell input keyevent 224
adb -s "$TARGET" shell settings put system screen_brightness 180

# Open Android Settings directly, bypassing a broken launcher
adb -s "$TARGET" shell am start -a android.settings.SETTINGS

# Undo a bad display size or density override
adb -s "$TARGET" shell wm size reset && adb -s "$TARGET" shell wm density reset

# Find a package name: apps added to the panel, then disabled apps
adb -s "$TARGET" shell pm list packages -3
adb -s "$TARGET" shell pm list packages -d

# Temporarily disable a misbehaving third-party app or launcher (keeps its data; reversible with pm enable)
BROKEN_PKG=com.example.launcher   # replace with the misbehaving package name
adb -s "$TARGET" shell pm disable-user --user 0 "$BROKEN_PKG"

# Re-enable a disabled stock launcher or restore a working home app
STOCK_LAUNCHER=com.android.launcher3   # replace with your panel's own launcher package
adb -s "$TARGET" shell pm enable "$STOCK_LAUNCHER"
# List the home screens on this panel, then put the right one in HOME_ACTIVITY
adb -s "$TARGET" shell cmd package query-activities --brief -a android.intent.action.MAIN -c android.intent.category.HOME
HOME_ACTIVITY=com.android.launcher3/.uioverrides.QuickstepLauncher   # replace with your panel's own home screen
adb -s "$TARGET" shell cmd package set-home-activity "$HOME_ACTIVITY"

# Re-enable the stock system WebView
adb -s "$TARGET" shell pm enable com.android.webview
```

<a id="removing-a-broken-app-or-standalone-webview-update"></a>

## Desinstalar uma aplicação com falhas ou uma atualização independente do WebView

A desinstalação **apaga permanentemente as definições e os dados locais dessa aplicação**. Experimente primeiro o comando `pm disable-user` acima. Desinstale apenas uma aplicação de terceiros com falhas ou uma atualização independente do WebView cujos dados não precise de guardar.

Para remover o próprio Panel Assistant, use antes **Remover deste painel** no Home Assistant. Leia primeiro [o que deve verificar antes de o remover](/pt-pt/manage/removal-risks/).

```bash
# Permanently remove a broken third-party app or standalone WebView update and its data
BROKEN_PKG=com.example.brokenapp   # replace with the exact package name to remove
adb -s "$TARGET" uninstall "$BROKEN_PKG"
```

<a id="stage-2-vendor-recovery-routes"></a>

## Etapa 2. Métodos de recuperação do fabricante

Use estes métodos apenas se não conseguir aceder ao painel na etapa 1. **Um restauro de fábrica ou a gravação de uma imagem completa apaga os dados do utilizador no painel.**

Num Sonoff, Smatek S9E ou Tuya TPA10, o ADB pode ainda responder. Nesse caso, execute `adb -s "$TARGET" reboot recovery` ou `adb -s "$TARGET" reboot loader`. Caso contrário, procure o seu painel abaixo.

Depois de restaurar o firmware, aguarde **3 a 5 minutos** pelo primeiro arranque do Android sem cortar a alimentação. Se interromper o arranque, as placas Sonoff e Smatek podem voltar a entrar em ciclos de recuperação. Desligue o cabo USB do computador antes de voltar a montar o painel na caixa de parede.

<a id="sonoff-nspanel-pro-86p-120p-and-gen2-86"></a>

### Sonoff NSPanel Pro 86P, 120P e Gen2 86

- **Se o ADB não responder:** use **5 ciclos de alimentação interrompidos** para iniciar um restauro de fábrica. **Isto apaga todo o conteúdo do painel, incluindo o Panel Assistant e as respetivas definições.** O painel volta ao firmware da partição de recuperação, muitas vezes a versão mais antiga com que saiu de fábrica.
  1. Mantenha a caixa fechada e o cabo USB desligado. Corte a alimentação enquanto aparece o logótipo de arranque, antes de o Android terminar de carregar.
  2. Aguarde 5 segundos e volte a ligar a alimentação.
  3. Repita 5 vezes.
- **Recuperação por USB (apenas 86P ou 120P):** desligue a alimentação da rede elétrica, ligue o USB-OTG e siga as [notas sobre o firmware de cada painel](/pt-pt/hardware/guides/firmware-backup-and-restore/#per-panel-notes). Não use `rkdeveloptool` em nenhum destes painéis.
- **Nunca apague** `STSN`, `keypart`, `smatek`, `security`, `trust`, `vendor_storage` ou `misc`.
- **Nunca grave** ficheiros de rádio `.gbl` do MG21 de 1.ª geração num painel MG24 Gen2.

Mais informações: [Painéis Sonoff](/pt-pt/hardware/panels/sonoff/).

### Smatek S9E

- **Apenas na versão `1.0.2`:** cortar a alimentação durante o arranque 5 vezes inicia a recuperação. **A versão `1.1.0` elimina este método.**
- **Verifique o tipo de alimentação** antes de ligar o USB-OTG: rede elétrica (`100–240 V`) ou PoE/DC (`S9PE-NZ`).
- **Se o ADB não responder:** desligue a alimentação da rede elétrica e restaure uma imagem `.img` completa de fábrica por USB-OTG com o [`RKDevTool` no Windows](#setting-up-rockchip-tools-rockchip-panels-only). Peça à assistência da Smatek a imagem para o seu modelo exato.
- **Na versão `1.1.0`, mantenha pelo menos 100 MB livres em `/data`.** Com menos espaço, `storage_detection.sh` pode apagar `/data` se o arranque não terminar em 180 segundos.
- **Nunca apague** `vendor_storage`, `security`, `trust` ou `baseparameter`.

Mais informações: [Smatek S9E](/pt-pt/hardware/panels/smatek/s9e/).

<a id="zhicai-smt1019-electron-wf2489t-and-smt156"></a>

### ZHICAI SMT1019, Electron WF2489T e SMT156

**Nunca apague nem formate a partição `updatekey`.**

1. Prepare as [ferramentas Rockchip](#setting-up-rockchip-tools-rockchip-panels-only).
2. Se o ADB ainda responder, clique em **Mudar** no `RKDevTool` ou execute `adb -s "$TARGET" reboot loader`.
3. Caso contrário, mantenha premido o **botão de atualização no orifício rebaixado** com um clipe ou um ejetor de SIM enquanto liga o USB-OTG ao computador. Solte-o quando o `RKDevTool` mostrar `Found One LOADER Device` ou quando `rkdeveloptool ld` mostrar `Loader`.
4. Grave a imagem `.img` completa de fábrica disponibilizada pelo fornecedor para este modelo exato com o `RKDevTool` (`Upgrade Firmware`) no Windows.

Mais informações: [Electron WF2489T](/pt-pt/hardware/panels/electron/wf2489t/).

### Electron WF1589T

Se o ADB responder, pode [restaurar a sua própria cópia de segurança](/pt-pt/hardware/guides/firmware-backup-and-restore/#if-you-ever-need-to-restore). Caso contrário, não se conhece nenhum método de recuperação.

### Sunworld / Portworld YC-SM55P

- **Se o ADB não responder:** desligue a alimentação e abra a tampa traseira. Mantenha premido o interruptor interno `RECOVERY` enquanto alimenta o painel por USB-OTG para entrar em Loader/Recovery. O interruptor `MASKROM` destina-se à recuperação de baixo nível da Rockchip.
- **Não é possível instalar APKs de 32 bits.** É normal, porque o Android 14 `V0.02` só suporta `arm64-v8a`.

Mais informações: [Sunworld YC-SM55P](/pt-pt/hardware/panels/sunworld/yc-sm55p/).

### Tuya TPA10

- **Não prima o botão no orifício rebaixado.**
- **Para entrar no modo de recuperação do Android:** mantenha premido o **botão físico inferior direito** ao ligar a alimentação pela **base de parede**.
- **Para entrar no modo Loader da Rockchip:** retire o painel da base de parede. Mantenha premido o mesmo botão ao ligar **apenas a alimentação USB-C**. Depois, use o `RKDevTool` por USB-C OTG ou [restaure a sua própria cópia de segurança](/pt-pt/hardware/guides/firmware-backup-and-restore/#if-you-ever-need-to-restore).
- **Nunca apague `vendor_storage`.** Nunca misture imagens de `boot`, `dtbo` e `vbmeta` de diferentes revisões de hardware.
- **Antes de aceitar uma atualização do fabricante**, consulte a [página do TPA10](/pt-pt/hardware/panels/tuya/tpa10/). As atualizações `2.9.604` e `3.x` do fabricante substituem a compilação `2.6.8`.

<a id="shelly-wall-display-family"></a>

### Família Shelly Wall Display

- **Se o painel estiver ligado à rede:** use a função de reposição no próprio dispositivo Shelly ou o pedido HTTP local `POST /rpc/Shelly.FactoryReset`.
- **Se o ADB responder:** desative ou remova a aplicação com falhas e volte a ativar `cloud.shelly.stargate`.
- **Nas versões de firmware `2.8.6` e `2.8.7`:** uma reposição de fábrica **não** repõe `/system/priv-app` na versão `2.8.5`. A função `Shelly.UninstallAllUpdates` foi removida.
- A Shelly não publica imagens oficiais completas de recuperação de fábrica para Rockchip ou MediaTek.
- **V2 / X2i:** cinco ciclos de alimentação interrompidos **não** iniciam a recuperação.
- **Nunca copie** as partições `security` ou `trust` de uma unidade para outra.

Mais informações: [Painéis Shelly Wall Display](/pt-pt/hardware/panels/shelly/).

<a id="meta-portal-family"></a>

### Família Meta Portal

**Não faça uma reposição de fábrica num Meta Portal que funcione**, a menos que tenha confirmado que os servidores de início de sessão da Meta ainda ativam a sua conta. Uma reposição apaga a configuração de ativação e deixa o painel preso no início de sessão online da Meta.

Reinicie o painel ou recupere-o por ADB via USB-C (`Settings → Debug → ADB enabled`). O carregador de arranque está bloqueado, pelo que não pode gravar uma imagem.

Mais informações: [Meta Portal](/pt-pt/hardware/panels/meta/).

<a id="lenovo-thinksmart-view-and-amazon-echo-show-lineageos"></a>

### Lenovo ThinkSmart View e Amazon Echo Show (LineageOS)

Apenas para unidades que já executam o LineageOS.

1. Mantenha premido **Aumentar volume** (ou **Baixar volume**, conforme o modelo) ao ligar para entrar no modo de recuperação do LineageOS.
2. Selecione **Aplicar atualização → Aplicar a partir do ADB**.
3. Execute `adb -s "$TARGET" sideload lineage.zip`. Isto repara o sistema sem apagar os seus dados.

Mais informações: [Lenovo ThinkSmart View](/pt-pt/hardware/panels/lenovo/thinksmart-view/) e [Amazon Echo Show](/pt-pt/hardware/panels/amazon/echo-show-5-gen2/).

<a id="setting-up-rockchip-tools-rockchip-panels-only"></a>

### Preparar as ferramentas Rockchip (apenas para painéis Rockchip)

- **Windows**: instale o `DriverAssitant_v5.1.1` da Rockchip (`DriverInstall.exe`) e **reinicie o Windows**. Abra o [`RKDevTool`](/pt-pt/hardware/tools/#rockchip-flashing-and-recovery) (`v3.30`) e procure `Found One LOADER Device` ou `Found One MASKROM Device`.
- **Debian ou Ubuntu**: execute `sudo apt install rkdeveloptool`.
- **macOS**: compile a ferramenta conforme descrito em [Preparar o rkdeveloptool](/pt-pt/hardware/guides/firmware-backup-and-restore/#setting-up-rkdeveloptool).

No macOS e no Linux, `rkdeveloptool ld` mostra `Loader` ou `Maskrom` quando o painel está ligado. Esta ferramenta não permite instalar uma imagem completa de fábrica. Para isso, use o `RKDevTool` no Windows.

Antes de gravar uma única partição, leia [Cópia de segurança e restauro do firmware](/pt-pt/hardware/guides/firmware-backup-and-restore/). Nunca apague `vendor_storage`, `misc`, `baseparameter`, `security`, `trust` ou `updatekey` nem grave nessas partições imagens de outro painel.

Se nenhum destes métodos resultar, consulte [Substituir um painel avariado](/pt-pt/manage/replace-a-panel/).
