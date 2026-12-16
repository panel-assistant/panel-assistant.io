---
title: Echo Show 5 Gen 2 (relato de um proprietário com LineageOS)
description: O que um proprietário relatou sobre um Echo Show 5 de 2021 com LineageOS 18.1, o que falta verificar e que painéis considerar para o Home Assistant.
sourceCommit: 2da74a1bb558f8bdc5bec7b83197ad54ac99a143
---

:::caution
Um colaborador relatou que o ha-paneld funcionava bem no seu Echo Show 5 de 2021 (2.ª geração, `cronos`) com uma imagem comunitária do LineageOS 18.1. O projeto Panel Assistant ainda não confirmou o funcionamento num dispositivo. O Fire OS de origem não é suportado. Se vai comprar um dispositivo para o painel de controlo do Home Assistant, recomendamos que escolha outro. [Relato do colaborador](https://github.com/panel-assistant/android/issues/28).
:::

<a id="if-you-already-own-one"></a>

## Se já tem um destes dispositivos

O relato abrange um único dispositivo que já executava o LineageOS 18.1 (Android 11). Os relatos de julho de 2026 mostram que o ha-paneld funcionava com o perfil Generic e que, mais tarde, um perfil preliminar incluído na aplicação identificou o dispositivo. Ficam por verificar a ligação ao Home Assistant, o comportamento do painel de controlo e da interação tátil, a redução do brilho, a suspensão e a reativação, as leituras de luz ambiente e o perfil preliminar atual. O relato também não confirma o funcionamento noutros modelos Echo Show nem na edição Kids. [Primeiro relato](https://github.com/panel-assistant/android/issues/28), [diagnóstico posterior](https://github.com/panel-assistant/android/issues/28#issuecomment-4953127919), [observações em bruto](https://github.com/panel-assistant/android/issues/28#issuecomment-4983311989).

Se o seu dispositivo já executa o LineageOS 18.1, pode experimentar o [rascunho YAML](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) para `cronos` seguindo o [procedimento de importação manual](/pt-pt/reference/profiles/community/). O rascunho `cronos` para a versão 1.0 ligado acima já desliga o ecrã com `brightness-zero`. É anterior às verificações de identidade do LineageOS e ao funcionamento sem root previstos para a versão 1.1.0. Na versão 1.1.0 e posteriores, três perfis disponíveis apenas por importação abrangem a família MT8163: `community-cronos-lineageos18.yaml` (revisão `1.2.0` do perfil, que define `setting_defaults.dashboard_zoom: 85` para o ecrã 960×480 de `cronos`), `community-amazon-echo-show-lineageos18.yaml` (revisão `1.1.0`, para os três modelos Echo Show 5/8 `checkers`, `cronos` e `crown` com Solteam `JSA1214`) e `community-amazon-echo-spot-lineageos18.yaml` (revisão `1.0.0`, para o Echo Spot de 1.ª geração `rook` com ecrã circular de 2,5 polegadas e 480×480, sem serviço da tampa da câmara e com sensor TI `OPT3001` apenas de luz ambiente, `sensors.proximity: false`). Os três exigem `ro.product.system.device` e uma identidade de compilação correspondente do LineageOS (`ro.build.display.id` ou `ro.lineage.device`), o que exclui o Fire OS de origem. Os perfis funcionam sem root (`platform.su_form: none`, `platform.app_can_su: false`), com o `AccessibilityService` do Android para toques remotos, capturas de ecrã e controlo da barra de navegação sem `su` na aplicação. Por predefinição, desligam o ecrã com `brightness-zero` até os testes em bancada determinarem se `accessibility-lock` permite despertar por toque ou se exige um botão de volume. A tampa de privacidade física da câmara nos Show 5/8 permanece estritamente só de leitura. O nome de código `rook` corresponde ao Echo Spot de 1.ª geração. O Echo Show 8 de 2.ª geração fica de fora. Após reiniciar, confirme o perfil ativo, a ligação ao Home Assistant e todas as funções do ecrã de que precisa antes de confiar no aparelho sem acompanhamento.

O nó de retroiluminação e os valores indicados no relato não permitem confirmar um controlador de brilho suportado nem determinar limites seguros para o hardware.

Com o Fire OS de origem, use o dispositivo como Echo ou escolha outro painel para o Home Assistant. O projeto não dispõe de um método suportado para passar do Fire OS de origem para o LineageOS. A manutenção de ROM comunitárias e a recuperação do dispositivo ficam fora do âmbito de suporte do projeto.

<a id="amazons-platform"></a>

## A plataforma da Amazon

<a id="verified-facts"></a>

### Factos verificados

A Amazon indica atualizações de segurança para o Echo Show 5 de 2021 até, pelo menos, 31 de dezembro de 2029. Também inclui o modelo na lista de dispositivos que podem controlar equipamentos de domótica Matter. Ao planear um painel de controlo com muitos elementos, tenha em conta o ecrã de 5,5 polegadas e o 1 GB de RAM do aparelho do relato. [Lista de atualizações de segurança da Amazon](https://digprjsurvey.amazon.com/csad/help/node/GMZQWNQRVENX4GTQ), [compatibilidade Matter segundo a Amazon](https://developer.amazon.com/docs/alexaplus/smarthome/matter-support), [relato sobre o dispositivo](https://github.com/panel-assistant/android/issues/28).

A Amazon vende espaços patrocinados nos ecrãs iniciais dos Echo Show. A sua página de ajuda indica que os proprietários podem desativar a personalização dos anúncios e que podem continuar a aparecer anúncios patrocinados. [Anúncio da Amazon Ads](https://advertising.amazon.com/en-gb/resources/whats-new/managed-service-ads-on-new-alexa-homescreen), [definições de anúncios da Amazon](https://digprjsurvey.amazon.com/csad/help/node/TqC5ruU7Qjys2SnYt8).

<a id="community-views"></a>

### Opiniões da comunidade

Alguns proprietários de Echo contestam a presença de publicidade paga em dispositivos que já compraram e descrevem-na como uma forma de continuar a obter receitas com esses aparelhos. Alguns entusiastas descrevem as restrições à reutilização do hardware Echo como uma forma de os manter presos ao ecossistema da Amazon. [Discussão entre proprietários de Echo](https://www.reddit.com/r/alexa/comments/1rp7ple/echo_show_is_now_showing_interestbased_ads_on_my/), [discussão entre entusiastas](https://www.reddit.com/r/homelab/comments/1xyusbs/anyone_successfully_unlocking_echo_dot_4th_gen_or/).

<a id="panel-assistants-view"></a>

### A posição do Panel Assistant

Preferimos dispositivos que ofereçam aos proprietários um procedimento documentado para instalar e executar o seu próprio software. Consideramos excessivas as alterações unilaterais das condições após a compra e a recolha alargada de dados do agregado familiar. Para um painel de controlo do Home Assistant, damos mais peso a um procedimento de instalação documentado e ao funcionamento confirmado no firmware que pode efetivamente utilizar.

<a id="better-options-for-a-home-assistant-dashboard"></a>

## Melhores opções para um painel de controlo do Home Assistant

Use o [guia de painéis](/pt-pt/install/supported-panels/) para comparar a evidência disponível para cada modelo. Confirme o modelo e o firmware exatos antes de comprar. O Echo é um ecrã de mesa. Os painéis de parede podem exigir uma caixa de montagem adequada, ligação à rede elétrica e um instalador. Inclua esses custos na comparação.

Estes anúncios do Reino Unido foram consultados em 22 de novembro de 2026. O Echo Show 5 de 2021 usado, em bom estado, custava **£44.98 com entrega incluída**. Um Echo Show 5 Gen 3 **novo** custava **£69.99**, com entrega normal dependente do código postal. O anúncio do Gen 3 é uma referência de preço separada, sem implicações para a compatibilidade do Gen 2. Nenhum dos dois painéis de parede novos com preço indicado abaixo era mais barato do que o Echo usado. [Anúncio do Gen 2 usado](https://www.cashconverters.co.uk/shop/music-tv--video/home-theatre-tvs--hifi-stereos/wired-speakers/smart-speaker/027700188681), [anúncio do Gen 3 novo](https://www.currys.co.uk/products/amazon-echo-show-5-3rd-gen-smart-display-with-alexa-charcoal-10251251.html).

| Painel                                                                                                                                    | Quando o considerar                                                                                                                                                                              | Preço consultado                                                                                                                                                                                    |
| ----------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Sonoff NSPanel Pro 86P](/pt-pt/hardware/panels/sonoff/nspanel-pro-86p/)                                                                  | Um painel de parede compacto para alguns controlos. Verifique o acesso à depuração no firmware e tenha em conta o ecrã mais pequeno. Trata-se do 86P original.                                   | **£75, novo**, com entrega normal incluída no anúncio. [Loja SONOFF](https://www.onbuy.com/gb/p/sonoff-nspanel-pro-smart-home-control-panel-86-type~p208961167/)                                    |
| [Shelly Wall Display X2i](/pt-pt/hardware/panels/shelly/wall-display-x2i/)                                                                | Um painel de parede maior, com um método sem root testado em firmware específico. Verifique o acesso inicial à depuração na compilação que receberá. O X2i tem evidência própria na gama Shelly. | **£159.99, novo**, com IVA incluído e elegível para entrega normal gratuita no Reino Unido nos termos do vendedor. [Shelly Store](https://shellystore.co.uk/product/shelly-wall-display-x2i-black/) |
| [Tuya TPA10](/pt-pt/hardware/panels/tuya/tpa10/)                                                                                          | Um painel de parede de 10,1 polegadas para um painel de controlo maior. Verifique o firmware com root e os requisitos do WebView antes de encomendar.                                            | Não foi confirmado um preço com entrega no Reino Unido para um aparelho em stock.                                                                                                                   |
| [Sonoff NSPanel Pro 120P](/pt-pt/hardware/panels/sonoff/nspanel-pro-120p/) e [Electron WF1589T](/pt-pt/hardware/panels/electron/wf1589t/) | Mais dois modelos que o projeto testou. Compare o formato e o método de instalação para o firmware de cada modelo nas respetivas páginas de hardware.                                            | Sem preço indicado.                                                                                                                                                                                 |
