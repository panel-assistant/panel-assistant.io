---
title: Encontrar um bom painel
description: Um guia de compra para quem ainda não tem um painel de parede. Saiba por que razão um painel de um fabricante pouco conhecido é muitas vezes uma compra melhor do que um ecrã inteligente de uma grande marca, quais os receios que têm fundamento e o que convém verificar antes de pagar.
sourceCommit: 4c4363fb17bb354237170a8254b0b35ef2cf5a01
---

**O painel mais fácil de usar no dia a dia vem muitas vezes de um fabricante de que nunca ouviu falar.** O anúncio dá poucas informações, o painel vende-se sob várias marcas e, em regra, não traz documentação. Mas foi concebido para a parede e muitas vezes vem com uma versão normal do Android que permite o acesso à depuração. É esse o acesso de que precisa para instalar o Panel Assistant.

Com um ecrã inteligente de uma marca bem conhecida, a aposta é inversa. O hardware é de boa qualidade, mas o software foi concebido para manter o ecrã preso ao fabricante. Alguns modelos permitem o acesso sob certas condições. Noutros, o Panel Assistant nem sequer funciona com o firmware de origem.

<a id="two-kinds-of-panel"></a>

## Dois tipos de painel

|                    | Painel de um fabricante pouco conhecido                                                                                                                                                                                                               | Ecrã inteligente de uma grande marca                                                                                                                                                                                                                                                                |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Antes de comprar   | Há pouca informação. As nossas [páginas de hardware](/pt-pt/hardware/) registam o que há dentro de cada painel que conhecemos e os [outros nomes](/pt-pt/install/supported-panels/#suporte-dos-painéis-e-relatos-de-proprietários) com que é vendido. | Há muita informação, tanto do fabricante como de análises ao produto.                                                                                                                                                                                                                               |
| Instalação         | Na maioria dos painéis em [Escolher um painel](/pt-pt/install/supported-panels/), é possível instalar o Panel Assistant com o firmware de origem.                                                                                                     | O [Aqara Panel Hub S1 Plus](/pt-pt/hardware/panels/aqara/panel-hub-s1-plus/), o [Echo Show](/pt-pt/hardware/panels/amazon/echo-show-5-gen2/) com Fire OS e o [Lenovo ThinkSmart View](/pt-pt/hardware/panels/lenovo/thinksmart-view/) vêm bloqueados e exigem que o proprietário prepare o Android. |
| Condições          | O fabricante não impõe condições depois da instalação do Panel Assistant.                                                                                                                                                                             | É possível instalar o Panel Assistant num [Meta Portal](/pt-pt/hardware/panels/meta/), mas é preciso manter a sessão iniciada numa conta Meta. A ligação de depuração perde-se a cada reinício.                                                                                                     |
| Concebido para     | A parede, com montagem em caixa de aparelhagem e, em alguns modelos, relés, LED, botões e sensores de climatização.                                                                                                                                   | Uma mesa, com o assistente do fabricante e videochamadas.                                                                                                                                                                                                                                           |
| Motor do navegador | Muitas vezes já vem desatualizado. Em muitos modelos, [é possível atualizá-lo](/pt-pt/hardware/guides/update-the-webview/).                                                                                                                           | Depende do que o fabricante permite. No Portal 10" (2.ª geração), é o Chromium 138, que deixou de receber correções de segurança.                                                                                                                                                                   |
| Onde comprar       | Novo, a vendedores em plataformas de comércio online.                                                                                                                                                                                                 | Muitas vezes, só em segunda mão. A Meta deixou de vender o Portal em 2022.                                                                                                                                                                                                                          |

<a id="panels-that-run-on-their-own-firmware"></a>

## Painéis que funcionam com o firmware de origem

O Panel Assistant já funcionou em cada um destes painéis com o firmware do fabricante. Estão divididos consoante a página de hardware documente ou não o primeiro passo, que é ativar a depuração. O nível de suporte é o mesmo das [páginas de hardware](/pt-pt/hardware/#panels).

<a id="set-up-from-the-makers-firmware-with-the-steps-recorded"></a>

### Configuração com o firmware do fabricante e passos documentados

| Painel                                                                                                                             | Suporte           | O que verificar primeiro                                                                                                                                                                                                                       |
| ---------------------------------------------------------------------------------------------------------------------------------- | ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Sonoff NSPanel Pro 86P](/pt-pt/hardware/panels/sonoff/nspanel-pro-86p/) e [120P](/pt-pt/hardware/panels/sonoff/nspanel-pro-120p/) | Full              | A partir da versão 1.4 do firmware, o modo de programador deixou de estar nas definições. A [tabela de versões](/pt-pt/hardware/panels/sonoff/#firmware-quirks-by-version) indica o que cada versão permite.                                   |
| [Tuya TPA10](/pt-pt/hardware/panels/tuya/tpa10/)                                                                                   | Full              | Tanto o acesso à depuração como o motor do navegador dependem da versão do firmware. A página de hardware indica as versões referidas pelos proprietários.                                                                                     |
| [Shelly Wall Display X2i](/pt-pt/hardware/panels/shelly/wall-display-x2i/)                                                         | Full              | A possibilidade de desbloquear o modo de programador [depende do firmware](/pt-pt/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode).                                                                                          |
| [Meta Portal 10" (2.ª geração)](/pt-pt/hardware/panels/meta/portal-10-gen2/)                                                       | Preliminary       | É preciso manter a sessão iniciada numa conta Meta e voltar a ativar a depuração após cada reinício. Leia [Antes de comprar](/pt-pt/hardware/panels/meta/portal-10-gen2/#before-you-buy).                                                      |
| [Smatek S9E](/pt-pt/hardware/panels/smatek/s9e/)                                                                                   | Community-tested  | A depuração pela rede na porta 5555 está ativa no arranque nas duas compilações examinadas. Confirme se a variante que está a comprar funciona com alimentação da rede elétrica ou por PoE ou corrente contínua.                               |
| [Electron WF2489T](/pt-pt/hardware/panels/electron/wf2489t/), também vendido como Apolosign WF2489T e ZHICAI SMT1019               | Community-tested  | Com o firmware de origem V1.0A, use as opções de programador normais do Android 14. Com o V2.0 do fornecedor, a depuração por USB e pela porta 5555 está ativa no arranque. As compilações de origem e do fornecedor diferem no acesso root.   |
| [Sunworld YC-SM55P](/pt-pt/hardware/panels/sunworld/yc-sm55p/)                                                                     | Community-tested  | A depuração por USB e pela porta 5555 está ativa no arranque na compilação de Android 14 examinada. Os anúncios também oferecem Android 11 ou 13. Confirme que versão está a comprar.                                                          |
| [Sonoff NSPanel Pro Gen2 86](/pt-pt/hardware/panels/sonoff/nspanel-pro-gen2-86/)                                                   | Owner report only | O firmware examinado da versão 4.8.0 à 4.9.6 segue o mesmo procedimento do eWeLink para ativar o modo de programador. Os relatos de dispositivos reais continuam a referir-se a duas unidades de um proprietário com as versões 4.6.0 e 4.7.0. |

<a id="running-but-the-first-step-is-not-yet-recorded"></a>

### Funcionam, mas o primeiro passo ainda não está documentado

Pergunte ao vendedor como ativar a depuração por USB no firmware com que o painel é fornecido e confirme que a porta USB permite a transferência de dados.

| Painel                                                                                                  | Suporte           | O que verificar primeiro                                                                      |
| ------------------------------------------------------------------------------------------------------- | ----------------- | --------------------------------------------------------------------------------------------- |
| [Electron WF1589T](/pt-pt/hardware/panels/electron/wf1589t/)                                            | Full              | Como ativar a depuração. Todos os passos seguintes estão documentados.                        |
| [Electron SMT156](/pt-pt/hardware/panels/electron/smt156/)                                              | Community-tested  | Como ativar a depuração.                                                                      |
| [Portworld YC-SM10P](/pt-pt/hardware/panels/portworld/yc-sm10p/), também vendido como Sunworld YC-SM10P | Community-tested  | Há duas variantes à venda com este nome. Os relatos referem-se à que tem RK3566 e Android 11. |
| [Electron SMT97T](/pt-pt/hardware/panels/electron/smt97t/)                                              | Owner report only | Um relato de um proprietário.                                                                 |

<a id="where-you-live"></a>

## O que depende do lugar onde vive

Há três aspetos que dependem do lugar onde vive.

- **A caixa de aparelhagem.** As dimensões das caixas variam de país para país. O [Sonoff NSPanel Pro](/pt-pt/hardware/panels/sonoff/) é vendido nas versões 86P e 120P, com nomes que correspondem às caixas de 86 mm e de 120 mm. O [NSPanel Pro Gen2 86](/pt-pt/hardware/panels/sonoff/nspanel-pro-gen2-86/) foi concebido para a caixa europeia de 86 mm. Confirme que a parte de trás do painel cabe na sua caixa.
- **Alimentação e relés.** Um modelo pode estar disponível em variantes para alimentação pela rede elétrica, Power over Ethernet e baixa tensão. O [Smatek S9E](/pt-pt/hardware/panels/smatek/s9e/) é vendido para 100–240 V CA e, na variante S9PE-NZ, para PoE ou 9–24 V CC. Verifique se os valores nominais dos relés são adequados à carga que vai ligar e desligar. Para o NSPanel Pro Gen2 86, são anunciados 5 A por relé e 10 A no total para cargas resistivas. Outros tipos de carga podem exigir um limite inferior. Para que os relés funcionem, o painel tem de estar ligado à rede elétrica. No [Shelly Wall Display X2i](/pt-pt/hardware/panels/shelly/wall-display-x2i/), os relés ficam inativos enquanto a alimentação for por USB.
- **O nome no anúncio.** O [Aqara Panel Hub S1 Plus](/pt-pt/hardware/panels/aqara/panel-hub-s1-plus/) tem um identificador de modelo para a Europa, os EUA, a Austrália e a Coreia, e outro para a China. O [Tuya T6E](/pt-pt/hardware/panels/tuya/t6e/) também é vendido pela Smatek, Zemismart, Avatto e MOES. Em [Escolher um painel](/pt-pt/install/supported-panels/) encontra todos os nomes que conhecemos, cada um com uma ligação para a página do hardware correspondente.

<a id="what-about-a-tablet"></a>

## E se usar um tablet?

Continuamos a desaconselhar a colocação de um tablet na parede. É preciso passar um cabo de alimentação até ao tablet, e é difícil escondê-lo. A bateria fica ligada à corrente durante anos, e uma bateria de lítio pode representar um risco de incêndio. Um tablet antigo pode parecer uma opção barata, mas muitas vezes já não recebe atualizações de segurança e tem dificuldade em apresentar um painel de controlo moderno. Um painel de parede encaixa numa caixa de aparelhagem, recebe alimentação da parede e fica com um acabamento discreto, sem nenhuma bateria para carregar.

<a id="the-fears-honestly"></a>

## Quais os receios que têm fundamento?

A maioria das histórias assustadoras resume-se a uns poucos problemas. Alguns são reais, mas a maioria já está resolvida.

<a id="real-so-check-before-you-buy"></a>

### Problemas reais a verificar antes de comprar

- **Os terminais de ponto de venda têm o aspeto certo, mas são a pior aposta.** Um terminal de caixa ou de pedidos (EPOS) pode parecer um painel de parede elegante, mas estes terminais estão quase certamente entre os dispositivos Android mais bloqueados que se pode comprar. São também os que têm menos probabilidades de executar o Panel Assistant.
- **Alguns painéis Tuya de 4 polegadas com o mesmo aspeto usam Linux.** Há anúncios nos mercados em linha com o título «4-inch Tuya Smart Control Panel» que misturam painéis com Rockchip PX30 e Android 8.1, como o [Tuya T6E](/pt-pt/hardware/panels/tuya/t6e/), [Smatek S6E](/pt-pt/hardware/panels/smatek/s6e/) e Sznaner 86M, FX e F7, com 1–2 GB de RAM e 8 GB de eMMC, e unidades visualmente idênticas `TPP01-Z` ou Smatek `P6EL` com Rockchip RK3308 (256 MB de RAM, 256 MB de NAND SPI, Linux 5.10). Apenas os painéis PX30 com Android 8.1 executam o Panel Assistant. Os `TPP01-Z` com RK3308 e Linux não executam aplicações Android. Antes de encomendar, confirme que a unidade concreta do anúncio tem Android 8.1, PX30 e pelo menos 1 GB de RAM e 8 GB de armazenamento.
- **Alguns painéis vêm bloqueados.** Há modelos que são fornecidos com a depuração desativada e sem uma opção para a ativar. Estão agrupados em [Requerem que o proprietário prepare o Android](/pt-pt/install/supported-panels/) na página Escolher um painel. Não é possível instalar o Panel Assistant com o firmware de origem desses modelos. Os dispositivos concebidos para outras funções, como o [Lenovo ThinkSmart View](/pt-pt/hardware/panels/lenovo/thinksmart-view/) para salas de reuniões, são os que têm maior probabilidade de estar bloqueados.
- **É o firmware que determina o acesso.** [Algumas versões do firmware para o Sonoff NSPanel Pro](/pt-pt/hardware/panels/sonoff/) ocultam a opção de depuração. No Shelly Wall Display X2i, o [desbloqueio depende do firmware](/pt-pt/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode). Cada página de hardware indica o firmware com que o painel foi verificado.
- **O fabricante pode alterar as condições mais tarde.** Uma atualização pode alterar o que o painel permite fazer. A página do NSPanel Pro mantém [um registo de cada versão do firmware](/pt-pt/hardware/panels/sonoff/#firmware-quirks-by-version). A Meta não publica um método para reverter uma atualização do Portal, pelo que [a página de hardware](/pt-pt/hardware/panels/meta/portal-10-gen2/#before-you-buy) sugere que recuse a transferência da atualização durante a configuração.
- **Alguns motores de navegador não podem ser atualizados.** Só a Meta pode atualizar o motor do Portal 10" (2.ª geração), que passou para Chromium 138 em novembro de 2026. Os painéis com Android 8 ou 9 ficam pelo Chromium 138, que deixou de receber correções de segurança. Uma versão mais recente do Android dá mais margem para atualizar.
- **A memória é o fator limitante nos painéis pequenos.** Com 2 GB de RAM, um painel de controlo exigente fica limitado. A [comparação de desempenho](/pt-pt/hardware/#performance-comparison) mostra lado a lado um painel de entrada de gama, um de gama média e um de topo de gama.

<a id="mostly-solved"></a>

### Problemas em grande parte resolvidos

- **«O painel de controlo está em branco» ou «O navegador não é suportado».** Normalmente, a causa é um WebView do sistema desatualizado. O Panel Assistant pode instalar um WebView verificado em painéis compatíveis durante a configuração. O guia [Atualizar o WebView do sistema](/pt-pt/hardware/guides/update-the-webview/) abrange os restantes casos.
- **«O meu modelo não aparece em nenhuma lista.»** O Panel Assistant funciona mesmo num painel que não consta da lista, desde que cumpra [os requisitos](/pt-pt/install/supported-panels/#requisitos-do-painel) de Android 8.0 ou posterior em ARM e acesso à depuração. O perfil Generic inclui o painel de controlo, o brilho, a função de desligar o ecrã, o áudio e os sensores de série.
- **«Ninguém documenta estes painéis.»** As [páginas de hardware](/pt-pt/hardware/) indicam o que há dentro de cada painel, de onde vêm os dados e todos os nomes com que é vendido.
- **«Vou precisar de acesso root.»** Para instalar, é preciso ter acesso à depuração do Android por USB ou pela rede. O acesso root só é necessário para algumas funções adicionais em certos modelos. Cada página de hardware indica quais.
- **«Precisa de um endereço fixo na minha rede.»** O Panel Assistant continua a encontrar o painel se o endereço mudar.

<a id="check-before-you-buy"></a>

## O que verificar antes de comprar

1. **Android 8.0 ou posterior em ARM.** O anúncio costuma indicar a versão do Android. Nos painéis Tuya de 4 polegadas (`T6E`, `S6E`, `86M`), confirme também que têm PX30, 1–2 GB de RAM e 8 GB de armazenamento, para evitar receber um `TPP01-Z` semelhante com RK3308 e Linux.
2. **Procure o modelo em [Escolher um painel](/pt-pt/install/supported-panels/)** por um dos nomes com que é vendido. Se estiver na lista, leia a página de hardware, incluindo a indicação do firmware com que foi verificado. Se estiver no grupo em que o proprietário tem de preparar o Android, o Panel Assistant não pode ser instalado com o firmware de origem.
3. **Se o modelo não estiver na lista,** pergunte ao vendedor se é possível ativar a depuração por USB ou pela rede (ADB) com o firmware com que o painel é fornecido. A presença das Opções de programador nas Definições não basta, porque os fabricantes podem limitar a ligação de depuração usada pelo instalador.
4. **Verifique o encaixe e a alimentação.** Confirme as dimensões da caixa de aparelhagem, se a alimentação é pela rede elétrica, PoE ou CC e, se for comutar uma carga, os valores nominais dos relés.
5. **Escolha em função do seu painel de controlo.** Um ecrã pequeno e quadrado chega para alguns comandos. Um ecrã de 10 polegadas com mais RAM é adequado para um painel de controlo completo.
6. **Vai comprar em segunda mão um ecrã de uma grande marca?** Consulte primeiro a página de hardware para saber que condições o fabricante impõe. Um Meta Portal, por exemplo, exige que mantenha uma sessão iniciada numa conta Meta.

Quando o painel chegar, [Preparar o painel](/pt-pt/install/prepare-a-panel/) explica as duas verificações a fazer antes de o adicionar.
