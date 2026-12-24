---
title: Shelly Wall Display X2i
description: Dados de hardware do Shelly Wall Display X2i, um painel RK3326-S de 6,9 polegadas com Android 11, nome de código Jenna, medido numa unidade física.
vendor: Shelly
model: Wall Display X2i
soc: RK3326-S
android: '11'
screen: 6,9 polegadas, 1440 × 720
support: Completo
root: 'Não é necessário root; a configuração exige depuração USB, cujo desbloqueio depende do firmware'
webview_ships_with: 'Chromium 131.0.6778.200 no firmware 2.5.4'
webview_can_reach: 'Chromium 131 — apenas do fabricante, conforme medido antes do firmware 2.8.5; não havia fornecedor mais recente assinado pela Shelly. A versão 2.8.5 acrescenta um WebView selecionável pelo proprietário; os respetivos fornecedores não foram verificados neste X2i. O Chromium 131 já não recebe correções de segurança do projeto Chromium'
released: '2025-12 (estimativa)'
evidence: [bench, mostly-open, firmware, documented]
sidebar:
  label: Wall Display X2i
  order: 4
sourceCommit: a604a8cfdca999d594084f39aedb89b953bb8edf
---

:::danger[Mantenha o firmware na versão 2.8.5 ou anterior]
**Não atualize o Shelly Wall Display X2i para o firmware 2.8.6 ou 2.8.7 até que a compatibilidade dessas versões seja validada.** As versões 2.8.6 e 2.8.7 eliminam a verificação que permitia dispensar o bloqueio imposto pelo proprietário do dispositivo conforme o modelo. Acrescentam um mecanismo de vigilância `ACTION_PREFERRED_ACTIVITY_CHANGED` que, com privilégios de proprietário do dispositivo, volta a fixar incondicionalmente o iniciador Stargate da Shelly como aplicação HOME preferencial persistente sempre que a atividade principal do Stargate é executada ou a aplicação HOME muda. A versão 2.8.6 também elimina a opção **Uninstall all updates** (Desinstalar todas as atualizações), pelo que já não é possível reverter a atualização nas Definições. Consulte o [aviso de firmware da família](/pt-pt/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

:::note
**Este é o único Shelly Wall Display que foi examinado em hardware real.** As medições históricas provêm de uma única unidade comercial com firmware de fábrica 2.5.4 e, depois, 2.7.4. Desde então, foram verificadas operações específicas nas versões 2.8.2, 2.8.3, 2.8.4 e 2.8.5 durante o desenvolvimento da versão 1.0; a [secção de firmware](#firmware-and-why-the-shipped-version-matters) regista os respetivos limites. A tabela de especificações combina essas medições com os dados do produto publicados pela Shelly. O que o X2i nos ensinou sobre o firmware da Shelly também orienta o suporte do [X1i](/pt-pt/hardware/panels/shelly/wall-display-x1i/) e do [XL](/pt-pt/hardware/panels/shelly/wall-display-xl/), como explica a [página da família](/pt-pt/hardware/panels/shelly/#what-the-x2i-means-for-the-rest-of-the-line); os dados de hardware apresentados aqui pertencem apenas ao X2i.
:::

O Wall Display X2i, com nome de código de firmware **Jenna**, é um painel de 6,9 polegadas 1440×720 com Rockchip RK3326 (quatro Cortex-A35), Android 11 e arm64-v8a. A especificação da Shelly indica a variante RK3326-S; o próprio chip apenas indica a família RK3326, o que é compatível com essa indicação. Usa o canal OTA moderno **WallDisplayV2**, juntamente com o X1i, XL, Maverick e Dayna, e tem acesso à AppStore integrada.

O Panel Assistant é executado como uma aplicação Android normal. **A configuração e os controlos quotidianos medidos funcionam sem root**: instalação, concessão das suas próprias permissões, sensores, brilho, definição como ecrã inicial, desligar totalmente o ecrã e voltar a reativá-lo. As [verificações de desenvolvimento na versão 2.8.2](#firmware-and-why-the-shipped-version-matters) abrangem apenas as operações aí indicadas. O acesso root ainda permitiria algumas funções adicionais com privilégios, indicadas em [O que este firmware não tem](#what-this-firmware-does-not-have). Isto faz do X2i o Shelly Wall Display menos restritivo documentado aqui e o único com um método de instalação confirmado.

<span id="also-sold-as"></span>

## Também vendido como

Shelly Wall Display X2i, nome de código de firmware Jenna.

|            |                                                                                                                                                                                                                                                                                                                                                                               |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC        | RK3326-S segundo a especificação da Shelly; o chip indica a família RK3326, quatro Cortex-A35                                                                                                                                                                                                                                                                                 |
| Ecrã       | **1440×720**, 6,9 polegadas, 240 dpi                                                                                                                                                                                                                                                                                                                                          |
| Android    | 11 (API 30), arm64-v8a, compilação `user`                                                                                                                                                                                                                                                                                                                                     |
| WebView    | Chromium **131.0.6778.200** tal como fornecido, acima do mínimo do Panel Assistant; apenas do fabricante antes da versão 2.8.5, sem fornecedor mais recente assinado pela Shelly; as implementações de WebView selecionáveis que a Shelly introduziu na versão 2.8.5 não foram verificadas neste X2i. O Chromium 131 já não recebe correções de segurança do projeto Chromium |
| Sensores   | Proximidade e luz ambiente, ambos sensores Android normais que não precisam de permissão; **sem sensor de temperatura ou humidade**                                                                                                                                                                                                                                           |
| Microfone  | Integrado; a palavra de ativação e os comandos de voz funcionam perto do painel, mas a captação a partir do outro lado da divisão é fraca                                                                                                                                                                                                                                     |
| Relé       | Base substituível: 1 saída de série, base opcional com 2 saídas. Comutação sem root confirmada; o controlo direto pelo Panel Assistant está disponível a partir da aplicação do painel 1.0.1; consulte [Relés](#relays)                                                                                                                                                       |
| Root       | Não é necessário. A configuração usa depuração USB; consulte o [desbloqueio do modo de programador](#unlocking-developer-mode), que depende do firmware                                                                                                                                                                                                                       |
| Lançamento | Por volta de dezembro de 2025 (estimativa); a Shelly lançou discretamente o X2i na Europa por volta de 22 de dezembro de 2025 ([notícia do lançamento, Notebookcheck, dezembro de 2025](https://www.notebookcheck.net/Shelly-quietly-launches-new-Wall-Display-XL-smart-home-hub.1190942.0.html))                                                                             |

<span id="unlocking-developer-mode"></span>

## Desbloquear o modo de programador

O desbloqueio oculto abaixo foi confirmado num X2i com firmware anterior, incluindo a versão 2.5.4. A sua disponibilidade depende do firmware: um [relato de proprietário na versão 2.8.4](https://github.com/RapierXbox/ShellyElevate/issues/125) indica que a sequência em <span lang="en">About Device</span> já não abre o modo de programador. Esse relato não demonstra uma remoção permanente nem o comportamento de todos os modelos. Se o desbloqueio não estiver disponível, peça à Shelly o procedimento de modo de programador suportado para o seu modelo e firmware exatos antes de tentar instalar.

No firmware confirmado, abra <span lang="en">**Settings → General → About Device**</span> (Definições → Geral → Acerca do dispositivo) e toque nos **valores** à direita nestas duas linhas, por esta ordem:

> <span lang="en">**FW Version:**</span>, <span lang="en">**Hardware Revision:**</span>, <span lang="en">**FW Version:**</span>, <span lang="en">**FW Version:**</span>, <span lang="en">**Hardware Revision:**</span>, <span lang="en">**FW Version:**</span>, <span lang="en">**Hardware Revision:**</span>, <span lang="en">**Hardware Revision:**</span>

![O ecrã About Device do X2i. Um cartão Hardware Information lista o número de série, o ID do dispositivo, o ID numérico do dispositivo e a revisão de hardware, com os três primeiros valores ocultados nesta captura; um cartão Software Information abaixo lista FW Version, FW Date, WebView e WebView Version. Na linha Hardware Revision do cartão superior e na linha FW Version do inferior, o valor à direita tem um contorno contínuo e a etiqueta à esquerda tem um contorno tracejado. Por baixo dos cartões estão um interruptor de relatórios de falhas e um botão Check for update.](../../../../../../assets/shelly-x2i-developer-mode-taps.png)

**Toque nos dois valores com contorno contínuo. Se nada se abrir, repita a mesma sequência nas duas etiquetas com contorno tracejado.** Desbloqueámos dois X2i. Um só reagiu aos toques nos valores e o outro só aos toques nas etiquetas. Ambos tinham o firmware 2.5.4 e desconhecemos o motivo da diferença.

Tocar nos títulos dos cartões <span lang="en">Hardware Information</span> e <span lang="en">Software Information</span> não tem qualquer efeito. Tocar nos locais corretos não garante que o desbloqueio esteja disponível no seu firmware.

O ecrã regressa à vista inicial após alguns segundos de inatividade, pelo que deve tocar a um ritmo constante em vez de fazer pausas para verificar entre toques.

No firmware anterior medido, as opções <span lang="en">Developer options</span> (Opções de programador) e <span lang="en">USB debugging</span> (Depuração USB) apareceram então em <span lang="en">Settings</span>. Um cabo USB-A para USB-C ligou o painel ao adb, **sem pedido de autorização para aceitar no ecrã**. Estas observações não demonstram o mesmo comportamento de configuração em firmware posterior.

Não se conhece nenhum método para ativar ADB em rede no X2i sem computador, pelo que, depois de a depuração USB estar disponível, deve instalar por USB com o [instalador no navegador](/pt-pt/install/install-over-usb/).

:::caution
Um cabo USB-C para USB-C **não** alimenta o painel nem permite que o computador o detete. A porta USB está ligada para alimentação de um anfitrião USB tradicional, pelo que uma fonte USB-C nunca disponibiliza a alimentação. Use um cabo USB-A para USB-C, como especifica a própria documentação da Shelly.

**O tipo de cabo não é tudo, e este detalhe pode desperdiçar uma tarde.** Um cabo que alimenta perfeitamente este painel pode ainda assim não transmitir dados, e o ecrã acende em ambos os casos. Aqui foram precisos cinco cabos. Consulte [Ligar um painel a um computador](/pt-pt/hardware/panels/shelly/#connecting-a-panel-to-a-computer) na página da família.

Tenha também em conta que **os terminais dos relés ficam inativos enquanto o painel funciona com alimentação USB**. O comportamento dos relés só pode ser verificado com o painel ligado à rede elétrica através da sua base de alimentação.
:::

<span id="installing-panel-assistant"></span>

## Instalar o Panel Assistant

O [instalador no navegador](/pt-pt/install/install-over-usb/) concluiu a instalação numa unidade de fábrica por USB, sem root: instalou a aplicação e concedeu todas as permissões necessárias, incluindo acessibilidade, alteração de definições e apresentação sobre outras aplicações. A partir daí, o Panel Assistant 1.0 termina a configuração do X2i:

- **Concede a única permissão adicional necessária para desligar totalmente o ecrã.** O firmware da Shelly mantém o ecrã ligado enquanto o painel recebe alimentação, e a aplicação precisa de permissão para suspender esse comportamento enquanto o ecrã está desligado e repô-lo depois. O Panel Assistant concede-a na configuração e novamente após cada atualização.
- **Define o tamanho da apresentação e do texto** adequados a este ecrã, para que o painel de controlo e as próprias páginas do painel tenham a escala correta desde o primeiro arranque.
- **Desativa a sobreposição da Shelly no canto**, o pequeno controlo Shelly que o firmware apresenta sobre todas as aplicações, deixando o painel de controlo limpo. Com a barra de navegação visível e o respetivo iniciador definido como <span lang="en">**Auto**</span>, abra <span lang="en">**Launcher**</span> (Iniciador) e selecione a aplicação Shelly se aparecer na lista de aplicações, como aconteceu no X2i medido.
- **Guia-o pela configuração de proximidade.** Alguns movimentos da mão à frente do painel ensinam-lhe como são os estados perto e desimpedido, permitindo reativar o ecrã com um aceno.

Há dois pormenores de configuração que convém conhecer antes de começar:

- **A ligação ao Wi-Fi faz-se no painel durante a instalação.** Um painel acabado de sair da caixa ainda não tem rede. Assim que a aplicação fica instalada, o instalador USB abre as definições de Wi-Fi no X2i através do cabo, aguarda enquanto o liga aí e prossegue diretamente para a configuração no mesmo separador do navegador. Se ignorar este passo, pode ligar ao Wi-Fi mais tarde a partir de **Definições de rede** no ecrã do painel.
- **A configuração tenta definir o Panel Assistant como aplicação inicial e verifica o resultado.** Siga qualquer instrução de seleção que ainda seja apresentada, se necessário. Defini-lo como aplicação inicial funciona sem root e, depois, mantém essa função de forma fiável. O mecanismo de regresso ao ecrã inicial da Shelly não a retoma.

<span id="screen-off-and-waking"></span>

## Desligar e reativar o ecrã

A partir do Panel Assistant **1.0**, a aplicação do painel desliga totalmente a retroiluminação do X2i através da API Stargate local da Shelly, sem root, mantendo o Android acordado. O primeiro gesto de reativação é consumido para que não acione também o painel de controlo. As versões anteriores apenas conseguiam reduzir o brilho.

**Se a proteção por palavra-passe da Shelly estiver ativada**, a API do ecrã exige autenticação Digest. Se a API local não conseguir desligar o ecrã, a aplicação tenta o tempo limite do ecrã do Android e, depois, o bloqueio de ecrã por administrador do dispositivo, se disponível. Se nenhum funcionar, pode reduzir o brilho em alternativa. O Home Assistant pode pedir que o ecrã seja ligado depois da suspensão do Android. Na [verificação de firmware](#firmware-and-why-the-shipped-version-matters), o ecrã voltou depois de removida a proteção por palavra-passe da Shelly.

Os métodos de reativação são:

- **Toque.** Um único toque reativa o painel; não é necessário tocar duas vezes.
- **Aceno ou aproximação.** O Panel Assistant acompanha o sensor de proximidade e reativa o painel quando alguém se aproxima. Isto exige calibrar a proximidade durante a configuração.
- **Home Assistant.** Ligue o ecrã do painel manualmente ou através de uma automatização.

A calibração de proximidade também permite manter o painel acordado enquanto alguém permanece por perto. Estas capacidades foram estabelecidas nas medições anteriores; as [verificações de desenvolvimento na versão 2.8.2](#firmware-and-why-the-shipped-version-matters) abrangem reativação injetada e recuperação pelo Home Assistant, mas as verificações com toque físico e proximidade continuam por realizar. O X2i não tem botão físico nem ecrã de bloqueio a ultrapassar depois de reativado.

<span id="sensors"></span>

## Sensores

A proximidade e a luz ambiente estão disponíveis através da API normal de sensores do Android e não precisam de permissão. O Panel Assistant indicou que lia a proximidade pelo seu método Sensortek em bruto, em vez do sensor Android, que o seu próprio diagnóstico identifica como `driver_raw16`, e apresenta-a como um sinal com intervalo de valores em vez de um indicador perto ou longe. Em qualquer dos casos, lê-os como uma aplicação normal, sem privilégios. O sensor de proximidade está registado como sensor de reativação e continua a enviar leituras com o ecrã totalmente desligado, o que permite reativar com um aceno. Ambos os componentes são dispositivos Sensortek STK3A5x no mesmo endereço I²C.

O X2i **não tem botões físicos**. O mapeamento dos botões frontais F1–F4 do XL não se aplica a este modelo.

O X2i **não tem sensor de temperatura nem de humidade**, pelo que o próprio painel não disponibiliza leituras do ambiente da divisão.

<span id="relays"></span>

## Relés

A base de alimentação do X2i disponibiliza `/sys/class/strelay/relay1` e `relay2`, com permissões de leitura e escrita para todos. Escritas sem privilégios comutaram os contactos de forma audível na unidade medida. **O controlo direto dos relés pelo Panel Assistant está disponível a partir da aplicação do painel 1.0.1**, usando estes ficheiros como uma aplicação normal quando o perfil selecionado declara o método e a aplicação em execução consegue lê-los e escrever neles. Isto não demonstra controlo de relés em todos os modelos Shelly.

Há duas condições neste método medido:

- Os relés ficam inativos quando o painel recebe alimentação por USB. Precisam de alimentação da rede elétrica através da base.
- O firmware medido está em modo permissivo. Uma atualização de firmware que aplique uma política de recusa de acesso pode bloquear a aplicação, mesmo que as permissões dos ficheiros pareçam inalteradas.

Os controlos dos relés aparecem no Home Assistant quando o perfil do painel e o firmware em execução os suportam.

<span id="what-this-firmware-does-not-have"></span>

## O que este firmware não tem

- **Sem Recentes.** O firmware ignora a tecla <span lang="en">Recents</span>, e a ação de acessibilidade <span lang="en">Recents</span> do Android também não faz nada; ambos foram testados com uma aplicação normal e com <span lang="en">Settings</span> em primeiro plano. A causa está abaixo de ambos: o sistema regista que o diretório de tarefas recentes não existe, pelo que nenhum método pode apresentar um seletor de tarefas. O Panel Assistant disponibiliza <span lang="en">Back</span> (Voltar) e <span lang="en">Home</span> (Início) neste painel, sem controlo <span lang="en">Recents</span>.
- **Sem câmara.** O firmware declara funcionalidades de câmara sem hardware correspondente, e o Android não enumera nenhuma câmara. O perfil também não declara uma, pelo que o Panel Assistant corretamente não disponibiliza nenhuma aqui.
- **Sem root.** Não existe `su` nem método suportado para obter root a partir da shell de origem. A configuração e a utilização diária do painel não precisam de root, e o Panel Assistant instala e atualiza a aplicação neste painel sem ele. Reiniciar a partir da aplicação do painel continua a exigir root. A barra de navegação pode abrir a interface da Shelly no firmware medido, como descrito em [Instalar o Panel Assistant](#installing-panel-assistant). O Android 11 ou mais recente também pode disponibilizar capturas de ecrã e toques através do serviço de acessibilidade ativado, sem root. Os toques remotos continuam sujeitos às definições de segurança. Os relés integrados são descritos acima.

<span id="firmware-and-why-the-shipped-version-matters"></span>

## Firmware e importância da versão fornecida

A unidade examinada aqui chegou de fábrica com a versão **2.5.4** e foi depois atualizada para **2.7.4**, **2.8.2** e **2.8.3**; as verificações abaixo provêm dessas versões. Mais tarde, foi verificada nas versões 2.8.4 e 2.8.5, conforme registado na [página da família](/pt-pt/hardware/panels/shelly/#firmware-versions-that-affect-third-party-apps). A atualização 2.7.4 observada alterou a propriedade do dispositivo sem interromper o Panel Assistant:

- Na versão 2.5.4, **não existe proprietário nem administrador do dispositivo**.
- **A versão 2.7.4 instala o iniciador da Shelly como proprietário do dispositivo.** Na unidade examinada aqui, isso não retirou nada ao Panel Assistant: continuou como ecrã inicial, manteve-se em execução e ligado ao Home Assistant, e o proprietário do dispositivo não impõe restrições às outras aplicações. A partir da versão 2.7.4, o iniciador da Shelly é um pacote protegido e não pode ser desativado; a versão de fábrica 2.5.4 comportava-se de forma diferente, pelo que não deve contar com essa possibilidade.
- **A versão 2.8.3 mantém o mesmo proprietário do dispositivo, ainda sem restrições.** Os ficheiros de propriedade não mudaram desde a versão 2.7.4, e o iniciador da Shelly não impede a instalação de outras aplicações, a utilização de adb nem a execução de um serviço de acessibilidade. Em **2026-10-15**, uma instalação nova de uma versão de pré-visualização do Panel Assistant 1.0 através do método em rede do Home Assistant foi concluída na versão 2.8.3, e o painel passou a mostrar o seu painel de controlo do Home Assistant.
- **O pacote de segurança 2.8.5**, uma transferência separada da atualização 2.8.5 normal, ativou a autorização de chaves adb no X2i testado: o adb passou a pedir que a chave fosse aceite no ecrã. Isto não descreve o pacote normal, firmware anterior nem outros modelos.

Conforme verificado em **2026-10-12**, ambos os canais de firmware disponibilizam a versão **estável 2.8.3**, compilação `20261012-141904/2.8.3-48174502c`, sem nenhuma versão beta disponível. Em **2026-10-13**, um X2i com a versão **2.8.3**, compilação `20261012-141904/2.8.3-48174502c`, foi verificado com uma compilação assinada durante o desenvolvimento do Panel Assistant **1.0**. A atualização de firmware do fabricante preservou as definições da aplicação, a seleção do ecrã inicial e a ligação ao Home Assistant. As operações medidas abaixo também foram verificadas na versão 2.8.2, compilação `20261008-101206/2.8.2-7bb488885`:

- **Restauro de definições:** foram restauradas 84 definições suportadas; a supressão do som de arranque e o ADB em rede estavam explicitamente indisponíveis e foram ignorados. Não foi comunicada nenhuma falha de restauro ou de reversão. Foi verificado um restauro real na versão 2.8.3 após a atualização do fabricante.
- **Atualização pelo Panel Assistant, apenas na versão 2.8.2:** uma atualização normal no local foi concluída através do Home Assistant, aceitando a confirmação <span lang="en">Install</span> (Instalar) do Android. A aplicação manteve as definições e continuou como ecrã inicial, e o Home Assistant indicou que estava saudável no final. Não foi preciso reiniciar, repor nem desinstalar. Este método não foi qualificado na versão 2.8.3.
- **Brilho no arranque e após reinício:** o brilho pedido foi mantido no arranque e após reinício. Depois de desligar o ecrã pela API e de uma reativação injetada, o brilho manteve-se aos 5 e 30 segundos; quando os comandos de brilho se sobrepuseram, prevaleceu o mais recente. O primeiro gesto injetado foi consumido em vez de abrir o menu do painel de controlo por baixo.
- **Controlo do ecrã:** desligar o ecrã pela API funcionou com a autenticação Shelly desativada. Com proteção por palavra-passe ativada, a suspensão do Android serviu de alternativa, e o pedido de ligar o ecrã pelo Home Assistant recuperou o painel depois de removida a proteção por palavra-passe. Um toque injetado não reativou o painel suspenso nesse teste; a reativação com toque físico e proteção por palavra-passe continua por qualificar.

Estes testes abrangem apenas essas operações; as correções do controlo do ecrã foram lançadas na versão 1.0. Não demonstram compatibilidade total com nenhum dos firmwares. Continuam por qualificar o toque com um dedo real e as medições emparelhadas de proximidade perto/longe e de luz ambiente. O controlador de proximidade estava saudável, mas ainda precisava de calibração. Inclua a versão de firmware ao comunicar um problema após uma atualização.

Entre as versões **2.8.0** e **2.8.5**, os modelos modernos disponibilizavam <span lang="en">**Uninstall all updates**</span> (Desinstalar todas as atualizações) para regressar à versão da aplicação do fabricante fornecida de origem. **O firmware 2.8.6 elimina esta opção** e passa a bloquear incondicionalmente a aplicação HOME através do proprietário do dispositivo em todos os modelos WallDisplayV2 (`X2i`, `X1i`, `U1`, `D1` e `XL`). A versão 2.8.7 mantém este bloqueio. A primeira geração (`WallDisplay`) compila uma implementação vazia de `DeviceAdminBridge`. Mantenha o X2i na versão **2.8.5 ou anterior** até que a compatibilidade do firmware 2.8.6 e posteriores seja validada. A versão 2.5.4 fornecida nesta unidade é anterior à 2.6.2, pelo que a Shelly indica que essa operação também repõe as definições de fábrica. Antes disso, guarde cópias de segurança separadas das definições do Panel Assistant e da Shelly; nenhuma delas é uma imagem de restauro completa do Android. Não foi verificada a preservação do Panel Assistant durante a operação. Consulte as [notas de recuperação da família](/pt-pt/hardware/panels/shelly/#returning-to-the-shipped-version) para os limites exatos.

Consulte a [página da família Wall Display](/pt-pt/hardware/panels/shelly/) para os endpoints OTA do canal `WallDisplayV2` e o histórico de versões de firmware.

<span id="lower-level-access"></span>

## Acesso de nível inferior

Para completar a informação, e não por o Panel Assistant precisar de alguma destas funções:

- `adb reboot loader` coloca o painel no modo Loader da Rockchip, no qual a tabela de partições é lida sem problemas. **Limitação de leitura a partir dos 32 MiB:** as leituras a partir do LBA absoluto `65536` (32,0 MiB) devolvem bytes de preenchimento `0xCC`, apesar de indicarem código de saída 0. Isto trunca `boot` após 7 MiB e corrompe as imagens de `recovery`, `super`, `stback` e `userdata`. Este método não permite obter imagens completas fiáveis. Verifique as assinaturas binárias dos ficheiros e nunca grave `security` ou `trust` de outra unidade.
- O modo Maskrom recusa um loader sem assinatura: a ROM de arranque exige uma assinatura.
- O bootloader indica estar seguro e bloqueado. O método de root da comunidade altera a partição de arranque em utilização, e não existe uma imagem de recuperação verificada para restaurar essa partição na unidade examinada aqui. O Panel Assistant não usa nenhuma modificação deste tipo.

<span id="source"></span>

## Fonte

[Base de conhecimento do Shelly Wall Display X2i](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2i).
