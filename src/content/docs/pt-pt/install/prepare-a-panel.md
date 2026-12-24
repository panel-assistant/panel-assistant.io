---
title: Preparar o painel
description: O que o painel precisa para poder instalar o Panel Assistant e a atualização do WebView que determina se o primeiro painel de controlo é apresentado corretamente.
---

Há um requisito a cumprir antes de acrescentar o painel e outro que determina se o primeiro painel de controlo é apresentado corretamente. O procedimento depende do modelo e do firmware.

<a id="1-developer-options-and-debugging-are-on"></a>

## 1. Ativar as opções de programador e a depuração

O instalador comunica com o painel pela interface de depuração do Android, que o fabricante pode desativar ou limitar. Ative-a nas Definições do próprio painel. Não precisa de instalar nada no computador. Na maioria dos painéis, abra **Definições** (Settings) → **Acerca do dispositivo** (About) e toque sete vezes em **Número da compilação** (Build number), até o painel indicar que passou a ser programador. Aparecem então as **Opções de programador** (Developer options) nas Definições. Alguns fabricantes escondem esta opção ou dão-lhe outro nome. As [páginas de hardware](/pt-pt/hardware/) indicam os passos conhecidos e assinalam os procedimentos ainda por verificar. Nas opções de programador, ative a **Depuração USB** (USB debugging) para [instalar por USB](/pt-pt/install/install-over-usb/) ou o **ADB pela rede na porta TCP 5555** para instalar pela rede. Nem todos os painéis têm uma opção para ativar o ADB pela rede. Consulte a página de hardware do seu modelo e, se a opção não existir, use USB assim que a depuração USB estiver disponível. Se ainda não houver confirmação do acesso por USB, peça instruções ao fornecedor para o seu modelo e firmware antes de escolher um dos instaladores. O acesso root é independente da depuração e não é necessário para instalar o Panel Assistant. A função de depuração sem fios do Android com emparelhamento (Wireless debugging) usa outro método de ligação e não é suportada por este instalador.

Se o painel pedir autorização para a ligação, alguém tem de aceitar o pedido no ecrã do painel. Não é possível aceitá-lo à distância. Marque a opção **Permitir sempre a partir deste computador** e toque em **Permitir**. Assim, o Home Assistant pode instalar e atualizar a aplicação do painel.

O painel mantém a autorização até que a revogue, mesmo que remova a aplicação. As versões mais recentes do Android também podem eliminar a autorização após sete dias sem utilização. Para a revogar na maioria dos painéis, abra **Opções de programador** e selecione **Revogar autorizações de depuração USB**. Esta ação revoga a autorização de todos os computadores que o painel autorizou. Se o Home Assistant voltar a precisar da autorização, irá pedi-la.

O painel não precisa de um endereço fixo. O Panel Assistant acompanha as alterações de endereço do painel.

## 2. Atualizar o WebView do sistema

O WebView do sistema, também chamado motor do navegador, apresenta o painel de controlo. Com um WebView antigo, o painel de controlo pode ficar em branco ou aparecer incompleto.

Nos painéis suportados, tanto o instalador pela rede como o instalador por USB podem pedir uma atualização verificada e compatível do motor do navegador. Se a atualização não terminar, continua a poder configurar e emparelhar o painel. Para retomar uma tentativa que ficou por concluir, abra no Home Assistant a Reparação relativa à atualização do painel e selecione **Tentar novamente** (Try again). O sistema verifica o que já foi feito antes de pedir uma nova tentativa. As atualizações que falham não são repetidas de forma programada.

O assistente de configuração avisa quando o motor do navegador integrado é demasiado antigo. Pode concluir a configuração e o emparelhamento, mas pode continuar sem conseguir ver o painel de controlo. Se o painel não conseguir instalar a atualização, siga o guia [Atualizar o WebView do sistema](/pt-pt/hardware/guides/update-the-webview/).

## Antes de fazer alterações irreversíveis

O Panel Assistant não regrava firmware nem obtém acesso root. É possível obter root ou regravar manualmente o firmware de alguns painéis, mas nem todas essas alterações podem ser revertidas. Se seguir por esse caminho, leia primeiro [Cópia de segurança e restauro do firmware](/pt-pt/hardware/guides/firmware-backup-and-restore/) e consulte [Atualizações e recuperação](/pt-pt/manage/updates-and-recovery/) para saber de que dados pode fazer cópias de segurança.
