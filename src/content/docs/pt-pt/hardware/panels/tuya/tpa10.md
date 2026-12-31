---
title: Tuya TPA10
description: Ative o ADB e substitua o WebView antigo no Tuya TPA10, um painel de parede de 10,1 polegadas com Rockchip rk3566, e veja o que funciona em cada versão do firmware.
vendor: Tuya
model: TPA10
soc: Rockchip RK3566
android: '11'
screen: 10,1 pol., 1920 × 1200
support: Total
root: 'Depende do firmware. O controlo total do hardware foi verificado com o auxiliar de root na versão 2.6.8-beta.33. Segundo os proprietários, a versão 3.6.023 não tem root e a aplicação funciona sem ele.'
webview_ships_with: 'Chromium 83 na versão 2.6.8-beta.33 testada e 141.0.7390.111 na versão 3.6.023 (relato de um proprietário)'
webview_can_reach: 'Chromium 156.0.8078.47 confirmado na versão 2.6.8-beta.33 após uma substituição com acesso root e uma atualização assinada pelo mesmo signatário. Ainda não se determinou a versão máxima.'
released: '2023-08 (estimativa)'
sold_as:
  - brand: Tuya
    name: 'TPA10-M2'
    note: 'Nome no catálogo da Tuya'
  - brand: Tuya
    name: 'Control Panel MAX'
    note: 'Nome usado no comércio a retalho e no registo da FCC'
  - brand: Tuya
    name: 'T2E'
    note: 'Nome do modelo em catálogos comerciais e plataformas de venda online'
  - brand: MOES
    name: '10.1-Inch Smart Control Panel Max'
    note: 'Nome usado pela MOES na venda a retalho, SKU CCP-TY10. Segundo um proprietário, a unidade na embalagem é um TPA10-M2E'
evidence: [bench, mostly-open, firmware, documented, owners]
sidebar:
  label: TPA10
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Verifique a versão do firmware do painel antes de começar. Estes passos foram testados numa unidade Android 11 [com acesso root](/pt-pt/hardware/guides/root-access/) e firmware `2.6.8-beta.33`.

