---
title: Testar perfis e resolver problemas
description: Uma sequência de etapas para comprovar um perfil em hardware real, a evidência a registar e como recuperar quando um candidato funciona mal.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

Um ficheiro YAML válido ainda não é um perfil de hardware verificado. A validação confirma que o ha-paneld pode interpretar a estrutura em segurança. Os testes por etapas determinam se os dados e os controladores selecionados descrevem o painel físico.

<a id="before-activation"></a>

## Antes da ativação

Tenha alguém fisicamente em condições de ver e tocar no painel sempre que o candidato afete a alimentação do ecrã, a captura de entrada, LED, relés, lançadores, pacotes ou hardware privilegiado. Não reinicie, desinstale nem reinstale o firmware de um painel remoto como parte do teste de perfis. Não reinicie um painel remoto bloqueado por PIN. A encriptação de ficheiros do Android pode impedir que o ha-paneld arranque antes do desbloqueio.

Confirme que a revisão ativa funciona e verifique o destino de recuperação antes de preparar uma alteração. Na versão publicada 1.0 da aplicação, use a página autónoma <span lang="en">**Profile**</span>. No Panel Assistant 1.1, com a aplicação do painel 1.1, abra **Todos os painéis** → **Perfis**, escolha o painel em **Ferramentas do painel** e abra **Recuperação**. Exporte ou guarde o YAML exato da revisão ativa e do candidato. Antes de testar o ecrã, confirme que a interface local de gestão continua acessível e que está configurado um painel de controlo normal.

<a id="staged-test-sequence"></a>

## Sequência de testes por etapas

<a id="stage-1-identity-and-matching-only"></a>

### Etapa 1: só identidade e correspondência

Comece pelos metadados, requisitos e regras de correspondência exata. Deixe o hardware opcional de fora. Em <span lang="en">**Profile**</span> da versão 1.0, importe e valide sem ativar. No editor do Panel Assistant 1.1, escolha o destino em **Verificar em** e selecione **Verificar** para validar e comparar o YAML não guardado nesse painel. Confirme que a impressão digital pretendida corresponde e que as quase correspondências falham, sobretudo em painéis que partilham um modelo de referência Rockchip. Se um perfil também tiver uma alternativa abrangente, atribua a esse grupo uma prioridade de ramo mais baixa e teste uma colisão entre perfis em que a regra exata de outro produto deva prevalecer.

Ative primeiro esta revisão mínima. Em 1.0, guarde uma revisão local inativa antes de a ativar. No fluxo gerido pelo Panel Assistant 1.1, guarde um perfil independente antes de o atribuir ao painel de teste. Guardar alterações a um perfil partilhado pode atualizar os painéis que o seguem. Confirme que o serviço regressa, que a revisão pretendida está em execução, que as capacidades seguras de Generic continuam a funcionar e que a reversão volta à revisão anterior. Antes de contar com a permanência de um painel gerido na revisão recuperada, confirme a atribuição central ou predefinição efetiva.

<a id="stage-2-standard-android-capabilities"></a>

### Etapa 2: capacidades Android padrão

Adicione dados descritivos do ecrã e dos sensores e mecanismos Android normais. Verifique o brilho, o áudio, a navegação, a apresentação do painel de controlo, os sensores de luz e proximidade expostos pelo Android e o relatório de capacidades. A ausência de um sensor opcional no Android deve causar uma degradação controlada.

<a id="stage-3-passive-candidates-and-read-only-evidence"></a>

### Etapa 3: candidatos passivos e resultados de verificações só de leitura

Adicione caminhos candidatos ou variantes de firmware sustentados por diagnósticos passivos. Confirme no diagnóstico a diferença entre o declarado e o disponível. Um controlador compilado ou um nome de nó encontrado no firmware não basta. O painel de destino tem de expor e permitir o acesso à interface em funcionamento.

<a id="stage-4-one-user-visible-hardware-control-at-a-time"></a>

### Etapa 4: um controlo de hardware visível de cada vez

Teste um LED, botão, relé ou mecanismo de ecrã por revisão. Mantenha o resultado físico observável e assegure uma via de recuperação independente do novo controlo. Para um candidato que desliga o ecrã, comprove uma ação local de despertar, como um toque ou botão físico, antes de depender do Home Assistant ou da proximidade. O ha-paneld nunca pode deixar o painel com o ecrã apagado e sem resposta.

