---
title: Echo Show 5 Gen 2 (relato de um proprietário com LineageOS)
description: O que um proprietário relatou sobre um Echo Show 5 de 2021 com LineageOS 18.1 e o que falta verificar.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Se vai comprar um dispositivo para o painel de controlo do Home Assistant, escolha outro painel no [guia de painéis](/pt-pt/install/supported-panels/). Confirme o modelo e o firmware exatos antes de comprar. Os painéis de parede também podem exigir uma caixa de montagem, ligação à rede elétrica e um instalador.

Preços no Reino Unido consultados em 22 de novembro de 2026:

- Echo Show 5 de 2021 usado: [£44.98](https://www.cashconverters.co.uk/shop/music-tv--video/home-theatre-tvs--hifi-stereos/wired-speakers/smart-speaker/027700188681) com entrega incluída, em bom estado.
- [Sonoff NSPanel Pro 86P](/pt-pt/hardware/panels/sonoff/nspanel-pro-86p/) novo, um painel de parede compacto para alguns controlos: [£75](https://www.onbuy.com/gb/p/sonoff-nspanel-pro-smart-home-control-panel-86-type~p208961167/), com entrega normal incluída.
- [Shelly Wall Display X2i](/pt-pt/hardware/panels/shelly/wall-display-x2i/) novo, um painel de parede maior: [£159.99](https://shellystore.co.uk/product/shelly-wall-display-x2i-black/), com entrega normal gratuita nos termos do vendedor.

Se já tem um Echo Show 5 de 2021 (2.ª geração, `cronos`), verifique que sistema operativo utiliza:

- **Fire OS (software da própria Amazon):** não é suportado, pelo que deve usar o dispositivo como Echo. O projeto não presta apoio à instalação do LineageOS, à manutenção de ROM comunitárias nem à recuperação do dispositivo.
- **LineageOS 18.1 (uma versão comunitária do Android 11):** pode experimentar um perfil preliminar, que é um ficheiro de definições. Um proprietário relatou que a aplicação do painel (ha-paneld) funcionava bem. O projeto ainda não confirmou o funcionamento num dispositivo.

<a id="try-the-draft-profile"></a>

## Experimentar o perfil preliminar

1. Descarregue o perfil preliminar `cronos` para a sua versão da aplicação do painel:
   - **1.1.0-rc1 ou posterior:** [este ficheiro](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) é o perfil preliminar para a versão 1.1. A versão 1.0 da aplicação do painel rejeita-o.
   - **1.0:** o [perfil preliminar para a versão 1.0](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-cronos-lineageos18.yaml), mais antigo, também usa `brightness-zero` para desligar o ecrã. Não verifica se o sistema é o LineageOS e pressupõe que as aplicações têm acesso root. Só é compatível se o Android identificar o modelo como `AMZN Echo Show 5 (2nd Generation)`, incluindo `AMZN`.
2. Siga os [passos de importação manual](/pt-pt/reference/profiles/community/#trying-a-community-profile-safely).
3. Depois de a aplicação do painel reiniciar, confirme o perfil ativo e a ligação ao Home Assistant. Teste cada função do ecrã de que precisa antes de deixar o painel sem supervisão.

<a id="what-is-unverified"></a>

## O que falta verificar

Os relatos de julho de 2026 abrangem um único dispositivo. A aplicação funcionava com o perfil Generic e, mais tarde, um perfil preliminar incluído na aplicação identificou o dispositivo. Ficam por verificar:

- a ligação ao Home Assistant, o painel de controlo e a interação tátil
- a redução do brilho, a suspensão e a reativação
- as leituras de luz ambiente
- o perfil preliminar atual
- os outros modelos Echo Show e a edição Kids

Os valores de retroiluminação indicados no relato não permitem confirmar um controlador de brilho suportado nem determinar limites seguros para o hardware. O dispositivo do relato tem um ecrã de 5,5 polegadas e 1 GB de RAM.

Leia o [primeiro relato](https://github.com/panel-assistant/android/issues/28), o [diagnóstico posterior](https://github.com/panel-assistant/android/issues/28#issuecomment-4953127919) e as [observações em bruto](https://github.com/panel-assistant/android/issues/28#issuecomment-4983311989) do proprietário.

<a id="profiles-in-panel-assistant-11"></a>

## Perfis no Panel Assistant 1.1

Três perfis disponíveis apenas por importação abrangem a família MT8163. Descarregue os dois últimos da [pasta de perfis](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial) e siga os mesmos passos de importação:

| Perfil                                        | Revisão | Modelos                                                                                   | Notas                                                                                                  |
| --------------------------------------------- | ------- | ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `community-cronos-lineageos18.yaml`           | `1.2.0` | `cronos`                                                                                  | `setting_defaults.dashboard_zoom: 85` para o ecrã de 960×480                                           |
| `community-amazon-echo-show-lineageos18.yaml` | `1.1.0` | Echo Show 5: `checkers` (1.ª geração), `cronos` (2.ª); Echo Show 8: `crown` (1.ª geração) | Sensor Solteam `JSA1214`                                                                               |
| `community-amazon-echo-spot-lineageos18.yaml` | `1.0.0` | Echo Spot de 1.ª geração `rook`, ecrã circular de 2,5 polegadas e 480×480                 | Sensor TI `OPT3001` apenas de luz ambiente, `sensors.proximity: false`, sem serviço da tampa da câmara |

`rook` não é o Echo Show 8 de 2.ª geração. Os três perfis seguem as mesmas regras:

- **Correspondência:** `ro.product.system.device` tem de estar associado a uma identidade de compilação do LineageOS (`ro.build.display.id` ou `ro.lineage.device`). O Fire OS de origem nunca corresponde.
- **Controlo:** funcionam sem acesso root, numa configuração denominada zero-root (`platform.su_form: none`, `platform.app_can_su: false`). O `AccessibilityService` do Android gere os toques remotos, as capturas de ecrã e o controlo da barra de navegação.
- **Desligar o ecrã:** a opção predefinida é `brightness-zero`. Ainda não se testou se `accessibility-lock` permite reativar o ecrã com um toque ou se exige um botão de volume.
- **Tampa da câmara:** a aplicação pode ler o estado do interruptor físico de privacidade nos Show 5/8, mas nunca o pode alterar.
