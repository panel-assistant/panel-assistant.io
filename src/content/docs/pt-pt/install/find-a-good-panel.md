---
title: Que painel comprar
description: O que verificar antes de comprar um painel de parede e quais os painéis que permitem usar o Panel Assistant com o firmware de origem.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

**Procure um painel de parede com Android 8.0 ou posterior em ARM e que permita ativar a depuração.** Alguns ecrãs inteligentes de grandes marcas vêm bloqueados.

<a id="check-before-you-buy"></a>

## O que verificar antes de comprar

1. **Procure o modelo em [O meu painel é compatível?](/pt-pt/install/supported-panels/)** por qualquer um dos nomes com que é vendido. Consulte a página de hardware para saber com que firmware foi verificado. Uma atualização posterior pode alterar o que o painel permite fazer.
   - Nos painéis do grupo **Requerem que o proprietário prepare o Android**, não é possível instalar o Panel Assistant com o firmware de origem.
2. **Confirme que o anúncio indica Android 8.0 ou posterior em ARM.**
3. **Se o painel não estiver na lista, pergunte ao vendedor sobre a depuração.** É possível ativar a depuração por USB ou pela rede (ADB) com o firmware com que o painel é fornecido?
   - A presença das Opções de programador nas Definições não basta. Os fabricantes podem limitar a depuração na mesma.
4. **Verifique a caixa de aparelhagem.** As dimensões das caixas, como 86 mm e 120 mm, variam de país para país. Confirme que a parte de trás do painel cabe na sua caixa.
5. **Verifique a alimentação.** Um mesmo modelo pode estar disponível em versões para alimentação pela rede elétrica, Power over Ethernet (PoE) e baixa tensão.
6. **Se vai ligar e desligar uma carga, verifique a corrente nominal dos relés.** Para o [NSPanel Pro Gen2 86](/pt-pt/hardware/panels/sonoff/nspanel-pro-gen2-86/), são anunciados 5 A por relé e 10 A no total para cargas resistivas.
   - Outros tipos de carga podem exigir um limite inferior. Para que os relés funcionem, o painel tem de estar ligado à rede elétrica.
7. **Escolha em função do seu painel de controlo.** Um ecrã pequeno e quadrado chega para alguns comandos. Com 2 GB de RAM, um painel de controlo exigente fica limitado.

Quando o painel chegar, [prepare-o](/pt-pt/install/prepare-a-panel/).

<a id="panels-that-run-on-their-own-firmware"></a>

## Painéis que funcionam com o firmware de origem

