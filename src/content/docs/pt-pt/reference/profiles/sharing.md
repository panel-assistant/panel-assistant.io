---
title: Partilhar perfis e contribuir com eles
description: Como preparar, analisar e trocar perfis de painel da comunidade em segurança, e o que um perfil precisa para ser incluído na aplicação do painel.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

Os perfis em execução permitem partilhar suporte para painéis sem pedir a cada utilizador que compile o ha-paneld. Nem todos os ficheiros partilhados são perfis com suporte oficial. Facilite a experimentação na comunidade e indique claramente a origem, a evidência e a maturidade.

<a id="community-and-curated-profiles"></a>

## Perfis da comunidade e perfis selecionados pelo projeto

Um **perfil da comunidade** é criado e partilhado de forma independente e instalado deliberadamente por um administrador do painel. Pode usar todo o esquema público e o catálogo de controladores compilados. A sua presença num pedido de suporte, fórum ou repositório de terceiros não significa que o projeto garanta suporte ou segurança.

Um **perfil incluído e selecionado pelo projeto** vem com o ha-paneld. É imutável na aplicação instalada e cumpre as normas de publicação, revisão, testes e documentação do projeto. Os utilizadores podem exportá-lo ou criar uma derivação local, mas essas alterações não modificam o original incluído.

Incluir um perfil da comunidade é uma decisão de contribuição distinta. A popularidade ou um esquema válido não bastam. A identificação, os dados de hardware que não se podem sondar, os caminhos privilegiados, a cobertura de firmware e a degradação segura precisam de evidência analisável.

<a id="metadata-and-provenance"></a>

## Metadados e proveniência

Preencha os metadados do perfil antes de o partilhar:

- identificador estável e versão do conteúdo do perfil;
- designação da família ou modelo do painel, legível por pessoas;
- autor ou organização responsável pela manutenção;
- origem ou página onde se encontram as atualizações e a evidência;
- ligações opcionais de produto, fabricante, comunidade ou referência, apresentadas com o nome de anfitrião de destino;
- licença que permita a redistribuição;
- maturidade, como rascunho, experimental ou verificado;
- modelos, compilações Android e versões de firmware exatos que foram testados;
- variantes importantes não testadas;
- limitações, capacidades reduzidas e notas de recuperação;
- referências para dados de hardware que não podem ser sondados em execução.

Use <span lang="en">**draft**</span> (rascunho) quando o ficheiro resultar principalmente de Generic ou de informação comercial ou de firmware. Use <span lang="en">**experimental**</span> quando tiver sido ativado no hardware mas ainda houver controlos ou variantes de firmware importantes por verificar. Use <span lang="en">**verified**</span> (verificado) só quando o comportamento declarado tiver sido exercitado no hardware indicado, com evidência de reversão ou recuperação. Estas designações descrevem a evidência. Não conferem a confiança de uma assinatura de código.

Registe suposições como limitações, sem declarar que a capacidade existe. Por exemplo, a presença de um controlador de sensor na configuração do kernel não prova que o sensor esteja instalado, ligado, exposto pelo Android ou acessível ao ha-paneld.

As ligações servem para navegar. Não são configuração executável nem endosso. Têm de usar HTTPS e só são abertas quando o administrador as seleciona. O ha-paneld não obtém imagens remotas, metadados, scripts nem atualizações de perfis a partir desses URL. Use `metadata.source` para o local canónico do perfil e `metadata.links` para outras páginas de produto, fabricante, Wikipédia, repositório ou referência técnica.

<a id="what-to-share"></a>

## O que partilhar

Um pacote útil de perfil comunitário normalmente só precisa de:

1. a revisão YAML exportada;
2. um README ou publicação breve que identifique o hardware e firmware testados;
3. diagnósticos passivos com os dados privados removidos;
4. resultados dos testes por etapas de [Testar perfis e resolver problemas](/pt-pt/reference/profiles/testing/);
5. ligações para fontes de factos que não sejam evidentes;
6. passos de recuperação conhecidos e limitações.

Não inclua APKs, bibliotecas nativas, scripts de shell, ficheiros binários de firmware, credenciais ou arquivos privados de diagnóstico num perfil. Se for preciso um controlador novo, contribua com ele separadamente para o ha-paneld. O perfil poderá exigi-lo quando a implementação estiver disponível numa versão publicada do núcleo.

<a id="safe-exchange"></a>

## Partilha em segurança

Analise um perfil como configuração com efeitos no hardware:

