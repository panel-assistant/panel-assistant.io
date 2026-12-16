---
sourceCommit: a604a8cfdca999d594084f39aedb89b953bb8edf
title: Cópia de segurança e restauro do firmware
description: Faça uma cópia de segurança pela rede de todas as partições de um painel de parede Rockchip com acesso root e restaure uma partição no modo Loader com o rkdeveloptool.
sidebar:
  label: Cópia de segurança e restauro do firmware
  order: 3
---

O Tuya TPA10 e o Electron WF1589T não dispõem da combinação habitual de botões de volume e de alimentação para entrar no modo de recuperação do Android. Os guias que começam por «mantenha premidos os botões de baixar o volume e de ligar» não se aplicam a estes painéis, que usam o protocolo Loader da Rockchip. Se o painel ficar com o ecrã preto, com uma aplicação bloqueada ou num ciclo de arranque, consulte primeiro [Recuperar um painel bloqueado](/pt-pt/hardware/guides/rescue-a-stuck-panel/) antes de trabalhar nas partições.

Uma cópia de segurança só lê as partições, mas pode ocupar muito espaço. É feita pela rede sem mudar de modo, exige acesso root e guarda temporariamente cada imagem no armazenamento partilhado do painel ([Fazer uma cópia de segurança](#back-up-now)). Antes de começar, confirme que o painel tem espaço livre para a sua maior partição. O restauro é mais complexo, requer um cabo USB e um computador portátil e continua a ser experimental enquanto não for validada uma recuperação completa numa unidade de reserva.

O procedimento normal no modo Loader usa o `rkdeveloptool`, uma ferramenta de código aberto para várias plataformas. As antigas ferramentas do fabricante (`RKDevTool` e `AndroidTool`) têm interface gráfica e só funcionam no Windows. O `rkdeveloptool` funciona em Linux, macOS ou Windows através do WSL2. O Sonoff NSPanel Pro usa ferramentas próprias para o modelo, descritas nas [Notas por painel](#per-panel-notes).

:::note
Os comandos abaixo aplicam-se à organização das partições dos TPA10 e WF1589T com acesso root, documentada nas [Notas por painel](#per-panel-notes). Não os use num ZHICAI SMT1019 ou ZX-SMT156 sem root, num Shelly Wall Display ou com um perfil Generic por caracterizar. Os passos de restauro não foram testados num painel inutilizado. A recuperação em Maskrom não está documentada porque ainda não se identificou um ficheiro de carregador verificado e específico para nenhum destes dois modelos.
:::

<a id="back-up-now"></a>

## Fazer uma cópia de segurança

Leia todas as partições diretamente do painel em funcionamento, pela rede. Estes comandos não escrevem nas partições nem alteram o modo de arranque. Antes de começar, verifique o acesso root pelo método documentado com `su 0` e confirme que consegue ligar-se ao endereço do painel com o [adb](https://developer.android.com/tools/adb) na porta TCP 5555. O firmware ou a definição <span lang="en">**Keep ADB off**</span> (manter o ADB desligado) no painel pode manter o ADB pela rede desativado. Se cumprir estes requisitos, a cópia de segurança dispensa o USB.

```bash
IP=192.168.1.50         # replace with your panel's IP address
DIR="backup-$(date +%Y%m%d-%H%M%S)"   # a new folder each run; earlier backups are never touched
mkdir "$DIR" && cd "$DIR" || exit 1
adb -s "$IP:5555" shell 'su 0 sh -c "for f in /dev/block/by-name/*; do echo \$(basename \$f) \$(readlink -f \$f); done"' > partitions.txt \
  || { echo "could not list partitions; stop"; exit 1; }
tr -d '\r' < partitions.txt > inventory.txt
[ -s inventory.txt ] || { echo "the partition list is empty; stop"; exit 1; }
while read -r name dev extra; do
  case "$name" in ''|*[!A-Za-z0-9_.-]*) echo "bad partition name '$name'; stop"; exit 1 ;; esac
  case "$dev" in /dev/block/by-name/*|'') echo "$name did not resolve to a block device; stop"; exit 1 ;; esac
  case "$dev" in /dev/block/*) ;; *) echo "$name resolved to '$dev'; stop"; exit 1 ;; esac
  [ -z "$extra" ] || { echo "unexpected line for $name; stop"; exit 1; }
done < inventory.txt || exit 1
while read -r name dev; do
  echo "backing up $name ($dev)"
  size=$(adb -s "$IP:5555" shell "su 0 blockdev --getsize64 $dev" </dev/null) \
    || { echo "could not read the size of $name; stop"; exit 1; }
  size=$(printf '%s' "$size" | tr -d '\r\n')
  case "$size" in ''|*[!0-9]*) echo "could not read the size of $name; stop"; exit 1 ;; esac
  adb -s "$IP:5555" shell "su 0 sh -c 'rm -f /sdcard/$name.img && dd if=$dev of=/sdcard/$name.img bs=1M 2>/dev/null'" </dev/null \
    || { echo "reading $name failed; stop"; exit 1; }
  adb -s "$IP:5555" pull "/sdcard/$name.img" "./$name.img.part" </dev/null \
    || { rm -f "./$name.img.part"; echo "copying $name failed; the panel copy is kept; stop"; exit 1; }
  [ "$(wc -c < "./$name.img.part" | tr -d ' ')" = "$size" ] \
    || { rm -f "./$name.img.part"; echo "$name was not $size bytes; the panel copy is kept; stop"; exit 1; }
  mv "./$name.img.part" "./$name.img" || exit 1
  adb -s "$IP:5555" shell "rm /sdcard/$name.img" </dev/null \
    || echo "note: could not delete /sdcard/$name.img on the panel; $name.img here is complete"
done < inventory.txt || exit 1
echo "all $(wc -l < inventory.txt | tr -d ' ') partitions backed up and size-checked in $DIR"
```

Guarde a pasta num local seguro. A seguir, capture os primeiros 8 MiB da eMMC para registar mais dados sobre a disposição de arranque. Este início da memória flash em bruto **não** é um ficheiro MiniLoader da Rockchip e não deve ser passado ao comando `rkdeveloptool db`:

```bash
DISK=/dev/block/mmcblk2   # mmcblk2 on TPA10; mmcblk1 on WF1589T
adb -s "$IP:5555" shell "su 0 sh -c 'rm -f /sdcard/idb_head.img && dd if=$DISK of=/sdcard/idb_head.img bs=1M count=8 2>/dev/null'" \
  && adb -s "$IP:5555" pull /sdcard/idb_head.img ./idb_head.img.part \
  && [ "$(wc -c < ./idb_head.img.part | tr -d ' ')" = 8388608 ] \
  && mv ./idb_head.img.part ./idb_head.img \
  || { rm -f ./idb_head.img.part; echo "eMMC head capture failed; the panel copy, if any, is kept"; false; } \
  && { adb -s "$IP:5555" shell "rm /sdcard/idb_head.img" \
       || echo "note: could not delete /sdcard/idb_head.img on the panel; idb_head.img here is complete"; }
```

:::note
**O que ficou guardado.** Todas as partições com nome, com o tamanho de cada uma comparado com o valor indicado por `blockdev --getsize64`: o carregador de arranque (`uboot`, `trust`, `security`), o sistema (`boot`, `recovery`, `super` e as restantes) e os seus dados (`userdata`, que pode ser muito grande). Cada execução grava numa nova pasta com a data e nunca altera uma cópia de segurança anterior. O script recusa listas de partições incompletas ou com entradas que não apontam para um dispositivo de bloco. Para na primeira partição que não conseguir ler, copiar ou verificar quanto ao tamanho. Só atribui o nome final a uma imagem se o tamanho corresponder. Se houver uma falha, a cópia dessa partição fica no painel. Elimine-a de `/sdcard` depois de resolver a falha. A cópia de segurança só está completa quando o script apresenta a última linha. Estes comandos exigem o método verificado com `su 0` no TPA10 ou WF1589T. O facto de o SoC pertencer à mesma família não implica acesso root. O NSPanel Pro usa [ferramentas próprias para o modelo](#per-panel-notes).
:::

<a id="stop-unwanted-updates"></a>

## Evitar atualizações indesejadas

Consulte as [orientações sobre segurança e capacidades do firmware](/pt-pt/hardware/firmware/#firmware-updates-and-capabilities) (em inglês) para decidir se deve adiar uma atualização do fabricante. Ter uma cópia de segurança não comprova que pode voltar a uma versão anterior ou recuperar o acesso. Se optar por suspender as atualizações automáticas num **WF1589T**, este comando desativa a aplicação de atualização. Pode voltar a ativá-la com `pm enable`:

```bash
adb -s $IP:5555 shell 'pm disable-user --user 0 com.elclcd.otaupdater'   # WF1589T
```

:::note
A aplicação de atualização depende do painel. O **WF1589T** usa `com.elclcd.otaupdater`. O **TPA10** não tem uma aplicação de atualização própria, pelo que deve prestar atenção às atualizações enviadas pela Tuya. Consulte as [Notas por painel](#per-panel-notes).
:::

<a id="if-you-ever-need-to-restore"></a>

## Se precisar de restaurar

O restauro escreve no painel, pelo que, ao contrário da cópia de segurança, requer um **cabo USB ligado a um computador** e o programa `rkdeveloptool`. Leve um portátil até ao painel. Pode ter de retirar o painel da parede para chegar à porta USB. A preparação, feita uma única vez, é descrita em [Configurar o rkdeveloptool](#setting-up-rkdeveloptool). Confirme o modelo, a cópia de segurança e se o Android ainda arranca com uma ligação ADB pela rede funcional.

1. **Qual é o painel?** Para um NSPanel Pro 86P ou 120P, use as [ferramentas próprias para o modelo](#per-panel-notes). O `rkdeveloptool` não é a via indicada para estes modelos. Se tiver um TPA10 ou WF1589T, prossiga.
2. **Tem uma cópia de segurança verificada**, com o tamanho de cada ficheiro comparado com o valor de `blockdev --getsize64`? Se não tiver, pare e faça primeiro uma cópia. Siga os passos da cópia de segurança em modo de leitura apresentados acima.
3. **O Android ainda arranca?** Se arrancar e conseguir ligar-se por ADB pela rede, siga o procedimento documentado abaixo para o modo Loader: execute `adb reboot loader`, confirme o modo `Loader` com `rkdeveloptool ld`, restaure pelo nome da partição com `wlx` e, por fim, reinicie com `rd`.
4. **Se o Android não arrancar**, pare. A entrada em Maskrom por hardware ainda não foi verificada no TPA10 ou no WF1589T, pelo que este guia não descreve como entrar nesse modo. Um dispositivo que já esteja em Maskrom aparece com `rkdeveloptool ld`, mas para escrever a partir desse modo é necessário um MiniLoader verificado e específico para o modelo e para a memória. Nenhum painel descrito aqui dispõe de um ficheiro assim. Use Maskrom apenas para observação: execute `ld` para confirmar o modo e não execute `db`, `wl`, `wlx`, `gpt`, `ul` nem `ef`. A escrita a partir de Maskrom não é abrangida por este guia, mesmo que o carregador já tenha sido testado numa unidade de reserva.

**O Android arranca e consegue ligar-se por ADB pela rede.** Passe para o modo Loader através dessa ligação e restaure a partição por USB.

```bash
adb -s "$IP:5555" reboot loader     # software entry — no buttons
rkdeveloptool ld                     # expect exactly one line: <id>  Loader
```

Pare aqui se `ld` não listar exatamente um dispositivo, se esse dispositivo não for este painel ou se o modo apresentado não for `Loader`. Confirme também o nome da partição e que a imagem é a cópia de segurança verificada dessa partição do próprio painel. Só depois escreva a imagem e reinicie:

```bash
if rkdeveloptool wlx boot boot.img; then   # restore a partition by name
  rkdeveloptool rd                          # reboot only after a successful write
else
  echo "the write failed; the panel stays in Loader mode: do not reboot it, retry with the same image"
  false
fi
```

**O painel não arranca.** Pare aqui. Ainda não foi verificado como pôr um TPA10 ou WF1589T em Maskrom. Se um painel já estiver em Maskrom, o comando `rkdeveloptool ld` lista-o. Porém, para escrever a partir de Maskrom, precisa primeiro de um MiniLoader válido para o modelo e a memória. Esse ficheiro ainda não foi obtido nem testado num restauro para estes painéis:

```bash
# only for a device already in Maskrom; observation only:
rkdeveloptool ld                     # expect: <id>  Maskrom
# Do not run `db`, `wl`, `wlx`, `gpt`, `ul` or `ef` without a verified MiniLoader and recovery plan.
```

:::danger
O ficheiro `idb_head.img` em bruto, capturado durante a cópia de segurança, não substitui um MiniLoader da Rockchip. Não mude o seu nome para `loader.bin` nem o passe ao comando `rkdeveloptool db`. Até que um carregador seja extraído ou obtido, autenticado e validado numa unidade de reserva, só está documentado o restauro acima, com entrada no modo Loader por software.
:::

<a id="reference"></a>

## Referência

As secções seguintes apresentam informações de referência. Pode fazer a cópia de segurança sem as consultar.

<a id="setting-up-rkdeveloptool"></a>

### Configurar o rkdeveloptool

Só é necessário para o [restauro](#if-you-ever-need-to-restore). O `rkdeveloptool` é a alternativa de código aberto às antigas ferramentas da Rockchip que só funcionavam em Windows. Comunica com o painel por USB através da [libusb](https://libusb.info), pelo que pode ser usado no portátil que já tem:

| O seu computador | Funciona?                                                             | Como                                                                                                                                                                                           |
| ---------------- | --------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| macOS            | Sim                                                                   | `brew install automake autoconf libusb` e depois compile como indicado abaixo                                                                                                                  |
| Windows          | Sim, através do [WSL2](https://learn.microsoft.com/windows/wsl/about) | Instale o [`usbipd-win`](https://github.com/dorssel/usbipd-win), use `usbipd bind` e `usbipd attach --wsl` para ligar o dispositivo USB ao Linux e compile dentro do WSL2 como indicado abaixo |
| Linux            | Sim, de forma nativa                                                  | Compile como indicado abaixo. A regra udev `99-rk-rockusb.rules` concede acesso ao USB                                                                                                         |
| Windows, nativo  | Apenas a solução antiga                                               | A antiga interface gráfica `RKDevTool.exe` e um controlador específico. Evite esta opção e use o WSL2                                                                                          |

Compile com os mesmos comandos em todas as plataformas:

```bash
git clone https://github.com/rockchip-linux/rkdeveloptool && cd rkdeveloptool
autoreconf -i && ./configure && make
sudo cp rkdeveloptool /usr/local/bin/
sudo cp 99-rk-rockusb.rules /etc/udev/rules.d/ && sudo udevadm control --reload   # Linux/WSL2 only
```

<a id="docker-on-a-linux-host"></a>

#### Docker num anfitrião Linux

Num anfitrião Linux, pode executá-lo num contentor em vez de o compilar diretamente:

```dockerfile
# Dockerfile
FROM debian:stable-slim
RUN apt-get update && apt-get install -y --no-install-recommends \
      build-essential autoconf automake pkg-config libusb-1.0-0-dev git ca-certificates \
 && git clone https://github.com/rockchip-linux/rkdeveloptool /src \
 && cd /src && autoreconf -i && ./configure && make && cp rkdeveloptool /usr/local/bin/ \
 && apt-get purge -y build-essential git && apt-get autoremove -y && rm -rf /var/lib/apt/lists/* /src
ENTRYPOINT ["rkdeveloptool"]
```

```bash
docker build -t rkdeveloptool .
docker run --rm -it --privileged -v /dev/bus/usb:/dev/bus/usb rkdeveloptool ld
```

O Docker Desktop no macOS e no Windows não tem acesso ao USB, porque funciona numa máquina virtual. Assim, a opção do contentor está disponível apenas em Linux.

:::note
Com uma ligação ADB pela rede funcional na porta TCP 5555, pode fazer uma cópia de segurança de um painel com acesso root e mudar para o modo Loader sem USB. Os passos com o `rkdeveloptool` exigem USB e um portátil junto ao painel.
:::

<a id="rkdeveloptool-commands"></a>

### Comandos do rkdeveloptool

Da ajuda da própria ferramenta. Execute `rkdeveloptool -h` para confirmar os comandos da sua compilação:

| Comando                            | Finalidade                                                                                                            |
| ---------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `ld`                               | Lista os dispositivos ligados e indica se estão no modo `Loader` ou `Maskrom`                                         |
| `rfi` / `rid` / `rcb`              | Lê informações sobre a memória flash, o seu ID e a sua capacidade                                                     |
| `ppt`                              | Mostra a tabela de partições (nomes, [LBA](https://en.wikipedia.org/wiki/Logical_block_addressing) inicial e tamanho) |
| `rl <BeginSec> <SectorLen> <File>` | **Lê** um intervalo de endereços LBA para um ficheiro (cópia de segurança no computador anfitrião)                    |
| `wl <BeginSec> <File>`             | Escreve um ficheiro num endereço LBA em bruto (avançado)                                                              |
| `wlx <PartitionName> <File>`       | **Escreve** um ficheiro numa partição identificada pelo nome (a opção mais segura para restaurar)                     |
| `db <Loader>`                      | Carrega um carregador num dispositivo em **Maskrom**                                                                  |
| `ul <Loader>`                      | Atualiza o carregador na memória flash                                                                                |
| `gpt <table>`                      | Escreve uma tabela de partições [GPT](https://en.wikipedia.org/wiki/GUID_Partition_Table)                             |
| `ef`                               | Apaga a memória flash                                                                                                 |
| `rd [subcode]`                     | Reinicia o dispositivo                                                                                                |

<a id="why-these-panels-need-special-steps"></a>

### Porque é que estes painéis requerem passos específicos

O TPA10 e o WF1589T usam SoC [Rockchip](https://en.wikipedia.org/wiki/Rockchip) (rk3566 e rk3576) que arrancam a partir da [eMMC](https://en.wikipedia.org/wiki/MultiMediaCard#eMMC). Isto não se aplica a todos os painéis suportados. Nestes dois modelos, as orientações habituais para Android não funcionam pelos motivos seguintes:

- **Não há botões.** As instruções para manter premidos os botões de baixar o volume e de ligar para entrar em [fastboot](https://en.wikipedia.org/wiki/Fastboot) ou em recuperação não se aplicam.
- **O protocolo não é fastboot.** A Rockchip usa o seu próprio protocolo USB, _rockusb_, com dois [modos de gravação](https://wiki.radxa.com/Rock5/install/rockchip-flash-tools):
  - **Loader**, ativado por software com `adb reboot loader`, sem botões. O restauro normal usa este modo.
  - **Maskrom**, um modo de recuperação na ROM do chip que funciona mesmo com o carregador de arranque apagado. Arranca sem a RAM configurada, pelo que é necessário um MiniLoader válido e específico para o modelo antes de aceder às partições. O início da eMMC em bruto não é esse carregador, e este guia não inclui um procedimento de escrita a partir de Maskrom.

Relação entre os modos:

- **Android em execução.** Com acesso root e uma ligação ADB pela rede funcional, pode fazer uma cópia de segurança das partições em modo de leitura, sem mudar de modo. Nessa ligação, `adb reboot loader` muda o painel para o modo Loader.
- **Modo Loader.** O comando `rkdeveloptool ld` indica `Loader`. O comando `wlx` restaura uma partição pelo nome e `rkdeveloptool rd` volta ao Android.
- **Modo Maskrom.** Só se entra neste modo por hardware. O orifício do TPA10 é apenas uma possibilidade e o ponto de teste do WF1589T ainda não foi localizado. O comando `ld` indica o modo e não escreve nada. Qualquer escrita (`db`, `wl`, `wlx`, `gpt`, `ul`, `ef`) exige um MiniLoader verificado e específico para o modelo. Como esse ficheiro ainda não foi obtido, a escrita não é documentada aqui.

**O Loader é o único modo em que este guia descreve um restauro.** Para entrar por software como aqui descrito, o Android tem de arrancar e tem de haver uma ligação ADB pela rede funcional. Faça uma cópia de segurança enquanto o painel está a funcionar e ainda tem acesso. A recuperação em Maskrom ainda não dispõe de um ficheiro de carregador verificado.

<a id="per-panel-notes"></a>

### Notas por painel

As tabelas de partições foram lidas em unidades em funcionamento.

**Tuya TPA10** (rk3566, Android 11, eMMC de 7,28 GB, `mmcblk2`). Acesso root com `su 0`. Porta USB-C. Partições: `security uboot trust misc dtbo vbmeta boot recovery backup cache metadata logo frp upgrade super userdata`. Quando o ADB não está disponível, mantenha premido o **botão físico inferior direito** enquanto liga **apenas a alimentação USB-C**, com o painel separado da base de parede, para entrar no modo Loader da Rockchip e usar o `rkdeveloptool`. Uma porta USB com alimentação insuficiente pode fazer o painel entrar em Maskrom com o ecrã apagado. Não dependa do orifício rebaixado. Mantenha premido o **botão físico inferior direito** enquanto liga a alimentação pela **base de parede** para entrar no modo Recovery do Android. A partir daí, `adb reboot fastboot` dá acesso ao fastboot. Nunca apague `vendor_storage` (onde estão `tuya.uuid`, `tuya.key`, `tuya.fwkey` e `tuya.cmiit`) nem grave conjuntos de `boot`, `dtbo` e `vbmeta` de outra revisão de hardware do TPA10, como M2E e M3.

**Electron WF1589T** (rk3576, Android 14, eMMC de 58,24 GB, `mmcblk1`). Acesso root com `su 0`. Aplicação de atualização: `com.elclcd.otaupdater`. O ponto de teste para Maskrom ainda não foi localizado. Partições: `security uboot trust misc dtbo vbmeta boot recovery backup cache metadata frp baseparameter updatekey super userdata`.

**Smatek S9E** (rk3566, Android 11). O ADB pela rede na porta TCP 5555 fica ativo no arranque tanto em `S9_Android_1.0.2` como em `S9_Android_1.1.0`. Experimente `adb connect <ip>:5555` antes de tentar recuperar o painel por USB. O U-Boot de `1.0.2` conserva o mecanismo `smatekrepair`/`user_reboot_count`, que inicia a recuperação após cinco arranques interrompidos. O U-Boot de **`1.1.0` já não inclui `smatekrepair`**. Na `1.1.0`, se o espaço livre em `/data` permanecer abaixo dos 100 MB e o arranque não terminar em 180 s, `/system/bin/storage_detection.sh` escreve `--wipe_data` em `/cache/recovery/command` e reinicia no modo Recovery. Mantenha espaço livre suficiente. Desligue a alimentação da rede elétrica antes de ligar USB-OTG e nunca apague `vendor_storage` (contém o estado dos relés `ralaysave`), `security`, `trust` ou `baseparameter`.

**Shelly Wall Display V2** (X2i `Jenna`, X1i `Cally`, XL `Blake`, `Maverick`, `Dayna`; Rockchip PX30/RK3326-S/RK3566, Android 11). A Shelly não publica imagens completas oficiais de recuperação Rockchip. O U-Boot do X2i/V2 não inclui a recuperação `smatekrepair` por cinco ciclos de alimentação. **Limitação de leitura a partir dos 32 MiB no modo Loader:** por USB, no modo Loader da Rockchip, o X2i (`Jenna`) devolve bytes de preenchimento `0xCC` para todos os setores a partir do LBA absoluto `65536` (32,0 MiB), apesar de indicar código de saída 0. Isso trunca `boot` (que começa no LBA `51200`) após 7 MiB e corrompe as imagens de `recovery`, `super`, `stback` e `userdata`. Verifique sempre as assinaturas binárias e a estrutura das imagens e nunca grave `security` ou `trust` de outra unidade.

**Sonoff NSPanel Pro 86P** (PX30), **120P** (rk3326-S) e **Gen2 86** (RK3326-S, Android 11). Use as ferramentas de seaky [nspanel_pro_roottool_apk](https://github.com/seaky/nspanel_pro_roottool_apk) e [nspanel_pro_tools_apk](https://github.com/seaky/nspanel_pro_tools_apk) em vez do `rkdeveloptool`. A segunda inclui a opção de restaurar o firmware. Seguem-se os principais dados da análise de firmware e das discussões dos projetos de seaky:

- **Nunca apague as partições de identidade ou calibração:** preserve `STSN`, `keypart`, `smatek`, `security`, `trust`, `misc` e o `vendor_storage` da Rockchip (`/dev/vendor_storage`). Em `vendor_storage`, a posição **7** contém a cadeia de licença (as posições 4 e 5 contêm os dois endereços MAC), a posição **8** contém o ID do produto (`SN-RKPX30-NSP-01`), a posição **11** conserva o estado dos relés dos Gen 2 ao ligar e a posição **15** contém o contador de cinco arranques do `smatekrepair`. Apagar este armazenamento faz com que o painel arranque num ecrã de fábrica em chinês com um código QR. Nunca copie as partições pela saída padrão de `adb shell dd`: o pseudoterminal converte `\n` em `\r\n` e corrompe as imagens. Use `dd` para gravar num ficheiro e depois `adb pull`. Nunca grave firmware de rádio EFR32MG21 Gen 1 (`.gbl`) num EFR32MG24 Gen 2. ([Issue 1 do roottool](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1))
- **Atualizações OTA pela rede local, com o painel na parede, via `uncrypt`:** como `/data` não está cifrada, os painéis com root podem instalar ficheiros ZIP OTA oficiais por ADB pela rede, sem USB. Execute `uncrypt /data/local/tmp/update.zip /cache/recovery/block.map`, escreva `--update_package=@/cache/recovery/block.map` em `/cache/recovery/command` e execute `reboot recovery`. Este método conserva `/data`, o ADB e o Panel Assistant nas atualizações de `3.x` para `4.0.12` e depois para `4.9.x`. Consulte o [guia de firmware do NSPanel Pro](/pt-pt/hardware/firmware/nspanel-pro/#flashing-a-panel-hardware-verified-through-440).
- **Recuperar do ecrã com código QR sem voltar a gravar o firmware:** instale manualmente um iniciador através do adb, ligue-se ao Wi-Fi, reabra a aplicação eWeLink do painel e toque algumas vezes em **Activate**. A licença é reconfigurada pela Internet e o painel recupera. ([Issue 9 do roottool](https://github.com/seaky/nspanel_pro_roottool_apk/issues/9))
- **Cinco ciclos de alimentação** (desligar a alimentação quando aparece o logótipo da Sonoff no arranque, cinco vezes) repõem as definições de fábrica e o firmware da _partição de recuperação_, que costuma ser a versão com que o painel foi vendido. Por exemplo, uma unidade com a versão 2.3 volta à 1.7, porque as atualizações sem fios não são gravadas na partição de recuperação. ([Issues 1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1) e [8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8) do roottool)
- **Não é possível regressar a uma versão anterior** (restrição das atualizações OTA do Android). **O modo de programador e o acesso root são permanentes** e mantêm-se após uma reposição de fábrica. Os dispositivos com acesso root registados no eWeLink também perdem de forma permanente algumas funções na nuvem. ([Issue 1 do roottool](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1))
- **Sinais de uma eMMC avariada:** um ciclo de arranque em que a retroiluminação se liga e desliga e a recuperação não responde, ou uma falha de verificação ao gravar um ficheiro que se sabe estar em bom estado. Qualquer um destes sinais aponta para uma avaria da eMMC (ou para a eliminação de um certificado do sistema) e, geralmente, não é possível recuperar o dispositivo. ([Issues 8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8) e [12](https://github.com/seaky/nspanel_pro_roottool_apk/issues/12) do roottool)
- Uma nova gravação em bruto usa **RKDumper e Rockchip AndroidTool** por USB em modo Maskrom. O PX30 exige um ajuste ao controlador USB. No modo de recuperação, o adb identifica o painel como `product/model/device = px30_evb`, apresentado como `rockchipplatform … recovery`. ([Issue 2 do roottool](https://github.com/seaky/nspanel_pro_roottool_apk/issues/2), [issue 87 do Tools](https://github.com/seaky/nspanel_pro_tools_apk/issues/87))
- **Ciclo de recuperação num NSPanel Pro 86 PW.** Um proprietário relatou um ciclo de recuperação após uma aparente atualização automática. Com o painel a aparecer como `recovery` em `adb devices -l` por USB, o proprietário disse ter interrompido o ciclo depois de executar `adb reboot sideload` e, em seguida, `adb sideload nspanel-pro-tools-2.1.0-release.apk`. Não é claro se a recuperação chegou a instalar o APK. ([Relato de recuperação do proprietário](https://github.com/seaky/nspanel_pro_tools_apk/issues/87#issuecomment-2049107356))
- **Use firmware para o modelo exato.** Um proprietário relatou que uma atualização para o 120P passou na verificação do seu NSPanel Pro, aparentemente um 86P. O modo de recuperação reverteu a atualização durante a instalação. Seaky avisa também que uma atualização da Sonoff pode não ser instalada ou deixar outra variante T6E sem conseguir arrancar. ([Relato sobre a reversão de uma atualização para o 120P](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-3049855048), [discussão sobre firmware T6E](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643))

<a id="safety-notes"></a>

### Notas de segurança

- Restaure pelo **nome** da partição (`wlx`), em vez de indicar o setor em bruto, para evitar erros no cálculo manual de deslocamentos. Confirme o nome exato da partição, a imagem e o modelo do painel antes de escrever.
- Evite escrever no disco completo em bruto (`wl` no setor 0). A operação é afetada por uma particularidade do rockusb, que desloca a escrita em `0x2000` setores. Use `wlx` e `rl` por partição.
- Não escreva `uboot`, `trust`, um carregador ou uma tabela de partições sem uma cópia de segurança verificada, um MiniLoader autenticado e específico para o modelo e um plano de restauro já validado numa unidade de reserva.
- Se puder, experimente primeiro o restauro numa unidade de reserva, antes de o fazer num painel montado na parede.

<a id="open-gaps"></a>

### Questões em aberto

Precisamos de ajuda para:

- Confirmar a **entrada em Maskrom** em cada painel: se o orifício do TPA10 serve para reiniciar ou para entrar em Maskrom, e onde fica o ponto de teste do WF1589T.
- Documentar como obter ou extrair o **ficheiro do carregador** para cada painel, o requisito para a recuperação em Maskrom.
- Fazer um **teste completo de inutilização e restauro** numa unidade de reserva para validar os passos de restauro.
