---
title: 'Reparações'
description: 'Como resolver cada problema indicado nas reparações do Panel Assistant no Home Assistant.'
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Abra **Definições → Sistema → Reparações** no Home Assistant e escolha a mensagem do Panel Assistant. **Saiba mais** abre a secção correspondente abaixo. Se não houver nenhuma, siga as instruções da reparação.

Se nenhuma reparação explicar o problema, consulte [Resolução de problemas](/pt-pt/manage/troubleshooting/).

<a id="remove-panel-assistant-from-panel"></a>

## Remover o Panel Assistant de &lt;panel&gt;

Nada muda no painel até confirmar.

- **Para manter a aplicação:** escolha **Manter o Panel Assistant**.
- **Para a remover:** escolha **Remover o Panel Assistant**, leia [o que acontece ao remover a aplicação e como reinstalá-la](/pt-pt/manage/removal-risks/) e selecione **Enviar**.

Se a remoção for bem-sucedida, o painel também é eliminado do Home Assistant. Se a reparação lhe pedir que autorize o Home Assistant no painel, faça-o e volte a confirmar a remoção.

<a id="panel-app-too-old"></a>

## Aplicação do painel demasiado antiga

Abra **Definições → Sistema → Atualizações** no Home Assistant, instale a atualização da aplicação para este painel e aguarde que o painel volte a ligar-se. Se não houver nenhuma atualização disponível, siga o [guia para painéis que não podem ser atualizados](/pt-pt/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). Não instale uma versão anterior por tentativa e erro.

<a id="old-app-needs-090"></a>

<a id="panel-still-runs-the-old-app"></a>

## O painel ainda utiliza a aplicação antiga

O Panel Assistant 1.0 e versões posteriores não conseguem migrar automaticamente a aplicação antiga ha-paneld. Ao substituí-la, o painel passa a ser um novo dispositivo no Home Assistant, com um novo histórico.

1. Na interface Web da aplicação antiga, abra **Instalar** e utilize **Exportar definições**. Nas versões anteriores à 0.9.5, utilize **Exportar pacote** em **Configurar**.

   Guarde o ficheiro antes de remover a aplicação. Por predefinição, o ficheiro não inclui palavras-passe nem tokens, por isso anote os de que voltará a precisar.

