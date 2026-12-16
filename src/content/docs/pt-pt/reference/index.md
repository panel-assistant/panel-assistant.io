---
title: Referência
description: Referência técnica da aplicação do painel, incluindo as entidades do Home Assistant, os perfis de dispositivo, o modelo de segurança e a compilação.
sidebar:
  label: Visão geral
  order: 0
---

Estas páginas explicam o funcionamento interno da aplicação do painel, as interfaces que disponibiliza, o formato dos perfis que descrevem cada modelo de painel e as decisões de segurança em que assentam. Não precisa de consultar estas páginas para instalar ou utilizar o Panel Assistant.

## Interfaces

- [Referência dos controlos e do Home Assistant](/pt-pt/reference/api/). Entidades e serviços para automatizar um painel, bem como as páginas e os pontos de acesso na porta HTTP do painel (8888 por predefinição).
- [Modelo de segurança](/pt-pt/reference/security/). Modelo de confiança, superfície de ataque e decisões tomadas.

<a id="device-profiles"></a>

## Perfis de dispositivo

- [Perfis de painel utilizados em execução](/pt-pt/reference/profiles/). O que é um perfil e como o escrever, testar e ativar.
- [Formato e compatibilidade dos perfis](/pt-pt/reference/profiles/format/). Referência completa dos campos do esquema 2.
- [Testes e resolução de problemas de perfis](/pt-pt/reference/profiles/testing/). Sequência de testes de hardware por etapas e procedimentos de recuperação.
- [Partilhar perfis e contribuir](/pt-pt/reference/profiles/sharing/). Proveniência, partilha segura e critérios de inclusão na aplicação.
- [Arquitetura dos perfis de dispositivo](/pt-pt/reference/profiles/architecture/). Como a aplicação resolve, compara e ativa os perfis.
- [Perfis de painel comunitários](/pt-pt/reference/profiles/community/). Perfis para painéis que não têm um perfil incluído na aplicação.
  - [Echo Show 5 Gen 2 (LineageOS)](/pt-pt/reference/profiles/community/echo-show-5-gen2/)
  - [JBL Link View (opal)](/pt-pt/reference/profiles/community/jbl-link-view/)
  - [Lenovo Smart Clock 2 (CD-24502F)](/pt-pt/reference/profiles/community/lenovo-smart-clock-2/)
  - [Lenovo Smart Display 7, 8 e 10](/pt-pt/reference/profiles/community/lenovo-smart-display/)
  - [Lenovo ThinkSmart View (LineageOS)](/pt-pt/reference/profiles/community/lenovo-thinksmart-view/)
  - [Sunworld YC-SM55P](/pt-pt/reference/profiles/community/sunworld-yc-sm55p/)

<a id="the-code"></a>

## O código

- [Ambiente de desenvolvimento](/pt-pt/reference/development-environment/). Ferramentas, scripts de compilação e o que é preciso saber sobre a assinatura ao criar uma bifurcação do projeto.
- [Visita guiada pelo código no DeepWiki](https://deepwiki.com/panel-assistant/android). Uma descrição guiada do código-fonte do ha-paneld.
