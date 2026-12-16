---
title: Sonoff NSPanel Pro
description: Características de hardware dos Sonoff NSPanel Pro 86P e 120P originais, painéis com Rockchip PX30 e rádio Zigbee integrado.
vendor: Sonoff
panelIndex: true
sourceCommit: a604a8cfdca999d594084f39aedb89b953bb8edf
sidebar:
  label: Visão geral
  order: 0
---

A gama NSPanel Pro original inclui dois painéis fisicamente distintos, o **[86P](/pt-pt/hardware/panels/sonoff/nspanel-pro-86p/)** e o **[120P](/pt-pt/hardware/panels/sonoff/nspanel-pro-120p/)**, cujos nomes remetem para as caixas de parede europeias de 86 mm e 120 mm. Ambos integram um **coordenador Zigbee 3.0**, não têm NFC nem infravermelhos e têm o processador de menor potência entre os painéis com suporte completo. Partilham quase tudo o que esta página descreve, incluindo o processo para obter acesso root, o WebView, o LED, os sensores e o gateway Zigbee. A página de cada variante inclui a ficha técnica e as particularidades do modelo. A maior parte da engenharia inversa que fundamenta esta página foi realizada num **86P** em funcionamento (Android 8.1, com acesso root e toolbox `su`). Onde indicado, o 120P foi verificado em separado numa unidade em funcionamento.

O **[NSPanel Pro Gen2 86](/pt-pt/hardware/panels/sonoff/nspanel-pro-gen2-86/)** é o modelo com dois relés da mesma plataforma e linha de firmware (RK3326-**S**, dois relés, EFR32**MG24**). Executa Android 11 em vez de 8.1. A partir da versão 1.0.5 da aplicação do painel, tem um perfil próprio, NSPanel Pro Gen2, que comuta os dois relés. Obrigado a fxsml por comunicar as características de hardware de duas unidades.

<a id="also-sold-as"></a>

## Também vendido como

Sonoff NSPanel Pro 86, NSPanel Pro 120, NSPanel Pro 86P, NSPanel Pro 120P, NSPanel120P, NSPanel Pro Gen1, px30_evb, SN_3326S, SN-RKPX30-NSP-01, nspanel-pro, nspanel-pro-ver120. O [NSPanel Pro Gen2 86](/pt-pt/hardware/panels/sonoff/nspanel-pro-gen2-86/) tem página própria. As placas Tuya S6E e T6E são hardware distinto.