O Panel Assistant já funcionou em cada um destes painéis. A página de hardware explica os [níveis de suporte](/pt-pt/hardware/#panels).

<a id="set-up-from-the-makers-firmware-with-the-steps-recorded"></a>

### Configuração com o firmware do fabricante e passos documentados

| Painel                                                                                                                             | Suporte                         | O que verificar primeiro                                                                                                                                                                                                      |
| ---------------------------------------------------------------------------------------------------------------------------------- | ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Sonoff NSPanel Pro 86P](/pt-pt/hardware/panels/sonoff/nspanel-pro-86p/) e [120P](/pt-pt/hardware/panels/sonoff/nspanel-pro-120p/) | Completo                        | Experimente o modo de programador na aplicação eWeLink para telemóvel. Se a opção não aparecer, os [passos alternativos](/pt-pt/hardware/panels/sonoff/#gaining-adb-and-root-access) exigem um computador e um cabo USB.      |
| [Tuya TPA10](/pt-pt/hardware/panels/tuya/tpa10/)                                                                                   | Completo                        | Tanto o acesso à depuração como o motor do navegador dependem da versão do firmware. A página de hardware indica as versões comunicadas.                                                                                      |
| [Shelly Wall Display X2i](/pt-pt/hardware/panels/shelly/wall-display-x2i/)                                                         | Completo                        | A possibilidade de desbloquear o modo de programador [depende do firmware](/pt-pt/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode). Os relés não funcionam com alimentação por USB.                         |
| [Meta Portal 10" (2.ª geração)](/pt-pt/hardware/panels/meta/portal-10-gen2/)                                                       | Preliminar                      | Leia o aviso sobre o Meta Portal mais abaixo.                                                                                                                                                                                 |
| [Smatek S9E](/pt-pt/hardware/panels/smatek/s9e/)                                                                                   | Testado pela comunidade         | A depuração pela rede (porta 5555) está ativa no arranque nas duas compilações examinadas. Confirme se está a comprar a versão para alimentação pela rede elétrica ou por PoE/CC.                                             |
| [Electron WF2489T](/pt-pt/hardware/panels/electron/wf2489t/), também vendido como Apolosign WF2489T e ZHICAI SMT1019               | Testado pela comunidade         | Com o firmware de origem V1.0A, use as Opções de programador do Android 14. Com o V2.0 do fornecedor, a depuração por USB e pela porta 5555 está ativa no arranque. As compilações diferem no acesso root.                    |
| [Sunworld YC-SM55P](/pt-pt/hardware/panels/sunworld/yc-sm55p/)                                                                     | Testado pela comunidade         | A depuração por USB e pela porta 5555 está ativa no arranque na compilação de Android 14 examinada. Confirme que versão está a comprar. Os anúncios também oferecem Android 11 ou 13.                                         |
| [Sonoff NSPanel Pro Gen2 86](/pt-pt/hardware/panels/sonoff/nspanel-pro-gen2-86/)                                                   | Apenas relatos de proprietários | Nas versões 4.8.0–4.9.6 do firmware examinadas, os passos para ativar o modo de programador no eWeLink são os mesmos. Os relatos de utilização real referem-se a duas unidades de proprietários com as versões 4.6.0 e 4.7.0. |

<a id="running-but-the-first-step-is-not-yet-recorded"></a>

### Funcionam, mas o primeiro passo ainda não está documentado

Pergunte ao vendedor como ativar a depuração por USB no firmware com que o painel é fornecido e se a porta USB permite a transferência de dados.

| Painel                                                                                                  | Suporte                         | O que verificar primeiro                                               |
| ------------------------------------------------------------------------------------------------------- | ------------------------------- | ---------------------------------------------------------------------- |
| [Electron WF1589T](/pt-pt/hardware/panels/electron/wf1589t/)                                            | Completo                        | Como ativar a depuração. Todos os passos seguintes estão documentados. |
| [Electron SMT156](/pt-pt/hardware/panels/electron/smt156/)                                              | Testado pela comunidade         | Como ativar a depuração.                                               |
| [Portworld YC-SM10P](/pt-pt/hardware/panels/portworld/yc-sm10p/), também vendido como Sunworld YC-SM10P | Testado pela comunidade         | Há duas versões. Os relatos referem-se à que tem RK3566 e Android 11.  |
| [Electron SMT97T](/pt-pt/hardware/panels/electron/smt97t/)                                              | Apenas relatos de proprietários | Um relato de um proprietário.                                          |

<a id="think-twice-about-these"></a>

## Pense duas vezes antes de comprar estes modelos

- **Painéis Tuya de 4 polegadas.** Os modelos com Linux têm o mesmo aspeto, mas não executam aplicações Android. No anúncio do modelo que vai comprar, confirme se tem Android 8.1 ou posterior, PX30 e pelo menos 1 GB de RAM e 8 GB de armazenamento.
  - Entre os modelos com Android estão o [Tuya T6E](/pt-pt/hardware/panels/tuya/t6e/), o [Smatek S6E](/pt-pt/hardware/panels/smatek/s6e/) e o Sznaner 86M. Ainda não se confirmou que o Panel Assistant funcione em nenhum deles.
  - Evite os modelos com Linux `TPP01-Z` e Smatek `P6EL` (RK3308, 256 MB de RAM, 256 MB de armazenamento).
- **Ecrãs inteligentes bloqueados.** O [Aqara Panel Hub S1 Plus](/pt-pt/hardware/panels/aqara/panel-hub-s1-plus/), o [Echo Show](/pt-pt/hardware/panels/amazon/echo-show-5-gen2/) com Fire OS e o [Lenovo ThinkSmart View](/pt-pt/hardware/panels/lenovo/thinksmart-view/) exigem que o proprietário prepare o Android.
- **Num [Meta Portal](/pt-pt/hardware/panels/meta/), é preciso manter a sessão iniciada numa conta Meta.** A depuração é desativada a cada reinício. A opção **Manter o ADB por USB ativo** da aplicação do painel pode voltar a ativar a depuração por USB, mas não a depuração pela rede.
  - A Meta não publica nenhum método para reverter uma atualização. Se puder, [recuse a transferência durante a configuração](/pt-pt/hardware/panels/meta/portal-10-gen2/#enabling-adb).
- **Terminais de ponto de venda (EPOS).** Podem parecer painéis de parede, mas estão quase certamente bloqueados e são os que têm menos probabilidades de executar o Panel Assistant.
- **Painéis com Android 8 e 9.** O motor do navegador fica pelo Chromium 138, que deixou de receber correções de segurança. O Portal 10" (2.ª geração) também usa o Chromium 138 e só a Meta o pode atualizar.
- **Tablets.** Desaconselhamos a colocação de um tablet na parede. Uma bateria de lítio ligada à corrente durante anos pode representar um risco de incêndio.

<a id="common-worries"></a>

## Preocupações frequentes

- **Painel de controlo em branco ou «O navegador não é suportado».** Normalmente, a causa é um WebView do sistema desatualizado. O Panel Assistant pode instalar um WebView verificado em painéis compatíveis durante a configuração. Em muitos outros modelos, [pode atualizá-lo por conta própria](/pt-pt/hardware/guides/update-the-webview/).
- **O modelo não está na lista.** O Panel Assistant funciona na mesma se o painel cumprir [os requisitos](/pt-pt/install/supported-panels/#what-a-panel-needs).
- **Acesso root.** Não é necessário para instalar o Panel Assistant. Em alguns modelos, é necessário para [algumas funções adicionais](/pt-pt/hardware/guides/root-access/).