Para dispositivos de entrada, confirme o nó de eventos, o tipo, o código, o comportamento ao carregar e soltar e se a captura exclusiva suprime uma ação essencial do Android. Não capture em exclusivo uma entrada de alimentação ou navegação só porque o número de evento parece plausível.

Para relés e hardware ligado à rede elétrica, use uma carga de teste eletricamente segura, com alguém presente, e verifique tanto o estado desligado como o ligado. Nunca deduza a presença de um relé físico só pela existência de nós sysfs sem correspondência comprovada.

<a id="stage-5-authority-dependent-behaviour"></a>

### Etapa 5: comportamento dependente de permissões

Só teste uma via privilegiada declarada depois de confirmar que a via padrão funciona. Verifique o acesso real separadamente da declaração do perfil.

Um controlador suportado por root ou pelo auxiliar tem de ficar limitado à operação compilada e aos parâmetros validados. Teste a falta do auxiliar, a recusa de `su`, um nó inacessível e uma leitura de retorno malformada como falhas normais.

<a id="stage-6-restart-upgrade-and-recovery"></a>

### Etapa 6: reinício, atualização e recuperação

Reinicie o ha-paneld pelo processo de ativação do perfil. Teste depois um reinício normal do dispositivo só em hardware com alguém presente, quando o reinício for seguro. Confirme que a revisão selecionada regressa, que a perda de acesso é indicada explicitamente e que a interface de gestão sobrevive a uma sondagem falhada.

Pré-visualize um candidato deliberadamente inválido ou incompatível e confirme que não pode ser ativado pelo processo normal. Na versão 1.0, a pré-visualização de validação nativa tem de passar antes de <span lang="en">**Save revision**</span>. No editor do Panel Assistant 1.1, use **Verificar** no destino antes de guardar ou atribuir. Num ponto de teste do código de desenvolvimento, experimente também uma revisão já instalada tornar-se incompatível após uma atualização do núcleo e confirme a reversão automática para a última revisão funcional conhecida. Verifique que uma mudança nas capacidades elimina entidades antigas da descoberta do Home Assistant, além de acrescentar as novas.

<a id="what-to-record"></a>

## O que registar

A evidência útil para cada capacidade testada inclui:

- fabricante e modelo do painel e cadeia exata de versão do produto Android;
- identificador, versão, revisão e hash do conteúdo do perfil;
- versão do ha-paneld;
- versão Android e ABI;
- via de acesso realmente disponível: Android padrão, auxiliar, `su` do fabricante ou alternativa declarada explicitamente;
- dados de diagnóstico passivo que sustentam a escolha do controlador;
- resultado físico observado e resultado da recuperação;
- versões de firmware testadas e versões importantes por testar;
- capacidades ausentes, recusadas ou degradadas.

Não publique endereços ou identificadores de painéis, dados Wi-Fi, credenciais MQTT, URL ou tokens do Home Assistant, conteúdo do painel de controlo nem dados privados de pacotes ou aplicações.

<a id="troubleshooting"></a>

## Resolução de problemas

<a id="the-yaml-will-not-import"></a>

### Não é possível importar o YAML

Use o caminho do campo e a linha e coluna da mensagem de erro. As causas comuns são chaves duplicadas, indentação, campos desconhecidos, escalares com o tipo errado, um valor enumerado ou identificador de controlador não suportado ou um documento para um esquema posterior. Não contorne um campo desconhecido movendo-o para outra secção. Valide com o esquema e o catálogo de controladores do painel de destino.

<a id="validation-says-the-profile-needs-a-newer-core-or-missing-driver"></a>

### A validação indica que é preciso um núcleo mais recente ou um controlador em falta

A compilação atual do ha-paneld não consegue interpretar o comportamento pedido em segurança. Atualize o ha-paneld para uma versão compatível ou reveja o perfil para que use apenas os mecanismos de que precisa. Instalar um auxiliar ou conceder root não acrescenta um controlador que não tenha sido compilado na aplicação.

<a id="the-profile-does-not-match"></a>

### O perfil não corresponde

