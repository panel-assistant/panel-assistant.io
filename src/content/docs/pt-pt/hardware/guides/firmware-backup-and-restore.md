---
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
title: Cópia de segurança e restauro do firmware
description: Faça uma cópia de segurança pela rede de todas as partições, exceto userdata, de um Tuya TPA10 ou Electron WF1589T com acesso root e restaure uma partição com o rkdeveloptool.
sidebar:
  label: Cópia de segurança e restauro do firmware
  order: 3
---

Faça uma cópia de segurança de um **Tuya TPA10** ou **Electron WF1589T** com acesso root pela sua rede, sem cabo USB. Não use estes comandos em nenhum outro painel.

Esta página não inclui instruções para fazer uma cópia de segurança completa de outros painéis. As [notas por painel](#per-panel-notes) indicam o que se sabe sobre o NSPanel Pro, o Smatek S9E e os painéis Shelly. Se o painel estiver bloqueado, tente primeiro [Recuperar um painel bloqueado](/pt-pt/hardware/guides/rescue-a-stuck-panel/).

<a id="back-up-now"></a>

## Fazer uma cópia de segurança agora

A cópia de segurança não inclui a partição `userdata`, onde estão as suas aplicações, definições e ficheiros.

1. [Instale o adb e ligue-se ao painel](/pt-pt/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb) pela rede, na porta TCP 5555. O firmware ou a definição **Manter o ADB desligado** do painel podem impedir a ligação.
2. Execute `adb shell su 0 id`. O resultado tem de incluir `uid=0`, o que significa que tem acesso root. Caso contrário, consulte a página do [TPA10](/pt-pt/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access) ou do [WF1589T](/pt-pt/hardware/panels/electron/wf1589t/#gaining-adb-and-root-access).
3. Confirme que o painel tem espaço livre para a maior das suas partições, excluindo `userdata`.
4. Introduza o endereço do painel na primeira linha. Depois, execute o script em `bash` no Linux ou macOS (num Mac, escreva primeiro `bash`). O script não foi testado no Windows.

   ```bash
   IP=192.168.1.50         # replace with your panel's IP address
   DIR="backup-$(date +%Y%m%d-%H%M%S)"   # a new folder each run; earlier backups are never touched
   mkdir "$DIR" && cd "$DIR" || exit 1
   adb -s "$IP:5555" shell 'su 0 sh -c "for f in /dev/block/by-name/*; do echo \$(basename \$f) \$(readlink -f \$f); done"' > partitions.txt \
     || { echo "could not list partitions; stop"; exit 1; }
   # userdata holds /sdcard itself, so it cannot be copied this way
   tr -d '\r' < partitions.txt | grep -v '^userdata ' > inventory.txt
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
   echo "all $(wc -l < inventory.txt | tr -d ' ') partitions except userdata backed up and size-checked in $DIR"
   ```

5. Aguarde pela última linha, que começa por `all`. Sem essa linha, a cópia de segurança não está completa.
6. Guarde a pasta num local seguro.

Se o script parar, leia a última mensagem. Uma falha na cópia pode deixar um ficheiro `.img` em `/sdcard` no painel. Elimine-o depois de resolver o problema.

<a id="stop-unwanted-updates"></a>

## Evitar atualizações indesejadas

Ao suspender as atualizações, também deixa de receber as respetivas correções de segurança. [Pondere a importância dessas correções face ao acesso que pode perder](/pt-pt/hardware/firmware/#firmware-updates-and-capabilities). Ter uma cópia de segurança não comprova que pode voltar a uma versão anterior ou recuperar o acesso.

Para suspender as atualizações num **WF1589T**, comece por [instalar o adb e ligar-se ao painel](/pt-pt/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb). Depois, desative a aplicação de atualização.

```bash
IP=192.168.1.50         # replace with your panel's IP address
adb -s "$IP:5555" shell 'pm disable-user --user 0 com.elclcd.otaupdater'   # WF1589T
```

Para voltar a ativá-la, defina novamente `IP` se tiver aberto uma nova janela do terminal e execute o seguinte comando.

```bash
adb -s "$IP:5555" shell 'pm enable com.elclcd.otaupdater'   # WF1589T
```

O **TPA10** recebe as atualizações através de `com.smartos.xinch.hardware` e `com.smartos.xinch.setting`, que também controlam outras funções do painel, incluindo os botões físicos. Mantenha ambos ativos, a menos que a ligação por adb seja fiável e tenha [uma alternativa aos botões](/pt-pt/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access). Caso contrário, pode perder o acesso ao painel.

Num **NSPanel Pro 86P ou 120P** com a versão `4.0.12`, selecione **Definições → Acerca de → Bloquear atualizações de firmware** no painel.

Este site não inclui instruções para suspender as atualizações no NSPanel Pro Gen2 86, no Smatek S9E ou no Shelly Wall Display.

<a id="if-you-ever-need-to-restore"></a>

## Se precisar de restaurar

Estes passos aplicam-se apenas ao TPA10 e ao WF1589T. Precisa de um computador portátil e de um cabo USB.

:::danger
O restauro é experimental. Ainda ninguém demonstrou uma recuperação completa num painel de reserva. Se puder, experimente primeiro num painel de reserva. Nunca grave `uboot`, `trust`, um carregador ou uma tabela de partições, mesmo que provenham da sua própria cópia de segurança.
:::

1. Confirme que tem uma cópia de segurança completa deste mesmo painel. Se não tiver uma cópia, [faça uma](#back-up-now) se o Android ainda arrancar. Se não tiver uma cópia e o Android não arrancar, pare.
2. [Configure o rkdeveloptool](#setting-up-rkdeveloptool) no portátil.
3. Coloque o painel no modo Loader.
   - **O Android arranca e o ADB pela rede funciona:** execute o comando abaixo. Se tiver aberto uma nova janela do terminal, defina primeiro `IP` com o endereço do painel.

     ```bash
     adb -s "$IP:5555" reboot loader     # software entry — no buttons
     ```

   - **O TPA10 não arranca ou o ADB pela rede não funciona:** retire o painel da base de parede. Mantenha premido o **botão físico inferior direito** enquanto liga **apenas a alimentação USB-C** e não pressione o botão no orifício rebaixado. Uma porta USB com alimentação insuficiente pode fazer o painel entrar no modo Maskrom com o ecrã apagado.
   - **O WF1589T não arranca ou o ADB pela rede não funciona:** pare aqui. Este guia não permite colocar o painel no modo Loader nestas condições.

4. Com o painel ligado ao portátil por USB, verifique o modo.

   ```bash
   rkdeveloptool ld                     # expect exactly one line: <id>  Loader
   ```

   Pare se o comando não listar apenas este painel no modo `Loader`. Se indicar `Maskrom`, não execute `db`, `wl`, `wlx`, `gpt`, `ul` nem `ef`. Para escrever nesse modo, é necessário um ficheiro de carregador que ainda não foi encontrado nem testado nestes painéis.

5. Leia as [notas](#per-panel-notes) relativas ao seu painel. Confirme o nome da partição e verifique se a imagem é a cópia de segurança dessa partição do próprio painel.

   Este exemplo, executado na pasta da cópia de segurança, restaura `boot`.

   ```bash
   if rkdeveloptool wlx boot boot.img; then   # restore a partition by name
     rkdeveloptool rd                          # reboot only after a successful write
   else
     echo "the write failed; the panel stays in Loader mode: do not reboot it, retry with the same image"
     false
   fi
   ```

   Se a escrita falhar, não reinicie o painel. Grave sempre pelo nome da partição com `wlx`. Não use `wl` para gravar o disco completo, pois pode gravar os dados no local errado.

<a id="reference"></a>

## Referência

<a id="setting-up-rkdeveloptool"></a>

### Configurar o rkdeveloptool

1. Prepare o computador.
   - **macOS:** execute `brew install automake autoconf pkgconf libusb`.
   - **Linux (Debian ou Ubuntu):** execute `sudo apt install git build-essential autoconf automake pkg-config libusb-1.0-0-dev`.
   - **Windows:** instale o [WSL2](https://learn.microsoft.com/windows/wsl/about) e o [`usbipd-win`](https://github.com/dorssel/usbipd-win). Passe a ligação USB do painel para o Linux com `usbipd bind` e depois `usbipd attach --wsl`. No WSL2, execute o comando para Linux indicado acima.
2. Compile a ferramenta.

   ```bash
   git clone https://github.com/rockchip-linux/rkdeveloptool && cd rkdeveloptool
   autoreconf -i && ./configure && make
   sudo cp rkdeveloptool /usr/local/bin/
   sudo cp 99-rk-rockusb.rules /etc/udev/rules.d/ && sudo udevadm control --reload   # Linux/WSL2 only
   ```

<a id="per-panel-notes"></a>

### Notas por painel

**Tuya TPA10** (rk3566, Android 11, eMMC de 7,28 GB, `mmcblk2`)

- Para entrar no modo de recuperação do Android, mantenha premido o **botão físico inferior direito** enquanto liga a alimentação pela **base de parede**.
- Nunca apague `vendor_storage`. Contém `tuya.uuid`, `tuya.key`, `tuya.fwkey` e `tuya.cmiit`.
- Nunca misture imagens de `boot`, `dtbo` e `vbmeta` de revisões de hardware diferentes, como M2E e M3.

**Electron WF1589T** (rk3576, Android 14, eMMC de 58,24 GB, `mmcblk1`)

- O ponto de teste para Maskrom ainda não foi localizado.

**Smatek S9E** (rk3566, Android 11)

- Experimente `adb connect <ip>:5555` antes de tentar a ligação por USB. O ADB pela rede fica ativo no arranque tanto em `S9_Android_1.0.2` como em `S9_Android_1.1.0`.
- Na versão `1.0.2`, cinco arranques interrompidos ativam o modo de recuperação. A versão `1.1.0` elimina esta função.
- Na versão `1.1.0`, mantenha mais de 100 MB livres em `/data`. Abaixo desse limite, o painel apaga `/data` se não concluir o arranque em 180 segundos.
- Desligue a alimentação da rede elétrica antes de ligar o cabo USB.
- Nunca apague `vendor_storage`, `security`, `trust` nem `baseparameter`. A partição `vendor_storage` contém o estado guardado dos relés.

**Shelly Wall Display V2** (X2i, X1i, XL, U1 e D1, Android 11)

- A Shelly não publica imagens completas de recuperação e cinco ciclos de alimentação não ativam o modo de recuperação no X2i.
- Não confie numa cópia de segurança de um X2i lida por USB no modo Loader. Após os primeiros 32 MiB, a leitura devolve apenas dados de preenchimento, sem indicar qualquer erro.
- Nunca grave `security` nem `trust` de outro painel.

**Sonoff NSPanel Pro 86P** (PX30), **120P** (rk3326-S) e **Gen2 86** (RK3326-S, Android 11)

Não use o `rkdeveloptool`. Num 86P ou 120P em que o Android ainda arranque, a ferramenta [nspanel_pro_roottool_apk](https://github.com/seaky/nspanel_pro_roottool_apk) de seaky instala atualizações oficiais da Sonoff. Não há documentação sobre a sua utilização para restaurar uma cópia de segurança nem para o Gen2 86.

- **Atualizar pela rede:** num painel com acesso root, siga as instruções em [Gravar o firmware num painel](/pt-pt/hardware/firmware/nspanel-pro/#flashing-a-panel-hardware-verified-through-440), testadas num 120P até à versão `4.4.0`. Se usar uma versão posterior, experimente-a primeiro num único painel que consiga recuperar.
- **Use firmware para o modelo exato.** Um proprietário relatou que uma atualização para o 120P passou na verificação do seu painel, aparentemente um 86P, mas depois [foi revertida](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-3049855048). Seaky avisa que uma atualização da Sonoff pode não ser instalada ou deixar [outra variante T6E](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643) sem conseguir arrancar.
- **Não passe da versão 3.5.0 ou posterior para uma versão anterior à 3.0.0.** Seaky [avisa que nunca o deve fazer](https://github.com/seaky/nspanel_pro_tools_apk/discussions/134#discussioncomment-10681514). Não parta do princípio de que o painel recusará um pacote mais antigo.
- **Nunca apague** `STSN`, `keypart`, `smatek`, `security`, `trust`, `misc` nem `vendor_storage`. Estas partições contêm dados de identidade e calibração. Apagar `vendor_storage` deixa o painel [num ecrã de fábrica em chinês com um código QR](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1).
- **Nunca grave um ficheiro `.gbl` do EFR32MG21 de 1.ª geração** num rádio EFR32MG24 de 2.ª geração.
- **Copiar uma partição:** use `dd` para gravar num ficheiro no painel e depois `adb pull`. Enviar a saída de `dd` diretamente através de `adb shell` corrompe a imagem.
- **O modo de programador e o acesso root são permanentes**, mesmo após uma reposição de fábrica. Os painéis com acesso root registados no eWeLink também [perdem de forma permanente algumas funções na nuvem](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1).
- **Painel bloqueado no ecrã com código QR:** instale um iniciador através do adb e ligue-se ao Wi-Fi. Reabra a aplicação eWeLink do painel e [toque algumas vezes em **Ativar**](https://github.com/seaky/nspanel_pro_roottool_apk/issues/9).
- **Desligar o painel cinco vezes quando aparece o logótipo da Sonoff repõe as definições de fábrica.** O painel volta ao firmware de recuperação, que costuma ser a versão com que foi vendido. (Problemas [1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1) e [8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8) do roottool)
- **Ciclo de recuperação num 86 PW:** por USB, um proprietário executou `adb reboot sideload` e depois `adb sideload nspanel-pro-tools-2.1.0-release.apk`. [Relatou que conseguiu desbloquear o painel](https://github.com/seaky/nspanel_pro_tools_apk/issues/87#issuecomment-2049107356). Não é claro se o modo de recuperação chegou a instalar a aplicação.
- **Falha na verificação de uma atualização:** verifique o espaço livre e confirme que o ficheiro correto foi copiado na íntegra. Se a verificação continuar a falhar com o ficheiro correto, é possível que [um certificado do sistema tenha sido eliminado ou que o armazenamento esteja a falhar](https://github.com/seaky/nspanel_pro_roottool_apk/issues/12).
- **Ciclo de reinícios em que a retroiluminação se liga e desliga e o modo de recuperação não responde:** o armazenamento provavelmente avariou. [Geralmente, não é possível recuperar o painel](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8).
- **Nova gravação em bruto:** usa o RKDumper e o Rockchip AndroidTool por USB no modo Maskrom. No PX30, é preciso mudar de controlador USB. ([Problema 2 do roottool](https://github.com/seaky/nspanel_pro_roottool_apk/issues/2), [problema 87 do tools](https://github.com/seaky/nspanel_pro_tools_apk/issues/87))
