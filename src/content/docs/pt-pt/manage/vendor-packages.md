---
title: Pacotes do fabricante
description: Impeça uma aplicação do fabricante de arrancar com o painel e de aparecer por cima do painel de controlo. Pode reverter as alterações, que só afetam os pacotes que escolher.
---

Uma atualização de firmware pode deixar no painel uma aplicação do fabricante que volta a abrir no arranque e apresenta um widget flutuante por cima do painel de controlo. No Sonoff NSPanel Pro 120, por exemplo, após uma atualização de firmware, o pacote `com.eWeLinkControlPanel` começou a abrir no arranque e a sobrepor um widget de controlo ao que quer que estivesse no ecrã. A aplicação do painel pode restringir pacotes deste tipo, mas só atua sobre os que indicar.

<a id="what-it-does"></a>

## Como funciona

A aplicação do painel executa em segundo plano três ações que requerem privilégios elevados. Aguarda até terminar a configuração inicial para aplicar as suas escolhas. Em cada arranque, quando dispõe de acesso root ou do auxiliar de root, volta a aplicar as escolhas guardadas aos pacotes que podem ser geridos.

| Ação                          | Mecanismo                                   | Efeito                                                                                                   |
| ----------------------------- | ------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Forçar paragem                | `am force-stop <pkg>`                       | Para a aplicação e retira qualquer widget flutuante que estivesse a mostrar.                             |
| Impedir o arranque automático | `pm disable-user --user 0 <pkg>`            | Impede que a aplicação volte a abrir no próximo arranque. Pode reverter esta ação com `pm enable <pkg>`. |
| Bloquear sobreposições        | `appops set <pkg> SYSTEM_ALERT_WINDOW deny` | Retira a permissão para apresentar uma janela flutuante por cima do painel de controlo.                  |

As três ações requerem privilégios elevados. A funcionalidade precisa de **acesso root ou do [auxiliar de root](https://github.com/panel-assistant/android/blob/main/helper/README.md)**. Em painéis como o [Tuya TPA10](/pt-pt/hardware/panels/tuya/tpa10/), onde a aplicação não tem acesso direto a root, um auxiliar operacional executa os comandos `STOP`, `DISABLE` e `OVERLAY`.

<a id="using-it"></a>

## Como utilizar

Pode gerir os pacotes do fabricante no separador **Instalar** (**Install** na versão 1.0.7) da interface Web do próprio painel. Isto pode ser útil durante a configuração ou após uma atualização de firmware.

Abra diretamente o endereço do painel, por exemplo `http://<panel-ip>:8888/install` se usar a porta predefinida. Em Home Assistant, **Aceder**, na página do dispositivo, pode abrir a interface Web do painel ou a página do painel na barra lateral do Panel Assistant. Na interface Web do painel, abra **Instalar** e procure o cartão **Pacotes do fabricante** (**Vendor packages** na versão 1.0.7).

Carregue em **Procurar um pacote…** (**Find a package…** na versão 1.0.7) para ver as aplicações do painel que talvez queira gerir. A lista está organizada em grupos:

- **Recomendados para este painel** (**Recommended for this panel** na versão 1.0.7) reúne as aplicações do firmware identificadas pelo perfil de hardware. O perfil do NSPanel Pro inclui `com.eWeLinkControlPanel`, que aparece se estiver instalado e puder ser gerido. Cada entrada tem **etiquetas** (por exemplo, `vendor` para aplicações do fabricante do painel, `chipset` para aplicações de fábrica e de teste do fabricante do chip, `overlay` ou `boot`) e uma **nota** breve do perfil que explica por que foi incluída.
- **Outras aplicações** (**Other apps** na versão 1.0.7) reúne as aplicações do painel que não fazem parte do núcleo do Android. Num painel sem perfil conhecido, procure aqui aplicações adicionais do fabricante que tenham uma entrada no lançador ou permissão para aparecer por cima de outras aplicações. Se não encontrar um pacote, pode introduzir diretamente o respetivo nome.
- **Maior utilização da CPU** (**Using the most CPU** na versão 1.0.7) mostra os pacotes que mais utilizam a CPU nesse momento. Os pacotes protegidos aparecem para referência, sem botão de ação. Restrinja apenas pacotes que reconhece.

Escolha **Restringir** (**Tame** na versão 1.0.7) para um pacote que possa ser gerido ou introduza o respetivo nome, se o souber. Se aparecer **Restringir todos os recomendados** (**Tame all recommended** na versão 1.0.7), esta opção seleciona os pacotes recomendados que estão instalados no painel e podem ser geridos. Não é preciso guardar a seleção em separado. O cartão lista os pacotes selecionados, cada um com o botão **Reativar** (**Re-enable** na versão 1.0.7). A lista de seleção também oferece **Reativar** para pacotes que podem ser geridos e já estavam desativados.

Numa configuração inicial, nenhum pacote está selecionado. Sem acesso root direto nem um auxiliar operacional, o cartão continua visível, mas bloqueado, e indica o acesso em falta. Na versão 1.0.7 da aplicação do painel, se o modo **Hardened** estiver ativo e abrir o endereço Web do painel noutro dispositivo, aprove **Tame**, **Tame all recommended** ou **Re-enable** no próprio painel.

<a id="safety"></a>

## Segurança

- **Alterações reversíveis.** Use **Reativar** para desfazer a alteração. A restrição mantém o pacote instalado e os dados da aplicação intactos. As atualizações de aplicações ou de firmware podem alterar os pacotes presentes. Se a aplicação do painel conservar as suas definições, também conserva as suas escolhas.
- **Pacotes críticos protegidos.** A aplicação protege a interface do sistema, as Definições, os serviços de telefonia, a infraestrutura do Android e o próprio Panel Assistant. O auxiliar de root também recusa parar ou desativar esses pacotes.
- **Reposição da permissão guardada.** Ao reativar um pacote restringido pela aplicação do painel, esta tenta repor a permissão de sobreposição que registou antes de o restringir. Se a reposição falhar, mantém a permissão registada para poder voltar a tentar. Se um pacote tiver sido desativado fora da aplicação do painel e não tiver uma permissão de sobreposição registada, **Reativar** só tenta ativar o pacote.

:::caution
Ao escolher que pacotes desativar, limite-se a aplicações do fabricante que reconhece. Se desativar um lançador do fabricante que utiliza, pode tornar-se difícil navegar no próprio ecrã do painel. Se ainda conseguir abrir a interface Web do painel, use **Reativar** no cartão **Pacotes do fabricante**. Em caso de dúvida, deixe o pacote como está.
:::
