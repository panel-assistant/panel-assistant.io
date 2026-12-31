---
title: Família Meta Portal
description: Saiba em que modelos Meta Portal funciona o Panel Assistant, como distingui-los e o que convém saber antes de comprar um em segunda mão.
vendor: Meta
panelIndex: true
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
sidebar:
  label: Visão geral
  order: 0
---

Se pretende comprar um Portal, procure o **Portal 10" (2.ª geração)**, modelo **WD50JM**, o único Portal que testámos. Tem de manter a sessão iniciada numa conta Meta. Leia primeiro [Antes de comprar](/pt-pt/hardware/panels/meta/portal-10-gen2/#before-you-buy), pois, por predefinição, a ligação de depuração usada na configuração (ADB) perde-se após um reinício.

<a id="models-and-support"></a>

## Modelos e suporte

| Modelo                                                                      | Lançamento | Ecrã                             | Android | Nome de código do dispositivo       | Estado no Panel Assistant                                                          |
| --------------------------------------------------------------------------- | ---------- | -------------------------------- | ------- | ----------------------------------- | ---------------------------------------------------------------------------------- |
| **[Portal 10" (2.ª geração)](/pt-pt/hardware/panels/meta/portal-10-gen2/)** | 2019       | 10,1 pol., 1280×800              | 10      | `omni` (verificado no dispositivo)  | **Preliminar**: uma unidade testada                                                |
| [Portal Mini](/pt-pt/hardware/panels/meta/portal-mini/)                     | 2019       | 8 pol., 1280×800                 | 10      | `omni` (relato de um proprietário)  | Por testar. Perfil de família                                                      |
| [Portal+ (2.ª geração)](/pt-pt/hardware/panels/meta/portal-plus-gen2/)      | 2021       | 14 pol., 2160×1440               | 10      | `cipher` (relato da comunidade)     | Por testar. Perfil de família                                                      |
| [Portal Go](/pt-pt/hardware/panels/meta/portal-go/)                         | 2021       | 10,1 pol., 1280×800, com bateria | 10      | `terry` (relato da comunidade)      | Por testar                                                                         |
| [Portal (1.ª geração)](/pt-pt/hardware/panels/meta/portal-gen1/)            | 2018       | 10,1 pol., 1280×800              | 9       | `aloha` (relatos de proprietários)  | Por testar. Segundo os relatos, tem sensor de luz, mas não tem sensor de movimento |
| [Portal+ (1.ª geração)](/pt-pt/hardware/panels/meta/portal-gen1/)           | 2018       | 15,6 pol., 1920×1080, rotativo   | 9       | `aloha` (relatos de proprietários)  | Por testar                                                                         |
| Portal TV                                                                   | 2019       | Sem ecrã, liga-se a um televisor | 9       | `ripley` (relatos de proprietários) | **Sem suporte**: não tem ecrã próprio nem entrada tátil                            |

Os perfis do Portal exigem a versão 1.0 ou posterior da aplicação do painel. Os perfis da versão 1.1 ainda não foram confirmados numa unidade física. Os dados dos modelos por testar provêm da Meta e de relatos públicos.

<a id="set-up-a-portal"></a>

## Configurar um Portal

:::caution
**Mantenha a sessão iniciada na conta Meta e não desative a aplicação de configuração da Meta.** Depois de removermos a conta e desativarmos essa aplicação, a opção ADB desapareceu do Portal testado. Só foi possível recuperá-la com uma [reposição por hardware](/pt-pt/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset), que apaga tudo.
:::

Estes passos funcionaram no modelo de 10" (2.ª geração) e ainda não foram validados nos restantes modelos. [A Meta documenta a opção ADB](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/) para todos os modelos.

No passo 3, o Panel Assistant tenta desativar o verificador de pacotes do Android nos dispositivos Portal que comunicam `omni` ou `aloha`. A partir da versão 1.1.0-rc2, também o faz em `cipher` e `terry`. Nas versões anteriores, estes modelos podem recusar atualizações de aplicações. O Android passa então a ignorar a verificação de assinaturas da Meta para aplicações e atualizações.

A opção **Remover deste painel** tenta repor a definição através do ADB pela rede, mas a remoção pode continuar se a reposição falhar.

1. Durante a configuração, inicie sessão na Meta com o Facebook, pois o WhatsApp não funcionou no nosso teste. Se possível, recuse a transferência do firmware, pois a Meta não disponibiliza uma forma de voltar à versão anterior.
2. Abra **Definições › Depuração** e toque em [**ADB ativado**](/pt-pt/hardware/panels/meta/portal-10-gen2/#enabling-adb). Se lhe for pedido, introduza o PIN que definiu para a conta Meta durante a configuração.
3. Instale a aplicação do painel a partir do Home Assistant com o [instalador USB](/pt-pt/install/install-over-usb/).

<a id="how-to-tell-which-model-you-have"></a>

## Como identificar o seu modelo

Procure **WD50JM** na etiqueta do modelo de 10" (2.ª geração). Os vendedores costumam anunciar todas as gerações apenas como «Portal». O Portal mais antigo (1.ª geração) tem um ecrã do mesmo tamanho, mas não tem o seletor deslizante de privacidade com três posições.

Para qualquer outro modelo, compare o ecrã com os dados da [tabela acima](#models-and-support).

Após a instalação, o [diagnóstico](/pt-pt/manage/troubleshooting/) da aplicação do painel mostra o perfil selecionado. O nome de código aparece entre parênteses retos no fim da linha `Device=`. Segundo os proprietários, ambos os modelos de 1.ª geração usam o nome de código `aloha`, pelo que a aplicação também verifica o nome do hardware.

| Dados comunicados pelo Android                         | Perfil                                                                  |
| ------------------------------------------------------ | ----------------------------------------------------------------------- |
| Modelo **Portal** e dispositivo `omni`                 | [Portal 10" (2.ª geração)](/pt-pt/hardware/panels/meta/portal-10-gen2/) |
| `terry`                                                | Portal Go, a partir da versão 1.1                                       |
| Hardware `ohana`                                       | Portal (1.ª geração), a partir da versão 1.1                            |
| Dispositivo e hardware `aloha`                         | Portal+ (1.ª geração), a partir da versão 1.1                           |
| Qualquer outro `omni`, `aloha` ou `ohana`, ou `cipher` | Família Meta Portal                                                     |
| Qualquer outro identificador, incluindo `ripley`       | [Genérico](/pt-pt/install/supported-panels/#every-other-android-panel)  |

O perfil de família permite desligar completamente o ecrã. A própria aplicação do painel verifica se há câmara, microfone e sensor de luz.

Se tem um modelo por testar, [envie](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md) o nome de código e o perfil do dispositivo.

<a id="limits-to-expect"></a>

## Limitações a ter em conta

- **Não é necessário acesso root.** Os dispositivos Portal com firmware de fábrica não têm acesso root. Durante uma [atualização](/pt-pt/hardware/panels/meta/portal-10-gen2/#updates) da aplicação do painel, se o pedido de instalação do Android permanecer no ecrã, toque em **Instalar**.
- **Visualização remota:** a partir da versão 1.1, pode ver o painel de controlo integrado e tocar nos respetivos elementos a partir do Home Assistant enquanto estiver visível. Os restantes ecrãs exigem acesso root ou Android 11. O Portal testado não tem nenhum dos dois.
- **Só a Meta pode atualizar o WebView** no firmware de fábrica verificado. O Portal testado veio de fábrica com o Chromium **131** e a Meta atualizou-o para a versão **138** em novembro de 2026.
- **O Chromium 138 deixou de receber correções de segurança do Chromium.** Não temos conhecimento de falhas do painel de controlo causadas por esta versão. As versões do WebView nos restantes modelos ainda não foram verificadas.
- [A Meta deixou de vender dispositivos Portal em 2022](https://mobilesyrup.com/2022/06/10/meta-is-discontinuing-all-consumer-versions-of-its-portal-smart-display/). É de esperar que mais serviços da Meta e, possivelmente, o início de sessão deixem de funcionar. A aplicação do painel não depende desses serviços.
- **Só a Meta controla a conta** e a opção ADB depende dessa conta. A configuração após uma reposição de fábrica também depende dela.

<a id="cve-2026-43499-and-community-provisioning"></a>

## CVE-2026-43499 e configuração pela comunidade

O Panel Assistant não precisa deste método nem o utiliza. As tentativas podem bloquear ou reiniciar o dispositivo.

A [CVE-2026-43499](https://www.cve.org/CVERecord?id=CVE-2026-43499) é uma vulnerabilidade no kernel Linux que pode permitir a uma aplicação maliciosa assumir o controlo do dispositivo. A sua [gravidade é classificada como alta](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/43xxx/CVE-2026-43499.json), com uma pontuação CVSS 3.1 de **7.8**.

[Um projeto de investigação da comunidade](https://github.com/jxlarrea/portal-root-kiosk-satellite/tree/f941b575caa118d48afdf8b17d791d024932a088) utiliza a vulnerabilidade para obter acesso privilegiado temporário nos dispositivos Portal. Até 29 de outubro de 2026, o autor [indicava ter testado as seguintes compilações](https://github.com/jxlarrea/portal-root-kiosk-satellite/blob/f941b575caa118d48afdf8b17d791d024932a088/README.md#supported-models):

| Modelo                                | Compilação do firmware |
| ------------------------------------- | ---------------------- |
| Portal e Portal+ (1.ª geração)        | `1041515800015050`     |
| Portal 10" (2.ª geração), Portal Mini | `3051355900018050`     |
| Portal+ (2.ª geração)                 | `4051355900018050`     |
| Portal Go                             | `5051355900018050`     |

Não testámos estas compilações. O método pode não funcionar noutras compilações.

- **A predefinição `kiosk` recomendada pelo projeto substitui o Panel Assistant.** Instala outra aplicação como ecrã inicial e proprietária do dispositivo, remove as contas Meta e desativa serviços.
- **Este método não corrige a vulnerabilidade.** O projeto ainda não demonstrou uma forma de atualizar o WebView.

## Firmware

Compilações, transferências da Meta e cópias no Internet Archive. As ligações da Meta podem expirar.

- [Portal (1.ª geração)](/pt-pt/hardware/firmware/builds/meta-portal-10-gen1/).
- [Portal+ (1.ª geração)](/pt-pt/hardware/firmware/builds/meta-portal-plus-gen1/).
- [Portal 10" (2.ª geração)](/pt-pt/hardware/firmware/builds/meta-portal-10-gen2/).
- [Portal Mini](/pt-pt/hardware/firmware/builds/meta-portal-mini-8/).
- [Portal+ (2.ª geração)](/pt-pt/hardware/firmware/builds/meta-portal-plus-gen2/).
- [Portal Go](/pt-pt/hardware/firmware/builds/meta-portal-go/).
- [Portal TV](/pt-pt/hardware/firmware/builds/meta-portal-tv/).

<a id="also-sold-as"></a>

## Também vendido como

Facebook Portal, Portal Plus.
