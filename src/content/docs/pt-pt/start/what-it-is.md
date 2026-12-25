---
title: Como funciona
description: O que o Panel Assistant instala no painel e o que fica no Home Assistant.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

O Panel Assistant tem duas partes: uma integração no Home Assistant e uma aplicação em cada painel. A integração instala a aplicação por si. Para começar, siga o guia [Primeiros passos](/pt-pt/start/getting-started/).

<a id="in-home-assistant-the-integration"></a>

## A integração no Home Assistant

No Home Assistant 2026.11 ou posterior, instale a integração a partir do Marketplace. Nas versões 2026.8.3 a 2026.10, [use o HACS](/pt-pt/home-assistant/custom-integration/).

Indique à integração o endereço de rede de um painel novo ou ligue o painel ao portátil. A integração verifica o painel, instala e inicia a aplicação e só depois cria o dispositivo.

Se a aplicação já estiver em execução no painel, a integração adiciona o painel sem reinstalar a aplicação.

Cada painel aparece como um dispositivo, com o seu próprio estado e diagnóstico. Os administradores também podem abrir a interface Web de cada painel a partir da barra lateral do Panel Assistant.

<a id="on-the-panel-the-app"></a>

## A aplicação no painel

- **Apresenta o painel de controlo que já tem no Home Assistant.** Com o filtro de entidades, uma opção que pode estar disponível durante a configuração, a aplicação pede apenas as entidades que o painel de controlo utiliza. Num painel económico, é sobretudo isto que faz a diferença entre ter ou não atrasos.
- **Controla o hardware do painel.** O ecrã, os LED, os botões, os relés e os sensores de que o seu modelo dispõe aparecem no Home Assistant como entidades. Se faltar uma função, esta é omitida ou apresentada como indisponível, com indicação do motivo.
- **Gere o ecrã inicial.** A aplicação substitui o ecrã inicial do fabricante, que o processo de [remoção](/pt-pt/manage/removal-risks/#what-removal-does) tenta repor. Disponibiliza navegação no ecrã aos painéis sem botões e uma página de estado na sua rede.
- **Recupera automaticamente** quando algo corre mal.

Alguns modelos têm o seu próprio [perfil de hardware](/pt-pt/reference/profiles/), um ficheiro de texto simples que pode editar no navegador.

Um [painel compatível](/pt-pt/install/supported-panels/#what-a-panel-needs) sem perfil próprio começa por usar o perfil Generic. Este abrange o painel de controlo, o brilho, o áudio, a navegação e os sensores padrão do Android, como os de luz e de proximidade. Os LED, os botões e os relés precisam de um perfil específico para o seu modelo, que pode [pedir ou criar](/pt-pt/install/supported-panels/#every-other-android-panel).

Algumas páginas deste site chamam ha-paneld à aplicação. É a mesma aplicação, pelo que não precisa de instalar mais nada.

<a id="where-the-pieces-live"></a>

## Onde encontrar cada componente

A [integração](https://github.com/panel-assistant/ha-integration) e a [aplicação](https://github.com/panel-assistant/android) são gratuitas e de código aberto e não contêm código dos fabricantes.

<a id="what-it-is-not"></a>

## O que o Panel Assistant não é

O Panel Assistant foi concebido para painéis de parede dedicados e ligados à rede elétrica. Pode funcionar em tablets e telemóveis, mas não foi concebido para esses dispositivos. Apresenta os painéis de controlo que já tem e não cria outros.

O Panel Assistant ainda não está concluído e o suporte de hardware varia de modelo para modelo. Verifique o seu modelo em [O meu painel é compatível?](/pt-pt/install/supported-panels/)
