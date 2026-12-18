---
title: 'Amazon Fire HD 10 (11.ª geração)'
description: 'Dados de hardware e guia de configuração como painel de parede para o Amazon Fire HD 10 (11.ª geração, 2021, KFTRWI / trona) com Fire OS 7.3.3.1, abrangendo Smart Suspend, Doze, restrições do ecrã de bloqueio, Show Mode, posicionamento do sensor Hall, cuidados com a bateria e desativação segura de pacotes do fabricante.'
vendor: Amazon
model: 'Fire HD 10 (11.ª ger.), KFTRWI'
soc: MediaTek MT8183
android: '9'
screen: '10,1 pol., 1200 × 1920'
support: Não testado
root: 'Nenhum no Fire OS de fábrica (bootloader bloqueado, SELinux em modo enforcing); USB ADB é suficiente para a configuração'
webview_ships_with: 'Amazon WebView (com.amazon.webview.chromium), Chromium 120 no Fire OS 7.3.3.1'
webview_can_reach: 'Bloqueado a com.amazon.webview.chromium; as atualizações chegam apenas via Amazon OTA ou Amazon Appstore (abaixo do patamar moderno do Home Assistant 2026.12 de Chromium 132)'
released: '2021'
evidence: [firmware, documented]
sidebar:
  label: 'Fire HD 10 (11.ª ger.)'
  order: 1
sourceCommit: bd5ac5abbd7346dafdbce5edf7ef35db32473cc6
---

:::note
**Não testado.** Tudo nesta página provém de análise estática do Fire OS 7.3.3.1 de fábrica (`PS7331.4494N`, Android 9 / API 28) e das especificações de hardware publicadas; ainda não foi testada nenhuma unidade física na nossa bancada. No Panel Assistant 1.1, o perfil incluído `amazon-fire-hd-10-trona` corresponde automaticamente ao modelo `KFTRWI` na placa `trona`. Não corresponde ao Fire HD 10 Plus de 11.ª geração (`KFTRPWI`) nem a outras gerações Fire.
:::

O Amazon Fire HD 10 (11.ª geração, 2021, modelo `KFTRWI`, nome de código `trona`) é um tablet de consumo de 10,1 polegadas e 1200×1920 baseado num MediaTek MT8183 com 3 GB de RAM, 32 GB de armazenamento interno eMMC, sensor de luz ambiente, acelerómetro, bateria de 6300 mAh, microfones duplos e câmaras frontal e traseira. Ao contrário das unidades Echo Show com Fire OS, o Fire OS de fábrica no Fire HD 10 disponibiliza Opções de programador e depuração USB, pelo que o Panel Assistant pode ser instalado diretamente por USB sem desbloquear nem reinstalar o firmware do tablet.