Compare a impressão digital do rascunho com a regra exata, incluindo os sinais de pontuação usados pelo fabricante e o formato da versão do produto. Prefira corrigir uma regra específica a acrescentar um alias abrangente de SoC. Um empate entre perfis incluídos recorre de forma segura ao Generic. Corrija a evidência e a ordem deliberada das regras exatas antes das alternativas, sem aumentar prioridades às cegas. Uma revisão local ou comunitária continua a exigir seleção explícita, qualquer que seja a prioridade.

<a id="the-profile-validates-but-a-capability-is-unavailable"></a>

### O perfil é válido, mas uma capacidade está indisponível

A validação confirma a declaração e os parâmetros. Verifique a sondagem em funcionamento e o estado do acesso para confirmar o hardware. O nó pode faltar neste firmware, o SELinux pode negar o acesso à aplicação, uma via privilegiada declarada pode estar indisponível ou o modelo à venda pode não incluir hardware presente numa variante próxima.

<a id="activation-returns-pending-and-the-page-disconnects"></a>

### A ativação fica pendente e a página perde a ligação

Durante o reinício do serviço, é normal perder a ligação temporariamente. A página <span lang="en">**Profile**</span> da versão publicada 1.0 consulta o estado de saúde e o catálogo. Volte a ligar-se ao mesmo painel e confirme se o candidato ficou ativo, se permaneceu pendente por pouco tempo ou se foi revertido automaticamente. No editor do Panel Assistant 1.1, verifique a versão indicada em execução depois de o painel voltar a ligar-se. Guardar uma atribuição, por si só, não confirma a ativação.

<a id="the-candidate-auto-rolled-back"></a>

### O candidato foi revertido automaticamente

Mantenha ativa a última revisão funcional conhecida. Num painel gerido centralmente, verifique se uma atribuição ou predefinição partilhada pode sobrepor-se à recuperação ou impedi-la. Exporte ou guarde o candidato que falhou e leia o diagnóstico de ativação antes de o editar para criar uma nova revisão. Não volte a ativar repetidamente os mesmos bytes. Reduza a alteração a uma só capacidade, confirme os requisitos e o acesso e teste de novo.

<a id="a-save-preview-or-activation-is-stale"></a>

### A pré-visualização ao guardar ou a ativação está desatualizada

Na página <span lang="en">**Profile**</span> da versão 1.0, volte a validar o mesmo YAML sem alterações se a pré-visualização estiver desatualizada e repita <span lang="en">**Save revision**</span>. O mecanismo nativo usa um token de curta duração e de uso único ligado aos bytes exatos do YAML. Se a ativação indicar uma revisão de catálogo desatualizada, atualize o catálogo, compare de novo e repita a ativação da revisão exata que inspecionou. No editor do Panel Assistant 1.1, se alguém avançou entretanto a revisão partilhada, recarregue-a e compare novamente ou use **Editar uma cópia** para manter um rascunho independente.

<a id="the-local-profile-catalogue-is-full"></a>

### O catálogo local de perfis está cheio

Exporte as revisões de que ainda precisa e elimine as revisões locais inativas obsoletas. O catálogo limita deliberadamente o número total de revisões, o número por identificador de perfil e a soma de bytes YAML. As revisões ativas, pendentes e últimas funcionais conhecidas não podem ser eliminadas. Ative e comprove uma substituição antes de retirar um destino de reversão protegido.

<a id="home-assistant-still-shows-a-removed-entity"></a>

### O Home Assistant ainda mostra uma entidade removida

Deixe a aplicação do painel voltar a ligar-se após o reinício para a limpeza chegar ao Home Assistant. Enquanto o painel estiver offline, a limpeza não pode chegar ao Home Assistant. Confirme a ligação do painel antes de eliminar entidades manualmente.

<a id="the-panel-is-dark-or-unresponsive"></a>

### O ecrã está apagado ou o painel não responde

Use de imediato a via local de recuperação estabelecida. Interrompa as experiências com perfis. Reponha o brilho ou a retroiluminação e a última revisão funcional conhecida. Rejeite um candidato que possa deixar o painel apagado sem forma de o despertar localmente, mesmo que o Home Assistant consiga despertá-lo à distância em condições normais.
