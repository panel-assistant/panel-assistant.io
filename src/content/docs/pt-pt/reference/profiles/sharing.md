---
title: Partilhar e propor perfis
description: Como partilhar um perfil de painel, verificá-lo antes de o usar e propor a sua inclusão na aplicação do painel.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="share-your-profile"></a>

## Partilhar o seu perfil

1. Obtenha o texto YAML completo da versão que vai partilhar:
   - Na versão 1.0, use **Exportar** na página **Perfil**.
   - No Panel Assistant 1.1, abra o perfil em **Todos os painéis** → **Perfis** e copie todo o texto.
2. [Preencha os metadados](#metadata-to-fill-in).
3. Escreva um README ou uma publicação breve que identifique o hardware e o firmware testados.
4. Adicione os [resultados dos testes por etapas](/pt-pt/reference/profiles/testing/) e os diagnósticos passivos sem dados privados. Consulte [o que registar](/pt-pt/reference/profiles/testing/#what-to-record).
5. [Remova os dados privados](#privacy-and-redaction) de todos os ficheiros antes de publicar.

Não inclua APKs, bibliotecas nativas, scripts de shell, ficheiros binários de firmware, credenciais ou arquivos privados de diagnóstico num perfil. Proponha novos controladores separadamente para o ha-paneld, a aplicação do painel. O perfil poderá exigi-lo assim que uma versão publicada o incluir.

<a id="privacy-and-redaction"></a>

## Privacidade e remoção de dados

Remova:

- nomes e identificadores de painéis e nomes de divisões;
- endereços IP, incluindo endereços IPv6 públicos, e endereços MAC;
- SSID ou credenciais Wi-Fi;
- nomes de anfitrião, nomes de utilizador e palavras-passe MQTT;
- URL, tokens, estados das entidades e conteúdo do painel de controlo do Home Assistant;
- dados privados de pacotes ou aplicações;
- números de série ou identificadores de fabricante exclusivos de um dispositivo, a menos que sejam estritamente necessários e divulgados de forma consciente.

Mantenha o modelo e o dispositivo da compilação, a versão do Android, a ABI, a versão do produto indicada pelo fabricante e os caminhos de hardware. Normalmente ajudam a identificar o painel. Reveja o relatório antes de o publicar, mesmo que já tenha removido os dados privados.

<a id="check-a-profile-before-you-use-it"></a>

## Verificar um perfil antes de o usar

O facto de alguém ter publicado um perfil não significa que o projeto lhe dê suporte ou o recomende. Uma assinatura não demonstra que o perfil é adequado ao seu painel. Uma designação de maturidade como `verified` descreve a evidência dos testes e não equivale a uma assinatura de confiança.

1. Confirme que as [regras de correspondência](/pt-pt/reference/profiles/format/#match) identificam o seu produto e não apenas o chip (SoC).
2. Verifique os [controladores](/pt-pt/reference/profiles/format/#capabilities-and-compiled-drivers), os privilégios necessários, os caminhos do sistema de ficheiros e dos dispositivos, as recomendações de pacotes e os identificadores dos artefactos de atualização geridos pelo núcleo.
3. Verifique o autor, a origem, a licença e o valor de hash que o editor forneceu para o ficheiro.
4. Conserve uma revisão que sabe que funciona e confirme que uma atribuição gerida ou uma predefinição permite reverter para essa revisão.
5. Pré-visualize o perfil, valide-o e compare-o com a revisão ativa no painel de destino.
6. Guarde e use o perfil como indicado abaixo, com alguém junto ao painel no primeiro teste.

Os [passos para usar um perfil da comunidade](/pt-pt/reference/profiles/community/#trying-a-community-profile-safely) mostram como carregar o ficheiro e voltar atrás.

**Na versão 1.0:** na página **Perfil**, guarde localmente e ative apenas a revisão exata que inspecionou.

**No Panel Assistant 1.1, com a aplicação do painel 1.1:**

1. Abra **Todos os painéis** → **Perfis**, escolha o destino em **Verificar em** e selecione **Verificar**.
2. Para o primeiro teste, use **Novo perfil** ou **Editar uma cópia**. Guardar uma atualização de um perfil partilhado pode atualizar automaticamente os painéis aos quais está atribuído, incluindo os painéis offline assim que voltarem a ligar-se.
3. Selecione **Guardar perfil** e atribua o perfil apenas a esse painel.

<a id="metadata-to-fill-in"></a>

## Metadados a preencher

- identificador estável do perfil e versão do conteúdo do perfil;
- família e modelo do painel em linguagem simples;
- autor ou organização responsável pela manutenção;
- `metadata.source`: página inicial do perfil;
- `metadata.links`: páginas opcionais do produto, do fabricante, da comunidade ou de referência;
- licença que permita a redistribuição;
- maturidade, de acordo com a tabela abaixo;
- identificação exata dos modelos, das compilações do Android e das versões de firmware testados, bem como variantes importantes não testadas;
- limitações, capacidades reduzidas e notas de recuperação;
- fontes para dados de hardware que não sejam evidentes ou que não possam ser detetados em tempo de execução.

As ligações têm de usar HTTPS. A [referência do formato](/pt-pt/reference/profiles/format/#metadata-and-requires) indica os campos exatos.

| Maturidade     | Quando usar                                                                                                                                        |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `draft`        | O ficheiro baseia-se sobretudo em [Generic](/pt-pt/reference/profiles/#starting-from-generic) ou em informações do firmware ou de pontos de venda. |
| `experimental` | O perfil já foi executado no hardware, mas ainda há controlos ou variantes de firmware importantes por verificar.                                  |
| `verified`     | O comportamento declarado foi testado no hardware indicado, com evidência de reversão e recuperação.                                               |

Registe uma suposição como limitação, nunca como capacidade.

<a id="propose-a-profile-for-the-panel-app"></a>

## Propor um perfil para a aplicação do painel

Um perfil incluído no ha-paneld não pode ser editado na aplicação instalada. A popularidade ou a validade do ficheiro não bastam. Inclua tudo o que iria [partilhar](#share-your-profile) e ainda:

- um conjunto de casos de teste que confirme a precedência das regras de correspondência exatas sobre as abrangentes, com exemplos positivos e casos que quase correspondem;
- cobertura do esquema e das invariantes de capacidades entre perfis;
- evidência de cada caminho privilegiado, de cada artefacto de atualização selecionado e gerido pelo núcleo e de cada dado de hardware que a aplicação não consiga detetar;
- evidência de que o perfil mantém um funcionamento seguro quando perde capacidades;
- validação em cada família de firmware indicada como compatível ou indicação explícita das variantes ou limitações quando a cobertura for incompleta;
- testes presenciais para verificar o hardware visível para o utilizador, a reversão e se o ecrã nunca fica em branco;
- uma página pública de hardware com SoC/ABI, ecrã, sensores, LED, relés, botões, rádios, privilégios e método de implementação;
- atualizações do índice de hardware suportado e das duas listas nos modelos de registo de problemas de hardware dos painéis;
- informações públicas sobre a transferência ou o arquivo do firmware quando a redistribuição for permitida por lei, sem incluir ficheiros binários de firmware;
- notas de publicação que indiquem o impacto na configuração e quaisquer ações necessárias nas instalações existentes.

Um perfil pode manter o nível de maturidade `draft` ou `experimental` até haver evidência obtida no hardware físico.

<a id="maintain-a-shared-profile"></a>

## Manter um perfil partilhado

- Publique cada alteração numa [nova versão do conteúdo](/pt-pt/reference/profiles/format/#identity-and-versions). Nunca altere uma versão já publicada.
- Conserve os ficheiros e hashes antigos.
- Destaque as alterações às regras de correspondência, aos controladores, aos privilégios e às predefinições. Distinga as correções só de metadados das mudanças de comportamento.
- Teste com a versão mais antiga do ha-paneld que indica como compatível e volte a testar após alterações ao esquema ou aos controladores do núcleo.
- Se deixar de manter o perfil, indique-o nos metadados de origem e restrinja o intervalo de versões de firmware testadas.
