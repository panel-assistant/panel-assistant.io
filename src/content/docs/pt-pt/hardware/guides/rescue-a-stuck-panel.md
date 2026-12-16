---
title: Recuperar um painel bloqueado
description: Passos simples para recuperar painéis de parede Android sem botões, da segurança elétrica e das soluções que preservam os dados aos métodos de recuperação do fabricante.
sidebar:
  label: Recuperar um painel bloqueado
  order: 4
---

A maioria dos guias de recuperação do Android começa por indicar que deve manter premidos os botões de baixar o volume e de ligar. Os painéis de parede raramente têm esses botões. Se o ecrã ficar preto, o iniciador bloquear ou uma atualização parar a meio, é fácil pensar que o equipamento está avariado.

Na maioria dos casos, há solução. Comece pelas verificações de segurança abaixo e experimente primeiro as soluções que preservam os dados. Só deve desinstalar uma aplicação com perda de dados ou recorrer a um método de recuperação do fabricante se não conseguir aceder ao painel de outra forma.

:::caution
Este guia explica como recuperar o seu próprio painel com as ferramentas normais do Android, um teclado USB e os modos de recuperação do fabricante. Ficam de fora o desbloqueio do carregador de arranque, a obtenção de acesso root e o contorno das proteções do fabricante.
:::

## Segurança elétrica e cabos

Antes de usar qualquer ferramenta de recuperação, verifique a segurança da alimentação elétrica e o cabo USB.

:::danger
**Desligue o disjuntor da rede elétrica** e retire o painel da caixa de parede antes de abrir qualquer tampa traseira ou ligar um cabo USB a um computador. Se a porta USB ficar por trás da base de parede que fornece alimentação da rede elétrica, nunca ligue o painel à rede elétrica e à porta USB do computador ao mesmo tempo.
:::

- **Use um cabo USB que transfira dados.** Os cabos que servem apenas para carregar são a causa mais comum de o computador não detetar o painel. Em caso de dúvida, experimente primeiro o cabo com um telemóvel e confirme que permite transferir dados.
- **Use a porta OTG.** Muitos painéis de parede têm uma porta USB apenas para periféricos (modo anfitrião) e uma porta **OTG** separada (muitas vezes USB-C ou micro-USB rebaixada) para comunicar com um computador. Ligue o computador à porta OTG.

## Etapa 1. Recuperar sem apagar dados

A maioria dos bloqueios dos painéis de parede deve-se a problemas de software, como um iniciador de terceiros bloqueado, uma atualização do WebView com falhas, uma aplicação de ecrã inicial desativada ou uma definição incorreta do tamanho do ecrã. Muitas vezes o Android continua a funcionar, pelo que deve experimentar primeiro estas soluções reversíveis, sem apagar dados das aplicações nem gravar firmware.

### Opção A. Ligar um teclado USB sem usar um computador

Se o ecrã tátil estiver bloqueado ou o ADB estiver desativado, ligue um teclado USB normal à porta USB ou OTG do painel. Se necessário, use um adaptador de USB-A para USB-C.

- **`Win + I`** abre diretamente as Definições do Android (Android 10 ou posterior).
- **`Win + N`** abre o painel de notificações. Carregue no ícone de roda dentada para abrir as Definições.
- **`Alt + Tab`** muda para outra aplicação se a que está em primeiro plano estiver bloqueada.
- **`Esc`** volta atrás e **`Win + Enter`** regressa ao ecrã inicial.
- **No modo Recovery do Android**, use as **setas para cima e para baixo** e **Enter** para percorrer os menus se o painel não tiver botões de volume ou de ligar.

### Opção B. Recuperar o painel por ADB a partir de um computador

Instale no computador as ferramentas gratuitas da Google para a plataforma Android (`adb`).