:::tip
O painel vem com **`userdebug` e sem palavra-passe ADB**, pelo que `adb root` funciona diretamente. **O LED ainda não foi caracterizado** (não foi encontrado nenhum nó que permita controlar o RGB). A aplicação acede diretamente aos sensores de luz e proximidade. O **rádio Zigbee EFR32** integrado é gerido através de um broker local, sem regravar o firmware. As instalações e atualizações da aplicação do painel iniciadas no Home Assistant podem instalar o WebView verificado. Consulte [WebView: atualizar primeiro](#webview-update-this-first).
:::

|               |                                                                                                                                                          |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC           | Rockchip **PX30 / rk3326**                                                                                                                               |
| CPU           | 4× **Cortex-A35** até **1,512 GHz** (408 MHz em repouso)                                                                                                 |
| GPU           | **Mali-G31** (confirmada no dispositivo)                                                                                                                 |
| Ecrã          | **Quadrado de 480×480** (1:1), cerca de 4 pol., 160 dpi (mdpi, próximo dos cerca de 170 ppi físicos), 60 Hz, área de **480×480 dp**                      |
| RAM           | **2 GB** (cerca de 1960 MB utilizáveis)                                                                                                                  |
| Armazenamento | eMMC, com cerca de 3,5 GB em `/data`                                                                                                                     |
| Android       | 8.1 (API 27)                                                                                                                                             |
| ABI           | arm64-v8a                                                                                                                                                |
| Comunicações  | **Zigbee 3.0** (coordenador Silicon Labs EFR32 no UART `ttyS5`, descrito abaixo), Wi-Fi e Bluetooth. Sem NFC, infravermelhos, Ethernet ou ligação móvel. |

:::note
O Cortex-A35 é um núcleo orientado para a eficiência, com um débito por ciclo de relógio significativamente inferior ao do A55 (TPA10) ou do A72 (WF1589T). Com 2 GB de RAM, o NSPanel Pro tem o **desempenho mais modesto** entre os painéis com suporte completo. Consulte a [comparação de desempenho](/pt-pt/hardware/#performance-comparison).
:::

:::tip
Vai alterar o firmware de um painel sem botões? Leia primeiro [Cópia de segurança e restauro do firmware](/pt-pt/hardware/guides/firmware-backup-and-restore/). O NSPanel Pro utiliza as [ferramentas específicas para o modelo desenvolvidas por seaky](/pt-pt/hardware/guides/firmware-backup-and-restore/#per-panel-notes) em vez de `rkdeveloptool`.
:::

<a id="variants-86p-and-120p"></a>

## Variantes: 86P e 120P

A tabela de especificações acima e a maior parte desta página baseiam-se no **86P**. O **120P** utiliza uma placa diferente. Consulte as páginas do [86P](/pt-pt/hardware/panels/sonoff/nspanel-pro-86p/) e do [120P](/pt-pt/hardware/panels/sonoff/nspanel-pro-120p/) para ver a tabela de especificações e a fotografia de cada variante.

|                               | NSPanel Pro **86P**                                                                                                                                                                                               | NSPanel Pro **120P**                                                                                                                                              |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC                           | Rockchip **PX30**                                                                                                                                                                                                 | Rockchip **RK3326-S** (mesma família PX30/RK3326, `ro.board.platform=rk3326`, árvore de dispositivos `rockchip,px30`)                                             |
| Ecrã                          | Quadrado de **480×480**, cerca de 160 dpi, apenas na vertical                                                                                                                                                     | **750×1334** na vertical, **240 dpi** (valor substituído por 250), com orientação horizontal disponível. Cerca de 1 cm mais estreito e mais comprido do que o 86P |
| Identificadores de compilação | Ambos comunicam `ro.product.model/device/name = px30_evb`, o nome partilhado da placa Rockchip, que não permite distinguir as variantes com segurança                                                             | Igual ao 86P                                                                                                                                                      |
| `ro.product.version`          | Formato `NSPanel86P_x.y.z` ou `s6_android_x.y.z`                                                                                                                                                                  | `NSPanel120P_x.y.z` (canal OTA `nspanel-pro-ver120`, ROM completa `SN_3326S_750X1334_…`)                                                                          |
| Formato OTA                   | ROM completa até à versão **4.0.12**. As versões posteriores indexadas são atualizações diferenciais ou atualizações apenas da aplicação (consulte a [página de firmware](/pt-pt/hardware/firmware/nspanel-pro/)) | Igual ao 86P                                                                                                                                                      |
| Firmware e proximidade        | A versão **4.0.12 repôs as leituras graduais**                                                                                                                                                                    | Manteve as leituras **binárias** no firmware 4.x (os kernels diferem consoante o modelo, consulte [Sensores](#sensors-light-and-proximity-are-app-direct))        |

Ambos partilham o rádio Zigbee EFR32, o Android 8.1 (AOSP), a ABI arm64-v8a e os procedimentos de acesso root e recuperação descritos abaixo. Verificado num 120P em funcionamento (firmware `NSPanel120P_3.7.1`): `wm size` 750×1334, densidade 240, `ro.board.platform=rk3326`.

:::note
<span lang="en">This page does not recommend a firmware version in prose;</span> o [índice de firmware](/pt-pt/hardware/firmware/) gerado é a referência. O procedimento de gravação foi verificado no hardware até à versão **4.4.0**. As versões posteriores indexadas foram verificadas apenas na CDN e nunca gravadas numa unidade física. À data de 2026-08-14, o [histórico público de alterações da Sonoff](https://sonoff.tech/en-us/blogs/news/sonoff-nspanel-pro-version-update-information-and-faq) documenta as versões até à **4.6.0**. As versões 4.6.2 e 4.8.0 só foram encontradas através de sondagens à CDN. A 4.7.0 foi referida apenas num [tópico de opiniões dos utilizadores da eWeLink](https://forum.ewelink.cc/t/nspanel-pro-v4-7-0-feeback/208789), que serve de discussão e não constitui um anúncio de lançamento. A versão **4.5.3** é uma atualização diferencial da ROM no 120P e uma atualização apenas da aplicação no 86P. A **4.6.2** é uma atualização apenas da aplicação, sem diferencial de ROM em nenhum dos canais. Assim, uma atualização pode exigir vários passos. A ausência de uma compilação no índice indica que não foi encontrada nas sondagens. Como não é possível listar o conteúdo da CDN, a ausência no índice nunca prova que a compilação não existe.

**Há relatos da comunidade de reinícios repetidos nas versões 4.5.1 e 4.5.2** em ambos os modelos, a intervalos de cerca de 10 a 60 minutos. Para a 4.7.0, o tópico de opiniões inclui relatos de problemas de ligação dos subdispositivos após a atualização. Em alguns casos um reinício resolveu o problema, enquanto noutros os utilizadores indicam que persistiu. Estes relatos não foram reproduzidos nem quantificados, pelo que continuam a ser relatos por verificar. Teste uma versão mais recente num painel antes de a instalar em vários. A **4.0.12** continua a ser a versão conservadora a manter como referência de ROM completa.
:::

<a id="firmware-quirks-by-version"></a>

### Particularidades do firmware por versão

Comportamento que varia entre versões do firmware eWeLink, da mais antiga para a mais recente. `ro.product.version` é o identificador **interno** (`NSPanel86P_x.y.z` ou `s6_android_x.y.z` no 86P, `NSPanel120P_x.y.z` no 120P). É distinto do número comercial ou OTA que a aplicação eWeLink apresenta (4.0.12, 4.5.x). Para a deteção e para qualquer lógica dependente da versão, leia `ro.product.version`.

| Firmware                                           | Particularidade ou comportamento                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | O que fazer                                                                                                                                                                                                                                                                                                                          |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Antigo (anterior a 1.3.2)**                      | Sem opção ADB na aplicação, e as opções de programador não estão acessíveis pela interface                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Ative o ADB pela **porta OTG** interna, abrindo a caixa. Consulte [Obter acesso ADB e root](#gaining-adb-and-root-access).                                                                                                                                                                                                           |
| **1.3.2** <span lang="en">and later</span>         | A ativação do ADB passou para a aplicação eWeLink                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Na eWeLink, em _Device Settings_, toque oito vezes em **Device ID** para aceder ao modo de programador e ao ADB.                                                                                                                                                                                                                     |
| **1.4 e posteriores**                              | Modo de programador **removido** da interface                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Ative o ADB através de **cinco ciclos de alimentação** durante a animação de arranque da Sonoff. Consulte [Obter acesso ADB e root](#gaining-adb-and-root-access).                                                                                                                                                                   |
| **3.5.1 (86P, verificado)**                        | O WebView do sistema de fábrica é o **Chromium 107.0.5304.105**, demasiado antigo para um painel de controlo atual do Home Assistant. Pode variar noutros firmwares                                                                                                                                                                                                                                                                                                                                                                                                                                    | Utilize a atualização gerida do WebView ou o método manual alternativo por ADB. Consulte [WebView: atualizar primeiro](#webview-update-this-first). O aviso de estado da aplicação do painel também assinala as versões do WebView anteriores ao Chromium 110.                                                                       |
| **3.7.1 (120P, verificado numa unidade)**          | Compilação de referência                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | `wm size` 750×1334, densidade 240, `ro.board.platform=rk3326`.                                                                                                                                                                                                                                                                       |
| **4.0.0** (disponibilizado a partir de 2025-09-19) | O firmware de fábrica inclui a loja de aplicações F-Droid. Interface significativamente mais rápida                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Confirme se tanto **APP** _como_ **OS** indicam a versão 4.0.0 ou posterior.                                                                                                                                                                                                                                                         |
| **4.0.12**                                         | Leituras graduais de proximidade repostas no **86P**. No **120P, mantêm-se binárias** (os kernels diferem consoante o modelo)                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | É a versão estável conservadora a manter. O formato da leitura em bruto depende do modelo e do firmware e a configuração guiada da proximidade calibra e normaliza ambos os formatos. Consulte [Sensores](#sensors-light-and-proximity-are-app-direct).                                                                              |
| **4.5.1 e 4.5.2**                                  | **Numerosos relatos da comunidade sobre reinícios repetidos** (cerca de 10 a 60 minutos, em ambos os modelos). A 4.5.2 atualiza apenas a aplicação sobre a versão 4.5.1                                                                                                                                                                                                                                                                                                                                                                                                                                | Substituídas por versões posteriores. Mantenha a **4.0.12** <span lang="en">for maximum stability</span> ou teste primeiro uma versão mais recente num painel.                                                                                                                                                                       |
| **4.5.3**                                          | Deteção automática Matter e otimizações na gestão do ecrã. Atualização diferencial da ROM no 120P e atualização apenas da aplicação no 86P                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Sem evidência de reinícios repetidos específicos da 4.5.3. Foi substituída por versões posteriores.                                                                                                                                                                                                                                  |
| **4.6.0** (junho de 2026)                          | **Local Web Portal** (`nspanelpro.local`: configuração na rede local, exportação por MQTT Discovery para o Home Assistant, Matter Bridge). Foram encontrados na CDN diferenciais a partir da 4.0.12, da 4.4.0 e da 4.5.1                                                                                                                                                                                                                                                                                                                                                                               | Documentada no histórico público de alterações da Sonoff. A **4.6.2** está indexada como atualização apenas da aplicação, sem diferencial de ROM em nenhum canal. A 4.6.1 não foi encontrada.                                                                                                                                        |
| **4.7.0** (julho de 2026)                          | Discutida num tópico de opiniões dos utilizadores da eWeLink, mas **ausente do histórico público de alterações da Sonoff**. Abrange os painéis Gen1 e Gen2. Há relatos de suporte acrescentado ao relé Basic de 5.ª geração (BASIC-1GS). Na CDN foram encontrados diferenciais a partir da 4.0.12, 4.4.0, 4.5.1 e 4.6.0 em ambos os modelos, e a partir da 4.5.3 apenas no 120P                                                                                                                                                                                                                        | Relatos da comunidade por verificar sobre problemas de ligação de subdispositivos. Alguns resolveram-se com um reinício e outros foram descritos como persistentes. Verifique num painel antes de a instalar em mais unidades.                                                                                                       |
| **4.8.0** (agosto de 2026)                         | **Não foi encontrado um anúncio de lançamento nem um histórico de alterações**. A versão foi localizada por sondagem à CDN. Uma publicação de um membro da equipa eWeLink em 2026-07-16 no [tópico sobre a evolução do produto](https://forum.ewelink.cc/t/nspanel-pro-roadmap-and-co-created-future/206240) indicou agosto como data prevista e confirmou uma funcionalidade: uma opção para atualizar automaticamente o painel pela aplicação eWeLink. Na CDN foram encontrados diferenciais a partir da 4.0.12, 4.4.0, 4.5.1, 4.6.0 e 4.7.0 em ambos os modelos, e a partir da 4.5.3 apenas no 120P | O resto do conteúdo é desconhecido e não se encontrou um tópico de opiniões que permita avaliar a estabilidade. Considere-a por avaliar. **Se a opção de atualização automática vier ativada, o painel pode atualizar o firmware sem intervenção**. Verifique a definição antes de contar com a manutenção de uma versão específica. |
| **4.9.x** (`4.9.0` / `4.9.5` / `4.9.6`)            | `com.eWeLinkControlPanel` acrescenta um **gateway BTHome BLE** nativo (`BTHomeService` / `BTHomeBleHandler` usam o `BluetoothLeScanner` do Android e comunicam pelo endereço `127.0.0.1:1884`), além do controlador Matter (`ChipDeviceController`) e do Zigbee2MQTT atualizado em Termux (adaptador `ember`, EmberZNet `8.0.2.0` / EZSP v14)                                                                                                                                                                                                                                                          | **Coexistência em BLE:** se usar um proxy Bluetooth ou outro serviço que procure dispositivos BLE no painel, desative `com.eWeLinkControlPanel` para evitar que a pesquisa BLE do BTHome, o controlador Matter e o mecanismo de vigilância do Zigbee em Termux, que atua de 60 em 60 s, disputem os recursos da pesquisa BLE.        |

:::note
Estas particularidades dizem respeito aos 86P e 120P originais. O [NSPanel Pro Gen2 86](/pt-pt/hardware/panels/sonoff/nspanel-pro-gen2-86/) (RK3326-**S**, dois relés, EFR32**MG24**) tem página própria. A Sonoff utiliza a mesma linha de versões de firmware para os Gen1 e Gen2 (a 4.7.0 abrange ambos). Não deduza uma linha de firmware diferente nem pressuponha que todas as observações sobre o original são aplicáveis ao Gen2.
:::

Um proprietário que suspeitava que o painel utilizava uma placa **S6E** comunicou o indicador de linha de comandos `px30_evb` e a versão de produto `s6_android_1.0.2` depois de gravar uma imagem de firmware. Esses valores descrevem a imagem gravada. Seaky encontrou código SystemUI, código de serviço e definições SELinux equivalentes ao comparar um **T6E** com 3.3.5 e um NSPanel Pro 86P com 3.7.0. ([Relato sobre o S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614475852), [versão do produto](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [comparação com o T6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918))

Um proprietário que identificou o seu painel como **S6** comunicou ter gravado o pacote OTA 3.0 do NSPanel Pro e ter observado a mesma versão de firmware do rádio Zigbee após a gravação. A compatibilidade continua por verificar no S6E e no T6E. Seaky avisa que uma atualização Sonoff pode falhar durante a instalação ou impedir o arranque de uma variante diferente do T6E. Utilize o firmware do modelo exato. ([Relato de gravação no S6](https://github.com/seaky/nspanel_pro_roottool_apk/issues/3#issuecomment-2141513944), [discussão sobre firmware do T6E](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643))

O [**Smatek S9E**](/pt-pt/hardware/panels/smatek/s9e/) e o [**Tuya TPA10**](/pt-pt/hardware/panels/tuya/tpa10/) (RK3566, Cortex-A55, Android 11) são modelos com hardware distinto.

:::danger
A deteção não pode depender de `ro.product.model`, porque ambas as variantes comunicam `px30_evb`. Utilize `ro.product.version`, os dados do ecrã <span lang="en">or `ro.board.platform`</span> para distinguir o 86P do 120P. O comportamento da proximidade também varia entre modelos e firmwares. A configuração guiada da proximidade calibra as leituras atuais e guarda o resultado sem selecionar um classificador específico do firmware.
:::

<a id="gaining-adb-and-root-access"></a>

## Obter acesso ADB e root

O NSPanel Pro **não tem palavra-passe ADB**, ao contrário do TPA10. Vem com uma compilação `userdebug` com chaves de teste (`ro.debuggable=1`), pelo que `adb root` funciona e é possível voltar a montar `/system`. A única dificuldade está em _aceder_ às opções de programador, que o firmware eWeLink oculta de forma diferente consoante a versão. Com base nos guias de blakadder ([instalação manual](https://blakadder.com/nspanel-pro-sideload/), [opções ocultas](https://blakadder.com/nspanel-pro-secrets/)).

**Acesso inicial (86P e 120P).** A possibilidade de ativar o ADB pela rede na porta TCP 5555 sem um computador depende do firmware. Não está confirmada uma opção no painel que funcione em todos os casos. O modo de programador da eWeLink, descrito abaixo, está documentado para o firmware indicado. Isso não confirma o acesso pela porta TCP 5555 em todas as compilações posteriores. Se o ADB pela rede não estiver disponível, utilize o método por USB documentado para o firmware. Os comandos de acesso root não ativam o acesso inicial.

**1. Ative o ADB.** O método depende do firmware.

- **Firmware antigo:** abra a caixa (retire os parafusos traseiros e desligue o conector tátil) para expor a porta USB OTG e ligue-a a um computador. O ADB funciona diretamente por USB.
- **Firmware 1.3.2** <span lang="en">and later</span>: na **aplicação eWeLink**, abra _Device Settings_ do painel e toque oito vezes em **Device ID** para ativar o modo de programador, que repõe o ADB.
- **Firmware 1.4 e posteriores** (modo de programador removido): desligue e volte a ligar a alimentação do painel **cinco vezes** durante a animação de arranque da Sonoff para forçar o arranque em modo de recuperação. Nessa janela, execute `adb install ultra-small-launcher.apk`. Depois do reinício, defina esse iniciador como predefinido. Aceda a _Settings, System, About tablet, Build number_ e toque sete vezes no número de compilação para reativar as opções de programador e ativar a depuração USB.

**2. Passe para o ADB pela rede** para poder manter a caixa fechada.

<div lang="en">

```bash
adb tcpip 5555
adb shell ip -o a            # find the panel IP
adb connect <panel-ip>:5555
adb shell su 0 setprop persist.adb.tcp.port 5555   # survive reboot (service prop resets)
```

</div>

**3. Obtenha acesso root.** Como a compilação é `userdebug`, `adb root` dá imediatamente acesso a uma shell adbd com privilégios root. A aplicação do painel chama `su` a partir do seu ambiente isolado, pelo que é necessário instalar um `su` persistente em `/system`. A versão testada é **SuperSU `su` 2.76**, em `/system/xbin/su`.

<div lang="en">

```bash
adb root
adb disable-verity          # only if remount is refused; this reboots the panel
adb remount                 # or: adb shell mount -o remount,rw /system
adb push su /system/xbin/su
adb shell chmod 06755 /system/xbin/su
```

</div>

:::danger
Desative as aplicações eWeLink (`com.eWeLinkNSPro.dev`, `com.eWeLinkControlPanel`) apenas **depois** de confirmar que o ADB e `su` funcionam de forma fiável e de ter outra forma de ir para o ecrã inicial e voltar atrás. As ações de navegação da aplicação do painel permitem fazê-lo. A pilha do **gateway Zigbee** da eWeLink é independente destas aplicações e continua em execução. Faça a gestão através do [interruptor do router Zigbee](#zigbee-gateway) sem remover a pilha.
:::

<a id="webview-update-this-first"></a>

## WebView: atualizar primeiro

Num 86P em que se tinha acabado de gravar o firmware `3.5.1` (compilação `164637`), confirmou-se `com.android.webview` **107.0.5304.105** (Chromium 107), demasiado antigo para apresentar um painel de controlo atual do Home Assistant. O resultado pode variar consoante o firmware e o modelo. Verifique a implementação instalada antes de decidir se precisa de atualizar. Os pacotes diferenciais OTA arquivados não incluem um APK do WebView. A versão foi consultada na unidade em funcionamento com `dumpsys webviewupdate`. Essa unidade executa o Chromium **138** após uma atualização por ADB. As instalações e atualizações da aplicação do painel iniciadas no Home Assistant podem instalar um WebView compatível e verificado. Se a tentativa ficar por concluir, escolha **Tentar novamente** na reparação de atualização do painel para continuar. O método manual alternativo é a atualização por ADB. Consulte [Atualizar o WebView do sistema](/pt-pt/hardware/guides/update-the-webview/#manual-fallback).

## LED

Não foi encontrado nenhum nó RGB em `/sys/class/leds` nem o dispositivo `/dev/ledjni` nesta unidade, pelo que **não foi caracterizado nenhum LED RGB que a aplicação ou o sysfs possa controlar** no NSPanel Pro. Compare com o nó `avsux` no TPA10 e com `/dev/ledjni` no WF1589T. A luminosidade e a retroiluminação do ecrã utilizam os mecanismos normais do Android.

<a id="sensors-light-and-proximity-are-app-direct"></a>

## Sensores: acesso direto à luz e à proximidade

No TPA10, os dados de temperatura e humidade exigem acesso root. O NSPanel Pro expõe o sensor combinado Sensortek através do `SensorManager` normal do Android. Uma aplicação normal pode ler `android.sensor.light`, `android.sensor.proximity` e `android.sensor.accelerometer` sem acesso root. Neste painel, a aplicação do painel lê diretamente os sensores de luz e proximidade. O painel não tem sensores de temperatura ou humidade.

:::note
**As leituras de proximidade dependem do firmware e do modelo.** O sensor é um Sensortek STK3A5x, num recorte da placa superior por trás do vidro de proteção. O valor de referência em repouso varia muito entre unidades (cerca de 1000 numa, cerca de 4000 noutra). Só a variação _relativa_ interessa. Um valor de repouso elevado é normal. Até aproximadamente ao firmware **3.3**, o sensor comunicava uma leitura gradual a intervalos de cerca de 50 ms. Entre aproximadamente a versão **3.3 e a 3.4**, o controlador do kernel passou a fornecer um valor binário de 0 ou 1. **A 4.0.12 repôs as leituras graduais apenas no 86P**. O **120P manteve as leituras binárias**. A configuração guiada de proximidade calibra qualquer um dos sinais e guarda o resultado. O painel normaliza depois o intervalo útil entre os seus painéis. Os perfis não incluem limiares dependentes do firmware nem classificadores para distinguir leituras graduais de binárias. (Fontes: casos [142](https://github.com/seaky/nspanel_pro_tools_apk/issues/142), [144](https://github.com/seaky/nspanel_pro_tools_apk/issues/144), [171](https://github.com/seaky/nspanel_pro_tools_apk/issues/171) e [262](https://github.com/seaky/nspanel_pro_tools_apk/issues/262) sobre as ferramentas de seaky.)
:::

<a id="bound-ic-devices"></a>

### Dispositivos I²C associados a controladores

| Endereço I²C        | Controlador ou nome         | Componente                                                                 |
| ------------------- | --------------------------- | -------------------------------------------------------------------------- |
| `0-0020`            | `rk809`                     | Circuito de gestão de energia (PMIC)                                       |
| `1-001a` / `1-005a` | `CST226` / `CST226SE`       | Controlador tátil capacitivo Hynitron                                      |
| `2-003c`            | `tp`                        | Painel tátil                                                               |
| `2-0046`            | `ls_stk3a5x` e `ps_stk3a5x` | Sensor combinado de luz ambiente e proximidade Sensortek **STK3A5x**       |
| `2-0047`            | `ls_stk3x3x` e `ps_stk3x3x` | Sensor de luz e proximidade Sensortek **STK3x3x** (componente alternativo) |

O [NSPanel Pro Gen2 86](/pt-pt/hardware/panels/sonoff/nspanel-pro-gen2-86/) é diferente, segundo o relato de um proprietário que examinou duas unidades. Os sensores de luz e proximidade são `ls_stk3acx` e `ps_stk3acx` em `2-0048`, e o controlador tátil é `chsc_cap_touch` em `1-002e`.

<a id="zigbee-gateway"></a>

## Gateway Zigbee

O NSPanel Pro tem um **rádio Zigbee 3.0 Silicon Labs EFR32** integrado no UART `/dev/ttyS5`, controlado pela pilha do fabricante (`/vendor/bin/siliconlabs_host/zgateway`) através de um broker MQTT local. As aplicações eWeLink usam a mesma pilha, pelo que o painel vem preparado como central Zigbee eWeLink.

A aplicação do painel faz a gestão direta do gateway. `switch.<panel>_zigbee_router` transforma o painel num **router** Zigbee que amplia a rede em malha existente, iniciando o gateway e assegurando a função de repetidor. Também permite desligá-lo, parando o gateway e libertando o rádio. <span lang="en">It works over the local broker, with no credentials and no direct `ttyS5` handling.</span> Depois disso, o painel aparece como um router normal no coordenador ZHA ou Zigbee2MQTT.

:::note
Mudar de função **não regrava o firmware**. Não é necessário nenhum ficheiro `.gbl` nem qualquer passo no carregador de arranque, <span lang="en">it only sets the EZSP node type.</span> Para operações de firmware ao nível das partições, consulte [Cópia de segurança e restauro do firmware](/pt-pt/hardware/guides/firmware-backup-and-restore/).
:::

:::note
**Não está documentado nem foi caracterizado um router de fronteira Thread.** A pilha do fabricante instalada utiliza o EFR32 como NCP Zigbee. O chip EFR32MG21 suporta vários protocolos. Isso não confirma a existência de firmware Thread ou de um router de fronteira no painel. A Sonoff documenta uma ponte Matter.

**O firmware 4.x alterou a pilha Zigbee.** A comunidade encontrou uma variante do Zigbee2MQTT, uma palavra-passe MQTT diferente no dispositivo e outra sequência de arranque. A [Sonoff documenta a comutação entre coordenador e router](https://sonoff.tech/blogs/news/nspanel-pro-v4-3-0-central-heating-redefining-whole-home-temperature-automation) no firmware atual. O controlo pelo broker local da aplicação do painel foi desenvolvido com base na versão 3.x e anteriores e **pode precisar de adaptações para o firmware 4.x**. (Fontes da comunidade: casos [241](https://github.com/seaky/nspanel_pro_tools_apk/issues/241), [244](https://github.com/seaky/nspanel_pro_tools_apk/issues/244) e [255](https://github.com/seaky/nspanel_pro_tools_apk/issues/255) sobre as ferramentas de seaky, e [caso 3 do roottool](https://github.com/seaky/nspanel_pro_roottool_apk/issues/3).)
:::

:::caution
**Um utilizador confirmou um defeito no supervisor Zigbee legado do fabricante num NSPanel Pro 120 com firmware de fábrica 3.8.0.** Um firmware que contenha a atribuição recursiva de `LD_LIBRARY_PATH` descrita no [relato do problema](https://github.com/panel-assistant/android/issues/34) pode acabar por provocar a falha, com `E2BIG`, de todos os comandos externos iniciados pelo supervisor, ocupar um núcleo da CPU e deixar de recuperar um processo `zgateway` que termine. Um reinício só resolve o problema temporariamente. Consulte [Ajustar o desempenho](/pt-pt/manage/performance/) para ver a evidência e os requisitos de uma reparação segura. A solução alternativa do utilizador ainda não foi validada de forma independente. A análise pela comunidade das versões 4.0.12 e 4.6.0 não encontrou a atribuição problemática.
:::

<a id="requirements-firmware-220-or-later"></a>

### Requisitos: firmware 2.2.0 ou posterior

A pilha anfitriã é o gateway da **própria eWeLink e Sonoff**, com uma versão que corresponde ao firmware do painel (por exemplo, `sonoff-v3.5.4`). O **modo de router** Zigbee foi introduzido no **firmware 2.2.0 do NSPanel Pro** (2023, na aplicação eWeLink em _Device Settings, Pilot Features, Zigbee Mode_). O suporte para repetidor na pilha anfitriã local chegou com a versão 1.1.9 do pacote do gateway. Na prática, aplicam-se os casos seguintes.

- **Gateway presente** (firmware 2.2.0 ou posterior, ou instalado manualmente): a aplicação do painel deteta-o e publica `switch.<panel>_zigbee_router`. <span lang="en">Turn it on and the panel joins your coordinator as a router.</span>
- **Sem gateway** (firmware muito antigo, nunca aprovisionado): o interruptor **não aparece**, porque depende da presença do script de arranque do gateway. Atualize o firmware para a versão 2.2.0 ou posterior.

A aplicação do painel **controla** o gateway, que é um executável da eWeLink. A aplicação não inclui nem instala o gateway. O firmware 4.x acrescenta uma ponte Matter e pode exportar dispositivos Zigbee para o Home Assistant através do MQTT Discovery, como alternativas à função de router.

<a id="gateway-health-and-automatic-containment"></a>

### Estado do gateway e contenção automática

Num painel compatível com Zigbee, `sensor.<panel>_zigbee_gateway_health` comunica o estado da pilha do fabricante independentemente do interruptor do router. Assim, um gateway de fábrica por configurar fica visível sem dar à aplicação do painel permissão para o parar.

Quando o interruptor do router é ligado explicitamente, a aplicação do painel aguarda 15 minutos para o arranque e o emparelhamento. Depois, verifica uma vez por minuto duas condições de funcionamento anómalo: uma rede explicitamente inválida ou ainda não associada, combinada com mais de 50% de utilização de um núcleo da CPU em cinco amostras consecutivas, ou pelo menos três mudanças de identificador de processo do gateway em dez minutos. Um router que já aderiu à rede e continua a consumir muita CPU só gera um aviso e permanece em execução. Perante uma disposição desconhecida no firmware 4.x ou sem evidência de adesão específica do firmware, é devolvido o estado seguro `unknown`.

Ligar o interruptor do router Zigbee pede explicitamente o modo de repetidor, mesmo quando o gateway do fabricante já está em execução, <span lang="en">so turning it on while your ZHA or Zigbee2MQTT coordinator permits joining acts as a fresh join attempt without starting a second gateway supervisor.</span>

O separador Configurar mostra a ação **Pedir entrada na rede** imediatamente abaixo do interruptor do router Zigbee. O interruptor continua a ser o único controlo para ligar e desligar. Permita a entrada de dispositivos no ZHA ou Zigbee2MQTT, peça a entrada na rede e confirme que a janela está aberta. A ação volta a pedir o modo de repetidor, inicia um novo período de tolerância de 15 minutos e consulta o estado. Não reinicia o painel. No Panel Assistant 1.1, com firmware 4.x, também pede ao gateway que procure a sua rede, algo que o interruptor do router não faz. Utilize **Pedir entrada na rede** para associar à rede um painel com firmware 4.x. O botão fica indisponível quando o router está desativado, já aderiu à rede ou está temporariamente bloqueado após um pedido recente.

Terminado o período de tolerância, um gateway ativo que ainda não aderiu à rede gera um aviso persistente no painel de controlo e no separador Instalar, com uma ligação para essa ação no separador Configurar. Não o deixe nesse estado, pois as tentativas repetidas de adesão podem consumir muitos recursos da CPU. Associe o painel à rede como router ou desligue o interruptor do router Zigbee.

Se um gateway legado configurado cumprir uma regra de funcionamento anómalo, a aplicação do painel desliga o interruptor do router de forma persistente e faz uma única tentativa limitada de contenção. Na pilha original do fabricante, a contenção só pode abranger o supervisor da Sonoff, o processo `zgateway` e o broker local correspondente. Se não for possível terminar um processo, o mecanismo de relançamento é removido quando possível. Os processos do gateway que continuem em execução passam para a prioridade nice 19 e para o cpuset em segundo plano do Android. Voltar a ligar o interruptor inicia um novo período de tolerância e uma nova tentativa.

Os atributos de estado incluem as versões do firmware e do produto, a disposição do gateway e a versão do pacote, o estado de adesão e a função, a utilização arredondada da CPU pelo gateway e pelo supervisor, o número de reinícios recentes e o resultado da contenção. Nunca incluem a chave da rede Zigbee, as credenciais em bruto do broker local, o endereço MAC do rádio nem o `netinfo` em bruto do gateway.

<a id="migrating-from-nspaneltools"></a>

### Migrar a partir do NSPanelTools

Se o NSPanelTools instalou o gateway Sonoff num painel antigo, a pilha anfitriã em `/vendor` permanece após remover o NSPanelTools. Remova o NSPanelTools antes de ativar os controlos de ecrã e sensores do Panel Assistant para evitar ações duplicadas. O Panel Assistant pode controlar o gateway existente. Se deixar o interruptor do router Zigbee ligado, inicia o gateway no arranque mesmo que a rotina de arranque anterior tenha sido removida.

<a id="ezsp-host-stack-internals"></a>

### Funcionamento interno da pilha anfitriã EZSP

Na pilha original legada do fabricante (3.x e anteriores), o rádio executa **firmware NCP EZSP** (EFR32MG21, EZSP v8). `zgateway` é um executável _anfitrião_ EZSP em `/vendor/bin/siliconlabs_host/`. Mantém-se em execução através do seu supervisor `guard_process.sh`, que arranca com o painel e verifica a cada 5 segundos. É controlado por um **broker mosquitto local** em `127.0.0.1:1883`. O broker é anónimo. A linha `password_file` está comentada em `mosquitto.conf`. A pilha 4.x difere, conforme descrito acima.

- Estado da função: `zigbee/system/network-role/information` devolve `{"role":"Repeater"|"Coordinator"}`
- Alterar a função: publique `{"role":"Repeater"}` em `zigbee/system/network-role/switch`

«Repeater» é o modo de router, que amplia uma rede em malha existente. A função mantém-se na memória não volátil do NCP. O `zgateway` do fabricante permanece após a remoção das _aplicações_ eWeLink, porque reside em `/vendor` fora dos APK.

Para instalar um coordenador Zigbee2MQTT ou ZHA completo e autónomo _no painel_, consulte [seaky/nspanel_pro_zigbee](https://github.com/seaky/nspanel_pro_zigbee), que substitui a pilha anfitriã. Exige mais recursos e é um procedimento distinto do da aplicação do painel.

<a id="access-model-summary"></a>

## Resumo do modelo de acesso

- **Luz, proximidade e acelerómetro** — acesso direto pela aplicação (`SensorManager`).
- **Luminosidade do ecrã, suspensão, navegação e conversão de texto em voz** — mecanismos normais do Android (`su` para desligar realmente a retroiluminação).
- **LED** — nenhum caracterizado.
- **Zigbee** — rádio EFR32 gerido pelo broker local do gateway no dispositivo (`switch.<panel>_zigbee_router`).
- **Comunicações** — Zigbee 3.0, Wi-Fi e Bluetooth.

<a id="performance-expectations"></a>

## Desempenho esperado

A **CPU e a RAM do NSPanel Pro têm capacidade limitada** para painéis de controlo complexos.

- Em repouso, funciona a 408 MHz, com cerca de 500 MB de RAM em uso. Um painel de controlo exigente ocupa muitos dos recursos disponíveis de CPU e memória.
- **Os 2 GB de RAM são o principal limite.** O WebView do painel de controlo, o Android e as aplicações em segundo plano disputam a memória. Painéis de controlo grandes com muitos cartões, imagens grandes, gráficos com históricos longos ou cartões personalizados exigentes podem causar recarregamentos do WebView e movimentos aos solavancos.
- As transições entre páginas e as animações são visivelmente mais lentas nos núcleos A35 do que nos painéis com A55 ou A72.

Com o motor de apresentação integrado, comece pelo filtro automático de entidades do painel de controlo descrito em [Ajustar o desempenho](/pt-pt/manage/performance/) para o painel não processar estados que nunca apresenta. Depois, utilize os cartões de desempenho no separador Painel de controlo para identificar vistas ainda exigentes, pressão sobre a memória ou limites térmicos antes de simplificar o painel de controlo.
