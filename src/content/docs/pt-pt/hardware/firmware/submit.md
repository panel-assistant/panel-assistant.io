---
title: Enviar uma cópia do firmware
description: Recolha por ADB uma cópia de só leitura do firmware Android com dados identificativos ocultados e carregue-a em privado para ajudar a acrescentar suporte a um novo painel de parede.
---

Se tiver um painel de parede Android que o Panel Assistant ainda não suporta devidamente ou cujos sensores, relés, botões, LED ou controlos de luminosidade ainda não estão mapeados, pode partilhar uma cópia de só leitura do firmware. Assim podemos acrescentar um perfil de hardware ou um controlador sem precisar de ter o painel físico.

O script de recolha é de código aberto, com licença Apache-2.0. Acede ao painel apenas para leitura, exclui o armazenamento pessoal e as partições específicas do dispositivo e só carrega o ficheiro se indicar explicitamente uma chave ou um URL de carregamento. O script está no repositório público de Android e `https://panel-assistant.io/go/dump-firmware` redireciona diretamente para o script no GitHub. Pode ler todas as linhas de [tools/dump-android-firmware.sh no GitHub](https://github.com/panel-assistant/android/blob/main/tools/dump-android-firmware.sh) antes de o executar ou começar pelo modo local e inspecionar o arquivo `.tar` no seu computador.

## Privacidade e dados recolhidos

O script só lê dados do painel por ADB. Não escreve no painel, instala software, altera definições nem reinicia o dispositivo.

### Dados recolhidos

- **Verificações de diagnóstico (`probe/`):** kernel, SoC, sysfs, `/dev`, topologia de entrada, áudio e armazenamento, `pm list packages -s` (apenas pacotes do sistema), `pm list features`, `cmd overlay list`, `getprop` com dados ocultados, `/proc/cmdline`, `/proc/cpuinfo`, `/sys/firmware/devicetree/base` filtrado e saída sem filtragem de `dumpsys` para `sensorservice`, `display`, `audio`, `media.camera`, `power`, `battery`, `input` e `webviewupdate`. A saída sem filtragem de `dumpsys`, em especial `dumpsys input` e `dumpsys display`, reflete o estado atual do sistema e pode incluir o nome do pacote da aplicação ou da janela que tem o foco.
- **Árvores e partições do firmware (`fs/`, `raw_partitions/`):** acesso de só leitura a uma lista restrita de árvores do firmware do sistema (`/system`, `/vendor`, `/product`, `/system_ext`, `/odm` e `/oem`), que contêm bibliotecas HAL, ficheiros da framework e APK essenciais do sistema. Se o acesso root já estiver disponível (`uid=0` ou `su`), o script também recolhe uma lista restrita de partições da cadeia de arranque (`boot`, `init_boot`, `vendor_boot`, `dtbo`, `dtb`, `vbmeta`, `vbmeta_system`, `vbmeta_vendor`, `recovery`, `lk`, `uboot`, `tee`, `tee1`, `trust` e as respetivas variantes da ranhura `_a`, bem como `resource` e `logo`, e a partição `super` em bruto apenas se indicar expressamente `--include-super`). Sem acesso root, o script limita-se aos dados que a sessão ADB padrão `shell` (`uid=2000`) consegue ler e nunca executa `adb root`.

### Armazenamento excluído e dados ocultados

- **Armazenamento e partições excluídos:** a recolha do firmware só lê as árvores do sistema e as partições de arranque indicadas acima (mais `super` apenas com `--include-super`). Por isso, o script não lê do armazenamento `/data`, `/sdcard`, `/storage`, `/cache`, os APK nem os dados das aplicações do utilizador, as contas, as palavras-passe de Wi-Fi, as credenciais do Home Assistant nem as partições do fabricante específicas do dispositivo, de DRM ou de calibração, como `userdata`, `idme`, `nvram`, `nvdata`, `modemst1`/`modemst2`, `efs`, `proinfo`, `persist`, `frp`, `sec1`, `seccfg`, `vendor_storage`, `misc` e `metadata`. Como indicado nas verificações de diagnóstico, a saída de `dumpsys` pode mencionar o nome da aplicação ou da janela que tem o foco no momento da recolha.
- **Identificadores ocultados:** antes de empacotar a cópia, o script substitui em `getprop` e `/proc/cmdline` os números de série (`ro.serialno`, `dsn`, `usid`, `imei` e `meid`), os endereços MAC e os endereços IP, de gateway e DNS por marcas de ocultação. Em `/proc/cpuinfo`, substitui o valor de `Serial` por `<REDACTED>` e mantém a linha. Nas capturas da árvore de dispositivos, omite ficheiros cujos nomes correspondem a `serial-number`, `bootargs`, `*serial*`/`*SERIAL*`, `*imei*`/`*IMEI*`, `*meid*`/`*MEID*`, `*dsn*`/`*DSN*`, `*mac*`/`*MAC*` ou `*ethaddr*`/`*ETHADDR*`.
- **Armazenamento temporário privado e conservação no arquivo do projeto:** os arquivos carregados são guardados num espaço temporário privado, acessível apenas ao programador do Panel Assistant. São apagados automaticamente desse espaço ao fim de 60 dias e podem ser conservados em privado no arquivo de firmware do projeto para manter o suporte ao seu painel.
- **Sem carregamento por predefinição:** sem `--upload-key` ou `--upload-url`, o script escreve apenas um ficheiro `.tar` local no seu computador.

## 1. Obter uma chave de envio

Para carregar o arquivo diretamente sem os limites de tamanho dos serviços de partilha de ficheiros, envie uma mensagem direta ao programador do Panel Assistant no [Discord](https://panel-assistant.io/go/discord) com a marca e o modelo do seu painel. Receberá uma chave de envio temporária (por exemplo, `PA-XXXX-XXXX`).

- Cada chave é válida durante **7 dias** e permite até **5 tentativas de carregamento**. Se a ligação cair, pode voltar a tentar com a mesma chave.
- O script cria o arquivo `.tar` local e calcula o respetivo hash antes de pedir um URL de carregamento, pelo que uma falha da ligação ADB não consome nenhuma tentativa.

## 2. Ligar o painel por ADB

Confirme que a depuração ADB está ativa no painel e que `adb devices` o apresenta, por USB ou ADB em rede. Se ainda não ativou a depuração, consulte [Preparar o painel](/pt-pt/install/prepare-a-panel/).

## 3. Executar o script de recolha

### Linux, macOS e Windows (Git Bash)

Execute o comando abaixo e substitua `<KEY>` pela chave que recebeu no Discord.

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --upload-key "<KEY>"
```

### Ligações lentas (`--lite`)

Uma cópia completa do firmware pode ocupar entre 500 MiB e 2 GiB, consoante o painel. Numa ligação lenta, use `--lite` para recolher um conjunto reduzido de cerca de 100–250 MiB (verificações de hardware, propriedades, `etc/`, `framework/`, HAL, WebView e APK essenciais do sistema).

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --lite --upload-key "<KEY>"
```

### Inspecionar a cópia localmente antes de a carregar

Para rever o arquivo no seu computador antes de o carregar, execute o script sem opções de carregamento e com `--split-mb 0`. Assim, o script escreve um único ficheiro `.tar` mesmo que o arquivo seja grande.

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --split-mb 0
```

O `.tar` exterior contém `probe/*.txt` e arquivos aninhados (`probe/devicetree.tar.gz` e `fs/*.tar.gz` ou `fs/*.tar.zst`). No arquivo exterior, `tar -tf` só mostra os caminhos desse nível. Extraia-o para uma pasta vazia para ler `probe/*.txt` (incluindo `dumpsys_*.txt`) e listar o conteúdo dos arquivos aninhados antes do carregamento.

```bash
mkdir inspect && tar -xf "./fw-example-panel-full.tar" -C inspect
ls -la inspect/*/probe/
tar -tzf inspect/*/probe/devicetree.tar.gz
```

Quando tiver revisto o conteúdo, carregue esse mesmo ficheiro `.tar` sem voltar a recolher o firmware do painel nem usar `adb`.

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --retry-upload "./fw-example-panel-full.tar" --upload-key "<KEY>"
```

Se a transferência falhar, use o mesmo comando com `--retry-upload` para reiniciar o carregamento a partir do arquivo local, sem repetir a recolha. Cada nova tentativa consome uma das 5 tentativas da chave.

## Configuração no Windows (Git Bash)

Evite executar `curl ... | bash` diretamente no Windows PowerShell ou na Linha de Comandos (`cmd.exe`). O Windows PowerShell usa `curl` como alias de `Invoke-WebRequest` e não disponibiliza `bash`.

1. Instale **Git for Windows** (inclui o Git Bash e `curl`) e **Android Platform-Tools** (`adb`) numa janela do PowerShell ou do Terminal.

```powershell
winget install Git.Git
winget install Google.PlatformTools
```

2. Abra o **Git Bash** no menu Iniciar. Não abra o PowerShell nem `cmd.exe` para os passos seguintes.
3. Confirme que `adb devices` deteta o painel e execute o comando indicado acima para Linux, macOS e Git Bash.

Também pode usar o Subsistema Windows para Linux (WSL). Se `adb` não estiver instalado no WSL, o script recorre automaticamente ao `adb.exe` do Windows.