Utilizar um tablet Fire como painel de parede Home Assistant 24/7 exige contornar várias predefinições do Fire OS relativas à gestão de energia, ao ecrã de bloqueio e ao launcher. Siga a lista de verificação da [configuração como painel de parede](#wall-panel-setup-on-fire-os-7331) abaixo antes de montar o tablet na parede.

## Resumo de hardware

|               |                                                                                                                                                                                                 |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Modelo        | `KFTRWI` (`ro.product.device=trona`, `ro.product.board=trona`, pacote `com.amazon.trona.android.os`)                                                                                            |
| SoC           | MediaTek **MT8183**, 8 núcleos (4× Arm Cortex-A73 + 4× Arm Cortex-A53)                                                                                                                          |
| RAM           | **3 GB** (cerca de 2,86 GB utilizáveis, sem swap)                                                                                                                                               |
| Armazenamento | **32 GB** eMMC (`24 GiB` `/data`, ext4 com `noatime`, sem `dirsync`, sem `discard`); o SELinux em modo enforcing bloqueia os nós sysfs de desgaste eMMC, pelo que a telemetria utiliza `StatFs` |
| Ecrã          | **1200×1920** IPS LCD nativamente vertical, 10,1 pol., densidade base de 240 dpi, 60 Hz, rotação automática suportada; brilho via `Settings.System` (`3`–`255`, predefinição `77`)              |
| Android       | **9** (API 28) / Fire OS **7.3.3.1** (`PS7331.4494N`), compilação `user` de produção, SELinux em modo enforcing, `arm64-v8a` + `armeabi-v7a`                                                    |
| WebView       | **Apenas `com.amazon.webview.chromium`** (Chromium **120** na `PS7331.4494N`); Google Play e AOSP `com.android.webview` não podem ser selecionados                                              |
| Raízes TLS    | 134 CAs de sistema, incluindo **ISRG Root X1** (`6187b673.0`); **ISRG Root X2** (`8794b4e3.0`) está ausente                                                                                     |
| Sensores      | **Luz ambiente** (`TYPE_LIGHT`, MTK), **acelerómetro** (`TYPE_ACCELEROMETER`, MTK), **interruptor magnético Hall da capa**. **Sem sensor de proximidade, giroscópio nem bússola**               |
| Câmaras       | **2 MP frontal** (`Camera2 FULL`, 1600×1200, fluxo de câmara opcional ou entrada de ativação por movimento) e **5 MP traseira** (`Camera2 FULL`, 2592×1944, obstruída em montagem embutida)     |
| Áudio         | Microfones duplos integrados, altifalantes, tomada de 3,5 mm, áudio USB-C e Bluetooth; **25 níveis de volume multimédia** (`ro.config.media_vol_steps=25`) com volume seguro ativo              |
| Bateria       | **6300 mAh** Li-ion exposta via `BatteryManager` (entidades de nível, estado, temperatura, saúde e alimentação externa no Home Assistant)                                                       |
| Comunicações  | Wi-Fi de banda dupla (`wlan0`), Bluetooth / BLE; Ethernet com fios possível através de um divisor USB-C OTG Ethernet/PD                                                                         |
| Ligações      | **USB-C** (ADB, carregamento, OTG, deteção de líquidos), ranhura microSD, tomada de áudio de 3,5 mm                                                                                             |
| Botões        | Ligar/Desligar, Aumentar volume, Diminuir volume; sem motor de vibração háptica                                                                                                                 |
| Root          | Nenhum no Fire OS de fábrica (bootloader bloqueado, `ro.adb.secure=1`, SELinux em modo enforcing)                                                                                               |

<a id="wall-panel-setup-on-fire-os-7331"></a>

## Configuração como painel de parede no Fire OS 7.3.3.1

### 1. Ativar a depuração USB e instalar o Panel Assistant

1. Abra **Settings › Device Options › About Fire Tablet** e toque sete vezes em **Serial Number** para desbloquear as Developer Options (Opções de programador).
2. Abra **Settings › Device Options › Developer Options** e ative **Enable ADB** (depuração USB).
3. Ligue o tablet ao computador com um cabo de dados USB-C, aceite o pedido de depuração no ecrã e instale o Panel Assistant com o [instalador USB](/pt-pt/install/install-over-usb/).

Como o Fire OS de fábrica não tem root e limpa o ADB por rede a cada reinício, conte em voltar a ligar por USB se um reinício desativar a depuração de rede antes de uma atualização da aplicação (consulte [um painel que não pode ser atualizado](/pt-pt/manage/updates-and-recovery/#a-panel-that-cannot-be-updated)).

### 2. Desativar o Fire OS Smart Suspend (evita o corte de Wi-Fi durante a noite)

O Fire OS ativa o **Smart Suspend** por predefinição (`config_smartsuspend_enabled=1`, `config_smartsuspend_autowifiEnabled=1`, horário noturno predefinido). Quando fica ativo, o tablet desliga o Wi-Fi durante períodos de inatividade e durante a noite, deixando o painel offline no Home Assistant.

Desative o Smart Suspend em **Settings › Battery › Smart Suspend**. Onde permitido por ADB, pode também confirmar `smartsuspend_enabled=0` e `smartsuspend_auto_wifi_enabled=0`, ou manter o tablet desperto quando ligado à corrente.

### 3. Isentar o Panel Assistant do Doze (Fire OS Smart Idle)

O Fire OS define `config_AmazonSmartIdle_bypass_motion=true`, o que permite que um tablet fixo numa parede entre rapidamente em Deep Doze mesmo sem atividade nos sensores de movimento. Isente o Panel Assistant da otimização da bateria nas definições do Fire OS ou adicione-o à lista de exceções do Doze por USB ADB:

```sh
adb shell dumpsys deviceidle whitelist +io.panelassistant.android
```

### 4. Restrição de sobreposição no ecrã de bloqueio e anúncios Special Offers

O Fire OS define `config_amazonwindowmanager_restrictAppsDisplayOverLockScreen=true`, impedindo aplicações de terceiros de se apresentarem sobre o ecrã de bloqueio (`FLAG_SHOW_WHEN_LOCKED`). Os tablets Fire com anúncios executam também o Special Offers (`com.amazon.kindle.kso`), que injeta anúncios no ecrã de bloqueio e não pode ser desativado com `pm disable-user` no Fire OS 7.3.2.2+.

Para um comportamento fiável de despertar direto para o painel, utilize um ecrã de bloqueio sem anúncios (remova o Special Offers através da sua conta Amazon ou das definições do dispositivo) e defina **Screen Lock** como **None**. Se não puder remover os anúncios do ecrã de bloqueio, mantenha o ecrã desperto ligado à corrente e reduza o brilho para o mínimo do Panel Assistant (`3` na escala `3`–`255` de `Settings.System`), em vez de deixar o Android suspender para o ecrã de bloqueio.

### 5. Desativar Show Mode, Alexa Hands-Free e Screen Saver (Dreams)

O Fire OS ativa o Screen Saver / Dreams por predefinição ao ligar ou desligar o tablet da base ou em transições de alimentação (`config_dreamsActivatedOnDockByDefault=true`), e o Show Mode (`com.amazon.alexa.multimodal.gemini`) pode retirar o foco de primeiro plano ao Home Assistant quando a alimentação é interrompida e restabelecida. Desative **Alexa Hands-Free**, **Show Mode** e **Screen Saver / Dreams** nas definições do Fire OS e, opcionalmente, desative `com.amazon.alexa.multimodal.gemini` utilizando a lista de [desativação segura de aplicações do fabricante](#safe-rootless-vendor-app-taming-fire-os-7322) abaixo.

### 6. Evitar suportes magnéticos perto do sensor Hall e portas USB-C em divisões húmidas

O Fire HD 10 inclui um **sensor Hall** magnético para capas com `config_lidControlsSleep=true`. Um suporte de parede magnético colocado perto do sensor Hall provoca a suspensão imediata do ecrã e entra em conflito com as definições para o manter desperto. Teste as posições dos ímanes com o ecrã ligado antes da montagem final ou utilize uma moldura de parede não magnética.

O Fire OS ativa também a **deteção de líquidos no USB-C** (`com.amazon.feature.liquiddetection`), que pode suspender o carregamento USB-C caso seja detetada humidade na porta. Tenha cuidado ao montar em casas de banho ou cozinhas húmidas e mantenha o conector USB-C seco e bem ventilado.

### 7. Proteger a bateria de 6300 mAh com uma tomada inteligente (20–80%)

O Fire OS de fábrica não oferece controlo sysfs de limite de carga por root, pelo que manter um tablet Li-ion de 6300 mAh ligado continuamente a 100% acelera o inchaço da bateria. No Panel Assistant 1.1, o perfil `amazon-fire-hd-10-trona` declara a bateria real e expõe as entidades **Nível da bateria**, **Estado da bateria**, **Temperatura da bateria**, **Saúde da bateria** e **Alimentação externa** no Home Assistant.

Ligue o carregador do tablet através de uma tomada inteligente no Home Assistant e automatize-a para desligar o carregamento aos **80%** e voltar a ligá-lo aos **20%**. Vigie a entidade de temperatura da bateria dentro de molduras de parede fechadas.

## Ecrã, áudio, sensores, WebView e HTTPS

- **Brilho (`3`–`255`, `Settings.System`):** O tablet não expõe nenhum nó `/sys/class/backlight`. O brilho funciona através de `Settings.System.SCREEN_BRIGHTNESS` do Android com mínimo de hardware `3` (predefinição `77`), pelo que o perfil define `min_brightness: 3` e `backlight.route: setting`.
- **Volume multimédia (25 níveis):** O Fire OS configura `ro.config.media_vol_steps=25` em vez dos 15 do AOSP, com volume multimédia seguro ativo. O Panel Assistant consulta `AudioManager.getStreamMaxVolume()` dinamicamente para que as percentagens de volume do Home Assistant correspondam com precisão a todos os 25 níveis.
- **Sensores e câmara frontal opcional:** A luz ambiente (`TYPE_LIGHT`) suporta brilho adaptativo e envio de lux para o Home Assistant, e o acelerómetro suporta montagem vertical ou horizontal. **Não existe sensor de proximidade de hardware**, giroscópio, magnetómetro nem motor de vibração; utilize o toque, acionadores de presença externos do Home Assistant ou a câmara frontal opcional de 2 MP (`Camera2 FULL`, desativada por predefinição em Configure) quando pretender visualização por câmara ou acionadores de movimento.
- **Telemetria de armazenamento:** `/data` (`24 GiB`, ext4 sem `dirsync` nem `discard`) apresenta menor risco de desgaste da memória flash do que painéis de parede de 8 GB com `dirsync`. Como o SELinux em modo enforcing impede aplicações comuns de ler `/sys/block/mmcblk0/device/{life_time,pre_eol_info}`, o Panel Assistant recorre de forma limpa à margem livre e total de `StatFs("/data")` sem registos de erro repetidos. Note que `/cache` (`519 MiB`) pode permanecer perto dos 98% de ocupação devido a imagens OTA do Fire OS preparadas; isso é normal no firmware de fábrica.
- **WebView (apenas `com.amazon.webview.chromium`) e TLS Let's Encrypt:** `config_webview_packages.xml` permite **apenas `com.amazon.webview.chromium`**. Nunca tente instalar manualmente `com.android.webview` ou `com.google.android.webview` — o Android ignora-os e o Panel Assistant recusa-os neste perfil. O Fire OS `7.3.3.1` inclui o Chromium **120**, que renderiza os painéis do Home Assistant hoje, mas fica abaixo do [patamar moderno de frontend](/pt-pt/hardware/guides/home-assistant-frontend-floor/) do Home Assistant (Chromium 132 na 2026.12), pelo que o Home Assistant serve a compilação legacy salvo se a Amazon distribuir um WebView mais recente por OTA ou Amazon Appstore. Para proxies inversos HTTPS, sirva um certificado padrão com cadeia **ISRG Root X1** (`6187b673.0` está presente); **ISRG Root X2** (`8794b4e3.0`) está ausente do repositório de CAs do Fire OS 7.3.3.1.

<a id="safe-rootless-vendor-app-taming-fire-os-7322"></a>

## Desativação segura de aplicações do fabricante sem root (Fire OS 7.3.2.2+)

O Fire OS 7.3.2.2 e posteriores (incluindo 7.3.3.1) impõem `LauncherHijackPreventer` e `ControlProtectedPackagesCallback` em `system_server`. Tentar executar `pm disable-user --user 0` nos pacotes protegidos da Amazon falha propositadamente. O perfil Fire HD 10 do Panel Assistant exclui todos os pacotes protegidos das suas predefinições de desativação para que a configuração inicial nunca encontre falhas espúrias.

- **Protegidos no Fire OS 7.3.2.2+ (não tente desativar):** `com.amazon.firelauncher`, `com.amazon.device.software.ota`, `com.amazon.device.software.ota.override`, `com.amazon.kindle.otter.oobe.forced.ota`, `com.amazon.kindle.kso`, `com.amazon.dcp`. Utilize o modo quiosque sempre desperto, a fixação de ecrã (Screen Pinning), o restauro em primeiro plano por Acessibilidade ou o aprovisionamento Device Owner (numa reposição de fábrica limpa antes de iniciar sessão numa conta Amazon) em vez de tentar desativar o Fire Launcher.
- **Manter ativos (obrigatórios para a estabilidade do SO, WebView e interface):** `com.amazon.webview.chromium`, `com.amazon.settings`, `com.android.settings`, `com.android.systemui`, `com.android.launcher3` (Recentes/Vista geral), `com.amazon.platform` e `com.amazon.venezia` (se depender da Amazon Appstore para atualizações de `com.amazon.webview.chromium`).
- **Seguros para desativar por USB ADB em utilização dedicada como painel de parede (reversível com `pm enable <pkg>`):**
  - _Recomendados (Show Mode, Alexa, Retail Demo e telemetria):_ `com.amazon.alexa.multimodal.gemini`, `com.amazon.dee.app`, `com.amazon.kor.demo`, `com.amazon.advertisingidsettings`, `com.amazon.hybridadidservice`, `com.amazon.device.metrics`, `com.amazon.client.metrics`, `com.amazon.wirelessmetrics.service`.
  - _Opcionais (multimédia de consumo, navegador, aplicações infantis e de produtividade):_ `com.amazon.kindle`, `com.amazon.mp3`, `com.amazon.cloud9`, `com.amazon.cloud9.kids`, `com.amazon.comms.kids`, `com.amazon.avod`, `com.audible.application.kindle`, `com.amazon.tahoe`, `com.amazon.imdb.tv.mobile.app`, `com.amazon.photos`, `com.amazon.ags.app`, `com.amazon.windowshop`, `com.amazon.weather`, `com.kingsoft.office.amz`.

```sh
# Example: disable the recommended Show Mode, demo and telemetry set over USB ADB
for pkg in \
  com.amazon.alexa.multimodal.gemini \
  com.amazon.dee.app \
  com.amazon.kor.demo \
  com.amazon.advertisingidsettings \
  com.amazon.hybridadidservice \
  com.amazon.device.metrics \
  com.amazon.client.metrics \
  com.amazon.wirelessmetrics.service; do
  adb shell pm disable-user --user 0 "$pkg"
done
```
