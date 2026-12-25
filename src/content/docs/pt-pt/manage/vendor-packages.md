---
title: Pacotes do fabricante
description: Impeça uma aplicação do fabricante de arrancar com o painel e de aparecer por cima do painel de controlo. Pode reverter as alterações, que só afetam os pacotes que escolher.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Se uma aplicação do fabricante abrir no arranque ou apresentar um widget flutuante por cima do painel de controlo, restrinja-a. É o caso, por exemplo, de `com.eWeLinkControlPanel` no Sonoff NSPanel Pro 120 após uma atualização de firmware.

O painel precisa de **acesso root ou do [auxiliar de root](https://github.com/panel-assistant/android/blob/main/helper/README.md)**. Sem esse acesso, o cartão **Pacotes do fabricante** permanece bloqueado e indica o acesso em falta.

<a id="tame-a-package"></a>

## Restringir um pacote

:::caution
Restrinja apenas software do fabricante que reconheça. Em caso de dúvida, deixe-o como está. Se desativar um lançador do fabricante (aplicação do ecrã inicial) que utiliza, pode tornar-se difícil navegar no painel.

Se isso acontecer e ainda conseguir abrir o cartão **Pacotes do fabricante**, use **Reativar** nesse cartão.
:::

Num Tuya TPA10, [ponha primeiro o adb a funcionar e substitua os botões físicos do painel](/pt-pt/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access), caso contrário pode perder o acesso ao painel.

1. No Home Assistant, abra **Panel Assistant** na barra lateral e escolha o painel.
2. Abra **Instalar** e procure o cartão **Pacotes do fabricante**.
3. Carregue em **Procurar um pacote…** e procure primeiro em **Recomendados para este painel**. Uma breve nota junto de cada aplicação explica por que motivo está na lista.
4. Se a aplicação não estiver nessa lista, procure em **Outras aplicações** ou **Maior utilização da CPU**, ou introduza o nome do pacote.
5. Carregue em **Restringir** junto da aplicação. A opção **Restringir todos os recomendados**, se aparecer, restringe apenas as aplicações elegíveis com a etiqueta **recomendado**.

As suas escolhas são aplicadas assim que terminar a configuração inicial. Sempre que a aplicação do painel arranca, volta a aplicá-las às aplicações elegíveis.

Ao restringir uma aplicação, impede que continue em execução, que abra no arranque e que apareça por cima do painel de controlo. A aplicação e os respetivos dados permanecem no painel.

Não pode restringir a interface do sistema, as Definições, os serviços de telefonia, a infraestrutura do Android nem o próprio Panel Assistant.

<a id="undo-it"></a>

## Anular a restrição

Carregue em **Reativar** junto da aplicação no cartão **Pacotes do fabricante**. Esta ação também tenta repor a permissão para aparecer por cima do painel de controlo, caso a aplicação a tivesse antes de ser restringida.

<a id="open-the-panels-address-directly"></a>

## Abrir diretamente o endereço do painel

Com a versão 1.0 da aplicação do painel, também pode usar `http://<panel-ip>:8888/install` (porta predefinida). Se o modo reforçado estiver ativo e usar outro dispositivo, aprove cada alteração no painel.

Assim que o Panel Assistant 1.1 passar a gerir um painel com a versão 1.1 da aplicação, use a barra lateral em vez do endereço direto. A partir de outro dispositivo, só pode usar esse endereço para listar, restringir ou reativar pacotes se a definição **API REST** do painel estiver ativa.
