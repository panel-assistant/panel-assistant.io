---
title: Como funciona
description: O que o Panel Assistant instala no painel, o que fica no Home Assistant e por que razão toda a solução pode ser de código aberto.
---

O Panel Assistant tem duas partes. A que vê e utiliza funciona no Home Assistant. A outra funciona em cada painel e é o que o torna rápido.

<a id="in-home-assistant-the-integration"></a>

## A integração no Home Assistant

A integração é instalada a partir do Marketplace. É nela que se adicionam painéis. Cada painel aparece como um dispositivo, com o seu próprio estado e diagnóstico. Os administradores podem escolher um painel na barra lateral do Panel Assistant e utilizar a interface Web do painel dentro do Home Assistant.

A integração também serve de instalador. Indique o endereço de um painel novo ou ligue o painel ao portátil. O instalador verifica o que já está no painel, instala e inicia a aplicação e só depois cria o dispositivo. <span lang="en">If a panel is already running the app, it adopts it instead.</span>

<a id="on-the-panel-the-app"></a>

## A aplicação no painel

Um painel de parede é um pequeno computador Android. A maioria dos painéis parece lenta por causa do software de origem. O Panel Assistant substitui a parte desse software que mais importa pela sua própria aplicação. A aplicação tem três funções.

- **Apresenta o seu painel de controlo.** A própria aplicação carrega o painel de controlo que já tem no Home Assistant. Se o filtro de entidades estiver ativo, a aplicação aprende quais são as entidades que esse painel de controlo utiliza e pede apenas essas ao Home Assistant. Num painel mais económico, é sobretudo isto que faz a diferença entre uma utilização com atrasos e uma utilização fluida.
- **Controla o hardware do painel.** A aplicação controla diretamente o ecrã, o brilho, a suspensão do ecrã, os LED, os botões, os relés, os sensores de proximidade e de luz e o restante hardware do modelo. Essas funções aparecem no Home Assistant como entidades do dispositivo do painel. Cada modelo é descrito num perfil de hardware em texto simples. Pode ler, editar e validar o perfil no navegador do painel, sem ferramentas de desenvolvimento. Um painel ARM com Android compatível que o projeto ainda não conheça começa por usar o perfil conservador Generic. Este disponibiliza o painel de controlo, os sensores, o brilho, o áudio e a navegação que qualquer dispositivo Android pode oferecer. As outras funções ficam disponíveis à medida que o perfil é completado. O painel verifica cada capacidade declarada no perfil antes de a usar. Quando uma função não está disponível, é apresentada como bloqueada, com uma explicação. Se um perfil falhar no arranque, o painel volta ao último perfil que funcionou.
- **Funciona como um aparelho dedicado.** A aplicação substitui o iniciador do fabricante, oferece navegação no ecrã aos painéis sem botões, disponibiliza a sua própria página de estado na sua rede e <span lang="en">recovers on its own when something goes wrong, so a panel can be fitted once and left alone.</span>

A aplicação chama-se ha-paneld. O nome vem da altura em que era um programa auxiliar executado em segundo plano, do qual dependia outro software de painéis de controlo. Desde então, passou a incluir toda a parte do produto que funciona no painel. Vai encontrar este nome na documentação de referência e na página de estado do próprio painel. É útil reconhecê-lo, embora nunca precise de o escrever ou de se preocupar com ele para utilizar o Panel Assistant.

<a id="why-it-can-be-open-source"></a>

## Por que razão pode ser de código aberto

A maioria dos fabricantes de painéis fornece suporte para o hardware através de bibliotecas fechadas que só a aplicação do próprio fabricante pode usar. O ha-paneld não usa essas bibliotecas. Controla diretamente o hardware de cada painel através de perfis próprios para cada modelo. Criar esses perfis deu muito trabalho e é o que permite ao projeto suportar o hardware. É também o que permite disponibilizar toda a solução gratuitamente. Como não contém código dos fabricantes, a solução pode ser gratuita e de código aberto, com licenças permissivas, qualquer que seja a marca do painel.

Pela mesma razão, é no suporte de hardware que o projeto mais precisa de ajuda. Cada relato sobre um painel, esteja ele a funcionar ou não, ajuda a melhorar o próximo perfil. Veja [Escolher um painel](/pt-pt/install/supported-panels/) para consultar o suporte atual.

<a id="where-the-pieces-live"></a>

## Onde encontrar cada componente

| Componente                 | O que é                                                                                                             | Onde encontrar                                                                      |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Panel Assistant            | A integração do Home Assistant inclui o instalador, os dispositivos <span lang="en">and the all-panels page.</span> | [panel-assistant/ha-integration](https://github.com/panel-assistant/ha-integration) |
| ha-paneld                  | A aplicação no painel ocupa-se do painel de controlo, do hardware, do iniciador e da página de estado.              | [panel-assistant/android](https://github.com/panel-assistant/android)               |
| Perfis de hardware         | Descrições específicas de cada modelo que indicam à aplicação o hardware que o painel tem e como o controlar.       | [Referência do hardware](/pt-pt/hardware/)                                          |
| Documentação de referência | Informação pormenorizada sobre a API, os perfis de hardware e o modelo de segurança.                                | [Referência](/pt-pt/reference/api/)                                                 |

<a id="what-it-is-not"></a>

## O que a solução não faz

O Panel Assistant foi concebido para painéis de parede dedicados. Pode funcionar em tablets e telemóveis, mas mesmo os equipamentos com bateria precisam de um cabo de alimentação. A solução pressupõe um painel ligado à rede elétrica, configurado uma vez e deixado a funcionar sem intervenção. Apresenta os painéis de controlo que já tem e não serve para criar outros. O projeto continua em desenvolvimento. O objetivo é chegar a um suporte universal de hardware e gerir todos os painéis sem intervenção manual.
