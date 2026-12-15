---
title: Firmware
description: Consulte compilações de firmware Sonoff, Shelly e Meta Portal indexadas por modelo e versão, com disponibilidade registada e ligações de arquivo.
sidebar:
  label: Visão geral
  order: 0
sourceCommit: 0e4a4f53bbbf411d2d2bf33d4075cdfe59fa633e
---

Os fabricantes de painéis de parede publicam muito pouca informação sobre o firmware. Os URLs de transferência não são anunciados, mudam sem aviso e desaparecem quando é lançada uma versão mais recente, e muitas vezes não há notas de lançamento. O índice de firmware regista o que foi encontrado para que uma compilação conhecida possa continuar a ser localizada, verificada e, quando tenha sido arquivada, recuperada depois de o fabricante a remover.

<span id="what-the-index-records"></span>

## O que o índice regista

O índice regista o modelo, a versão, o URL de transferência e o tamanho de cada objeto de firmware, com verificações de disponibilidade e capturas Wayback quando registadas. [Consulte todas as compilações indexadas por modelo e versão](/pt-pt/hardware/firmware/builds/). Os [ficheiros de dados de origem](https://github.com/panel-assistant/panel-assistant.io/tree/main/tools/firmware-index) combinam os dados de catálogo Sonoff e Shelly com metadados de pacotes Meta Portal verificados manualmente. O monitor diário de URLs fornece o histórico de disponibilidade para Sonoff e Shelly.

:::note
O índice lista apenas as compilações encontradas. A ausência de uma entrada não permite determinar se o fabricante lançou essa compilação.
:::

<span id="firmware-by-vendor"></span>

## Firmware por fabricante

- [Sonoff NSPanel Pro](/pt-pt/hardware/firmware/nspanel-pro/): o esquema de URLs da CDN CoolKit, como verificar um URL, o método de atualização e o procedimento de instalação de firmware verificado em hardware. As suas [compilações 86P e 120P](/pt-pt/hardware/firmware/builds/) estão listadas separadamente.
- Shelly Wall Display: os canais OTA, os endpoints de atualização e o formato de ficheiro são descritos na [página da família Shelly Wall Display](/pt-pt/hardware/panels/shelly/#firmware-ota-mechanism). O [índice de compilações](/pt-pt/hardware/firmware/builds/) associa os canais OTA partilhados a cada modelo documentado.
- [Meta Portal](/pt-pt/hardware/panels/meta/): o [índice de compilações](/pt-pt/hardware/firmware/builds/) lista metadados de pacotes verificados manualmente e ligações para transferências arquivadas do fabricante.
- Smatek S9E: as duas imagens de origem analisadas e as suas diferenças estão na página [Smatek S9E](/pt-pt/hardware/panels/smatek/s9e/#firmware-versions).

Antes de alterar o firmware de qualquer painel, leia [Cópia de segurança e restauro de firmware](/pt-pt/hardware/guides/firmware-backup-and-restore/).

<span id="firmware-updates-and-capabilities"></span>

## Atualizações de firmware e capacidades

As avaliações do Panel Assistant sobre novas famílias de painéis e versões de firmware dos fabricantes consideram tanto as correções de segurança como o acesso útil para o proprietário, incluindo possíveis [vias CVE-2026-43499](/pt-pt/hardware/guides/root-access/#potential-routes-on-other-firmware). Uma transferência indexada não prova que uma compilação tenha sido avaliada.

Quando se verifica que uma atualização elimina um acesso que disponibiliza funcionalidades úteis do Panel Assistant, as orientações do modelo devem identificar as compilações exatas que funcionam e as afetadas, a capacidade perdida, a consequência de segurança de manter a compilação anterior e o método de recuperação disponível. Pode então recomendar-se o adiamento dessa atualização específica quando o benefício da capacidade justifica o compromisso de segurança nessa instalação. Isto não é uma recomendação para manter indiscriminadamente firmware vulnerável nem para instalar uma versão anterior num painel.

Antes de decidir, compare o seu modelo e a sua compilação exatos com essas orientações. Uma correção no Linux original não prova que um fabricante a tenha incluído; uma versão do kernel inalterada não prova que a correção esteja ausente. Sem evidência verificada específica da compilação, trate tanto a preservação de capacidades como o estado de vulnerabilidade como desconhecidos.
