---
title: Obter acesso adb e root
description: Como obter acesso adb e root em cada painel de parede documentado e para que serve o acesso root na aplicação do painel.
sidebar:
  label: Acesso adb e root
  order: 1
sourceCommit: 66b4ebf9ce957be3eed6b683657d90175f0bbaff
---

A aplicação do painel instala-se e funciona sem acesso root, que dá controlo total sobre o Android e não está disponível para as aplicações comuns. Para usar as [funcionalidades adicionais que exigem root](#what-root-is-for), consulte a lista de verificações abaixo e siga as instruções na [página do seu painel](#routes-by-panel).

<a id="before-you-change-anything"></a>

## Antes de alterar seja o que for

:::caution
Certifique-se de que o adb funciona de forma fiável antes de desativar o ecrã inicial (launcher), as definições ou qualquer outra aplicação do fabricante. Caso contrário, pode ficar sem acesso ao painel.
:::

- **Autorize a chave adb do seu computador**, de preferência com o adb ligado através da rede.
- **Mantenha uma forma de navegar.** Se o painel não tiver botões, use as ações de navegação Voltar e Recentes da aplicação do painel.
- **Faça uma cópia de segurança antes de modificar o firmware.** Depois de obter acesso root num Tuya TPA10 ou Electron WF1589T, [faça uma cópia de segurança do firmware](/pt-pt/hardware/guides/firmware-backup-and-restore/). Se tiver um NSPanel Pro, Smatek S9E ou Shelly, consulte antes as [notas por painel](/pt-pt/hardware/guides/firmware-backup-and-restore/#per-panel-notes).
- **Saiba como voltar atrás.** Se o painel bloquear, siga as instruções em [Recuperar um painel bloqueado](/pt-pt/hardware/guides/rescue-a-stuck-panel/).
- **Se o painel tiver um PIN, esteja junto dele.** Alguns métodos exigem `adb disable-verity`, que reinicia o painel. As aplicações do painel não podem arrancar até que alguém introduza o PIN.
- **Verifique as [atualizações do fabricante](/pt-pt/hardware/firmware/#firmware-updates-and-capabilities) antes de as instalar ou [suspender](/pt-pt/hardware/guides/firmware-backup-and-restore/#stop-unwanted-updates).** Podem anular as alterações de acesso, mas também corrigir falhas de segurança.

<a id="routes-by-panel"></a>

## Métodos por painel

- **[Sonoff NSPanel Pro](/pt-pt/hardware/panels/sonoff/#gaining-adb-and-root-access)**: O adb não exige palavra-passe. A compilação `userdebug` permite usar `adb root`. O acesso ao modo de programador varia consoante o firmware eWeLink.
- **[Tuya TPA10](/pt-pt/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access)**: o adb está protegido por palavra-passe. Na versão `2.6.8-beta.33` testada, use a aplicação de diagnóstico do próprio painel através de USB. O acesso root (`su`) já está disponível. Segundo os proprietários, as versões `2.9.604`, `3.0.605` e `3.6.023` não têm `su`.
- **[Electron WF1589T](/pt-pt/hardware/panels/electron/wf1589t/#gaining-adb-and-root-access)**: A compilação `userdebug` permite usar `adb root`. A aplicação controla o LED sem acesso root.
- **[Electron WF2489T (ZHICAI SMT1019)](/pt-pt/hardware/panels/electron/wf2489t/#root-access-by-firmware-build)**: A compilação de produção vendida ao público não tem acesso root. A compilação `userdebug` do fornecedor tem.
- **[SMT156](/pt-pt/hardware/panels/electron/smt156/)**: Na instalação descrita, não há `su` que as aplicações possam usar. Ainda não foram testados o `adb root` por USB, o modo de engenharia do fabricante nem o desbloqueio persistente.
- **[Smatek S9E](/pt-pt/hardware/panels/smatek/s9e/)**: Algumas unidades vêm com o modo de programador desbloqueado. Há relatos de acesso a `su` pelas aplicações no firmware 1.1.0, mas o acesso varia consoante a unidade e o firmware.
- **[Shelly Wall Display X2i](/pt-pt/hardware/panels/shelly/wall-display-x2i/)**: No firmware de fábrica testado, versão 2.5.4, é possível desbloquear a depuração USB na aplicação Definições. Não há acesso root. Não é necessário para desligar completamente o ecrã nem para controlar os relés.
- **[Outros modelos Shelly Wall Display](/pt-pt/hardware/panels/shelly/)**: Ainda não foram testados. Se conseguir estabelecer ligação por adb, o `adb root` poderá funcionar no firmware antigo, concebido para uma compilação de base `userdebug`.

<a id="what-root-is-for"></a>

## Para que serve o acesso root

O painel de controlo, os sensores padrão, o ajuste do brilho e as funções de navegação suportadas funcionam sem acesso root. Consoante o painel, o acesso root pode permitir:

- **Controlar o LED e a retroiluminação dos botões e aceder aos sensores ambientais**, quando o Android impede o acesso das aplicações comuns a estes componentes.
- **Desligar completamente a retroiluminação.** Sem acesso root, alguns painéis apenas reduzem o brilho a zero.
- **Reiniciar o painel a partir da aplicação e alterar o regulador de frequência da CPU.** Nenhuma destas ações funciona sem acesso root.
- **Restringir o Android ao painel de controlo**, uma opção em Configurar.
- **Aceder aos relés e às linhas GPIO**, quando o painel só permite o acesso com root.

Sem acesso root, alguns destes controlos podem continuar visíveis, mas não funcionar.

<a id="potential-routes-on-other-firmware"></a>

## Métodos possíveis noutras versões de firmware

A [CVE-2026-43499](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/43xxx/CVE-2026-43499.json) é uma falha no kernel do Linux e apenas uma possibilidade a investigar. O Panel Assistant não a utiliza.

A versão do kernel, por si só, não indica se a falha pode ser explorada no seu firmware. A [investigação sobre o Meta Portal](/pt-pt/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) enumera as compilações e limitações comunicadas. A falha não foi comprovada nos painéis Shelly nem nas compilações com correções do fabricante.
