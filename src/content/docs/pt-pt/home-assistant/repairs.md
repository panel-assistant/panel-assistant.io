---
title: Reparações
description: Saiba o que significa cada Reparação do Panel Assistant, por que motivo aparece e como a resolver.
---

No Home Assistant, abra **Configuração → Sistema → Correções** e selecione a mensagem do Panel Assistant. A primeira ligação abre a definição relevante ou os passos de recuperação. Selecione **Saiba mais** para consultar a explicação abaixo.

No Panel Assistant 1.1, se selecionar **Enviar** numa correção e a página continuar aberta com um erro, pode escolher **Tentar novamente**, **Enviar ao programador** ou **Relatório de suporte** nessa mesma página.

Conserve o relatório de suporte guardado enquanto investiga uma falha de instalação ou atualização. A opção **Limpar erro** (no Panel Assistant 1.0.7, <span lang="en">**Clear error**</span>) elimina o relatório sem alterar o painel.

Só depois de verificar o relatório e o painel use a opção **Tentar novamente** (na versão 1.0.7, <span lang="en">**Try again**</span>) da Reparação existente, que verifica se é seguro prosseguir. Evite iniciar uma nova instalação automática, desinstalar a aplicação ou repor o painel enquanto não souber em que estado ficou a instalação. Consulte [recuperar de uma falha de instalação](/pt-pt/manage/troubleshooting/#a-network-install-stopped-partway) e [relatórios de suporte](/pt-pt/home-assistant/support-report/).

<a id="find-your-repair"></a>

## Encontre a sua Reparação

- [Remover o Panel Assistant de &lt;painel&gt;](#remove-panel-assistant-from-panel)
- [Aplicação do painel demasiado antiga](#panel-app-too-old)
- [O painel ainda usa a aplicação antiga](#old-app-needs-090)
- [Permissões do painel](#panel-permissions)
- [Concluir a configuração](#finish-setting-up)
- [Configurar a proximidade do painel](#panel-proximity-setup)
- [Painel de controlo sem filtragem de entidades](#dashboard-unfiltered)
- [Microfone do assistente de voz em silêncio](#voice-microphone-silent)
- [Microfone do assistente de voz sem áudio](#voice-microphone-no-audio)
- [Microfone do assistente de voz sem áudio, com detalhes](#voice-microphone-no-audio-detail)
- [Palavra de ativação mantida](#wake-word-kept)
- [Palavra de ativação recusada](#wake-word-refused)
- [Entidade numérica de volume removida](#volume-number-removed)
- [É necessário reiniciar](#restart-required)
- [Utilizador do painel não corresponde](#panel-user-mismatch)
- [Sem método de atualização](#no-update-route)
- [Identidade de painéis agregada](#merged-panel-identity)
- [Falha do instalador](#installer-failure)
- [Falha do instalador: autorização recusada](#installer-failure-authorization-failed)
- [Falha do instalador: verificação prévia recusada](#installer-failure-preflight-rejected)
- [Falha do instalador: ficheiro da versão recusado](#installer-failure-artifact-rejected)
- [Falha do instalador: falha de transporte](#installer-failure-transport-failed)
- [Falha do instalador: instalação recusada](#installer-failure-install-failed)
- [Falha do instalador: falha no arranque](#installer-failure-launch-failed)
- [Falha do instalador: falha na verificação de estado](#installer-failure-health-check-failed)
- [Falha do instalador: alterações por confirmar](#installer-failure-ambiguous-mutation)
- [Falha do instalador: verificação necessária](#installer-failure-verification-required)
- [Falha do instalador: atualização](#installer-failure-update)
- [Falha do instalador: nova tentativa suspensa](#installer-failure-retry-hold)
- [Endereço do painel inacessível](#panel-address-unreachable)
- [Endereço do painel por verificar](#panel-address-unverified)
- [Identidade do painel não corresponde](#panel-identity-mismatch)
- [Ligação de dispositivo partilhada](#panel-link-shared)
- [Confirmar a identidade do painel](#panel-identity-confirmation)
- [Falha do instalador: autorização ADB](#installer-failure-adb-authorization)
- [Autorizar atualizações por ADB](#adb-update-authorization)
- [Certificado do Home Assistant](#home-assistant-certificate)
- [Pouco espaço de armazenamento no painel](#panel-storage-low)
- [Outra instância do Home Assistant](#another-home-assistant)

<a id="remove-panel-assistant-from-panel"></a>

## Remover o Panel Assistant de &lt;painel&gt;

**O que significa:** Alguém carregou em **Remover deste painel** (na versão 1.0.7, <span lang="en">**Remove from this panel**</span>) na página deste dispositivo. O botão cria um pedido pendente e deixa o painel como está.

**Porque acontece:** O Panel Assistant pede confirmação antes de começar a devolver o controlo do ecrã inicial e tentar desinstalar o ha-paneld. Quando a remoção é concluída, o painel também é eliminado do Home Assistant.

**Como resolver:** Para cancelar o pedido, escolha **Manter o Panel Assistant** (na versão 1.0.7, <span lang="en">**Keep Panel Assistant**</span>) no menu da Reparação. Para avançar, escolha **Remover o Panel Assistant** (na versão 1.0.7, <span lang="en">**Remove Panel Assistant**</span>), leia [o que acontece durante a remoção e como reinstalar](/pt-pt/manage/removal-risks/) e selecione **Enviar**. Se a Reparação pedir que autorize o Home Assistant no painel, siga as instruções e volte a confirmar a remoção quando o formulário de confirmação reaparecer.

<a id="panel-app-too-old"></a>

## Aplicação do painel demasiado antiga

**O que significa:** O Home Assistant não consegue detetar nem controlar o painel através do protocolo de ligação atual.

**Porque acontece:** A aplicação do painel não indica nenhum protocolo de ligação compatível ou o intervalo de versões do protocolo que aceita não coincide com o que esta versão do Panel Assistant disponibiliza.

**Como resolver:** Abra **Atualizações** no Home Assistant e instale uma atualização compatível da aplicação deste painel, se estiver disponível. Aguarde que volte a ligar-se. Se não houver uma atualização disponível, consulte o guia de recuperação de atualizações. Evite voltar a uma versão anterior sem verificar a compatibilidade.

<a id="old-app-needs-090"></a>

<a id="panel-still-runs-the-old-app"></a>

## O painel ainda usa a aplicação antiga

**O que significa:** Este painel ainda usa a aplicação antiga ha-paneld. O Panel Assistant atual já não o migra automaticamente.

**Porque acontece:** A migração automática a partir da aplicação antiga ha-paneld foi retirada na versão 1.0.

**Como resolver:** Use a versão atual do Panel Assistant para substituir a aplicação antiga. Isto cria um novo dispositivo no Home Assistant, com um novo histórico. Verifique as automatizações que usam as entidades antigas.

1. Na interface web da aplicação antiga, abra <span lang="en">**Install**</span> e selecione <span lang="en">**Export settings**</span>. Guarde o ficheiro antes de remover a aplicação. Por predefinição, a exportação exclui palavras-passe e tokens. Guarde as credenciais que tiver de introduzir novamente.
2. Se usou a aplicação antiga para silenciar aplicações do fabricante, selecione <span lang="en">**Restore the home screen**</span> na respetiva página <span lang="en">**Install**</span> antes de a remover. Mantenha o ADB pela rede ativo na porta **5555** para que o Panel Assistant possa instalar a nova aplicação.
3. Ligue-se ao painel com o ADB e remova apenas a aplicação antiga:

   ```sh
   adb connect PANEL_IP:5555
   adb uninstall io.github.maxlyth.hapaneld
   ```

   Substitua `PANEL_IP` pelo endereço do seu painel. Não reponha o painel.

4. Remova a entrada deste painel no Panel Assistant do Home Assistant, se existir. Com a versão atual do Panel Assistant instalada, [adicione o painel](/pt-pt/install/installing-ha-paneld/) para instalar a aplicação atual. Termine a configuração na página indicada, incluindo o nome do painel, o endereço do Home Assistant, o início de sessão e o painel de controlo. Depois volte ao Home Assistant e selecione **Enviar**.
5. Na interface web da nova aplicação, abra **Instalar**, escolha **Importar definições…** e selecione o ficheiro exportado. Reveja a lista de alterações antes de as aplicar. As definições de MQTT ficam de fora. Os valores predefinidos guardados pela aplicação antiga podem substituir os valores predefinidos da nova. Depois da importação, verifique o assistente de voz e o filtro de entidades em **Configurar**.
6. Depois de importar, abra **Configurar → Ligação ao Home Assistant** e selecione **Voltar a ligar** junto de **Iniciar sessão no navegador** para voltar a iniciar sessão. A importação pode apagar parte dos dados de início de sessão e provocar o aviso **Renderizador integrado: início de sessão no Home Assistant rejeitado** da próxima vez que o token for renovado. Confirme que o painel de controlo carrega e que o painel se liga no Home Assistant. Em seguida, reveja as definições e as automatizações.

<a id="panel-permissions"></a>

## Permissões do painel

**O que significa:** Algumas funções do painel não estão disponíveis porque o Android não concedeu as permissões necessárias. O painel de controlo continua disponível.

**Porque acontece:** Numa instalação antiga ou após uma alteração às permissões do Android, pode faltar uma permissão necessária. A permissão da câmara é necessária enquanto a câmara estiver ativa, e a do microfone enquanto a câmara ou a voz estiver ativa. Se o estado destas funções for desconhecido, o aviso mantém-se até poder ser verificado.

**Como resolver:** No painel físico, abra **Definições do Android → Aplicações → Panel Assistant**. Autorize a câmara, o microfone e as notificações onde estiverem disponíveis. Em **Acesso especial de aplicações**, permita **Modificar definições do sistema** e **Apresentar sobre outras aplicações**. Em seguida, ative o Panel Assistant em **Acessibilidade**. Se a navegação estiver definida como **Mostrar ao deslizar** ou **Sempre visível** e faltar a permissão de sobreposição, deslize para cima a partir da parte inferior do painel de controlo. Na página **Apresentar sobre outras aplicações**, conceda a permissão, volte atrás e deslize novamente. Volte à Reparação e selecione **Enviar**. O Home Assistant tem de voltar a verificar todas as permissões relevantes. Uma leitura falhada ou uma atualização da aplicação, por si só, não encerra a Reparação.

<a id="finish-setting-up"></a>

## Concluir a configuração

**O que significa:** Uma instalação ou atualização deixou por concluir o último passo da configuração. Este passo aplica as definições para o modelo do painel e define o Panel Assistant como ecrã inicial se tal tiver sido solicitado. Pode também conceder à aplicação do painel acesso de administrador do dispositivo para bloquear o ecrã.

**Porque acontece:** O Panel Assistant precisa de uma resposta atual do painel certo, com a configuração do próprio painel concluída e uma ligação que permita terminar o processo. O Panel Assistant encerra a Reparação quando as verificações de configuração forem bem-sucedidas e o painel confirmar que já não há um pedido pendente para o ecrã inicial. Se a configuração solicitar acesso de administrador do dispositivo, o Android tem de o confirmar. Se, após o envio, a Reparação apresentar **Resultado da verificação**, essa secção indica a verificação que impediu esta tentativa de avançar.

**Como resolver:** Confirme que o painel está ligado e tem ligação. Se for preciso, termine o assistente de configuração do painel e aguarde que qualquer instalação ou atualização nesse painel termine. Abra a Reparação, escolha **Concluir a configuração agora** se a opção estiver disponível e selecione **Enviar**. Se o painel pedir, autorize o Home Assistant. Se a verificação voltar a falhar, resolva o motivo indicado antes de tentar novamente.

Se a Reparação oferecer **Não voltar a perguntar**, escolha essa opção para a encerrar e deixar o painel como está. A próxima instalação ou atualização que iniciar para esse painel volta a executar esse passo. O Panel Assistant 1.0.4 apresenta logo **Enviar** e mostra um erro genérico se o painel ainda não estiver pronto.

<a id="panel-proximity-setup"></a>

## Configurar a proximidade do painel

**O que significa:** O painel só pode ser ativado com um aceno depois de o sensor de proximidade ser configurado. A proximidade é opcional. Tocar no ecrã ativa sempre o painel, e só a opção **Ativar por aceno** precisa do sensor.

**Porque acontece:** A ativação por aceno está ativa e o painel indica que não tem uma calibração guardada para o sensor de proximidade. A calibração mede as condições da instalação e precisa de alguém em frente ao painel.

**Como resolver:** Para usar **Ativar por aceno**, abra a página **Configurar** do painel, em **Presença e ativação do ecrã**, e escolha **Configurar a proximidade no painel**. Siga as instruções no painel, o que demora cerca de um minuto. No próprio painel, também pode iniciar a partir da opção **Abrir configuração da proximidade** do painel de controlo. A Reparação encerra-se quando o painel comunica que guardou a calibração. Se não quiser ativar o painel com um aceno ou se a configuração não puder ser concluída, desligue **Ativar por aceno** ou selecione **Ignorar** na Reparação.

<a id="dashboard-unfiltered"></a>

## Painel de controlo sem filtragem de entidades

**O que significa:** O painel de controlo está a receber todas as entidades do Home Assistant em vez de só receber as que utiliza.

**Porque acontece:** Enquanto o painel identifica as entidades que o painel de controlo usa, aparece um ecrã a indicar o que está em falta. Se a espera ultrapassar 90 segundos, o painel abre o painel de controlo sem filtragem para que continue disponível. Um breve período sem filtragem só gera um aviso no registo do Home Assistant. A Reparação aparece se o painel de controlo continuar sem filtragem passados 30 minutos. Entre as causas habituais estão uma análise à qual o Home Assistant não respondeu, um início de sessão recusado pelo Home Assistant, regras do painel de controlo que precisam de uma decisão sua e um motor do navegador demasiado antigo para filtrar. O painel continua a tentar em segundo plano.

**Como resolver:** Abra este painel na barra lateral do Panel Assistant e depois abra **Entidades** para ver o que está em falta. Nessa página, responda a pedidos de decisão sobre as regras assinaladas. Se o Home Assistant tiver recusado o início de sessão, volte a iniciar sessão em **Configurar**. Se houver um motor de navegador mais recente disponível no Panel Assistant para este painel, instale-o. O painel volta por si só a apresentar o painel de controlo com filtragem e a Reparação encerra-se.

<a id="voice-microphone-silent"></a>

## Microfone do assistente de voz em silêncio

**O que significa:** O painel não está à escuta de uma palavra de ativação porque o teste de captação do microfone só gravou silêncio.

**Porque acontece:** O teste encontrou apenas silêncio ou um nível de ruído de fundo constante.

**Como resolver:** Abra este painel na barra lateral do Panel Assistant e depois **Configurar → Assistente de voz**. Desative e volte a ativar o assistente para repetir o teste. Se o teste continuar a falhar, altere **Fonte de áudio** no cartão do assistente de voz. A ligação direta abre a definição avançada. Quando o teste é bem-sucedido, a Reparação encerra-se. Desativar o assistente de voz também encerra a Reparação, porque o painel deixa de precisar de ficar à escuta.

<a id="voice-microphone-no-audio"></a>

## Microfone do assistente de voz sem áudio

**O que significa:** O painel não está à escuta de uma palavra de ativação porque o teste de captação do microfone não recebeu áudio.

**Porque acontece:** A captação do Android não forneceu áudio e não indicou um erro mais específico.

**Como resolver:** Abra este painel na barra lateral do Panel Assistant e depois **Configurar → Assistente de voz**. Desative e volte a ativar o assistente para repetir o teste. Se o teste continuar a falhar, altere **Fonte de áudio** no cartão do assistente de voz. A ligação direta abre a definição avançada. Quando o teste é bem-sucedido, a Reparação encerra-se. Desativar o assistente de voz também encerra a Reparação, porque o painel deixa de precisar de ficar à escuta.

<a id="voice-microphone-no-audio-detail"></a>

## Microfone do assistente de voz sem áudio, com detalhes

**O que significa:** O painel não está à escuta de uma palavra de ativação porque o teste de captação do microfone não recebeu áudio.

**Porque acontece:** A captação do Android não devolveu áudio. Os detalhes comunicados pelo painel explicam o erro de captação.

**Como resolver:** Abra este painel na barra lateral do Panel Assistant e depois **Configurar → Assistente de voz**. Desative e volte a ativar o assistente para repetir o teste. Se o teste continuar a falhar, altere **Fonte de áudio** no cartão do assistente de voz. A ligação direta abre a definição avançada. Quando o teste é bem-sucedido, a Reparação encerra-se. Desativar o assistente de voz também encerra a Reparação, porque o painel deixa de precisar de ficar à escuta.

<a id="wake-word-kept"></a>

## Palavra de ativação mantida

**O que significa:** Este painel manteve o seu próprio modelo com o identificador da palavra de ativação partilhada e continua a usar esse modelo local.

**Porque acontece:** O resumo SHA-256 do modelo instalado difere do resumo do modelo partilhado e o modelo instalado não é uma cópia partilhada anterior. O Panel Assistant preserva os modelos importados de forma independente.

**Como resolver:** Abra este painel no Panel Assistant e aceda a **Configurar → Palavras de ativação**. Se quiser usar o modelo partilhado neste painel, importe o respetivo manifesto .json e o modelo .tflite. Se quiser manter o modelo atual, deixe-o como está. A partilha automática nunca o substitui. A importação pela barra lateral também torna o modelo importado na cópia partilhada. A partilha não ativa as palavras de ativação.

Importar pela barra lateral substitui a cópia partilhada e pode atualizar outros painéis. Consulte [Palavras de ativação personalizadas](/pt-pt/manage/custom-wake-words/).

<a id="wake-word-refused"></a>

## Palavra de ativação recusada

**O que significa:** A palavra de ativação partilhada não foi instalada neste painel. As outras palavras de ativação já instaladas continuam disponíveis.

**Porque acontece:** O painel recusou o modelo importado e indicou o motivo. O modelo pode ter um manifesto inválido, exceder os limites, falhar a verificação do motor de deteção da palavra de ativação ou não ter sido gravado. Um modelo que funciona num painel pode ser recusado noutro.

**Como resolver:** Abra este painel no Panel Assistant e aceda a **Configurar → Palavras de ativação**. Use o motivo indicado para corrigir ou voltar a treinar o modelo microWakeWord. Depois importe o manifesto .json e o ficheiro .tflite correspondentes. A importação apresenta a resposta do painel e, em caso de recusa, mantém o último modelo válido. A partilha não ativa a palavra de ativação. Se quiser que o painel fique à sua escuta, selecione-a. Comandos antigos da aplicação que não sejam compatíveis e tempos de espera de ligação excedidos geram avisos em vez desta Reparação.

Importar pela barra lateral substitui a cópia partilhada e pode atualizar outros painéis. Consulte [Palavras de ativação personalizadas](/pt-pt/manage/custom-wake-words/).

<a id="volume-number-removed"></a>

## Entidade numérica de volume removida

**O que significa:** Algumas automatizações ou scripts ainda fazem referência à entidade numérica de volume removida de um painel que agora tem um leitor multimédia. Essas ações precisam de ser atualizadas.

**Porque acontece:** O volume passou a ser controlado pelo leitor multimédia do painel. Depois de o Home Assistant arrancar, o Panel Assistant remove apenas a antiga entidade numérica de volume desse painel e indica as automatizações e os scripts que ainda lhe fazem referência.

**Como resolver:** Abra **Automatizações** ou **Scripts** e localize os itens indicados na Reparação. Substitua as ações number.set_value que apontavam para a entidade removida por ações media_player.volume_set que apontem para o leitor multimédia do painel. Defina volume_level entre 0 e 1, por exemplo 0.5 para 50%. Atualize as restantes referências consoante a sua finalidade. Guarde as alterações, confirme que a automatização ou o script funciona e ignore a Reparação. O Panel Assistant não faz estas alterações automaticamente.

<a id="restart-required"></a>

## É necessário reiniciar

**O que significa:** O Home Assistant ainda está a executar a versão anterior do Panel Assistant.

**Porque acontece:** A versão ou compilação da integração instalada é diferente do código já carregado no Home Assistant.

**Como resolver:** Abra a Reparação e verifique a versão instalada e a versão em execução. Quando estiver pronto para reiniciar o Home Assistant e carregar a versão instalada, selecione **Enviar**.

<a id="panel-user-mismatch"></a>

## Utilizador do painel não corresponde

**O que significa:** Um pedido de associação de conta ao painel aguarda a sua confirmação.

**Porque acontece:** Um utilizador com sessão iniciada no Home Assistant pediu para se ligar como este painel. Tanto a primeira associação como a mudança da conta guardada precisam da sua aprovação.

**Como resolver:** Abra a Reparação e compare o painel e o utilizador indicados com a conta que escolheu configurar. Se reconhecer o pedido, selecione **Enviar**. Se o painel já tiver outra conta, a confirmação da alteração faz com que o painel deixe de aceitar a conta anterior. Se não estava à espera do pedido, feche a janela e ignore a Reparação. Qualquer utilizador com sessão iniciada pode pedir uma ligação como painel.

<a id="no-update-route"></a>

## Sem método de atualização

**O que significa:** O Panel Assistant não consegue instalar atualizações da aplicação. O painel mantém a versão atual da aplicação e as restantes funções continuam disponíveis.

**Porque acontece:** O painel deixou de disponibilizar uma via de atualização utilizável, o que pode acontecer após alterações do firmware ou uma reposição.

**Como resolver:** Siga o [guia para um painel que não pode ser atualizado](/pt-pt/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). A recuperação depende do modelo e do firmware. Recupere a depuração ou volte a ligar por USB apenas quando indicado no guia. A Reparação encerra-se quando o Home Assistant volta a ter um método de atualização funcional.

<a id="merged-panel-identity"></a>

## Identidade de painéis agregada

**O que significa:** Várias entradas reclamam a mesma identidade, pelo que não é seguro atribuí-la nativamente a uma delas.

**Porque acontece:** Identificadores clonados ou partilhados por versões antigas tornam a sessão ambígua. A integração recusa-se a escolher um painel.

**Como resolver:** Atualize a aplicação em todos os painéis físicos afetados para que cada um comunique a sua própria identidade. Depois, elimine o dispositivo agregado no Home Assistant e deixe os painéis registarem-se novamente. Reveja as entidades que uma versão anterior possa ter desativado. Essas entidades não são reativadas automaticamente.

<a id="installer-failure"></a>

## Falha do instalador

**O que significa:** A instalação ou atualização não foi concluída.

**Porque acontece:** A falha não corresponde a um motivo de Reparação mais específico.

**Como resolver:** Abra o **Relatório de suporte** para perceber o que aconteceu. Resolva a causa indicada e selecione **Tentar novamente**.

<a id="installer-failure-authorization-failed"></a>

## Falha do instalador: autorização recusada

**O que significa:** O instalador não conseguiu ligar-se ao Android no painel.

**Porque acontece:** O painel não aceitou a ligação ADB do Home Assistant.

**Como resolver:** Verifique a depuração e o pedido de autorização no painel de acordo com o guia **Preparar um painel**. Depois selecione **Tentar novamente** na Reparação.

<a id="installer-failure-preflight-rejected"></a>

## Falha do instalador: verificação prévia recusada

**O que significa:** A aplicação pedida não foi instalada.

**Porque acontece:** As verificações do instalador rejeitaram o painel antes da instalação.

**Como resolver:** Abra o **Relatório de suporte** e corrija o problema indicado pela verificação. Se o painel e a versão selecionada ainda corresponderem aos pretendidos, selecione **Tentar novamente**.

<a id="installer-failure-artifact-rejected"></a>

## Falha do instalador: ficheiro da versão recusado

**O que significa:** A aplicação pedida não foi instalada.

**Porque acontece:** Não foi possível autenticar a versão ou falharam as verificações do armazenamento temporário local, por exemplo porque o caminho de preparação não era seguro ou estava ocupado.

**Como resolver:** Abra o **Relatório de suporte** para identificar a versão recusada ou a verificação de preparação que falhou. Depois de resolver a causa, volte a tentar a partir da Reparação.

<a id="installer-failure-transport-failed"></a>

## Falha do instalador: falha de transporte

**O que significa:** O Home Assistant não conseguiu concluir a transferência ou a instalação da aplicação.

**Porque acontece:** Houve uma falha numa operação de transporte. Pode ter falhado a ligação ou ter sido recusada uma operação de transferência ou instalação.

**Como resolver:** Restabeleça a ligação do painel. Em seguida, selecione **Tentar novamente** na Reparação para que o Panel Assistant verifique o estado atual do painel antes de prosseguir.

<a id="installer-failure-install-failed"></a>

## Falha do instalador: instalação recusada

**O que significa:** O Android recusou a instalação pedida.

**Porque acontece:** Falhou a instalação do pacote no painel. O resultado consta do **Relatório de suporte**.

**Como resolver:** Leia o **Relatório de suporte** e resolva o erro do Android apresentado. Depois selecione **Tentar novamente** na Reparação.

<a id="installer-failure-launch-failed"></a>

## Falha do instalador: falha no arranque

**O que significa:** A aplicação ficou instalada, mas não arrancou.

**Porque acontece:** O instalador não conseguiu abrir o Panel Assistant após a instalação.

**Como resolver:** Abra o Panel Assistant na lista de aplicações do painel. Depois selecione **Tentar novamente** na Reparação para verificar e concluir a tentativa. Se a aplicação não abrir, consulte o **Relatório de suporte** para pedir ajuda.

<a id="installer-failure-health-check-failed"></a>

## Falha do instalador: falha na verificação de estado

**O que significa:** A aplicação arrancou, mas o seu funcionamento ainda não foi confirmado.

**Porque acontece:** O instalador não recebeu a resposta necessária para confirmar o funcionamento da aplicação.

**Como resolver:** Verifique a aplicação no painel e selecione **Tentar novamente** na Reparação para verificar o estado. Se continuar sem funcionar corretamente, consulte o **Relatório de suporte** para pedir ajuda.

<a id="installer-failure-ambiguous-mutation"></a>

## Falha do instalador: alterações por confirmar

**O que significa:** O Panel Assistant não consegue determinar se a tentativa falhada alterou o painel.

**Porque acontece:** O resultado da instalação não confirmou o estado final do pacote no painel.

**Como resolver:** Verifique o que está no painel físico e abra o **Relatório de suporte** da Reparação. Use a opção protegida **Tentar novamente** só depois de verificar o estado indicado. Não desinstale a aplicação, não apague os seus dados nem reponha o painel para fazer desaparecer a mensagem.

<a id="installer-failure-verification-required"></a>

## Falha do instalador: verificação necessária

**O que significa:** Uma nova instalação fica suspensa até ser possível verificar o painel.

**Porque acontece:** É necessário verificar a tentativa anterior antes de avançar com outra instalação.

**Como resolver:** Verifique o painel e o respetivo **Relatório de suporte**. Selecione então **Tentar novamente** na Reparação para voltar a verificar o estado atual. Não desinstale a aplicação, não apague os seus dados nem reponha o painel para fazer desaparecer a mensagem.

<a id="installer-failure-update"></a>

## Falha do instalador: atualização

**O que significa:** O Home Assistant não conseguiu confirmar que a atualização foi concluída. A aplicação do painel pode já estar instalada, mesmo que a atualização do motor do navegador ainda não tenha terminado.

**Porque acontece:** A atualização da aplicação ou do motor do navegador falhou ou não pôde ser verificada. A Reparação guarda o relatório da tentativa completa.

**Como resolver:** Leia o **Relatório de suporte**, restabeleça a ligação ou cumpra o requisito de instalação indicado e selecione **Tentar novamente**. Se só faltar atualizar o motor do navegador e o Panel Assistant confirmar que a aplicação está na versão pretendida, retoma essa etapa sem reinstalar a aplicação. Se a opção **Permitir atualizações** (na versão 1.0.7, <span lang="en">**Allow updates**</span>) estiver disponível, use-a para autorizar primeiro o Home Assistant no painel. Consulte o [guia do WebView](/pt-pt/hardware/guides/update-the-webview/) se não conseguir atualizar o motor do navegador.

<a id="installer-failure-retry-hold"></a>

## Falha do instalador: nova tentativa suspensa

**O que significa:** A nova tentativa está em pausa e ainda não recebeu autorização para continuar.

**Porque acontece:** Uma verificação de segurança ou um erro inesperado ao tentar novamente interrompeu a tentativa. O relatório guardado regista o que foi observado. A suspensão não dá autorização para reinstalar.

**Como resolver:** Leia o erro da nova tentativa e o **Relatório de suporte**. Confirme que o painel e a versão pretendida continuam a corresponder aos selecionados e escolha **Tentar novamente** depois de resolver a causa. Limpar o erro elimina apenas a Reparação e o relatório guardado.

<a id="panel-address-unreachable"></a>

## Endereço do painel inacessível

**O que significa:** Os controlos continuam disponíveis através da ligação ativa, mas as operações HTTP não têm um endereço acessível e verificado.

**Porque acontece:** O endereço guardado deixou de responder. A recuperação automática não encontrou um endereço alternativo utilizável ou não o conseguiu verificar.

**Como resolver:** Restabeleça o acesso ao painel pela rede ou por HTTP, ou adicione o mesmo painel no seu endereço atual. Não contorne a verificação de identidade.

<a id="panel-address-unverified"></a>

## Endereço do painel por verificar

**O que significa:** Os controlos continuam disponíveis através da ligação ativa, mas as operações HTTP não têm um endereço acessível e verificado.

**Porque acontece:** O endereço guardado deixou de responder. A recuperação automática não encontrou um endereço alternativo utilizável ou não o conseguiu verificar.

**Como resolver:** Restabeleça o acesso ao painel pela rede ou por HTTP, ou adicione o mesmo painel no seu endereço atual. Não contorne a verificação de identidade.

<a id="panel-identity-mismatch"></a>

## Identidade do painel não corresponde

**O que significa:** Um endereço com uma identidade diferente não é aceite para consultar o estado do painel ou usar os controlos.

**Porque acontece:** Um endereço passou a responder como outra instalação ou não foi possível conciliar com segurança os dados de identidade guardados.

**Como resolver:** Verifique o painel físico e o endereço. Se o painel conhecido tiver mudado de endereço, volte a adicioná-lo. Nunca confirme uma identidade diferente só por usar o endereço antigo.

<a id="panel-link-shared"></a>

## Ligação de dispositivo partilhada

**O que significa:** Não é possível associar com segurança um painel reinstalado a uma configuração existente.

**Porque acontece:** Várias entradas guardaram a mesma ligação de dispositivo de uma versão anterior. O problema não é o acesso ao endereço.

**Como resolver:** Mantenha os outros painéis que estão em uso. Remova apenas as entradas que já não usa ou adicione o painel reinstalado em separado.

<a id="panel-identity-confirmation"></a>

## Confirmar a identidade do painel

**O que significa:** As configurações existentes aguardam a sua confirmação depois de os painéis comunicarem novas identidades de dispositivo.

**Porque acontece:** O Panel Assistant não conseguiu confirmar automaticamente que cada nova identidade corresponde à sua configuração anterior.

**Como resolver:** Verifique cada nome e endereço na lista. Selecione **Enviar** só se todos os painéis indicados corresponderem às respetivas configurações existentes. Abrir a janela não altera nada.

<a id="installer-failure-adb-authorization"></a>

## Falha do instalador: autorização ADB

**O que significa:** A atualização que falhou não pode continuar sem o painel autorizar o Home Assistant.

**Porque acontece:** Ainda é necessária autorização de confiança por ADB. O relatório da atualização que falhou permanece disponível.

**Como resolver:** Escolha **Permitir atualizações** na Reparação, selecione **Enviar** e, no painel indicado, marque **Permitir sempre a partir deste computador** e toque em **Permitir**. Volte à Reparação e use **Tentar novamente** para a atualização que falhou.

<a id="adb-update-authorization"></a>

## Autorizar atualizações por ADB

**O que significa:** O Home Assistant não pode usar ADB para atualizar este painel até obter autorização do painel.

**Porque acontece:** O método de atualização exige que autorize explicitamente a ligação no painel.

**Como resolver:** Abra a Reparação e selecione **Enviar**. No painel indicado, marque **Permitir sempre a partir deste computador** e toque em **Permitir**. O Android pode chamar «computador» ao Home Assistant. O processo continua após a autorização.

<a id="home-assistant-certificate"></a>

## Certificado do Home Assistant

> A recuperação do certificado e o HTTPS local estão disponíveis a partir do Panel Assistant 1.1. As instruções abaixo exigem uma aplicação do painel e uma integração do Home Assistant que suportem ambas as funções.

**O que significa:** O painel tem sessão iniciada, mas não consegue verificar o certificado do seu endereço do Home Assistant. O painel de controlo e os controlos do Home Assistant podem ficar indisponíveis até o painel voltar a ligar-se.

**Como funciona a recuperação:** Quando o próprio Home Assistant serve HTTPS, o Panel Assistant pode enviar o certificado do servidor através de uma ligação Android Debug Bridge (ADB) já autorizada. Um painel que suporte ADB pela rede gerido pode voltar a abrir essa ligação após cinco minutos sem ligação ao Panel Assistant, se o erro do certificado persistir. Fecha novamente o ADB pela rede gerido quando volta a ligar-se.

**Como resolver:** Se a Reparação indicar que a recuperação está em curso, dê tempo ao painel para voltar a ligar-se. Caso contrário, abra a página **Registos** do painel para verificar a falha de ligação. Confirme que o URL no painel aponta para o seu Home Assistant e que o certificado é válido e abrange esse endereço. Se o certificado for apresentado por um proxy inverso, configure-o com um certificado em que o painel já confie, ou use um endereço do Home Assistant com um certificado de confiança. A Reparação encerra-se quando o painel volta a ligar-se.

<a id="local-https-for-new-panels"></a>

### HTTPS local para painéis novos

Se o Home Assistant servir HTTP sem encriptação, pode optar por um endereço HTTPS separado para os painéis. Adicione as linhas abaixo ao ficheiro `configuration.yaml` do Home Assistant. Se já existir um bloco `panel_assistant`, acrescente-lhe a definição. Depois, reinicie o Home Assistant.

```yaml
panel_assistant:
  local_https: true
```

O Panel Assistant usa a porta TCP 8124 no endereço privado do Home Assistant que detetou. O Home Assistant mantém a porta HTTP atual. Os clientes e os painéis já configurados mantêm os respetivos URL. Um painel novo compatível pode receber o endereço HTTPS e o certificado durante a configuração. Termine o início de sessão no painel para que possa usar o certificado recebido.

<a id="panel-storage-low"></a>

## Pouco espaço de armazenamento no painel

**O que significa:** O painel continua a funcionar, mas pode não ter espaço para a próxima atualização da aplicação. A partir da versão 1.1.0-rc2, o Panel Assistant só envia atualizações que caibam no painel. As atualizações automáticas aguardam até haver espaço suficiente.

**Porque acontece:** A instalação requer espaço para várias cópias da aplicação em simultâneo. O Android também reserva parte do armazenamento. No Android 11, as versões anteriores podiam deixar uma cópia antiga após cada atualização até o painel ser reiniciado. A versão 1.1.0-rc2 evita este problema, mas a sua instalação pode deixar uma última cópia.

**Como resolver:** Reinicie o painel e desbloqueie-o se lhe for pedido. Se a Reparação ainda aparecer dez minutos depois, remova as aplicações que não utiliza nas definições do Android do painel. Mantenha o Panel Assistant e os respetivos dados. Limpar os dados da aplicação apaga as definições e o emparelhamento. A Reparação desaparece automaticamente quando há espaço suficiente.

<a id="another-home-assistant"></a>

## Outra instância do Home Assistant

**O que significa:** Adicionar o painel neste Home Assistant não muda o servidor nem a conta guardados no painel.

**Porque acontece:** O endereço do Home Assistant guardado no painel identifica outro servidor.

**Como resolver:** Se quiser ligar este painel a este servidor, siga a ligação da Reparação para **Configurar**, introduza o endereço deste Home Assistant e guarde. Volte a ligar e inicie sessão com a conta que pretende usar no painel. Se o painel pertencer ao outro servidor, mantenha as definições e ignore a Reparação. Se a barra lateral não conseguir contactar o painel, abra **Configurar** diretamente na rede do painel.

<a id="entity-filter-not-converged"></a>

## Filtro de entidades não aplicado

> A filtragem de entidades gerida pelo servidor está disponível a partir do Panel Assistant 1.1.

Há pelo menos 30 minutos que o painel recusa ou não consegue aplicar a mesma atualização do filtro de entidades. O painel de controlo continua a usar o conjunto de entidades anterior.

Abra **Entidades** a partir da Reparação para rever o filtro e o estado da ligação do painel. Siga as instruções apresentadas. O aviso desaparece quando o painel aceita a atualização ou comunica que o conjunto correspondente já está aplicado ou aguarda aplicação.

<a id="entity-filter-analysis-unavailable"></a>

## Análise do painel de controlo indisponível

> A filtragem de entidades gerida pelo servidor está disponível a partir do Panel Assistant 1.1.

Este é um estado da análise do painel de controlo. O Panel Assistant pode mostrá-lo quando não consegue ler ou analisar um painel de controlo. Confirme que o painel de controlo abre no Home Assistant. Se o estado persistir, procure erros do Panel Assistant em **Configuração → Sistema → Logs**.
