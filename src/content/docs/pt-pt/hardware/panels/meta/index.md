---
title: Família Meta Portal
description: Saiba quais os modelos Meta Portal em que o Panel Assistant funciona, o que funciona em cada um, como a aplicação do painel os reconhece e o que convém saber antes de comprar um Portal usado ou ainda na caixa para o utilizar como painel de parede do Home Assistant.
vendor: Meta
panelIndex: true
sourceCommit: 8c7d72f1542ef68fa4ee7ee5cb4e71d20153e850
sidebar:
  label: Visão geral
  order: 0
---

Não foram encontradas notas de lançamento do fabricante que correspondam aos números de compilação indexados do firmware do Portal. O catálogo de firmware regista os metadados dos pacotes e as transferências arquivadas. Os anúncios de produtos da Meta não indicam o que mudou numa compilação específica.

:::note
**Foi examinado um modelo num dispositivo físico: o [Portal de 10" (2.ª geração)](/pt-pt/hardware/panels/meta/portal-10-gen2/).** A página do modelo regista as medições, o que funciona, o que não funciona e os passos de configuração relevantes. O suporte para Portal, incluindo os dois perfis Portal, está incluído a partir da versão 1.0 da aplicação do painel. Nas versões anteriores, os dispositivos Portal utilizam o perfil Genérico. O Panel Assistant 1.1 acrescenta perfis próprios para o Portal (1.ª geração), o Portal+ (1.ª geração) e o Portal Go. Toda a informação sobre os restantes modelos provém da documentação da Meta para programadores e de relatos públicos de proprietários. Ainda não foi confirmada numa unidade física.
:::

A Meta (anteriormente Facebook) vendeu o Portal como ecrã inteligente para videochamadas desde 2018 até deixar de vender modelos para consumidores em 2022 ([MobileSyrup, junho de 2022](https://mobilesyrup.com/2022/06/10/meta-is-discontinuing-all-consumer-versions-of-its-portal-smart-display/)). Todos os dispositivos Portal executam Android sob a interface própria da Meta. A documentação da Meta para programadores indica que todos os modelos têm a opção **ADB Enabled** em **Settings › Debug** ([Meta, configuração do Portal para aplicações Android](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)). Essa opção permite ao Panel Assistant instalar a aplicação do painel e faz do Portal um dos poucos ecrãs inteligentes baratos e fáceis de encontrar que podem funcionar como painel do Home Assistant sem acesso root.

É por isso uma opção interessante em segunda mão. Tem um ecrã de 10 polegadas bem construído, com câmara, microfones, altifalante e um seletor deslizante de privacidade, muitas vezes a um preço muito baixo. Tem condições que um painel concebido para instalação na parede normalmente dispensa. As principais são a necessidade de manter a sessão iniciada numa conta Meta e a perda da ligação de depuração após um reinício. Leia a [página do modelo de 10" (2.ª geração)](/pt-pt/hardware/panels/meta/portal-10-gen2/#before-you-buy) antes de comprar.

<a id="also-sold-as"></a>

## Também vendido como

Facebook Portal, Meta Portal, Portal (2nd gen), Portal 10", Portal Mini, Portal+, Portal Plus, Portal Go, modelo WD50JM (10" de 2.ª geração), nomes de código de dispositivo `omni`, `aloha`, `ohana`, `cipher` e `terry`, prefixo dos pacotes de software da Meta `com.facebook.aloha`.

<a id="models-and-support"></a>

## Modelos e suporte

| Modelo                                                                 | Lançamento | Ecrã                             | Android | Nome de código do dispositivo       | Estado no Panel Assistant                                                                                                                                                                                            |
| ---------------------------------------------------------------------- | ---------- | -------------------------------- | ------- | ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Portal (2.ª geração)**                                               | 2019       | 10,1 pol., 1280×800, horizontal  | 10      | `omni` (medido)                     | **[Preliminar](/pt-pt/hardware/panels/meta/portal-10-gen2/)** — uma unidade testada, com perfil de hardware próprio                                                                                                  |
| [Portal Mini](/pt-pt/hardware/panels/meta/portal-mini/)                | 2019       | 8 pol., 1280×800                 | 10      | `omni` (relato de um proprietário)  | Perfil de família. Por testar                                                                                                                                                                                        |
| [Portal+ (2.ª geração)](/pt-pt/hardware/panels/meta/portal-plus-gen2/) | 2021       | 14 pol., 2160×1440               | 10      | `cipher` (relato da comunidade)     | Por testar. Perfil de família                                                                                                                                                                                        |
| [Portal Go](/pt-pt/hardware/panels/meta/portal-go/)                    | 2021       | 10,1 pol., 1280×800, com bateria | 10      | `terry` (relato da comunidade)      | Por testar. Perfil próprio no Panel Assistant 1.1, ainda por confirmar numa unidade física                                                                                                                           |
| [Portal (1.ª geração)](/pt-pt/hardware/panels/meta/portal-gen1/)       | 2018       | 10,1 pol., 1280×800              | 9       | `aloha` (relatos de proprietários)  | Por testar. Perfil próprio no Panel Assistant 1.1, ainda por confirmar numa unidade física. Plataforma mais antiga, com menos sensores. Segundo os relatos, tem sensor de luz ambiente e não tem sensor de movimento |
| [Portal+ (1.ª geração)](/pt-pt/hardware/panels/meta/portal-gen1/)      | 2018       | 15,6 pol., 1920×1080, rotativo   | 9       | `aloha` (relatos de proprietários)  | Por testar. Perfil próprio no Panel Assistant 1.1, ainda por confirmar numa unidade física                                                                                                                           |
| Portal TV                                                              | 2019       | Sem ecrã, liga-se a um televisor | 9       | `ripley` (relatos de proprietários) | **Sem suporte**, pois não tem ecrã próprio nem entrada tátil                                                                                                                                                         |

As versões do Android seguem a documentação da Meta para programadores, que indica Android 10 para a família de 2.ª geração, o Mini e o Go, e Android 9 para os modelos de 1.ª geração. Ambas as versões são superiores à versão mínima do Panel Assistant, Android 8.0.

<a id="how-to-tell-which-model-you-have"></a>

## Como identificar o seu modelo

O modelo **de 10" (2.ª geração)** tem o número **WD50JM** na etiqueta. Procure esse número nos anúncios em segunda mão, já que os vendedores costumam anunciar todas as gerações apenas como «Portal». A 1.ª geração utiliza uma plataforma diferente e mais antiga.

Com a seleção automática de perfil, a aplicação do painel identifica o Portal pelos dados que o Android comunica sobre o dispositivo, independentemente do nome impresso pela Meta na caixa.

- Um Portal que comunica o modelo **Portal** e o nome de código de dispositivo **`omni`** é identificado como o modelo de 10" (2.ª geração) e recebe o [seu próprio perfil](/pt-pt/hardware/panels/meta/portal-10-gen2/). A câmara, os microfones e o sensor de luz são ativados de acordo com as medições.
- No Panel Assistant 1.1, um Portal que indique **`terry`** recebe o perfil próprio do Portal Go. Nos Portal de 1.ª geração, se o Android indicar **`ohana`** como hardware, é usado o perfil do Portal (1.ª geração). Se indicar **`aloha`** como dispositivo e hardware, é usado o perfil do Portal+ (1.ª geração). Estes três perfis ainda não foram confirmados numa unidade física.
- Qualquer outro Portal que indique **`omni`** (a plataforma Android 10 que, segundo os relatos, também é usada pelo Mini), **`aloha`** ou **`ohana`** (a plataforma Android 9 do Portal e do Portal+ de 1.ª geração) ou **`cipher`** (indicado nos relatos sobre o Portal+ de 2.ª geração) recebe o **perfil da família Meta Portal**. Este perfil mantém a capacidade de desligar efetivamente o ecrã e a gestão do iniciador da Meta. Deixa a deteção da câmara e do microfone a cargo das verificações do próprio painel e não declara a presença de um sensor de luz nem uma densidade de ecrã, pois essas características ainda não foram medidas nestes modelos.
- Um Portal que comunica qualquer outro identificador, incluindo o `ripley` do Portal TV, utiliza o [perfil Genérico](/pt-pt/install/supported-panels/#every-other-android-panel).

O diagnóstico da aplicação do painel mostra o perfil selecionado. Se tem um Portal Mini, um Portal+ ou um Portal Go, pode [enviar](https://github.com/panel-assistant/android/issues) o nome de código do dispositivo e o perfil selecionado para ajudar a confirmar a entrada desse modelo na [lista de painéis](/pt-pt/install/supported-panels/).

<a id="what-applies-to-the-whole-family"></a>

## O que se aplica a toda a família

Estes pontos provêm da documentação da Meta ou dizem respeito ao software que os modelos partilham. Foram confirmados no modelo de 10" (2.ª geração). Espera-se que se apliquem aos restantes modelos, mas falta verificá-los.

- **O ADB é uma definição da Meta, fora das opções de programador do Android.** Encontra-se em **Settings › Debug › ADB Enabled**. Segundo a documentação da Meta, deve introduzir o PIN se este for pedido. Na unidade testada, era o PIN definido para a conta Meta durante a configuração.
- **A configuração exige iniciar sessão numa conta Meta** para aceder às definições. A Meta permite iniciar sessão com o Facebook ou com o WhatsApp. No nosso teste, só funcionou com o Facebook. Mantenha a sessão iniciada nessa conta enquanto utilizar o Portal como painel. A [página do modelo de 10" (2.ª geração)](/pt-pt/hardware/panels/meta/portal-10-gen2/#before-you-buy) explica porquê.
- **O firmware de fábrica não tem acesso root.** Os dispositivos Portal vendidos ao público vêm com compilações de produção bloqueadas, sem `su`, e não se conhece um método de desbloqueio do carregador de arranque. Estudos da comunidade relatam agora a possibilidade de efetuar configurações com privilégios temporários em compilações específicas. Consulte [CVE-2026-43499](#cve-2026-43499-and-community-provisioning). O Panel Assistant funciona sem acesso root num Portal, mas ficam indisponíveis a atualização automática da própria aplicação que depende de acesso root e o controlo remoto baseado em capturas de ecrã. O Portal testado executa Android 10. As capturas de ecrã através da Acessibilidade sem acesso root exigem pelo menos Android 11.
- **Durante a configuração, o Panel Assistant tenta desativar o verificador de pacotes nos dispositivos Portal que comunicam `omni` ou `aloha`.** Com o verificador desativado, o instalador do Android ignora a verificação de assinaturas da Meta para aplicações e atualizações, incluindo as da aplicação do painel. A configuração regista o estado do verificador a repor. Se o verificador já estiver desativado no momento do primeiro registo, fica registado o estado de fábrica, em que está ativado. A opção **Remover deste painel** no Panel Assistant tenta repor a definição registada através do ADB pela rede. Pode continuar a remoção da aplicação se a reposição falhar.
- **WebView da Meta.** O firmware de fábrica verificado só aceita o fornecedor da Meta, pelo que só a Meta o pode atualizar. O Portal de 10 polegadas de 2.ª geração testado veio de fábrica com Chromium **131**. Em novembro de 2026, a ferramenta de atualização da Meta instalou o WebView 16.0.1, baseado no Chromium **138**. O Chromium 138 deixou de receber correções de segurança do Chromium, embora não lhe tenha sido atribuída nenhuma falha do painel de controlo. A investigação da comunidade sobre a configuração do Portal descrita abaixo ainda não demonstrou um método verificado para atualizar o WebView. As versões e os limites de atualização nos restantes modelos Portal ainda não foram verificados.
- **A Meta está a descontinuar o Portal.** A Meta deixou de vender dispositivos Portal em 2022 e tem retirado funcionalidades desde então. É de esperar que mais serviços da Meta, e possivelmente métodos de início de sessão, deixem de funcionar com o tempo. A aplicação do painel não depende desses serviços, mas só a Meta controla a conta e a opção ADB cujo acesso depende dessa conta.

<a id="cve-2026-43499-and-community-provisioning"></a>

## CVE-2026-43499 e estudos da comunidade sobre a configuração do Portal

**À data de 29 de outubro de 2026**, a [CVE-2026-43499](https://www.cve.org/CVERecord?id=CVE-2026-43499), publicada a 21 de maio de 2026, é uma vulnerabilidade no mecanismo de bloqueio rtmutex/futex do kernel Linux que pode permitir a código já em execução local obter privilégios mais elevados. O [registo oficial da CVE](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/43xxx/CVE-2026-43499.json) classifica a gravidade como alta, com uma pontuação CVSS 3.1 de **7.8**. Código local não fidedigno, como uma aplicação maliciosa, pode aproveitar a vulnerabilidade para assumir o controlo do dispositivo. Esta dá também aos proprietários a possibilidade de alterar definições habitualmente restritas.

[A investigação da comunidade sobre a configuração do Portal](https://github.com/jxlarrea/portal-root-kiosk-satellite/tree/f941b575caa118d48afdf8b17d791d024932a088) adapta o exploit GhostLock ao firmware Portal. O autor [indica que testou as seguintes combinações exatas](https://github.com/jxlarrea/portal-root-kiosk-satellite/blob/f941b575caa118d48afdf8b17d791d024932a088/README.md#supported-models).

| Modelo                   | Nome de código | Android | Compilação do firmware | Kernel          |
| ------------------------ | -------------- | ------- | ---------------------- | --------------- |
| Portal (1.ª geração)     | `aloha`        | 9       | `1041515800015050`     | `4.4.153+`      |
| Portal+ (1.ª geração)    | `aloha`        | 9       | `1041515800015050`     | `4.4.153+`      |
| Portal 10" (2.ª geração) | `omni`         | 10      | `3051355900018050`     | `4.9.227-perf+` |
| Portal Mini              | `omni`         | 10      | `3051355900018050`     | `4.9.227-perf+` |
| Portal+ (2.ª geração)    | `cipher`       | 10      | `4051355900018050`     | `4.9.227-perf+` |
| Portal Go                | `terry`        | 10      | `5051355900018050`     | `4.9.227-perf+` |

São alvos do exploit comunicados pelo autor. O Panel Assistant não os validou de forma independente e esta lista não implica suporte para todas as compilações do firmware. A fonte indicada regista as impressões digitais completas do firmware. O projeto de investigação também menciona o Portal TV, que continua sem suporte no Panel Assistant.

Segundo o projeto, a execução temporária com privilégios pode manter o ADB sem fios disponível após um reinício, alterar definições de áudio restritas ou instalar auxiliares de alcance limitado. Tudo isto sem instalar um `su` permanente nem um serviço permanente com acesso root. A configuração predefinida `kiosk` que o projeto recomenda instala outra aplicação como ecrã inicial e Device Owner, remove as contas Meta e desativa serviços. Esta configuração substitui o Panel Assistant em vez de preparar o painel para o executar.

O Panel Assistant continua a utilizar o método existente de [instalação por USB no firmware de fábrica](/pt-pt/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant) e não tem integração com este exploit. As tentativas de exploração podem bloquear ou reiniciar o dispositivo. As alterações persistentes de configuração não corrigem a vulnerabilidade. As medições com firmware de fábrica e os estados de suporte dos modelos nestas páginas mantêm-se.

## Firmware

Estes catálogos enumeram as compilações indexadas, os URLs de transferência originais da Meta e as cópias no Internet Archive. Os URLs originais são ligações assinadas para a CDN e podem expirar.

- [Portal (1.ª geração)](/pt-pt/hardware/firmware/builds/meta-portal-10-gen1/).
- [Portal+ (1.ª geração)](/pt-pt/hardware/firmware/builds/meta-portal-plus-gen1/).
- [Portal 10" (2.ª geração)](/pt-pt/hardware/firmware/builds/meta-portal-10-gen2/).
- [Portal Mini](/pt-pt/hardware/firmware/builds/meta-portal-mini-8/).
- [Portal+ (2.ª geração)](/pt-pt/hardware/firmware/builds/meta-portal-plus-gen2/).
- [Portal Go](/pt-pt/hardware/firmware/builds/meta-portal-go/).
- [Portal TV](/pt-pt/hardware/firmware/builds/meta-portal-tv/), sem suporte como painel do Panel Assistant.

<a id="sources"></a>

## Fontes

- [Meta for Developers — Configuração do Portal para aplicações Android](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/), com o procedimento em **Settings › Debug › ADB Enabled**, a lista de modelos compatíveis e as respetivas versões do Android.
- [MobileSyrup, junho de 2022](https://mobilesyrup.com/2022/06/10/meta-is-discontinuing-all-consumer-versions-of-its-portal-smart-display/), sobre a descontinuação dos modelos Portal para consumidores pela Meta.
