---
title: Segurança do painel
description: Como limitar o acesso ao painel, o que a aplicação do painel disponibiliza na sua rede e como cada componente está protegido.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Mantenha o painel numa rede de confiança e use o router ou a firewall para [limitar os dispositivos que lhe podem aceder](/pt-pt/manage/panel-security/#put-the-panel-on-a-separate-network).

O serviço web do painel usa HTTP sem cifragem. Qualquer dispositivo na sua rede pode aceder-lhe sem iniciar sessão.

Em seguida, verifique:

- **[API REST antiga](/pt-pt/reference/api/#the-rest-api-is-deprecated)**: está desativada por predefinição com a aplicação do painel 1.1 quando o Panel Assistant 1.1 gere o painel.
- **Ativar a instalação de APK neste painel**: está selecionada por predefinição. Desmarque esta opção para desativar **Instalar um APK**.
- **ADB pela rede**: esta opção está desativada por predefinição, mas uma instalação de raiz por USB tenta abrir o ADB na porta 5555. Se o próprio firmware do painel abrir o ADB, este permanece aberto.
- **[Assistente de voz](/pt-pt/manage/voice-assistant/#turn-it-on)**: em muitos painéis com microfone, está ativo desde o início e fica à escuta de uma palavra de ativação.
- **Manter o ADB desativado**: esta opção está desativada por predefinição nos painéis compatíveis com acesso root. Fecha o ADB enquanto o painel está ligado ao Home Assistant. Se a ligação se perder, o ADB pode voltar a abrir.

<a id="who-the-panel-trusts"></a>

## Em quem o painel confia

- **Panel Assistant**: os pedidos usam a ligação autenticada do painel ao Home Assistant e exigem permissões de administrador no Home Assistant.
- **A sua rede local**: o serviço web não tem um token de API nem uma lista de dispositivos permitidos. A lista de IPs permitidos e a opção `ip_ban` do Home Assistant não se aplicam a este serviço.
- **Software no painel**: o painel confia nas aplicações já instaladas. Os atacantes com acesso root ou acesso aos ficheiros ficam fora do âmbito deste modelo, tal como a cifragem das credenciais guardadas.

<a id="what-the-panel-opens"></a>

## O que o painel disponibiliza

| Superfície                                                            | Exposição                                                                                                                                                                                                                                                                                                                                                                      | Limites                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Serviço web** (por predefinição `:8888`)                            | Todas as interfaces (`::`, IPv4 e IPv6), HTTP sem autenticação nem cifragem                                                                                                                                                                                                                                                                                                    | Consulte as [verificações do navegador](#browser-checks).                                                                                                                                                                                                                                                                                                                                                                                                   |
| **Depuração remota do WebView** (retransmissor DevTools, CDP) `:9222` | Desativada até ser iniciada nas páginas do painel. A partir daí, escuta em `0.0.0.0` sem autenticação                                                                                                                                                                                                                                                                          | Enquanto está ativa, permite acesso completo à sessão do painel de controlo.                                                                                                                                                                                                                                                                                                                                                                                |
| **Câmara RTSP** `:8554`                                               | Em todas as interfaces, sem autenticação. A porta fica aberta enquanto a câmara estiver ativa. A câmara está desativada por predefinição. A partir da versão 1.1.0-rc2, um painel com altifalante também abre esta porta para chamadas assim que se liga ao Panel Assistant, independentemente da definição Câmara, e mantém-na aberta até remover o painel do Panel Assistant | Vídeo H.264 e, se houver permissão para aceder ao microfone, áudio opcional da divisão. A captação exige um indicador visível de utilização da câmara. Ao ativar a entidade de câmara no Home Assistant, é pedida aprovação no painel. **Configurar** é outra forma de ativar a câmara. Com a câmara desativada, não há imagem. Nas chamadas, o painel reproduz a voz que recebe e só envia o som da divisão depois de alguém premir **Atender** no painel. |
| **ADB pela rede** `5555`                                              | Opção desativada por predefinição, mas uma instalação de raiz por USB tenta abrir o ADB. Enquanto está ativo, fica aberto à rede local                                                                                                                                                                                                                                         | O Android pode ainda disponibilizar a depuração sem fios com emparelhamento numa porta TLS dinâmica.                                                                                                                                                                                                                                                                                                                                                        |
| **Processo auxiliar root** (socket UNIX abstrato `@hapaneld-helper`)  | Apenas a aplicação ha-paneld e o utilizador root                                                                                                                                                                                                                                                                                                                               | Consulte a secção [Processo auxiliar root](#root-helper).                                                                                                                                                                                                                                                                                                                                                                                                   |
| **Serviço de acessibilidade**                                         | A aplicação ativa-o sempre que arranca                                                                                                                                                                                                                                                                                                                                         | Lê o conteúdo das janelas, capta teclas e envia toques. Tira capturas de ecrã no Android 11 ou posterior. Trata da seleção limitada de HOME e da confirmação de atualizações da própria aplicação.                                                                                                                                                                                                                                                          |
| **Chamadas a `su`**                                                   | Dentro da aplicação                                                                                                                                                                                                                                                                                                                                                            | O regulador da CPU é verificado com base num padrão e a função Zigbee numa lista de valores permitidos.                                                                                                                                                                                                                                                                                                                                                     |

<a id="what-the-web-service-can-do"></a>

## O que o serviço web pode fazer

Enquanto a **API REST** estiver desativada, as páginas web são só de leitura quando acedidas a partir de outro dispositivo.

- **Alterar o endereço do Home Assistant**: apaga a credencial guardada, salvo se fornecer uma nova ao guardar a alteração. A mudança pode interromper a ligação.
- **Reproduzir multimédia**: aceita qualquer URL HTTP ou HTTPS. O HTTPS usa o repositório de confiança do sistema e a verificação normal do nome do anfitrião. Com o Panel Assistant 1.1 e a aplicação do painel 1.1, o painel também confia no certificado do seu próprio Home Assistant.
- **Alterar o perfil**: guardar, ativar ou repor uma versão anterior pode alterar os controladores de hardware e as funcionalidades disponíveis após o reinício do serviço.
- **Fornecer dados de diagnóstico**: `GET /diag` devolve informações sobre o dispositivo e as suas funcionalidades.
- **Ver e controlar o ecrã**: através do acesso root, do processo auxiliar ou do serviço de acessibilidade. As capturas de ecrã através do serviço de acessibilidade exigem o Android 11 ou posterior.
- **Instalar componentes**: compilações do ha-paneld ou da versão mínima da aplicação móvel do Home Assistant com signatário predefinido.
- **Instalar um APK**: instala outras aplicações a partir de um ficheiro carregado ou de uma ligação `https`. Exige acesso root ou o processo auxiliar. Estas aplicações não têm um signatário predefinido, por isso verifique o signatário apresentado antes de as instalar.
- **Criar e restaurar cópias de segurança**: uma cópia de segurança completa pode conter segredos de configuração. Com acesso root ou o processo auxiliar, pode também incluir a sessão da aplicação móvel do Home Assistant se selecionar essa opção. Use o formato cifrado `.hpb`.

<a id="browser-checks"></a>

## Verificações do navegador

O [`OriginGuard`](https://github.com/panel-assistant/android/blob/main/app/src/main/kotlin/io/panelassistant/android/http/OriginGuard.kt) protege contra a falsificação de pedidos entre sites (CSRF) e a reassociação de DNS.

- **Alterações** (`POST`, `PUT`, `PATCH`, `DELETE`): o valor de `Origin`, se não estiver em branco, ou, em alternativa, o de `Referer` tem de corresponder ao `Host` do pedido. Se algum destes cabeçalhos for enviado, o pedido é recusado se faltar `Host` ou se não for possível ler a origem. Os pedidos sem nenhum dos dois cabeçalhos passam a verificação, como os do curl e do `rest_command` do Home Assistant.
- **Verificação de Host**: aplica-se a todos os métodos HTTP. Os pedidos sem o cabeçalho `Host` passam a verificação, tal como os que usam os nomes abaixo. Os restantes nomes são recusados. Nesse caso, use o endereço IP do painel.
  - Endereços IP, `localhost` e `*.local` (mDNS).
  - O nome de anfitrião e o nome de dispositivo do próprio painel, isoladamente ou com o domínio de pesquisa da sua rede.
  - Nomes indicados em `http_allowed_hosts`.
- **Pedidos `GET` ativos** (captura, subprocesso, recolha de amostras ou atualização da rede): o pedido é recusado se `Sec-Fetch-Site` tiver o valor `cross-site` ou `same-site`.
  - Nos restantes casos, se for fornecido um valor em `Origin` ou `Referer`, este tem de corresponder ao anfitrião do pedido.
  - Os pedidos que parecem vir de um navegador e não incluem nenhum destes cabeçalhos são recusados. Os pedidos de automação sem cabeçalhos passam a verificação.
- **Pedidos `GET` normais**: só se aplica a verificação de Host.

<a id="root-helper"></a>

## Processo auxiliar root

- **Quem pode fazer chamadas**: ambas as partes verificam os identificadores de utilizador (`SO_PEERCRED`). O servidor tem de ser root e o cliente tem de ser o ha-paneld ou root. Uma shell ADB normal é recusada.
- **Comandos**: os comandos normais estão sujeitos a uma lista de permissões e à filtragem de caracteres. Um comando administrativo, disponível apenas para os clientes indicados, permite executar qualquer programa como root, com limites de tempo e de volume de dados devolvidos.
- **Sessão da aplicação móvel do Home Assistant**: a cópia de segurança e o restauro limitam-se a um pacote autorizado e a ficheiros predefinidos.

<a id="downloads"></a>

## Transferências

O [`AppInstaller`](https://github.com/panel-assistant/android/blob/main/app/src/main/kotlin/io/panelassistant/android/util/AppInstaller.kt) descarrega APKs exclusivamente por HTTPS, incluindo em todos os redirecionamentos. Em seguida, a verificação do signatário e do pacote bloqueia qualquer APK substituído, exceto ao usar **Instalar um APK**.

Para as atualizações do WebView, o URL HTTPS, a versão, a soma de verificação e o hash do signatário são compilados na aplicação. Uma atualização que inicie só é executada se o fornecedor instalado, o signatário, a versão do Android, a ABI e a via de instalação forem compatíveis.

<a id="profiles"></a>

## Perfis

Os ficheiros de perfil são tratados como dados não fiáveis. Só podem selecionar controladores compilados no ha-paneld. Não podem conceder permissões nem conter comandos de shell, operações para o processo auxiliar, código nativo ou scripts.

- **Panel Assistant 1.1**: **Verificar** valida o ficheiro, mas não avisa se houver definições de risco. [Procure essas definições](/pt-pt/reference/profiles/architecture/#before-you-save-or-activate) antes de guardar, pois esta ação pode atualizar todos os painéis que seguem o perfil.
- **Página Perfil da versão 1.0**: a pré-visualização destaca as declarações de risco. O YAML a guardar tem de corresponder exatamente ao que pré-visualizou e fica guardado como uma revisão imutável. Em seguida, ativa essa revisão com o hash exato correspondente.
- **Arranque**: em caso de falha, a aplicação repõe a última revisão conhecida como funcional.
- **Hardware**: cada controlador valida os seus parâmetros relevantes para a segurança. As declarações nunca substituem as verificações em tempo de execução do acesso root, do processo auxiliar ou do hardware.

Consulte a [arquitetura dos perfis](/pt-pt/reference/profiles/architecture/).