2. Leia [como a remoção pode afetar o painel](/pt-pt/manage/removal-risks/) antes de alterar o ecrã principal. Mantenha o ADB por rede ativado na porta **5555** para que o Panel Assistant possa instalar a nova aplicação.

   Não reinicie o painel entre a remoção da aplicação antiga e a instalação da nova. Alguns ecrãs principais não permitem abrir as Definições do Android. É o caso dos Shelly Wall Displays e dos painéis Sonoff NSPanel Pro com firmware anterior à versão 4.0.0.

   Precisa das Definições do Android se o painel não estiver no Panel Assistant ou se a aplicação antiga for de uma versão anterior à 0.9.8. Verifique agora se consegue [abrir as Definições do Android a partir da aplicação antiga](/pt-pt/manage/removal-risks/#opening-android-settings-from-ha-paneld). Se não conseguir, pare aqui e continue a utilizar a aplicação antiga.

   Se utilizou a aplicação antiga para desativar as aplicações do fabricante, abra a página **Instalar** dessa aplicação e utilize **Restaurar o ecrã principal**. Nas versões anteriores à 0.9.8, selecione **Reativar** junto a cada aplicação em **Pacotes do fabricante** (em **Configurar** nas versões anteriores à 0.9.5).

3. Remova a aplicação antiga. Se o painel estiver no Panel Assistant com a versão 0.9.8 ou posterior da aplicação antiga, abra o menu **Configurar** do painel no Home Assistant.

   Escolha **Remover deste painel** e selecione **Enviar**. Esta ação desinstala a aplicação antiga e elimina o painel do Home Assistant.

   Caso contrário, ou se a remoção for interrompida por um erro que não consiga resolver, abra as Definições do Android a partir da aplicação antiga. Em Aplicações, comece por escolher outra aplicação de ecrã principal como predefinida. Depois, abra ha-paneld e escolha **Desinstalar**.

   Se não conseguir abrir as Definições do Android ou não houver outra aplicação de ecrã principal à escolha, não desinstale a aplicação. Continue a utilizar a aplicação antiga. Não reponha as definições de fábrica do painel.

4. Remova qualquer entrada que ainda exista para este painel no Panel Assistant. Depois, [adicione o painel](/pt-pt/install/installing-ha-paneld/) com a versão atual do Panel Assistant. Quando lhe for pedido que escolha uma versão, selecione a versão 1.0 mais recente. A versão 1.1.0-rc2 da aplicação e as posteriores não conseguem importar as definições da aplicação antiga.

   Conclua a configuração do painel na página indicada pela ligação, volte ao Home Assistant e selecione **Enviar**.

5. Na interface Web da nova aplicação, abra **Instalar**, escolha **Importar definições…** e selecione o ficheiro exportado. Reveja as alterações antes de as aplicar.

   As definições de MQTT não são importadas. As predefinições da aplicação antiga podem substituir as da nova, por isso verifique o assistente de voz e o filtro de entidades em **Configurar**.

6. Abra **Configurar → Ligação ao Home Assistant** e utilize **Voltar a ligar** junto a **Início de sessão no navegador**. A importação pode apagar parte dos dados de início de sessão.

   Verifique se o painel de controlo é carregado e se o painel aparece como ligado no Home Assistant. Depois, atualize as automatizações que utilizam as entidades antigas.

<a id="panel-permissions"></a>

## Permissões do painel

Algumas funcionalidades do painel só ficam disponíveis quando o Android as autorizar. O painel de controlo continua a funcionar.

1. No painel, abra Definições do Android → Aplicações → Panel Assistant. Conceda as permissões de câmara, microfone e notificações que estiverem disponíveis.
2. Em Acesso especial a aplicações, permita Alterar definições do sistema e Mostrar sobre outras aplicações.
3. Ative o Panel Assistant em Acessibilidade.
4. Volte à reparação e selecione **Enviar**.

A permissão de acesso à câmara é necessária enquanto a câmara estiver ativa. A permissão de acesso ao microfone é necessária enquanto a câmara ou a função de voz estiver ativa.

<a id="finish-setting-up"></a>

## Concluir a configuração

1. Certifique-se de que o painel está ligado e tem ligação à rede. Se necessário, conclua o assistente de configuração do painel.
2. Aguarde que termine qualquer instalação ou atualização em curso nesse painel.
3. Abra a reparação, escolha **Concluir a configuração agora** se a opção estiver disponível e selecione **Enviar**.
4. Se o painel pedir autorização para o Home Assistant, conceda-a. Se o Android pedir acesso de administrador do dispositivo, confirme para que a aplicação possa bloquear o ecrã.

Se a configuração continuar a falhar, corrija o problema indicado em **Resultado da verificação** na reparação e tente novamente.

Para deixar o painel como está, escolha **Não voltar a perguntar** se a opção estiver disponível. A próxima instalação ou atualização que iniciar para esse painel volta a executar a etapa de configuração.

<a id="panel-proximity-setup"></a>

## Configuração do sensor de proximidade do painel

O painel só pode ser ativado com um aceno depois de o sensor de proximidade estar configurado. O toque continua a ativar os painéis que suportam esta função.

1. Abra a página **Configurar** deste painel, aceda a **Presença e ativação** e escolha **Configurar a proximidade no painel**.
2. Coloque-se em frente ao painel e siga as instruções apresentadas.

Se não quiser utilizar esta função ou não for possível concluir a configuração, desative **Ativar com um aceno** ou selecione **Ignorar** na reparação.

A suspensão automática pode exigir a mesma configuração quando **Presença** está definida como **Automática**, **Manual** ou **Híbrida**. A suspensão automática fica em pausa até o sensor estar calibrado. Em alguns painéis, os modos **Automática** e **Híbrida** podem aprender com os seus toques.

<a id="dashboard-unfiltered"></a>

## Painel de controlo sem filtro

O painel está a carregar todas as entidades do Home Assistant em vez de carregar apenas as que o painel de controlo utiliza.

1. Abra este painel na barra lateral do Panel Assistant e depois abra **Entidades** para ver o que está pendente.
2. Tome aí as decisões pendentes sobre as regras sinalizadas.
3. Se o Home Assistant tiver recusado o início de sessão, volte a iniciar sessão em **Configurar**.
4. Se o Panel Assistant disponibilizar um motor de navegador mais recente para o painel, instale-o.

O painel volta então a apresentar o painel de controlo filtrado e a reparação desaparece automaticamente.

<a id="voice-microphone-silent"></a>

## Microfone do assistente de voz em silêncio

O painel não está à escuta da palavra de ativação porque a verificação do microfone só registou silêncio ou ruído de fundo constante.

1. Abra este painel na barra lateral do Panel Assistant e depois aceda a **Configurar → Assistente de voz**.
2. Desative o assistente de voz e volte a ativá-lo para executar uma nova verificação.
3. Se a verificação continuar a falhar, altere **Fonte de áudio**, uma definição avançada no mesmo cartão.

Se a verificação for bem-sucedida, a reparação desaparece. Desativar a função de voz também faz desaparecer a reparação.

<a id="voice-microphone-no-audio"></a>

## Microfone do assistente de voz sem áudio

O painel não está à escuta da palavra de ativação porque a verificação do microfone não recebeu áudio. Siga os passos em [Microfone do assistente de voz em silêncio](#voice-microphone-silent).

<a id="voice-microphone-no-audio-detail"></a>

## Detalhes da ausência de áudio no microfone do assistente de voz

A verificação do microfone não recebeu áudio e a reparação apresenta o erro comunicado pelo painel. Siga os passos em [Microfone do assistente de voz em silêncio](#voice-microphone-silent).

<a id="wake-word-kept"></a>

## Palavra de ativação mantida

Este painel tem um modelo próprio com o mesmo ID de palavra de ativação, por isso não utiliza o modelo partilhado. Se era essa a sua intenção, não altere nada.

Para usar o modelo partilhado, abra o painel no Panel Assistant e selecione **Configurar** e depois **Palavras de ativação**. Na versão 1.1, mostre primeiro as definições avançadas do cartão **Voz**.

Importe aí o manifesto .json e o ficheiro .tflite correspondentes ao modelo partilhado. Esta operação substitui a cópia partilhada e pode atualizar outros painéis.

Se, em vez disso, o painel apresentar **Alterar em Todos os painéis**, siga as instruções para [substituir uma palavra de ativação partilhada](/pt-pt/manage/custom-wake-words/#replacing-a-shared-wake-word). Precisa de ambos os ficheiros e de um novo nome para eles. Se não tiver os ficheiros, deixe tudo como está.

<a id="wake-word-refused"></a>

## Palavra de ativação recusada

Este painel recusou a palavra de ativação partilhada. As outras palavras de ativação do painel continuam a funcionar.

1. Com base no motivo indicado na Reparação, corrija ou volte a treinar o modelo microWakeWord.
2. Abra este painel no Panel Assistant e selecione **Configurar** e depois **Palavras de ativação**.
3. Na versão 1.1, mostre primeiro as definições avançadas do cartão **Voz**. Importe o manifesto .json e o ficheiro .tflite correspondentes. Esta operação substitui a cópia partilhada e pode atualizar outros painéis.
4. Selecione a palavra de ativação se quiser que o painel fique à escuta dessa palavra.

Se, em vez disso, o painel apresentar **Alterar em Todos os painéis**, siga as instruções para [substituir uma palavra de ativação partilhada](/pt-pt/manage/custom-wake-words/#replacing-a-shared-wake-word) com os ficheiros corrigidos. Mantenha a palavra de ativação antiga até a nova funcionar, pois removê-la elimina-a de todos os painéis.

<a id="volume-number-removed"></a>

## Entidade numérica do volume removida

O leitor multimédia do painel controla agora o respetivo volume e a entidade numérica que controlava o volume em separado foi removida.

1. Abra Automações ou Scripts e procure os itens indicados na Reparação.
2. Substitua as ações number.set_value da entidade numérica removida por ações media_player.volume_set para o leitor multimédia do painel.
3. Defina volume_level para um valor entre 0 e 1, por exemplo, 0.5 para 50%.
4. Atualize todas as outras referências à entidade numérica antiga, guarde as alterações e verifique se cada referência funciona. Depois, ignore a Reparação.

<a id="restart-required"></a>

## É necessário reiniciar

O Home Assistant ainda está a executar a versão anterior do Panel Assistant. Abra a Reparação e selecione **Enviar** quando estiver pronto para reiniciar o Home Assistant.

<a id="panel-user-mismatch"></a>

## O utilizador do painel não corresponde ao esperado

Um utilizador com sessão iniciada no Home Assistant pediu para se ligar como este painel. Selecione **Enviar** apenas se tiver configurado o utilizador indicado na Reparação para este painel. Se não esperava este pedido, feche a caixa de diálogo e ignore a Reparação.

Se o painel já tiver outra conta, essa conta deixará de ser aceite se confirmar o pedido.

<a id="no-update-route"></a>

## Nenhum método de atualização disponível

Siga o [guia para painéis que não podem ser atualizados](/pt-pt/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). Restabeleça o acesso à depuração ou volte a ligar por USB apenas quando o guia o indicar.

O painel continua a funcionar com a versão atual da aplicação.

<a id="merged-panel-identity"></a>

## Vários painéis com a mesma identidade

Vários painéis comunicam a mesma identidade, pelo que o Home Assistant não consegue distingui-los.

1. Atualize a aplicação em todos os painéis afetados para que cada um comunique a sua própria identidade.
2. Elimine o dispositivo unificado no Home Assistant. Esta operação também elimina os respetivos controlos, sensores, histórico de armazenamento e gravações de ativação, mas não elimina a aplicação do painel nem as respetivas definições.
3. Volte a adicionar cada painel separadamente.
4. Reveja todas as entidades desativadas por uma versão anterior. Estas não são restauradas automaticamente.

<a id="installer-failure"></a>

## Falha do instalador

Abra o [relatório de suporte](/pt-pt/home-assistant/support-report/#copy-the-report-instead) da Reparação, corrija a causa indicada e selecione **Tentar novamente**.

Até saber o que está instalado, não inicie uma nova instalação automática, uma desinstalação ou uma reposição. Consulte as instruções de [recuperação da instalação](/pt-pt/manage/troubleshooting/#a-network-install-stopped-partway).

**Limpar erro** elimina o relatório e não altera o painel.

<a id="installer-failure-authorization-failed"></a>

## Falha do instalador: falha na autorização

A instalação foi interrompida antes de se efetuar qualquer alteração no painel. Volte a adicionar o painel com o mesmo endereço e autorize o Home Assistant no painel se lhe for pedido. Se não resultar, envie um [relatório de suporte](/pt-pt/home-assistant/support-report/).

<a id="installer-failure-preflight-rejected"></a>

## Falha do instalador: painel reprovado na verificação preliminar

A aplicação não foi instalada porque o painel não passou numa verificação. Corrija o problema indicado no [relatório de suporte](/pt-pt/home-assistant/support-report/#copy-the-report-instead). Confirme que o painel e a versão ainda são os pretendidos e selecione **Tentar novamente**.

<a id="installer-failure-artifact-rejected"></a>

## Falha do instalador: artefacto rejeitado

A aplicação não foi instalada porque não foi possível verificar ou preparar a versão. Corrija o problema indicado no [relatório de suporte](/pt-pt/home-assistant/support-report/#copy-the-report-instead) e volte a tentar através da Reparação.

<a id="installer-failure-transport-failed"></a>

## Falha do instalador: falha no transporte

O Home Assistant não conseguiu concluir a transferência ou a instalação da aplicação. Restabeleça a ligação do painel e selecione **Tentar novamente**. O Panel Assistant verifica o painel antes de continuar.

<a id="installer-failure-install-failed"></a>

## Falha do instalador: falha na instalação

O Android rejeitou a instalação. Corrija o erro do Android indicado no [relatório de suporte](/pt-pt/home-assistant/support-report/#copy-the-report-instead) e selecione **Tentar novamente**.

<a id="installer-failure-launch-failed"></a>

## Falha do instalador: falha no arranque

A aplicação está instalada, mas não arrancou. Abra o Panel Assistant na lista de aplicações do painel e selecione **Tentar novamente**. Se a aplicação não abrir, leia o [relatório de suporte](/pt-pt/home-assistant/support-report/#copy-the-report-instead).

<a id="installer-failure-health-check-failed"></a>

## Falha do instalador: falha na verificação do estado

O Home Assistant não recebeu resposta da aplicação na porta TCP 8888.

1. Verifique se o painel está ligado e tem ligação à rede habitual e, em seguida, abra o Panel Assistant no painel.
2. Verifique no router se o endereço do painel é o que introduziu no Home Assistant.
3. Se for esse o endereço, configure a firewall ou as regras de rede para permitir que o Home Assistant aceda ao painel pela porta TCP 8888.
4. Volte a adicionar o painel com o endereço atual.
5. Se a Reparação continuar a aparecer depois disso, selecione **Limpar erro**.

<a id="installer-failure-ambiguous-mutation"></a>

## Falha do instalador: alteração incerta

O Panel Assistant não consegue determinar se a tentativa falhada alterou o painel. Não desinstale a aplicação, não limpe os dados da aplicação nem reponha o painel para eliminar a mensagem.

Leia o [relatório de suporte](/pt-pt/home-assistant/support-report/#copy-the-report-instead) da Reparação.

Se o Panel Assistant estiver instalado no painel e abrir, selecione **Tentar novamente**. Caso contrário, [peça ajuda](/pt-pt/manage/troubleshooting/#the-install-may-have-changed-the-panel) antes de voltar a tentar.

<a id="installer-failure-verification-required"></a>

## Falha do instalador: verificação necessária

O Panel Assistant tem de verificar o painel antes de instalar qualquer outra coisa.

Não desinstale a aplicação, não limpe os dados da aplicação nem reponha o painel para eliminar a mensagem. Leia o [relatório de suporte](/pt-pt/home-assistant/support-report/#copy-the-report-instead).

Se o Panel Assistant estiver instalado no painel e abrir, selecione **Tentar novamente**. Caso contrário, [peça ajuda](/pt-pt/manage/troubleshooting/#the-install-may-have-changed-the-panel) antes de voltar a tentar.

<a id="installer-failure-update"></a>

## Falha do instalador: atualização

O Home Assistant não conseguiu confirmar se a atualização foi concluída. A aplicação poderá já estar atualizada, mas o motor do navegador (WebView) poderá ainda não estar. Enquanto tiver dúvidas, não desinstale a aplicação nem reponha o painel.

1. Se a Reparação apresentar a opção **Permitir atualizações**, use-a para autorizar o Home Assistant no painel.
2. Leia o [relatório de suporte](/pt-pt/home-assistant/support-report/#copy-the-report-instead) e corrija o problema de ligação ou de instalação indicado.
3. Selecione **Tentar novamente**. Se apenas faltar atualizar o motor do navegador e a versão da aplicação estiver confirmada, a aplicação não será reinstalada.

Se não for possível atualizar o motor do navegador, consulte o [guia do WebView](/pt-pt/hardware/guides/update-the-webview/).

<a id="installer-failure-retry-hold"></a>

## Falha do instalador: nova tentativa suspensa

Uma verificação de segurança ou um erro inesperado suspendeu a nova tentativa. Enquanto tiver dúvidas sobre o que está instalado, não reinstale nem desinstale a aplicação e não reponha o painel.

Corrija a causa indicada no [relatório de suporte](/pt-pt/home-assistant/support-report/#copy-the-report-instead). Confirme que o painel e a versão ainda são os pretendidos e selecione **Tentar novamente**.

<a id="panel-address-unreachable"></a>

## Endereço do painel inacessível

O Home Assistant ainda consegue controlar o painel, mas o endereço guardado para o painel deixou de responder. Volte a ligar o painel à sua rede ou [adicione novamente o mesmo painel](/pt-pt/install/installing-ha-paneld/) com o endereço atual. Não aprove um painel diferente nesse endereço.

<a id="panel-address-unverified"></a>

## Endereço do painel não verificado

O Home Assistant ainda consegue controlar o painel, mas não conseguiu verificar o endereço do painel. Volte a ligar o painel à sua rede ou [adicione novamente o mesmo painel](/pt-pt/install/installing-ha-paneld/) com o endereço atual. Não aprove um painel diferente nesse endereço.

<a id="panel-identity-mismatch"></a>

## A identidade do painel não corresponde

É possível que outro painel ou outra instalação esteja a responder no endereço deste painel, pelo que o estado e os controlos são recusados.

Verifique o painel e o respetivo endereço. Se o painel mudou de endereço, adicione-o novamente com o endereço atual. Nunca aprove uma identidade diferente só porque utiliza o endereço antigo.

<a id="panel-link-shared"></a>

## Ligação partilhada do painel

O Panel Assistant não consegue determinar a que entrada existente pertence um painel reinstalado. Mantenha as entradas dos painéis que ainda utiliza. Remova apenas as entradas que já não utiliza ou adicione o painel reinstalado em separado.

<a id="panel-identity-confirmation"></a>

## Confirmação da identidade do painel

O Panel Assistant não conseguiu associar os painéis com novas identidades às respetivas configurações existentes. Verifique o nome e o endereço de cada painel na lista. Selecione **Enviar** apenas se todos os painéis da lista pertencerem às respetivas configurações existentes.

<a id="installer-failure-adb-authorization"></a>

## Falha do instalador: autorização ADB

1. Escolha **Permitir atualizações** na Reparação e selecione **Enviar**.
2. No painel indicado, assinale **Permitir sempre a partir deste computador** e toque em **Permitir**.
3. Volte à Reparação e escolha **Tentar novamente**.

<a id="adb-update-authorization"></a>

## Autorização de atualizações por ADB

O Home Assistant não pode atualizar este painel enquanto o painel não o permitir. Abra a Reparação e selecione **Enviar**. No painel indicado, assinale **Permitir sempre a partir deste computador** e toque em **Permitir**.

<a id="home-assistant-certificate"></a>

## Certificado do Home Assistant

O painel tem sessão iniciada, mas não consegue verificar o certificado no endereço do Home Assistant que utiliza. A recuperação do certificado requer o Panel Assistant 1.1 e uma aplicação do painel que suporte esta funcionalidade.

1. Se a Reparação indicar que a recuperação está em curso, dê tempo ao painel para voltar a estabelecer ligação.
2. Caso contrário, verifique se o endereço no painel aponta para o seu Home Assistant.
3. Verifique se o certificado está dentro do prazo de validade e abrange esse endereço.
4. Se um proxy inverso apresentar o certificado, configure-o com um certificado em que o painel já confie. Também pode utilizar um endereço do Home Assistant com um certificado de confiança.

Após cinco minutos sem ligação, alguns painéis podem reabrir o acesso gerido ao ADB através da rede para recuperar o certificado. Voltam a fechá-lo quando restabelecem a ligação.

<a id="local-https-for-new-panels"></a>

### HTTPS local para novos painéis

Se o Home Assistant utilizar HTTP sem encriptação, pode adicionar um endereço HTTPS separado para novos painéis. Esta funcionalidade requer o Panel Assistant 1.1.0-rc2 ou posterior e uma aplicação do painel que a suporte.

1. No Home Assistant, abra **Definições → Dispositivos e serviços → Panel Assistant** e selecione **Configurar** em qualquer painel.
2. Selecione **HTTPS local**, ative **Ativar HTTPS local para novos painéis** e selecione **Submeter**.

O endereço utiliza a porta TCP 8124 no endereço privado detetado para o Home Assistant. A porta HTTP atual, os clientes existentes e os painéis configurados mantêm-se inalterados.

Conclua o início de sessão num novo painel para que este possa utilizar o endereço e o certificado.

<a id="panel-storage-low"></a>

## Pouco espaço de armazenamento no painel

O painel continua a funcionar, mas pode não ter espaço para a próxima atualização da aplicação.

1. Reinicie o painel e desbloqueie-o se lhe for pedido.
2. Se a Reparação ainda aparecer dez minutos depois, remova as aplicações que não utiliza nas definições do Android do painel.

Mantenha o Panel Assistant e os respetivos dados no painel. Limpar os dados da aplicação apaga as definições e o emparelhamento.

<a id="another-home-assistant"></a>

## Outra instância do Home Assistant

Este painel está configurado para outra instância do Home Assistant. Adicioná-lo aqui não altera o servidor nem a conta guardados no painel.

Se o painel deve permanecer no outro servidor, mantenha as definições e ignore esta Reparação. Para o ligar a este servidor:

1. No próprio ecrã do painel, abra **Configurar** e depois **Ligação ao Home Assistant**.
2. Introduza o endereço desta instância do Home Assistant e guarde.
3. Volte a estabelecer ligação e inicie sessão com a conta que pretende que o painel utilize.

<a id="entity-filter-not-converged"></a>

## O filtro de entidades não convergiu

Há pelo menos 30 minutos que o painel não aceita a mesma atualização do filtro de entidades. O respetivo painel de controlo continua a utilizar o conjunto de entidades anterior. Esta Reparação está disponível a partir do Panel Assistant 1.1.

Se faltar algo no painel de controlo ou se algum conteúdo estiver desatualizado, reinicie o painel. Desbloqueie-o se lhe for pedido. A Reparação desaparece quando o painel aceita a atualização.

<a id="entity-filter-analysis-unavailable"></a>

## Análise do filtro de entidades indisponível

O Panel Assistant não conseguiu ler ou analisar um painel de controlo. Verifique se o painel de controlo abre no Home Assistant. Se o estado persistir, procure erros do Panel Assistant em **Definições → Sistema → Registos**.

Este estado está disponível a partir do Panel Assistant 1.1.

<a id="panel-storage-writes"></a>

## Escrita de dados no armazenamento do painel

O painel continua a funcionar. Ultimamente, tem escrito tantos dados no armazenamento que este poderá desgastar-se prematuramente. A Reparação mostra a quantidade de dados escritos por dia e o limite para este painel.

1. Instale todas as atualizações da aplicação que o Home Assistant disponibilizar para este painel. As versões mais recentes da aplicação escrevem menos dados.
2. Nas definições do Android do painel, remova as aplicações que não utiliza. Mantenha o Panel Assistant e os respetivos dados no painel.
3. Se a Reparação ainda aparecer ao fim de uma semana, abra-a, escolha **Perguntar ao programador**, mantenha **Automático** selecionado e selecione **Enviar**.

Um único dia de atividade intensa, por exemplo devido a uma atualização da aplicação, normalmente não faz surgir esta Reparação. É necessária uma média elevada ao longo de três a sete dias. A Reparação desaparece automaticamente quando a média diminui, o que pode demorar vários dias.

Para verificar mais cedo se uma alteração ajudou, consulte **Escrito no armazenamento por dia** na página do dispositivo do painel. Este valor refere-se às últimas 24 horas.

Esta Reparação está disponível a partir do Panel Assistant 1.1.

<a id="home-screen-kept"></a>

## Ecrã principal mantido

Neste painel, o Android mantém o seu próprio iniciador como ecrã principal. O Panel Assistant continua a funcionar e a configuração está concluída. Selecione **Ignorar**.

<a id="root-access-lost"></a>

## Perda de acesso root

Reinicie o painel para recuperar o acesso root. Se o painel não tiver bloqueio de ecrã, o Home Assistant pode reiniciá-lo a partir da Reparação. Caso contrário, reinicie-o manualmente e desbloqueie-o.
