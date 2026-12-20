---
title: Interpretar um relatório de suporte
description: Saiba interpretar uma falha de instalação ou atualização do Panel Assistant e partilhar o relatório ao pedir ajuda.
---

Se uma instalação pela rede ou uma atualização da aplicação do painel falhar, abra o item correspondente em **Configuração → Sistema → Correções** (<span lang="en">**Settings → System → Repairs**</span>) no Home Assistant e escolha **Relatório de suporte** (<span lang="en">**Support report**</span>). O relatório é um bloco de texto que pode copiar, com os nomes e valores exatos dos campos. Começa com `panel_assistant.version` e `panel_assistant.build`, seguidos de `home_assistant.version` e do identificador da Reparação em `repair.issue_id`. Os eventos guardados aparecem em `events[N]`, com `N` a começar em 0. Na versão 1.0.7 do Panel Assistant, a integração e a aplicação do painel apresentam os nomes em inglês indicados entre parênteses. Os nomes em português aparecem na versão preliminar 1.1 quando o português está selecionado.

A partir do Panel Assistant 1.0.7, o relatório aparece numa caixa de texto. Clique dentro da caixa, escolha Selecionar tudo e depois Copiar. A cópia mostra o evento mais recente em detalhe e resume os anteriores com a hora, o tipo e o motivo, quando disponíveis. Um resumo também pode mostrar a versão de destino e a última linha da exceção, se essa linha for diferente da do evento mais recente. Os valores comuns podem aparecer uma só vez em `events[*]`. O campo `events.count` indica o número de eventos. Se a cópia continuar demasiado longa para uma única issue no GitHub, podem ser omitidas as entradas mais antigas do registo do painel associadas ao evento mais recente. Se necessário, também pode ser cortado o início do rastreio desse evento. Uma linha `note:` indica quanto texto foi retirado.

<a id="send-it-to-the-developer"></a>

## Enviar ao programador

