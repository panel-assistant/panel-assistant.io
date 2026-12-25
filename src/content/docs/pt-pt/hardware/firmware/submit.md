---
title: Enviar uma cópia do firmware
description: Recolha por ADB uma cópia de só leitura do firmware Android e carregue-a em privado para ajudar a acrescentar suporte a um novo painel de parede.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Envie-nos o firmware do seu painel Android se o Panel Assistant não suportar o painel. Faça o mesmo se faltarem sensores, relés, botões, LED ou o controlo de luminosidade.

O script só lê dados do painel e não altera nada. Ignora os seus ficheiros pessoais, palavras-passe e contas e remove os números de série e endereços de rede que reconhece. Alguns números e endereços podem escapar à deteção e os relatórios podem incluir o nome da aplicação aberta no painel.

Por precaução, [verifique primeiro o ficheiro](#check-the-file-before-you-upload).

Só o programador do Panel Assistant pode abrir o ficheiro que enviar. O serviço de armazenamento apaga-o ao fim de 60 dias, mas o programador pode guardar uma cópia privada.

<a id="1-get-a-submission-key"></a>

## 1. Obter uma chave de envio

Envie uma mensagem direta ao programador do Panel Assistant no [Discord](https://panel-assistant.io/go/discord) com a marca e o modelo do seu painel. Por predefinição, a chave que receber é válida durante **7 dias** e permite **5 tentativas de carregamento**.

<a id="2-connect-your-panel-over-adb"></a>

## 2. Ligar o painel por ADB

[Ative a depuração ADB](/pt-pt/install/prepare-a-panel/) e depois [ligue o painel por USB ou pela rede](/pt-pt/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

**Antes de abrir o painel ou ligar um cabo USB, desligue o disjuntor que alimenta o painel.** Nunca ligue o painel à rede elétrica e à porta USB do computador ao mesmo tempo. Num Sonoff NSPanel Pro 120P, use a rede, pois a ligação USB pode apagar as aplicações e definições do painel.

No macOS ou Linux, [instale primeiro o `adb`](/pt-pt/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

No Windows, execute primeiro estes comandos no PowerShell:

```powershell
winget install Git.Git
winget install Google.PlatformTools
```

Depois, abra o **Git Bash** no menu Iniciar e use-o para executar todos os comandos abaixo. Não use o PowerShell nem a Linha de Comandos. O script do passo 3 também funciona no Subsistema Windows para Linux (WSL).

Confirme que o painel aparece na lista:

```bash
adb devices
```

<a id="3-run-the-script"></a>

## 3. Executar o script

Substitua `<KEY>` pela sua chave. Este comando guarda um ficheiro `.tar` na pasta onde o executar, mostra o caminho completo do ficheiro e depois carrega-o:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --upload-key "<KEY>"
```

O ficheiro pode ocupar entre 500 MiB e 2 GiB. Se a ligação for lenta, envie um conjunto de dados mais pequeno, com cerca de 100–250 MiB:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --lite --upload-key "<KEY>"
```

Se o carregamento falhar, [volte a carregar o ficheiro guardado](#upload-a-saved-file).

<a id="check-the-file-before-you-upload"></a>

## Verificar o ficheiro antes de o carregar

Conclua primeiro o passo 2. Este comando guarda um único ficheiro `.tar` no seu computador e não carrega nada:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --split-mb 0
```

Extraia o conteúdo usando o nome do seu ficheiro:

```bash
mkdir inspect && tar -xf "./fw-example-panel-full.tar" -C inspect
ls -la inspect/*/probe/
```

Leia os ficheiros `.txt` em `probe`, que contêm os dados lidos do painel. Os arquivos em `probe` e `fs` contêm a descrição do hardware e os ficheiros de sistema do painel. Depois, [carregue o ficheiro guardado](#upload-a-saved-file).

Se o painel já tiver acesso root, [o script](https://github.com/panel-assistant/android/blob/main/tools/dump-android-firmware.sh) também copia as partições de arranque.

<a id="upload-a-saved-file"></a>

## Carregar um ficheiro guardado

Use o nome do seu ficheiro e a sua chave:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --retry-upload "./fw-example-panel-full.tar" --upload-key "<KEY>"
```

Este comando reinicia o carregamento sem voltar a copiar dados do painel. Pode usar a mesma chave. Cada nova tentativa consome uma das tentativas de carregamento disponíveis.