- **Windows**. Descarregue o [ZIP oficial do Android SDK Platform Tools](https://developer.android.com/tools/releases/platform-tools), extraia-o para uma pasta simples como `C:\platform-tools` e abra o **PowerShell** nessa pasta.
- **macOS**. Execute `brew install --cask android-platform-tools` no Terminal.
- **Linux (Debian/Ubuntu)**. Execute `sudo apt install adb fastboot`.

Em seguida, ligue-se ao painel e guarde o identificador exato em `TARGET` (ou `$TARGET` no PowerShell). Assim, cada comando destina-se apenas a esse painel, mesmo que esteja ligado outro dispositivo Android. Use apenas um dos dois blocos de comandos para o seu computador, **pela rede** ou **por USB-OTG**.

**macOS e Linux (Terminal), pela rede**. O ADB pela rede já está ativo no arranque no Smatek S9E, no Sunworld YC-SM55P com Android 14 V0.02, no ZHICAI SMT1019 V2.0 e no Sonoff NSPanel Pro com o modo de programador ativado.

```bash
PANEL_IP=192.168.1.50        # replace with your panel's IP address
TARGET="$PANEL_IP:5555"
adb connect "$TARGET"
adb devices
```

**macOS e Linux (Terminal), por USB-OTG**. Execute primeiro `adb devices` para ver o número de série USB do painel e defina depois `TARGET` com esse valor.

```bash
adb devices
TARGET=YOUR_USB_SERIAL       # replace with the serial printed by adb devices
```

**Windows (PowerShell, na pasta `C:\platform-tools`), pela rede**

```powershell
$PANEL_IP = "192.168.1.50"   # replace with your panel's IP address
$TARGET = "${PANEL_IP}:5555"
.\adb.exe connect $TARGET
.\adb.exe devices
```

**Windows (PowerShell, na pasta `C:\platform-tools`), por USB-OTG**. Execute primeiro `.\adb.exe devices` para ver o número de série USB do painel e defina depois `$TARGET` com esse valor.

```powershell
.\adb.exe devices
$TARGET = "YOUR_USB_SERIAL"  # replace with the serial printed by adb devices
```

Procure o painel na lista com o estado `device` (e não `unauthorized`). Se aparecer como `unauthorized`, olhe para o ecrã do painel e toque em **Permitir**. Se a lista estiver vazia, volte a verificar o cabo e a porta OTG.

Quando o painel responder, execute só o comando reversível correspondente ao problema. No PowerShell para Windows, use `.\adb.exe -s $TARGET` e `$VAR = "value"` em vez de `adb -s "$TARGET"` e `VAR=value`, respetivamente. Estes comandos preservam os dados das aplicações.

```bash
# Wake a stuck black screen and raise brightness
adb -s "$TARGET" shell input keyevent 224
adb -s "$TARGET" shell settings put system screen_brightness 180

# Open Android Settings directly, bypassing a broken launcher
adb -s "$TARGET" shell am start -a android.settings.SETTINGS

# Undo a bad display size or density override
adb -s "$TARGET" shell wm size reset && adb -s "$TARGET" shell wm density reset

# Temporarily disable a misbehaving third-party app or launcher (keeps its data; reversible with pm enable)
BROKEN_PKG=com.example.launcher   # replace with the misbehaving package name
adb -s "$TARGET" shell pm disable-user --user 0 "$BROKEN_PKG"

# Re-enable a disabled stock launcher or restore a working home app
STOCK_LAUNCHER=com.android.launcher3
HOME_ACTIVITY=com.android.launcher3/.Launcher
adb -s "$TARGET" shell pm enable "$STOCK_LAUNCHER"
adb -s "$TARGET" shell cmd package set-home-activity "$HOME_ACTIVITY"

# Re-enable the stock system WebView
adb -s "$TARGET" shell pm enable com.android.webview
```

## Desinstalar uma aplicação com falhas ou uma atualização independente do WebView (apaga os dados dessa aplicação)

:::caution
`adb uninstall` **apaga permanentemente as definições e os dados locais dessa aplicação**. Experimente primeiro o comando `pm disable-user` acima. Desinstale apenas uma aplicação de terceiros com falhas ou uma atualização independente do WebView cujos dados não precise de guardar. Para remover o próprio Panel Assistant, use **Remover deste painel** no Home Assistant. Consulte [Antes de remover o ha-paneld](/pt-pt/manage/removal-risks/).
:::

```bash
# Permanently remove a broken third-party app or standalone WebView update and its data
BROKEN_PKG=com.example.brokenapp   # replace with the exact package name to remove
adb -s "$TARGET" uninstall "$BROKEN_PKG"
```

## Etapa 2. Métodos de recuperação do fabricante

Use estes métodos apenas se não conseguir aceder ao painel pela etapa 1. Um restauro de fábrica ou a gravação de uma imagem completa apaga os dados do utilizador no painel.

### Preparar as ferramentas Rockchip (apenas para painéis Rockchip)

A maioria dos painéis abaixo usa um processador Rockchip. Só precisa destas ferramentas se o ADB não conseguir aceder ao painel e for restaurar uma imagem oficial do firmware de fábrica por USB-OTG.

- **Windows**. Instale o `DriverAssitant_v5.1.1` da Rockchip (`DriverInstall.exe`) e **reinicie o Windows**. Até reiniciar, o Windows pode não associar corretamente o controlador ao dispositivo USB Rockchip. Depois de reiniciar, abra o `RKDevTool` (`v3.30`) e procure `Found One LOADER Device` (ou `Found One MASKROM Device`) na barra de estado inferior.
- **macOS e Linux**. Instale o `rkdeveloptool` (`brew install rkdeveloptool` ou `sudo apt install rkdeveloptool`) e verifique a deteção com `rkdeveloptool ld`. Quando a ferramenta detetar o painel, aparece `Loader` ou `Maskrom`.

Depois de restaurar o firmware, aguarde **3 a 5 minutos** pelo primeiro arranque do Android sem cortar a alimentação. Se interromper a alimentação durante o primeiro arranque, as placas Sonoff e Smatek podem voltar a entrar em ciclos de recuperação. Desligue o cabo USB do computador antes de voltar a montar o painel na caixa de parede.

### Métodos de recuperação por painel

| Família de painéis                                                                                                                                             | Botões ou interruptores                                                              | Entrada em recuperação sem botões de volume ou de ligar                                                                                                                                                                                                                                   | Carregador de arranque ou restauro de fábrica                                                                                                                                                                                                                                                                      | Avisos importantes                                                                                                                                                                                                                                                                                                                                                                              |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **[Sonoff NSPanel Pro 86P, 120P e Gen2 86](/pt-pt/hardware/panels/sonoff/)**                                                                                   | Nenhum na moldura frontal                                                            | **5 ciclos de alimentação interrompidos.** Corte a alimentação durante o logótipo de arranque, antes de o Android terminar de carregar. Aguarde 5 segundos e volte a ligar. Repita 5 vezes para entrar em Recovery.                                                                       | Se o ADB responder, execute `adb -s "$TARGET" reboot recovery` ou `adb -s "$TARGET" reboot loader`. Caso contrário, desligue a alimentação da rede elétrica, ligue o USB-OTG e use as ferramentas Rockchip ou consulte as [notas por painel](/pt-pt/hardware/guides/firmware-backup-and-restore/#per-panel-notes). | Nunca apague `STSN`, `keypart`, `smatek`, `security`, `trust`, `vendor_storage` ou `misc`. Contêm números de série, chaves, endereços MAC e os dados que preservam o estado dos relés Gen2. Nunca grave ficheiros de rádio `.gbl` do MG21 de 1.ª geração num painel MG24 Gen2.                                                                                                                  |
| **[Smatek S9E](/pt-pt/hardware/panels/smatek/s9e/)**                                                                                                           | Quatro botões de função à frente (sem combinação de volume e ligar para recuperação) | **O ADB pela rede (`:5555`) está ativo em cada arranque** nas versões `1.0.2` e `1.1.0`. Experimente primeiro `adb connect "$TARGET"`. A versão `1.0.2` também mantém a entrada em recuperação por 5 ciclos de alimentação. A versão **`1.1.0` elimina esse método**.                     | Se o ADB responder, execute `adb -s "$TARGET" reboot recovery` ou `adb -s "$TARGET" reboot loader`. Caso contrário, desligue a alimentação da rede elétrica e restaure a imagem `.img` de fábrica por USB-OTG, com o `RKDevTool` ou o `rkdeveloptool`.                                                             | Verifique se a unidade funciona com alimentação da rede elétrica (`100–240 V`) ou por PoE ou corrente contínua (`S9PE-NZ`). Desligue-a da rede elétrica antes de ligar o USB-OTG. Na versão `1.1.0`, mantenha pelo menos 100 MB livres em `/data` para evitar que `storage_detection.sh` apague automaticamente `/data`. Nunca apague `vendor_storage`, `security`, `trust` ou `baseparameter`. |
| **[ZHICAI SMT1019, Electron WF2489T e SMT156](/pt-pt/hardware/panels/electron/wf2489t/)**                                                                      | **Botão de atualização num orifício rebaixado**                                      | Mantenha premido o botão com um ejetor de SIM ou um clipe enquanto liga o USB-OTG ao computador. Solte-o quando o `RKDevTool` mostrar `Found One LOADER Device` ou quando `rkdeveloptool ld` mostrar `Loader`.                                                                            | No modo Loader, grave a imagem `.img` completa de fábrica com o `RKDevTool` (`Upgrade Firmware`) ou o `rkdeveloptool`. Se o ADB ainda responder, selecione **Switch** no `RKDevTool` ou execute `adb -s "$TARGET" reboot loader`.                                                                                  | **Nunca apague nem formate a partição `updatekey`**. Contém a calibração de proximidade de fábrica e os ficheiros de licença do DSP do microfone. No Windows, reinicie depois de instalar o `DriverAssitant_v5.1.1`.                                                                                                                                                                            |
| **[Sunworld / Portworld YC-SM55P](/pt-pt/hardware/panels/sunworld/yc-sm55p/)**                                                                                 | Interruptores na placa interna (`RECOVERY`, `MASKROM`, `RESET`)                      | **O ADB por USB e pela rede (`:5555`) está ativo no arranque** no Android 14 `V0.02`. Experimente primeiro a etapa 1.                                                                                                                                                                     | Desligue a alimentação, abra a tampa traseira e mantenha premido o interruptor `RECOVERY` da placa enquanto alimenta o painel por USB-OTG para entrar em Loader/Recovery. Use `MASKROM` para a recuperação de baixo nível da Rockchip.                                                                             | O Android 14 `V0.02` é exclusivamente de 64 bits (apenas `arm64-v8a`). É normal que um APK de 32 bits não seja instalado. Isso não indica que o painel tenha ficado inutilizado.                                                                                                                                                                                                                |
| **[Tuya TPA10](/pt-pt/hardware/panels/tuya/tpa10/)**                                                                                                           | Botões de aumentar o volume (`vol-up`) e de ligar, na lateral                        | Mantenha premido o **botão físico inferior direito** ao ligar a alimentação pela **base de parede** para entrar no modo Recovery do Android. Para entrar no modo Loader da Rockchip, mantenha-o premido ao ligar **apenas a alimentação USB-C**, com o painel separado da base de parede. | Se o ADB responder, use `adb -s "$TARGET" reboot recovery` ou `adb -s "$TARGET" reboot loader`. Também pode usar o `RKDevTool` ou o `rkdeveloptool` por USB-C OTG.                                                                                                                                                 | Nunca apague `vendor_storage` nem misture imagens incompatíveis de `boot`, `dtbo` e `vbmeta` de diferentes revisões de hardware. As atualizações `2.9.604` e `3.x` do fabricante substituem a compilação `2.6.8`. Consulte a [página do TPA10](/pt-pt/hardware/panels/tuya/tpa10/) antes de as aceitar.                                                                                         |
| **[Família Shelly Wall Display](/pt-pt/hardware/panels/shelly/)**                                                                                              | Nenhum, exceto 4 botões laterais no XL                                               | Se o painel estiver acessível pela rede, siga o procedimento de reposição no próprio dispositivo Shelly ou use o pedido HTTP local `POST /rpc/Shelly.FactoryReset`. Se o ADB responder, desative ou remova a aplicação com falhas e volte a ativar `com.shelly.walldisplay`.              | A Shelly não publica imagens oficiais completas de recuperação de fábrica para Rockchip ou MediaTek. O firmware do V2 e do X2i **não** inclui a recuperação por 5 ciclos de alimentação.                                                                                                                           | **Aviso para o firmware `2.8.6` e `2.8.7`.** A função `Shelly.UninstallAllUpdates` foi removida e uma reposição de fábrica **não** repõe `/system/priv-app` na versão `2.8.5`. Nunca copie as partições `security` ou `trust` de uma unidade para outra.                                                                                                                                        |
| **[Família Meta Portal](/pt-pt/hardware/panels/meta/)**                                                                                                        | Botões físicos de aumentar e baixar o volume e de ligar/silenciar                    | Recupere de bloqueios de software por ADB via USB-C (`Settings → Debug → ADB enabled`) ou reinicie o dispositivo com o botão físico.                                                                                                                                                      | O carregador de arranque está bloqueado. O proprietário não dispõe de um método para gravar imagens.                                                                                                                                                                                                               | **Não faça uma reposição de fábrica num Meta Portal que funcione**, a menos que tenha confirmado que os servidores de início de sessão da Meta ainda ativam a sua conta. Uma reposição de fábrica apaga a configuração de ativação e deixa o painel preso no início de sessão online da Meta.                                                                                                   |
| **[Lenovo ThinkSmart View](/pt-pt/hardware/panels/lenovo/thinksmart-view/) e [Amazon Echo Show](/pt-pt/hardware/panels/amazon/echo-show-5-gen2/) (LineageOS)** | Botões físicos de aumentar e baixar o volume                                         | Mantenha premido **Aumentar volume** (ou **Baixar volume**, conforme o modelo) ao ligar para entrar no modo Recovery do LineageOS.                                                                                                                                                        | Selecione **Apply update → Apply from ADB** e execute `adb -s "$TARGET" sideload lineage.zip` para reparar o sistema sem apagar os seus dados.                                                                                                                                                                     | Aplica-se apenas a unidades que já executam o LineageOS preparado pelo proprietário. O firmware de origem bloqueado fica de fora.                                                                                                                                                                                                                                                               |

## Cópia de segurança e restauro de partições

Se planeia copiar ou restaurar partições individuais num painel Rockchip compatível que ainda arranca, leia primeiro [Cópia de segurança e restauro do firmware](/pt-pt/hardware/guides/firmware-backup-and-restore/). Ao restaurar partições individuais em vez de uma imagem completa de fábrica, nunca apague `vendor_storage`, `misc`, `baseparameter`, `security`, `trust` ou `updatekey` nem grave nessas partições imagens de outra unidade.