Na mesma Reparação também está disponível a opção **Enviar ao programador**. Esta envia o relatório completo, com todos os eventos e todos os seus campos, ao programador do Panel Assistant por um canal privado que só o programador pode ler. Depois, mostra uma referência como `PA-482913`. Numa [nova issue](https://panel-assistant.io/go/report-issue) ou no Discord, indique só a referência e descreva o que estava a fazer e o que aconteceu no painel. O envio é opcional e a referência só serve se a comunicar ao programador.

A partir do Panel Assistant 1.0.7, algumas correções de falhas que não sejam de instalação ou atualização também incluem a opção **Enviar ao programador** (<span lang="en">**Send to the developer**</span>). Se a correção não tiver essa opção ou nenhuma descrever o problema, abra o Panel Assistant em **Configuração → Dispositivos & serviços** no Home Assistant. Na entrada do painel, escolha **Configurar** e depois **Enviar um relatório sobre este painel** (<span lang="en">**Send a report about this panel**</span>). Quando confirmar o envio, o Panel Assistant inclui os dados de diagnóstico do painel e as entradas recentes do registo, se os conseguir recolher.

No Panel Assistant 1.0.7, a página de estado do painel também permite enviar um relatório. Selecione **Aceder** (<span lang="en">**Visit**</span>) na página do dispositivo do painel no Home Assistant. No cartão **Capacidades** (<span lang="en">**Capabilities**</span>), selecione **Enviar ao programador** (<span lang="en">**Send to the developer**</span>) e depois **Enviar** (<span lang="en">**Send**</span>). Se o painel puder entregar o relatório ao Panel Assistant, a integração envia-o e o painel não precisa de acesso próprio à Internet. Caso contrário, o painel tenta enviar o relatório diretamente e precisa de acesso à Internet. Se o envio falhar, descarregue o diagnóstico a partir do mesmo cartão e anexe-o a uma issue.

No Panel Assistant 1.1, se selecionar **Enviar** numa correção e a página continuar aberta com um erro, pode escolher **Tentar novamente**, **Enviar ao programador** ou **Relatório de suporte** nessa mesma página.

Em caso de falha numa [instalação por USB](/pt-pt/install/install-over-usb/), abra os detalhes de suporte do instalador.

Leia o relatório que copiou antes de o publicar. Pode incluir o endereço do painel, identificadores do dispositivo, detalhes da versão e um rastreio de exceção. Retire o que não quer partilhar numa issue pública. Se puder, mantenha o motivo da falha e os detalhes relacionados, pois ajudam a explicar o que aconteceu.

Se preferir não enviar o relatório pelo canal privado, [abra uma issue da integração do Home Assistant](https://panel-assistant.io/go/report-issue) e cole o relatório copiado no corpo da issue. Descreva o que estava a fazer, o que esperava que acontecesse e o que aconteceu no painel. Se conseguir aceder ao painel, o [ficheiro de diagnóstico](/pt-pt/manage/troubleshooting/) pode ajudar a perceber o contexto.

<a id="how-to-read-the-fields"></a>

## Como interpretar os campos

- `events[N]` enumera os eventos guardados por ordem, a partir de `events[0]`. Um evento posterior pode descrever um bloqueio de nova tentativa em vez da falha inicial.
- `kind` indica se o evento se refere a uma instalação (`install`), a uma atualização (`update`) ou ao bloqueio de uma nova tentativa (`retry_hold`). `at`, quando presente, indica a hora registada.
- `panel` indica o nome apresentado do painel ou o seu endereço. `address` indica o endereço de rede que o Home Assistant usou. `entry_id` identifica a entrada da integração no Home Assistant. `job_id` identifica uma tentativa de instalação.
- `reason` contém o resultado guardado ou a mensagem de erro. Numa instalação, `receipt.result_code` indica o resultado geral e `receipt.failure_stage` indica a etapa em curso quando ocorreu a falha. O campo `receipt.result_subcode`, quando presente, dá mais pormenores sobre a falha. O seu valor pode mudar entre versões.
- `target_version` e `artifact.*` descrevem a versão selecionada para a atualização. `receipt.*` contém o registo da instalação, com os dados do destino e das etapas. `exception` é um rastreio técnico. As últimas linhas costumam apontar para a causa imediata da falha.

Numa instalação, o resultado `authorization_failed` significa que o Home Assistant não conseguiu obter autorização para operar no painel. `preflight_rejected` significa que o painel não passou nas verificações antes da instalação. `artifact_rejected` significa que o ficheiro da aplicação selecionado foi recusado. `transport_failed` indica uma falha de comunicação com o painel. `install_failed` e `launch_failed` identificam, respetivamente, as etapas de instalação e de arranque da aplicação. `health_check_failed` significa que a aplicação não passou na verificação após a instalação. `ambiguous_mutation` ou `verification_required` significam que o Home Assistant não conseguiu confirmar o estado do painel. Verifique o painel antes de tentar novamente. Numa atualização ou nova tentativa, `reason` pode conter uma mensagem que descreve o erro.

<a id="ask-an-ai-assistant-to-help-read-it"></a>

## Pedir ajuda a um assistente de IA para ler o relatório

Copie o texto abaixo e cole a seguir o relatório que já reviu. Um assistente pode explicar os dados e sugerir verificações, mas só com o relatório não consegue saber o estado atual do painel.

```text
Preciso de ajuda para interpretar um relatório de suporte do Panel Assistant, obtido nas Reparações do Home Assistant. O Panel Assistant é uma integração do Home Assistant que instala ou atualiza uma aplicação num painel de parede Android. O relatório é um bloco de texto com os nomes exatos dos campos, separados por pontos, e os respetivos valores. Começa com panel_assistant.version e panel_assistant.build, seguidos de home_assistant.version e do identificador da Reparação em repair.issue_id. Os eventos guardados de instalação, atualização ou bloqueio de nova tentativa aparecem em events[N], a começar em events[0]. Numa cópia compacta, events.count indica o número de eventos e o evento mais recente aparece em detalhe. Os eventos anteriores são resumidos e podem incluir a versão de destino e a última linha da exceção quando difere da do evento mais recente. Os valores comuns podem aparecer uma só vez em events[*]. Se a cópia compacta for demasiado longa, o registo ou o rastreio de exceção do evento mais recente pode estar abreviado.

Explica em linguagem simples o que aconteceu, por ordem cronológica. Identifica o motivo da falha, a etapa da instalação se existir receipt.failure_stage e os dados mais conclusivos do relatório. Usa receipt.result_subcode como pormenor de diagnóstico, sem pressupor que seja um código de erro público garantido. Distingue os factos observados das hipóteses. Sugere verificações seguras que posso fazer no Home Assistant ou no painel. Se não for claro o que está instalado no painel, não sugiras reinstalar, apagar dados ou tentar novamente antes de confirmar esse estado. Indica que informações faltam e o que devo incluir numa issue do GitHub. Não repitas endereços ou identificadores privados na resposta.

Relatório de suporte:
```
