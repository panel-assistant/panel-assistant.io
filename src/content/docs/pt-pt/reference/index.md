---
title: Referência
description: Referência técnica da aplicação do painel, incluindo as entidades do Home Assistant, os perfis de dispositivo, o modelo de segurança e a compilação.
sidebar:
  label: Visão geral
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Não precisa de consultar estas páginas para instalar o Panel Assistant.

<a id="control-and-security"></a>

## Controlo e segurança

- [Referência dos controlos e do Home Assistant](/pt-pt/reference/api/): entidades e serviços para automatizar um painel. Abrange também as páginas web e os pontos de acesso que o próprio painel disponibiliza na porta HTTP (8888 por predefinição).
- [Modelo de segurança](/pt-pt/reference/security/): em quem o painel confia, o que disponibiliza na sua rede e como limitar o acesso.

<a id="device-profiles"></a>

## Perfis de dispositivo

- [Perfis de painel da comunidade](/pt-pt/reference/profiles/community/): versões preliminares que pode importar manualmente, sobretudo para painéis sem um perfil incluído na aplicação. Consulte primeiro os [painéis suportados](/pt-pt/install/supported-panels/).
  - [Echo Show 5 Gen 2 (LineageOS)](/pt-pt/reference/profiles/community/echo-show-5-gen2/)
  - [JBL Link View (opal)](/pt-pt/reference/profiles/community/jbl-link-view/)
  - [Lenovo Smart Clock 2 (CD-24502F)](/pt-pt/reference/profiles/community/lenovo-smart-clock-2/)
  - [Lenovo Smart Display 7, 8 e 10](/pt-pt/reference/profiles/community/lenovo-smart-display/)
  - [Lenovo ThinkSmart View (LineageOS)](/pt-pt/reference/profiles/community/lenovo-thinksmart-view/)
  - [Sunworld YC-SM55P](/pt-pt/reference/profiles/community/sunworld-yc-sm55p/)
- [Perfis de painel em tempo de execução](/pt-pt/reference/profiles/): o que é um perfil e como escrever, testar e ativar o seu próprio perfil.
- [Formato e compatibilidade dos perfis](/pt-pt/reference/profiles/format/): campos e regras de schema-2.
- [Testes e resolução de problemas de perfis](/pt-pt/reference/profiles/testing/): testes de hardware e procedimentos de recuperação.
- [Partilhar perfis e contribuir](/pt-pt/reference/profiles/sharing/): como partilhar um perfil em segurança e propor a sua inclusão na aplicação do painel.
- [Arquitetura dos perfis de dispositivo](/pt-pt/reference/profiles/architecture/): como a aplicação escolhe um perfil.

<a id="the-code"></a>

## O código

- [Ambiente de desenvolvimento](/pt-pt/reference/development-environment/): ferramentas, scripts de compilação e assinatura para bifurcações do projeto.
- [Visita guiada pelo código no DeepWiki](https://deepwiki.com/panel-assistant/android).
