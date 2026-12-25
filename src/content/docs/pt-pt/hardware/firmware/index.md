---
title: Firmware
description: Consulte compilações de firmware Sonoff, Shelly e Meta Portal indexadas por modelo e versão, com disponibilidade registada e ligações de arquivo.
sidebar:
  label: Visão geral
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

[Procure uma compilação de firmware por modelo e versão](/pt-pt/hardware/firmware/builds/). Se a ligação do fabricante já não funcionar, use a cópia arquivada, caso esteja registada. Antes de alterar o firmware de qualquer painel, leia [Cópia de segurança e restauro de firmware](/pt-pt/hardware/guides/firmware-backup-and-restore/).

:::danger[Shelly Wall Display — mantenha o firmware na versão 2.8.5 ou anterior]
**Por enquanto, não atualize os modelos X2i, XL, X1i, U1 ou D1 para o firmware 2.8.6 ou 2.8.7.** Em ambas as versões, o ecrã inicial da Shelly substitui o que escolheu sempre que é executado ou que a aplicação do ecrã inicial muda. Não é possível reverter nenhuma das duas atualizações no menu Definições da Shelly, pois a versão 2.8.6 eliminou a opção **Desinstalar todas as atualizações**.

O Wall Display original e o X2 (Gen 1, `WallDisplay`) não têm este problema com o ecrã inicial. Consulte o [aviso sobre o firmware da Shelly](/pt-pt/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

<a id="firmware-by-vendor"></a>

## Firmware por fabricante

- **Sonoff NSPanel Pro:** [endereços de transferência, percurso de atualização e passos para gravar o firmware](/pt-pt/hardware/firmware/nspanel-pro/). O índice de compilações lista o 86P e o 120P separadamente.
- **Shelly Wall Display:** [como escolher e instalar uma compilação](/pt-pt/hardware/panels/shelly/#firmware-ota-mechanism). O índice de compilações indica os ficheiros de atualização que cada modelo documentado utiliza.
- **Meta Portal:** [compilações para cada modelo](/pt-pt/hardware/panels/meta/#firmware), com cópias arquivadas dos ficheiros de transferência do fabricante.
- **Smatek S9E:** [as duas versões do fabricante que analisámos](/pt-pt/hardware/panels/smatek/s9e/#firmware-versions). As ligações de transferência originais já não funcionam.

Se o seu painel ainda não estiver documentado, [envie-nos uma cópia do firmware](/pt-pt/hardware/firmware/submit/) para nos ajudar a adicionar suporte para esse modelo.

O índice lista apenas as compilações encontradas, pelo que uma compilação que não conste do índice pode existir. A inclusão de uma compilação no índice não significa que a tenhamos avaliado.

<a id="firmware-updates-and-capabilities"></a>

## Atualizações de firmware e capacidades

Uma atualização pode corrigir uma falha de segurança e, ao mesmo tempo, bloquear o acesso necessário a funcionalidades do Panel Assistant. Antes de atualizar, confirme o modelo e a compilação exatos na [página do seu painel](/pt-pt/hardware/#panels). Ao adiar uma atualização, também fica sem as respetivas correções de segurança, pelo que deve ponderar a importância dessas correções face ao acesso que perderia.

Recomendar o adiamento de uma atualização específica não significa recomendar que instale uma versão anterior ou que mantenha todas as versões antigas do firmware.

Se a página do painel não incluir a sua compilação, parta do princípio de que não se sabe se perderá o acesso nem se a falha de segurança foi corrigida. [A versão do kernel, por si só,](/pt-pt/hardware/guides/root-access/#potential-routes-on-other-firmware) não indica se uma falha foi corrigida.
