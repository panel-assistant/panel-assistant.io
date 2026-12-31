---
title: Preparar o painel
description: Ative a depuração antes de adicionar um painel e verifique se o WebView consegue apresentar o painel de controlo.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Consulte primeiro a [página de hardware](/pt-pt/hardware/) do seu painel. O procedimento depende do modelo e do firmware.

<a id="1-developer-options-and-debugging-are-on"></a>

## 1. As opções de programador e a depuração estão ativadas

1. Na maioria dos painéis, abra **Definições** e depois **Acerca do dispositivo**. Toque sete vezes em **Número da compilação** até o painel indicar que passou a ser programador.
2. Nas Definições, abra **Opções de programador**.
3. Para instalar com um cabo (a [instalação por USB](/pt-pt/install/install-over-usb/)), ative a **Depuração USB**. Para instalar pela rede, ative o **ADB pela rede na porta TCP 5555**.
4. Se surgir um pedido de autorização da ligação no ecrã do próprio painel, marque a opção **Permitir sempre a partir deste computador** e toque em **Permitir**. Assim, o Home Assistant pode instalar e atualizar a aplicação do painel.

Alguns fabricantes ocultam estas definições ou dão-lhes outros nomes. Em algumas versões do firmware do Sonoff NSPanel Pro, é preciso usar primeiro [a aplicação eWeLink para telemóvel ou um computador com adb](/pt-pt/hardware/panels/sonoff/#gaining-adb-and-root-access).

A página de hardware do seu modelo indica se existe uma opção para ativar o ADB pela rede. Se o acesso pela rede não estiver disponível, use a instalação por USB. Se a página indicar que o acesso por USB também está por verificar, peça instruções ao fornecedor antes de instalar.

No Sonoff NSPanel Pro 120P, a instalação por USB pode apagar as aplicações e as definições do painel, por isso [tente primeiro pela rede](/pt-pt/hardware/panels/sonoff/#gaining-adb-and-root-access).

A depuração sem fios do Android com emparelhamento usa outro método de ligação e não é suportada por este instalador.

Não precisa de acesso root para instalar, nem de um endereço fixo. O Panel Assistant acompanha as alterações de endereço do painel.

<a id="withdraw-the-approval"></a>

### Revogar a autorização

O painel mantém a autorização mesmo que remova a aplicação. As versões mais recentes do Android podem eliminar a autorização após sete dias sem utilização. Se o Home Assistant voltar a precisar da autorização, irá pedi-la.

Para a revogar na maioria dos painéis, abra **Opções de programador** e selecione **Revogar autorizações de depuração USB**. Esta ação revoga a autorização de todos os computadores.

<a id="2-the-system-webview-is-current"></a>

## 2. O WebView do sistema está atualizado

O WebView do sistema apresenta o painel de controlo. Com um WebView antigo, o painel de controlo pode ficar em branco ou aparecer incompleto. O assistente de configuração avisa se o WebView for demasiado antigo.

Nos painéis suportados, tanto o instalador pela rede como o instalador por USB podem pedir uma atualização verificada e compatível. Se a atualização não terminar, pode concluir o assistente de configuração do painel. O Home Assistant aguarda então até que o painel consiga apresentar o seu painel de controlo. Para tentar novamente, no Home Assistant, aceda a **Definições**, **Sistema**, **Reparações**, abra a reparação relativa à atualização do painel e selecione **Tentar novamente**.

Se não for possível instalar a atualização, siga o guia [Atualizar o WebView do sistema](/pt-pt/hardware/guides/update-the-webview/).

<a id="before-you-root-or-reflash-a-panel"></a>

## Antes de obter acesso root ou regravar o firmware de um painel

O Panel Assistant não obtém acesso root nem regrava o firmware dos painéis. Se o fizer manualmente, algumas alterações não podem ser revertidas. Leia primeiro [Cópia de segurança e restauro do firmware](/pt-pt/hardware/guides/firmware-backup-and-restore/) e consulte [o que pode incluir numa cópia de segurança](/pt-pt/manage/updates-and-recovery/).
