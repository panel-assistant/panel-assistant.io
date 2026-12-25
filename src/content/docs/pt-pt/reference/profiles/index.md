---
title: Perfis de painel em tempo de execução
description: Como escrever, testar e ativar um perfil para um modelo de painel de parede Android.
sidebar:
  label: Visão geral
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Um perfil é um ficheiro de texto em YAML. Indica à aplicação do painel, o ha-paneld, como reconhecer um modelo de painel e que controladores integrados pode usar.

- **Panel Assistant 1.1 com a aplicação do painel 1.1:** [use o editor de perfis no Home Assistant](#panel-assistant-11).
- **Aplicação do painel 1.0:** [use a página Perfil do painel](#panel-app-10).

Para ver a versão da aplicação do painel, abra `http://<panel-ip>:8888/diag` e leia a linha `ha-paneld`.

Leia primeiro a [lista de verificação de testes](/pt-pt/reference/profiles/testing/). Tem de estar alguém junto ao painel em cada teste de hardware ou de pacotes.

## Panel Assistant 1.1

1. No Home Assistant, abra **Todos os painéis** → **Perfis**.
2. Comece a preparar o perfil. Não cole texto por cima do perfil apresentado ao abrir a página, pois pode estar em uso.
   - **Novo:** selecione **Novo perfil** e substitua o texto inicial pelo seu YAML ou por um [exemplo](#examples).
   - **Alterar um perfil existente:** abra-o, selecione **Editar uma cópia** e altere a cópia. Procure a definição a alterar na [referência de formato](/pt-pt/reference/profiles/format/#fields).
3. Em **Verificar em**, escolha o painel e selecione **Verificar**. Reveja os resultados da validação e da comparação. Nesta fase, nada é alterado.
4. Guardar uma alteração a um perfil partilhado pode atualizar todos os painéis a que foi atribuído, incluindo os painéis desligados da rede quando voltarem a ligar-se.

   Selecione **Guardar perfil** para o guardar no Home Assistant. É preciso atribuir um perfil novo ou copiado a um painel antes de este o poder usar.

5. Com alguém junto ao painel, use o botão **Experimentar em** que indica o nome do painel para testar o perfil novo ou copiado.
6. Quando a aplicação voltar a funcionar, confirme a revisão em execução e as funções.

Para voltar atrás, procure o painel em **Os seus painéis** e escolha **Automático** ou o perfil que usava antes. A opção **Repor o último perfil funcional**, em **Recuperação**, mantém-se desativada enquanto o painel tiver um perfil que escolheu para ele.

<a id="panel-app-10"></a>

## Aplicação do painel 1.0

1. Abra a página do dispositivo do painel no Home Assistant, selecione **Aceder** e abra **Perfil**. Em alternativa, use a porta HTTP indicada pelo painel, por predefinição `http://<panel-ip>:8888/profiles`.
2. Se o ha-paneld reconhecer o painel, selecione **Exportar** para guardar o perfil ativo e depois **Criar cópia independente** para obter uma cópia editável. Se o painel usar **Generic**, siga as instruções em [Começar com Generic](#starting-from-generic).
3. Use a [referência de formato](/pt-pt/reference/profiles/format/) para adicionar um ID estável em minúsculas, uma versão e dados de proveniência e compatibilidade. Comece por regras de [correspondência](#matching) exatas.
4. Use **Importar** e **Validar YAML** para pré-visualizar o perfil. Reveja os problemas de validação, as etiquetas de risco e as diferenças em relação ao perfil ativo, incluindo as regras de correspondência, os controladores e os caminhos de hardware.
5. Selecione **Guardar revisão**. A revisão guardada fica inativa e não pode ser editada.
6. Com alguém junto ao painel, selecione **Ativar** e confirme a revisão exata. A aplicação do painel reinicia.
7. Confirme a revisão ativa, as funções e as entidades do Home Assistant e teste **Repor revisão anterior**. Se a ativação falhar, o painel pode voltar à última revisão conhecida como funcional.

<a id="starting-from-generic"></a>

## Começar com Generic

`Generic` é o perfil de recurso para um painel que o ha-paneld não reconhece. Usa as verificações habituais do Android e sondagens seguras. Não pressupõe a presença de hardware do fabricante, como relés, botões ou rádios.

1. Na página **Perfil** da versão 1.0, selecione **Gerar rascunho do dispositivo**. Esta opção regista os dados de identificação do painel e assinala os valores desconhecidos.
2. O rascunho abre em modo só de leitura. Selecione **Copiar rascunho para editar**.
3. Adicione um ID com um prefixo do autor ou da organização, como `org.example.wallpanel-x1`. Adicione a versão, o autor, a fonte, a licença, o nível de maturidade, o intervalo de versões de firmware testadas e as limitações conhecidas.
4. Defina uma [regra de correspondência](/pt-pt/reference/profiles/format/#match-rules) exata para o modelo indicado pelo fabricante ou para a versão do produto. Evite nomes de chips como `px30`, `rk3326`, `rk3566` ou `rk3576`, que podem ser comuns a painéis sem relação entre si.
5. Omita o hardware desconhecido ou assinale-o como desconhecido. Um nome de ficheiro, um anúncio de venda ou um controlador do kernel não prova que o hardware existe.
6. Adicione uma função de cada vez, com provas obtidas nas [etapas de teste](/pt-pt/reference/profiles/testing/#staged-test-sequence). Para cada função, siga os passos 4 a 7 de [Aplicação do painel 1.0](#panel-app-10) antes de adicionar a seguinte.

Antes de partilhar um rascunho ou relatório, remova nomes e endereços de painéis, dados do Home Assistant, credenciais e conteúdo do painel de controlo. Consulte [privacidade e ocultação de dados](/pt-pt/reference/profiles/sharing/#privacy-and-redaction).

<a id="examples"></a>

## Exemplos

- [`minimal-community.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml) é um ponto de partida para um painel fictício. Altere o ID, a proveniência, os dados de identificação, o firmware testado e as limitações antes de o verificar.
- Os [perfis incluídos na aplicação](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles) são exemplos completos. Não copie os controladores privilegiados nem os artefactos de atualização destes perfis sem provas obtidas no hardware.
- Os [perfis da comunidade](/pt-pt/reference/profiles/community/) são ficheiros que importa manualmente. Essa página indica o que deve verificar antes de usar um desses perfis.

<a id="what-a-profile-can-do"></a>

## O que um perfil pode fazer

Um perfil pode definir regras de correspondência, dados de hardware, variantes de firmware, recomendações para o ecrã e parâmetros para controladores já incluídos no ha-paneld.

Um perfil não pode acrescentar código executável, comandos de shell, operações para o processo auxiliar, chamadas ioctl ao kernel, bibliotecas nativas nem protocolos de hardware novos.

Um perfil não concede acesso root nem instala o auxiliar root. Um controlador privilegiado só fica disponível se o acesso de que precisa funcionar no painel em execução.

Não obtenha acesso root num painel só para satisfazer os requisitos de um perfil. Os painéis de controlo, o emparelhamento e os controlos habituais do Android funcionam sem [acesso root](/pt-pt/hardware/guides/root-access/).

<a id="matching"></a>

## Correspondência

Uma correspondência errada pode selecionar um controlador inadequado. Use a regra mais exata possível:

1. Um modelo do fabricante ou um nome de código que identifique exclusivamente o produto.
2. Um formato exato da versão do produto ou um prefixo estritamente ancorado ao início da versão.
3. Uma combinação de campos de compilação independentes.
4. Um nome genérico de chip ou de plataforma de referência, apenas como último recurso e por decisão explícita.

Atribua a cada grupo de regras exatas uma prioridade superior à da respetiva alternativa genérica. Compara-se primeiro a prioridade do grupo e depois a prioridade do perfil. Em caso de empate entre perfis incluídos na aplicação, o painel recorre a Generic.

O painel nunca seleciona automaticamente um perfil importado ou da comunidade. Num painel autónomo, ative-o manualmente. Um painel gerido segue o perfil que lhe foi atribuído ou a predefinição partilhada que se lhe aplica.

<a id="profile-states-on-the-panel"></a>

## Estados dos perfis no painel

| Estado                                      | Significado                                                                                 |
| ------------------------------------------- | ------------------------------------------------------------------------------------------- |
| **Incluído**                                | Fornecido com o ha-paneld e só de leitura. Pode exportá-lo ou criar uma cópia independente. |
| **Revisão local inativa**                   | Guardada neste painel, mas não está em uso.                                                 |
| **Pendente**                                | Aceite para ativação enquanto o serviço reinicia.                                           |
| **Ativa**                                   | Em uso pelo painel.                                                                         |
| **Última revisão conhecida como funcional** | Seleção anterior comprovada, mantida para recuperação e reposição manual.                   |
| **Ativação revertida automaticamente**      | A ativação falhou e a revisão foi substituída pela última revisão conhecida como funcional. |

Com **Usar seleção automática**, um painel com um perfil fixo volta a selecionar o perfil por correspondência entre os perfis incluídos na aplicação no próximo reinício controlado.

Só remova uma revisão ativa ou a última revisão conhecida como funcional se já existir outra via de recuperação válida.

<a id="updating-an-installed-profile"></a>

## Atualizar um perfil instalado

1. Incremente a versão do perfil quando mudarem os dados conhecidos sobre o hardware ou o comportamento.
2. Antes de guardar, compare a atualização com a revisão ativa e leia o relatório de compatibilidade. No Panel Assistant 1.1, guardar um perfil partilhado pode atualizar automaticamente os painéis a que foi atribuído.
3. Repita as [etapas de teste](/pt-pt/reference/profiles/testing/#staged-test-sequence) relevantes após qualquer alteração, mesmo pequena, aos seguintes elementos:
   - regras de correspondência, controladores privilegiados ou caminhos;
   - variantes de firmware, pacotes, receitas ou artefactos de atualização.

O ha-paneld volta a verificar os perfis instalados após uma atualização da aplicação. Um perfil não pode ficar ativo se exigir uma versão mais recente da aplicação, um controlador indisponível ou um esquema não suportado.