1. Nessa versão, [ative o ADB por USB](#gaining-adb-and-root-access).
2. [Substitua o WebView](#webview-update-this-first), o motor do navegador que apresenta o seu painel de controlo. A versão de origem é demasiado antiga para um painel de controlo atual do Home Assistant.
3. [Instale a aplicação do painel](/pt-pt/install/installing-ha-paneld/).

No firmware `3.6.023`, o WebView é suficientemente recente e não precisa de root, mas o painel recusa a instalação de aplicações por ADB. A partir da versão 1.1.0-rc2, o Panel Assistant [faz a instalação através da aplicação Ficheiros do painel](#install-on-firmware-36023) e indica onde tocar.

Para qualquer outra versão, leia primeiro [Firmware e acesso root](#firmware-and-root-access). A versão pode não ter root, que é necessário para os passos relativos ao WebView.

Não tenciona obter acesso root? Veja [o que funciona sem root](#using-panel-assistant-without-root) antes de comprar ou instalar.

O TPA10 também é vendido como TPA10-M2 (M2A, M2E, M2U, M2X), Panel MAX e SmartOS Xinch. O seu ID da FCC é [2A789-TPA10](https://fccid.io/2A789-TPA10), registado como «Control Panel MAX». Os nomes dos pacotes das aplicações do fabricante começam por `com.smartos.xinch`.

<a id="gaining-adb-and-root-access"></a>

## Obter acesso ao adb e acesso root

Estes passos foram verificados na versão `2.6.8-beta.33`. Precisa de um computador com [`adb`](/pt-pt/hardware/tools/) e de um cabo USB. A porta USB-C pode alimentar o painel quando este está fora da base de parede.

**1. Ative as Opções de programador.** Abra as Definições, selecione _Acerca de_ e toque sete vezes no número da compilação ou da versão.

**2. Abra a aplicação de diagnóstico da Tuya** nas Opções de programador (o texto está apenas em chinês). Enquanto a aplicação estiver aberta, o ADB por USB funciona sem a palavra-passe de ADB do painel.

**3. Ligue o cabo USB e verifique o acesso root.** Não prima o botão no pequeno orifício junto à porta USB-C.

```bash
adb devices          # the panel appears
adb shell su 0 id    # uid=0 → root confirmed
```

Pare aqui se o segundo comando não apresentar `uid=0`.

**4. Mantenha o ADB ativo após reiniciar.** Guarde o script abaixo como `persist-adb.sh`.

Substitua a linha `PASTE` pelo conteúdo de `~/.android/adbkey.pub` de cada computador que vai usar, com uma chave por linha.

```bash
settings put global adb_enabled 1                   # USB debugging
settings put global development_settings_enabled 1  # keep Developer options visible
setprop persist.adb.tcp.port 5555                   # network adb on :5555

mkdir -p /data/misc/adb
cat >> /data/misc/adb/adb_keys <<'KEYS'
PASTE-EACH-adbkey.pub-LINE-HERE
KEYS
chmod 640 /data/misc/adb/adb_keys
chown system:shell /data/misc/adb/adb_keys 2>/dev/null
restorecon /data/misc/adb/adb_keys 2>/dev/null

setprop ctl.restart adbd                            # apply now
echo "adb persisted: adb_enabled=$(settings get global adb_enabled) tcp=$(getprop persist.adb.tcp.port)"
```

Mantenha a aplicação de diagnóstico aberta e execute o script:

```bash
adb push persist-adb.sh /data/local/tmp/ && adb shell su 0 sh /data/local/tmp/persist-adb.sh
```

**5. Estabeleça a ligação por Wi-Fi.** Com o painel ligado à rede Wi-Fi, execute `adb connect <panel-ip>:5555` num desses computadores.

A reposição das definições de fábrica apaga esta configuração. Volte a executar o script depois da reposição.

O método da comunidade para gerar a palavra-passe de «Ativar ADB» [não funcionou](https://github.com/seaky/nspanel_pro_tools_apk/issues/123) na unidade testada.

:::danger
Se desativar os pacotes `com.smartos.xinch.*` do fabricante demasiado cedo, pode perder o acesso ao painel. Deixe este passo para o fim, quando a ligação ADB já for fiável e tiver uma alternativa aos botões físicos. A aplicação do painel inclui as ações **Voltar** e **Painel de controlo**, bem como entidades para a retroiluminação dos botões e o LED.
:::

Se o ADB ainda funcionar, pode [reativar um pacote desativado](/pt-pt/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb) com `pm enable`.

<a id="webview-update-this-first"></a>

## WebView: atualize-o primeiro

O WebView de origem na versão `2.6.8-beta.33` é o **Chrome 83**. Estes passos substituem-no pelo **LineageOS System WebView 150** e requerem root. Não foi verificado nenhum método de substituição sem root e o Panel Assistant não pode fazer esta primeira substituição por si. O firmware `3.6.023` dispensa estes passos. Segundo os proprietários, inclui o WebView 141.

Na primeira tentativa, um simples `adb install -r` falha com o erro `INSTALL_FAILED_UPDATE_INCOMPATIBLE`. Uma versão de `com.google.android.webview` instala-se, mas nunca é selecionada.

Antes de começar, [faça uma cópia de segurança do firmware](/pt-pt/hardware/guides/firmware-backup-and-restore/).

**1. Descarregue o WebView** para o computador:

```
https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk
```

**2. Estabeleça a ligação e verifique o acesso root.** Mantenha este terminal aberto durante todos os passos.

```bash
IP=<panel-ip>:5555
adb connect $IP
adb -s $IP shell su root id                           # confirm it prints uid=0(root)
```

**3. Desative o verity** uma única vez, se o sistema do painel nunca tiver sido modificado.

Ligue primeiro o cabo USB. O `adb root` é mais fiável por USB do que pela rede. O comando abaixo reinicia o painel, pelo que deve repetir o passo 2 a seguir.

```bash
adb -d root && adb -d disable-verity && adb -d reboot   # -d uses the USB connection
```

**4. Copie o novo WebView para o painel e faça cópias de segurança dos ficheiros antigos.** Só avance se ambas as cópias de segurança forem concluídas com êxito.

```bash
adb -s $IP push lineageos-webview-150.0.7871.63-arm.apk /data/local/tmp/wv-new.apk
adb -s $IP shell "su root sh -c 'cp /product/app/webview/webview.apk /data/local/tmp/webview.bak;
                                cp /data/system/packages.xml /data/local/tmp/packages.xml.bak'"
```

**5. Substitua o ficheiro do WebView.**

```bash
adb -s $IP shell "su root sh -c 'mount -o rw,remount /product;
    cp /data/local/tmp/wv-new.apk /product/app/webview/webview.apk;
    chmod 644 /product/app/webview/webview.apk; chown root:root /product/app/webview/webview.apk;
    restorecon /product/app/webview/webview.apk'"
```

**6. Remova a entrada do WebView antigo de `packages.xml`.** Não edite o ficheiro à mão e pare se o script indicar um erro.

```bash
adb -s $IP shell "su root sh -c 'cp /data/system/packages.xml /data/local/tmp/pkgs.xml; chmod 644 /data/local/tmp/pkgs.xml'"
adb -s $IP pull /data/local/tmp/pkgs.xml packages.xml
python3 - <<'PY'
import xml.etree.ElementTree as ET
d = open('packages.xml', encoding='utf-8').read()
m = '<package name="com.android.webview"'
assert d.count(m) == 1, 'expected exactly one com.android.webview package'
s  = d.find(m); ls = d.rfind('\n', 0, s) + 1                      # start of that line
e  = d.find('</package>', s) + len('</package>'); le = d.find('\n', e) + 1  # end of its closing line
new = d[:ls] + d[le:]
ET.fromstring(new)                                                # abort if the result isn't valid XML
open('packages.xml', 'w', encoding='utf-8').write(new)
print('removed com.android.webview; XML still valid')
PY
```

**7. Volte a colocar o ficheiro no local original e reinicie o painel.**

```bash
adb -s $IP push packages.xml /data/local/tmp/pkgs.new
adb -s $IP shell "su root sh -c 'cp /data/local/tmp/pkgs.new /data/system/packages.xml;
    chown system:system /data/system/packages.xml; chmod 660 /data/system/packages.xml;
    restorecon /data/system/packages.xml'"
adb -s $IP reboot
```

**8. Verifique o motor do navegador.** No painel, abra uma página que identifique o agente do utilizador e procure `Chrome/150.0.7871.63`.

As definições do WebView no próprio Android podem continuar a mostrar `83.0.4103.120` mesmo após uma substituição bem-sucedida.

**Se algo correr mal**, reponha as cópias de segurança do passo 4 nos locais originais e reinicie o painel:

- `/data/local/tmp/webview.bak` para `/product/app/webview/webview.apk`
- `/data/local/tmp/packages.xml.bak` para `/data/system/packages.xml`

Use os mesmos comandos `mount`, `chown`, `chmod` e `restorecon` dos passos 5 e 7. Se o painel não responder, consulte [Recuperar um painel bloqueado](/pt-pt/hardware/guides/rescue-a-stuck-panel/).

As versões posteriores do LineageOS System WebView instalam-se com `adb install -r`. A atualização para **156.0.8078.47** funcionou na versão de firmware testada. O [Cromite 147](/pt-pt/hardware/tools/) é uma alternativa, mas nesse caso é preciso tocar para iniciar as transmissões das câmaras.

Com vários cartões de câmaras a transmitir em direto a 720p, pode haver perda de fotogramas. Use transmissões de menor resolução ou menos cartões com reprodução automática.

<a id="firmware-and-root-access"></a>

## Firmware e acesso root

Não foram encontradas notas de lançamento do fabricante para o firmware deste painel. À exceção da versão `2.6.8-beta.33`, os dados da tabela baseiam-se em relatos de proprietários.

| Firmware             | Acesso root e WebView                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `2.6.8-beta.33`      | Testado. Versão `userdebug` com `su` na shell.                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `2.8.0beta9`         | [Um proprietário](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12430861) usa esta versão num painel com acesso root. [Outro](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12431352) descreve um firmware `userdebug` do TPA10 que inclui `su`, mas impede as aplicações de o usar.                                                                                                                                     |
| `2.9.604`            | [A atualização do fabricante](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2773067222) removeu o `su`, desativou o `adb root` e repôs a versão antiga do WebView de origem. Os resultados com o Magisk variam entre [recuperação do acesso root](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2899105346) e [perda do acesso root no segundo arranque](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2899064250). |
| `3.0.605`            | [Um proprietário de um TPA10-M3](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3938109355) relata que não há `su`, que o comando `adb disable-verity` foi rejeitado e que a assinatura do WebView não correspondia à esperada.                                                                                                                                                                                                                                        |
| Outras versões `3.x` | [Um proprietário de um TPA10-M2A](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3936701464) relata que a palavra-passe de ADB funcionou, mas não deu acesso root.                                                                                                                                                                                                                                                                                                     |
| `3.6.023`            | [Dois proprietários do TPA10-M2E](https://github.com/panel-assistant/android/issues/249) indicam que não há root, que o WebView é o 141.0.7390.111 e que as instalações por ADB falham com o erro `SHELL Not Allowed`. A aplicação [pode ser instalada a partir da aplicação Ficheiros](#install-on-firmware-36023).                                                                                                                                                                           |

Se depende do acesso root ou de um WebView de substituição, [não instale a atualização do fabricante](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12703540) a menos que consiga confirmar que a atualização os mantém.

Antes de mudar o firmware, leia as [notas sobre cópias de segurança e recuperação do TPA10](/pt-pt/hardware/guides/firmware-backup-and-restore/#per-panel-notes). Nunca apague `vendor_storage` nem misture ficheiros `boot`, `dtbo` e `vbmeta` de diferentes revisões de hardware, como a M2E e a M3.

Um fornecedor indica que o TPA10-M2E e o TPA10-M2U são [compatíveis com sistemas de intercomunicação de edifícios](https://www.tuyaexpo.com/store/zh/product/Paiyao8dgfls2/1141007). Um proprietário relata que o videoporteiro incluído com o painel [deixa de funcionar após uma mudança de firmware ou uma reposição](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3950120695).

<a id="install-on-firmware-36023"></a>

### Instalar no firmware 3.6.023

Este firmware recusa qualquer instalação de aplicações por ADB com o erro `SHELL Not Allowed`. A aplicação Ficheiros do próprio painel permite instalá-las sem root. spsneo descobriu este método e Jonnyboyraver usou-o para instalar o Panel Assistant 1.0.11, cada um no seu TPA10-M2E ([android #249](https://github.com/panel-assistant/android/issues/249)). Não testámos este método diretamente.

O [guia de spsneo](https://diy.spsneo.com/tpa10-home-assistant/) mostra como ativar o ADB neste firmware e inclui a palavra-passe. A partir da versão 1.1.0-rc2, depois de ativar o ADB, [faça a instalação como habitualmente](/pt-pt/install/installing-ha-paneld/) e siga as instruções da mensagem sobre a aplicação Ficheiros.

Se utilizar uma versão anterior ou se o Panel Assistant não conseguir abrir a aplicação Ficheiros, faça a instalação manualmente. Precisa de um computador com [`adb`](/pt-pt/hardware/tools/) e de um cabo USB.

1. Descarregue o ficheiro `.apk` da aplicação do painel a partir da [versão mais recente](https://github.com/panel-assistant/android/releases/latest) e mude o nome para `panel-assistant.apk`.
2. Ative o ecrã do painel, copie o ficheiro para o painel, dê à aplicação Ficheiros permissão para instalar aplicações e abra-a:

   ```bash
   adb push panel-assistant.apk /sdcard/Download/panel-assistant.apk
   adb shell appops set com.android.documentsui REQUEST_INSTALL_PACKAGES allow
   adb shell am start -n com.android.documentsui/.files.FilesActivity
   ```

3. No painel, toque em **☰**, em **TPA10**, na pasta **Download**, no ficheiro, em **Instalar** e depois em **Abrir**. Não use o atalho **Downloads**, pois nada acontece quando toca no ficheiro através desse atalho. Se **TPA10** não aparecer, toque em **⋮** e depois em **Mostrar armazenamento interno**.
4. Conceda as permissões necessárias à aplicação, incluindo a de instalar as próprias atualizações:

   ```bash
   adb shell appops set io.panelassistant.android WRITE_SETTINGS allow
   adb shell appops set io.panelassistant.android REQUEST_INSTALL_PACKAGES allow
   adb shell cmd deviceidle whitelist +io.panelassistant.android
   adb shell pm grant io.panelassistant.android android.permission.CAMERA
   ```

5. Nas definições do Android do painel, conceda à aplicação a permissão **Apresentar sobre outras aplicações** para que o ecrã possa ficar totalmente preto. Ative o serviço de acessibilidade da aplicação para os botões laterais.
6. Para concluir, elimine a cópia e revogue a permissão da aplicação Ficheiros. Este passo é uma sugestão nossa e não consta dos relatos dos proprietários:

   ```bash
   adb shell rm /sdcard/Download/panel-assistant.apk
   adb shell appops set com.android.documentsui REQUEST_INSTALL_PACKAGES default
   ```

7. [Adicione o painel](/pt-pt/install/installing-ha-paneld/#over-the-network) ao Home Assistant.

A partir daí, deverá bastar um toque no painel para instalar cada atualização. Ainda ninguém relatou ter feito uma atualização neste firmware, por isso [conte-nos como correu a sua](https://github.com/panel-assistant/android/issues/249).

Segundo Jonnyboyraver, é possível ligar e desligar o ecrã e ajustar o brilho. Também funcionam os quatro botões laterais, a deteção de proximidade, a medição da luminosidade e a captura de imagens da câmara. Neste firmware, a aplicação não consegue controlar o LED nem a retroiluminação dos botões. O firmware da Tuya continua também a alterar o brilho e o volume quando se prime um botão lateral. O painel de controlo voltou a aparecer automaticamente após um corte total da alimentação.

<a id="using-panel-assistant-without-root"></a>

### Usar o Panel Assistant sem root

O firmware tem de permitir a instalação de aplicações ou deixar que a aplicação Ficheiros as instale, como na versão [`3.6.023`](#install-on-firmware-36023).

**O painel de controlo:** o WebView de origem na versão `2.6.8-beta.33` é [demasiado antigo para um painel de controlo atual](/pt-pt/hardware/guides/home-assistant-frontend-floor/) e não foi verificado nenhum método de substituição sem root. Segundo os proprietários, o WebView da versão `3.6.023` é suficientemente recente. A tabela cobre os restantes aspetos. As versões mais recentes podem não disponibilizar todos os sensores ou permissões indicados abaixo.

| Funcionalidade                                                   | Sem root                                                                                                                                       |
| ---------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Proximidade e luz ambiente                                       | Funcionam                                                                                                                                      |
| Temperatura e humidade da divisão                                | Funcionam a partir da versão 1.1 da aplicação do painel                                                                                        |
| Brilho do ecrã                                                   | Requer a permissão **Modificar definições do sistema**                                                                                         |
| Quatro botões laterais e Voltar                                  | Requerem a ativação da Acessibilidade                                                                                                          |
| Câmara e microfones                                              | Requerem permissões do Android                                                                                                                 |
| Desligar totalmente o ecrã                                       | Requer a permissão **Apresentar sobre outras aplicações** (relato de um proprietário sobre a versão `3.6.023`). Sem ela, apenas reduz o brilho |
| LED RGB e retroiluminação dos botões                             | Requerem o serviço auxiliar de root                                                                                                            |
| Evento do interruptor laranja (`KEYCODE_MUTE`) no Home Assistant | Requer o serviço auxiliar de root                                                                                                              |

O serviço auxiliar de root é o [`hapaneld-helper`](https://github.com/panel-assistant/android/blob/main/helper/README.md), um pequeno serviço que é executado como root.

## Hardware

| Componente             | Detalhes                                                                                                                                                                                                                                                |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Processador            | Rockchip **rk3566**, aplicações de 32 bits (`armeabi-v7a`)                                                                                                                                                                                              |
| Ecrã                   | 10,1 pol., **1920×1200** na horizontal, 56 Hz. A densidade do Android é de **240 dpi**. Recomenda-se 212                                                                                                                                                |
| Áudio                  | **Microfones** e **altifalante**. Funciona com o [assistente de voz](/pt-pt/manage/voice-assistant/) a curta distância. A captação à distância e a deteção de voz com música a tocar não foram verificadas                                              |
| Comunicações sem fios  | Wi-Fi, Bluetooth e BLE. **Sem NFC, infravermelhos ou rede móvel.** Um proprietário relata a presença de [Zigbee num MOES TPA10-M2E](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2691226695). O Panel Assistant não o utiliza |
| Rede com fios          | Ethernet com PoE, através do pacote `com.smartos.xinch.platform.ethernet` do fabricante                                                                                                                                                                 |
| Proximidade            | Evisionics **VI5300** por tempo de voo                                                                                                                                                                                                                  |
| Temperatura e humidade | **CHT8305**                                                                                                                                                                                                                                             |
| Luz ambiente           | **CG5256**                                                                                                                                                                                                                                              |
| Câmara                 | GalaxyCore **GC05A2 / GC5035**, 2592×1944, sem flash nem focagem automática. Codificador H.264 por hardware, sem codificador HEVC por hardware                                                                                                          |
| Lançamento             | Por volta de agosto de 2023 (est.), com base na [homologação da FCC com o ID 2A789-TPA10](https://fccid.io/2A789-TPA10)                                                                                                                                 |

## LED

O LED RGB frontal encontra-se em `/sys/class/leds/avs-pwm-led/`. Use `avsux_animation` para escrever nesse dispositivo. Escrever `custom_animation` em `avsux_select` pode **reiniciar o painel**.

<a id="sensors"></a>

## Sensores

Para compensar o calor gerado pelo próprio painel, ajuste o **Desvio da temperatura da divisão** em Configurar, Sensores, na vista Avançada.

Para o sensor de proximidade, siga a configuração guiada no painel.

<a id="buttons"></a>

## Botões

- **Quatro botões laterais:** enviam `F1` a `F4`.
- **Botão laranja:** um interruptor que silencia fisicamente os microfones.
- **Botão no pequeno orifício:** não o prima. A sua função não está confirmada, pelo que não deve contar com ele para recuperar o painel.

<a id="camera"></a>

## Câmara

A câmara está **desligada por predefinição**. Em Configurar, ative **Câmara** no cartão Câmara. A transmissão começa a 720p, 15 fps e 2000 kbps.

A transmissão em H.264 está disponível em `rtsp://<panel>:8554/live` e inclui o som da divisão se o microfone estiver disponível e a sua utilização for permitida.

Uma luz vermelha pisca na parte superior do ecrã quando a câmara é ativada. A frequência diminui até cerca de uma vez por minuto, pelo que a ausência de luz visível não significa que a câmara esteja desligada.

Com o ecrã desligado, o LED RGB acende-se a vermelho em vez da luz no ecrã. Se o LED não se conseguir acender, a câmara para.

Não mostre a imagem da câmara deste painel no próprio painel de controlo.