- leia as regras de correspondência e confirme que identificam o seu produto, para lá do SoC;
- inspecione cada controlador e os requisitos de acesso;
- examine os caminhos do sistema de ficheiros e de dispositivos, recomendações de pacotes e identificadores de artefactos de atualização do núcleo;
- verifique o autor, a origem, a licença e o hash do ficheiro obtido junto de quem o publicou;
- antes de guardar ou atribuir, pré-visualize, valide e compare com a revisão ativa no painel de destino;
- na página <span lang="en">**Profile**</span> da versão publicada 1.0, guarde localmente e ative só a revisão exata inspecionada;
- na pilha de desenvolvimento compatível do Panel Assistant 1.1, abra **Todos os painéis** → **Perfis**, escolha o destino em **Verificar em** e selecione **Verificar**. **Guardar perfil** guarda o conteúdo da biblioteca. Guardar uma atualização de um perfil partilhado pode atualizar automaticamente os painéis atribuídos, incluindo os que estiverem offline quando voltarem a ligar-se. Use um perfil independente e uma atribuição explícita a um só painel para o primeiro teste com alguém presente;
- conserve uma revisão funcional conhecida para reversão e confirme que uma atribuição gerida ou predefinição permite a recuperação pretendida.

Uma assinatura publicada separadamente pelo autor pode ajudar a estabelecer a origem, mas o ha-paneld não a interpreta como autorização. Não contorna a validação, as sondagens de acesso em funcionamento nem a confirmação da ativação. A ausência de assinatura não implica má-fé, e a presença de uma assinatura não garante adequação ao seu hardware exato.

<a id="privacy-and-redaction"></a>

## Privacidade e remoção de dados

Antes de anexar um perfil ou um relatório de diagnóstico em público, remova:

- nomes e identificadores de painéis e nomes de divisões;
- endereços IP, MAC e IPv6 encaminháveis globalmente;
- SSID ou credenciais Wi-Fi;
- nomes de anfitrião, nomes de utilizador e palavras-passe MQTT;
- URL, tokens, estados das entidades e conteúdo do painel de controlo do Home Assistant;
- dados privados de pacotes ou aplicações;
- números de série ou identificadores de fabricante exclusivos de um dispositivo, a menos que sejam estritamente necessários e divulgados de forma consciente.

O modelo e dispositivo da compilação, a versão Android, a ABI, a versão do produto do fabricante e os caminhos de hardware delimitados são normalmente a evidência útil para a correspondência. Reveja mesmo um relatório gerado e depurado antes de o publicar.

<a id="requirements-for-a-bundled-contribution"></a>

## Requisitos para propor a inclusão de um perfil

Uma proposta de inclusão deve trazer todo o material de um perfil da comunidade e ainda:

- um conjunto de casos de correspondência que confirme a precedência das regras exatas sobre as abrangentes, com exemplos positivos e quase correspondências;
- cobertura do esquema e das invariantes de capacidades entre perfis;
- evidência de todos os caminhos privilegiados, artefactos de atualização selecionados no núcleo e factos de hardware que não possam ser sondados;
- validação em cada família de firmware anunciada ou indicação explícita das variantes e limitações quando a cobertura for incompleta;
- testes com alguém presente ao hardware percetível pelo utilizador, à reversão e à garantia de não deixar o painel com o ecrã apagado sem resposta;
- uma página pública de hardware com SoC, ABI, ecrã, sensores, LED, relés, botões, rádios, acessos e método de instalação;
- atualizações do índice de hardware suportado e das duas listas de modelos de pedidos sobre hardware do painel;
- informação pública para obtenção e arquivo de firmware quando a redistribuição for permitida por lei, sem incluir binários de firmware no repositório;
- notas de publicação que indiquem o impacto na configuração e se as instalações existentes exigem alguma ação.

O projeto pode manter um perfil útil como comunitário ou experimental até existir evidência física. O comportamento conservador de Generic é preferível a incluir suposições que pareçam certezas.

<a id="maintaining-a-shared-profile"></a>

## Manter um perfil partilhado

Mantenha as versões publicadas imutáveis. Publique uma nova versão do conteúdo do perfil quando fizer alterações e preserve os ficheiros e hashes antigos, para que os utilizadores possam reproduzir uma instalação funcional. Destaque as alterações de correspondência, controladores, acessos e predefinições. Distinga as correções só de metadados das mudanças de comportamento.

Teste com a versão mais antiga do ha-paneld indicada como compatível e volte a validar após alterações do esquema ou dos controladores do núcleo. Se a manutenção terminar, indique-o nos metadados da origem e restrinja o intervalo de firmware testado, sem sugerir que a compatibilidade continua a ser assegurada.
