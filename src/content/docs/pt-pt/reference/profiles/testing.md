---
title: Testar perfis e resolver problemas
description: Como testar um perfil de painel em hardware real, o que registar e como recuperar se o perfil funcionar mal.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Teste o perfil por etapas, num painel que possa ver e tocar. A validação apenas confirma que é seguro ler o ficheiro, não que este descreva corretamente o seu painel.

<a id="before-activation"></a>

## Antes da ativação

Durante os testes de perfis, não reinicie um painel remoto, não desinstale a aplicação nem grave firmware no painel. Após um reinício, um painel bloqueado por PIN pode não iniciar o ha-paneld até alguém o desbloquear.

1. Abra os controlos de perfil da sua versão:
   - **Aplicação do painel 1.0:** a página **Perfil** do painel.
   - **Panel Assistant 1.1 com a aplicação do painel 1.1:** **Todos os painéis** → **Perfis**. Escolha o painel em **Ferramentas do painel** e abra **Recuperação**.
2. Confirme que o perfil atual funciona e verifique a que perfil pode regressar.
3. Guarde cópias exatas do YAML da revisão ativa e da nova revisão.
4. Confirme que consegue abrir a [página local do painel](/pt-pt/home-assistant/connect-a-panel/#open-the-status-page) e que está configurado um painel de controlo normal.

<a id="staged-test-sequence"></a>

## Sequência de testes por etapas

<a id="stage-1-identity-and-matching-only"></a>

### Etapa 1: só identidade e correspondência

1. Comece pelos metadados, requisitos e [regras de correspondência exata](/pt-pt/reference/profiles/format/#match-rules). Deixe o hardware opcional de fora.
2. Verifique o YAML sem o ativar.
   - **1.0:** importe-o e valide-o.
   - **1.1:** escolha o painel em **Verificar em** e selecione **Verificar**.
3. Confirme que o seu painel corresponde e que os painéis semelhantes não correspondem, sobretudo os que partilham um modelo de referência Rockchip. Atribua uma prioridade de ramo mais baixa a qualquer grupo abrangente de regras alternativas e teste se a regra exata de outro produto prevalece sobre esse grupo.
4. Guarde o perfil e comece a usá-lo.
   - **1.0:** guarde uma revisão local inativa e depois ative-a.
   - **1.1:** guarde um perfil independente e depois atribua-o ao painel de teste. Guardar alterações a um perfil partilhado pode atualizar todos os painéis que o seguem.
5. Confirme que a revisão pretendida está em execução e que as funções básicas continuam a funcionar.
6. Comprove que consegue regressar ao perfil anterior.
   - **1.0:** use **Reverter**.
   - **1.1:** localize o painel em **Os seus painéis** e escolha o perfil anterior ou **Automático**.

Na versão 1.1, a opção **Reverter para o último perfil funcional** está indisponível enquanto o painel ou o tipo de painel tiver um perfil atribuído. Nesse caso, siga o passo 6.

<a id="stage-2-standard-android-capabilities"></a>

### Etapa 2: capacidades padrão do Android

Adicione dados do ecrã e dos sensores e funcionalidades normais do Android. Verifique o brilho, o áudio, a navegação, o painel de controlo, os sensores de luz e proximidade e o relatório de capacidades.

<a id="stage-3-passive-candidates-and-read-only-evidence"></a>

### Etapa 3: candidatos passivos e resultados de verificações só de leitura

Adicione caminhos candidatos ou variantes de firmware sustentados por diagnósticos passivos. Compare os resultados declarados com os obtidos em funcionamento. Um nome encontrado no firmware não é prova suficiente. O painel tem de o expor e permitir a sua utilização.

<a id="stage-4-one-user-visible-hardware-control-at-a-time"></a>

### Etapa 4: um controlo de hardware visível para o utilizador de cada vez

Teste um LED, botão, relé ou controlo do ecrã por revisão. Mantenha uma via de recuperação que não dependa do novo controlo.

- **Desligar o ecrã:** confirme primeiro que um toque ou um botão físico desperta o painel. Não basta conseguir despertá-lo a partir do Home Assistant ou por proximidade.
- **Botões e outras entradas:** confirme o nó de eventos, o tipo, o código e o comportamento ao premir e soltar. Verifique se a captura exclusiva da entrada bloqueia uma ação essencial do Android. Nunca capture em exclusivo uma entrada de alimentação ou navegação apenas com base no número do evento.
- **Relés e hardware ligado à rede elétrica:** permaneça junto do painel e use uma carga de teste eletricamente segura. Verifique tanto o estado desligado como o ligado. Nunca deduza a existência de um relé apenas pela presença de nós sysfs.

<a id="stage-5-authority-dependent-behaviour"></a>

### Etapa 5: comportamento dependente de permissões

Só teste uma via de acesso por root ou pelo auxiliar quando tudo o que foi descrito acima funcionar. Verifique se a via está disponível. Depois, teste a ausência do auxiliar, a recusa de `su`, um nó inacessível e uma leitura de retorno malformada. Em cada caso, a falha deve ocorrer em segurança.

<a id="stage-6-restart-upgrade-and-recovery"></a>

### Etapa 6: reinício, atualização e recuperação

1. Reinicie o ha-paneld mudando para o perfil anterior e voltando ao atual. Só reinicie o painel se estiver junto dele e for seguro fazê-lo.
2. Confirme que a revisão selecionada volta a ficar ativa, que a perda de permissões é comunicada e que a página local do painel continua acessível se a sondagem de um controlador falhar.
3. Confirme que as alterações às capacidades acrescentam novas entidades ao Home Assistant e removem as antigas.

<a id="what-to-record"></a>

## O que registar

Os diagnósticos em `http://<panel-ip>:8888/diag` indicam a identidade, as versões e as capacidades do painel.

- fabricante e modelo do painel e cadeia de caracteres exata da versão do produto Android;
- identificador, versão, revisão e hash do conteúdo do perfil;
- versão do ha-paneld;
- versão do Android e ABI;
- via de acesso realmente disponível: Android padrão, auxiliar, `su` do fabricante ou alternativa declarada;
- dados de diagnóstico que sustentam a escolha do controlador;
- resultado físico observado e resultado da recuperação;
- versões de firmware testadas e versões importantes por testar;
- capacidades ausentes, recusadas ou degradadas.

Não publique endereços ou identificadores de painéis, dados Wi-Fi nem credenciais MQTT. Omita os URL e os tokens do Home Assistant, o conteúdo do painel de controlo e os dados privados das aplicações.

<a id="troubleshooting"></a>

## Resolução de problemas

<a id="the-panel-is-dark-or-unresponsive"></a>

### O ecrã está apagado ou o painel não responde

Interrompa os testes. Noutro dispositivo, regresse ao último perfil funcional conhecido seguindo o passo 6 da [Etapa 1](#stage-1-identity-and-matching-only). Se não conseguir ou se o ecrã continuar apagado, siga as instruções de [Recuperar um painel bloqueado](/pt-pt/hardware/guides/rescue-a-stuck-panel/) para repor o brilho ou a retroiluminação.

Não mantenha um perfil que possa deixar o ecrã apagado sem forma de despertar o painel localmente.

<a id="the-yaml-will-not-import"></a>

### Não é possível importar o YAML

Vá até ao campo, à linha e à coluna indicados na mensagem de erro, seguindo o caminho apresentado. Procure chaves duplicadas, indentação incorreta, campos desconhecidos, tipos de valor errados, controladores ou opções não suportados ou um esquema mais recente. Compare os campos com a [referência do formato](/pt-pt/reference/profiles/format/).

<a id="validation-says-the-profile-needs-a-newer-core-or-missing-driver"></a>

### A validação indica que o perfil precisa de um núcleo mais recente ou de um controlador em falta

Atualize o ha-paneld para uma versão compatível ou remova o que for desnecessário para o perfil. Instalar um auxiliar ou conceder acesso root não acrescenta um controlador em falta.

<a id="the-profile-does-not-match"></a>

### O perfil não corresponde

Compare em detalhe a [impressão digital do rascunho](/pt-pt/reference/profiles/#starting-from-generic) com a regra, incluindo a pontuação usada pelo fabricante e o formato da versão do produto. Corrija a regra específica em vez de acrescentar um alias abrangente para o chip. Se houver um empate entre dois perfis incluídos, o painel usa Generic. Corrija a ordem das regras para que as exatas precedam as alternativas.

O painel nunca escolhe um perfil local ou da comunidade pela prioridade de correspondência. Num painel autónomo, ative o perfil manualmente. Um painel gerido segue o perfil que lhe foi atribuído ou a predefinição partilhada que lhe é aplicável.

<a id="the-profile-validates-but-a-capability-is-unavailable"></a>

### O perfil é válido, mas uma capacidade está indisponível

Verifique o cartão **Capacidades** na [página de estado](/pt-pt/home-assistant/connect-a-panel/#open-the-status-page). O nó pode estar em falta no firmware, o sistema de segurança do Android (SELinux) pode negar o acesso à aplicação ou uma via de acesso privilegiado pode estar indisponível. O seu modelo pode não incluir esse hardware.

<a id="activation-returns-pending-and-the-page-disconnects"></a>

### A ativação fica pendente e a página perde a ligação

É normal perder a ligação por breves instantes enquanto a aplicação reinicia. Volte a ligar-se e verifique se o novo perfil está ativo, ficou pendente ou foi revertido automaticamente. Na versão 1.1, verifique qual é a versão indicada como estando em execução. Guardar uma atribuição, por si só, não confirma a ativação.

<a id="the-candidate-auto-rolled-back"></a>

### O perfil candidato foi revertido automaticamente

1. Mantenha ativa a última revisão funcional conhecida. Na versão 1.1, verifique se uma atribuição ou predefinição partilhada pode sobrepor-se à recuperação ou impedi-la.
2. Exporte ou guarde o perfil que falhou e leia os diagnósticos de ativação. Não volte a ativar repetidamente o mesmo ficheiro.
3. Limite a alteração a uma só capacidade, confirme os respetivos requisitos e permissões e teste-a como uma nova revisão.

<a id="a-save-preview-or-activation-is-stale"></a>

### A pré-visualização ao guardar ou a ativação está desatualizada

- **1.0, ao guardar:** volte a validar o YAML sem alterações e tente novamente **Guardar revisão**.
- **1.0, ao ativar:** atualize o catálogo, compare de novo e ative a revisão exata que inspecionou.
- **1.1:** se outra pessoa alterou o perfil partilhado, recarregue-o e compare de novo. Para manter o seu próprio rascunho, use **Editar uma cópia**.

<a id="the-local-profile-catalogue-is-full"></a>

### O catálogo local de perfis está cheio

Na versão 1.0, exporte as revisões de que ainda precisa e elimine as revisões locais inativas antigas na página **Perfil**. Não é possível eliminar as revisões ativas, pendentes ou identificadas como as últimas funcionais conhecidas.

A aplicação do painel 1.1 remove as revisões importadas mais antigas de um perfil assim que estiver em execução uma revisão mais recente proveniente do Panel Assistant. Mantém as revisões necessárias para a recuperação. **Eliminar esta versão…** remove apenas a cópia do Home Assistant.

<a id="home-assistant-still-shows-a-removed-entity"></a>

### O Home Assistant ainda mostra uma entidade removida

Aguarde que o painel volte a ligar-se antes de eliminar entidades manualmente.
