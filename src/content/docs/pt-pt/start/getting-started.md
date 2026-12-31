---
title: Primeiros passos
description: Passe de um painel de parede Android sem configuração ao seu painel de controlo do Home Assistant em poucos minutos, com a ajuda do Home Assistant em cada passo.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Precisa do Home Assistant 2026.8.3 ou posterior e de um painel de parede ARM com Android 8.0 ou posterior e acesso à depuração. Consulte primeiro o [guia de painéis](/pt-pt/install/supported-panels/) para verificar o seu modelo.

<a id="1-install-the-integration"></a>

## 1. Instalar a integração

- **2026.11 ou posterior:** abra **Configuração**, depois **Marketplace** e instale o Panel Assistant. Se lhe for pedido que reinicie, faça-o.
- **Da 2026.8.3 à 2026.10:** [instale o Panel Assistant pelo HACS](/pt-pt/home-assistant/custom-integration/) e reinicie o Home Assistant.

<a id="2-switch-on-debugging"></a>

## 2. Ativar a depuração

1. Na maioria dos painéis, abra **Definições**, depois **Acerca do dispositivo** e toque sete vezes em **Número da compilação**.
2. Em **Definições**, abra **Opções de programador**.
3. Para ligar por USB, ative a **Depuração USB**. Para instalar pela rede, ative antes o **ADB pela rede na porta TCP 5555**.
4. Num Sonoff NSPanel Pro novo, abra a aplicação eWeLink pré-instalada no painel pelo menos uma vez antes da instalação.

Nem todos os painéis têm uma opção para ativar o ADB pela rede. Consulte a [página de hardware](/pt-pt/hardware/) do seu modelo para encontrar outro método. Se o acesso pela rede não estiver disponível, use USB depois de confirmar que o seu modelo permite a depuração USB e tem uma porta USB de dados. Consulte [Preparar o painel](/pt-pt/install/prepare-a-panel/).

<a id="3-add-the-panel"></a>

## 3. Adicionar o painel

No Home Assistant, abra **Configuração**, **Dispositivos e serviços**, **Adicionar integração** e escolha **Panel Assistant**.

<a id="over-usb"></a>

### Por USB

Pode configurar um painel novo antes de o montar na parede. Se o painel estiver ligado à rede elétrica, desligue o disjuntor antes de o retirar da parede. Mantenha o disjuntor desligado enquanto o painel estiver ligado a um computador.

Use um computador com o Chrome, o Edge ou outro navegador baseado em Chromium e um cabo USB de dados. Num Sonoff NSPanel Pro 120P, a ligação por USB pode apagar as aplicações e as definições do painel, por isso [experimente primeiro pela rede](/pt-pt/hardware/panels/sonoff/#gaining-adb-and-root-access).

Antes ou depois da instalação, ligue o painel ao Wi-Fi na aplicação Definições do próprio painel. Se precisar de ajuda, consulte [Instalar por USB](/pt-pt/install/install-over-usb/).

Escolha **Instalar por USB neste computador** e depois **Abrir o instalador USB**. Mantenha a versão recomendada e selecione **Continuar**.

<div class="pa-steps" role="region" aria-label="Instalação por USB, passo a passo" tabindex="0">
<figure>
<figcaption><span>1</span> Escolha Instalar por USB</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-menu-dark.png" width="580" height="330" alt="Passo Configurar um painel no Home Assistant, com as opções Adicionar um painel na sua rede e Instalar por USB neste computador">
<img class="dark:sl-hidden" src="/screenshots/ha-menu-light.png" width="580" height="330" alt="Passo Configurar um painel no Home Assistant, com as opções Adicionar um painel na sua rede e Instalar por USB neste computador">
</figure>
<figure>
<figcaption><span>2</span> Ligue o painel ao computador por USB, selecione Encontrar o meu painel e escolha-o na lista do navegador</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-connect-dark.png" width="520" height="375" alt="O instalador USB pede que ligue o painel ao computador por USB e selecione Encontrar o meu painel">
<img class="dark:sl-hidden" src="/screenshots/usb-connect-light.png" width="520" height="375" alt="O instalador USB pede que ligue o painel ao computador por USB e selecione Encontrar o meu painel">
</figure>
<figure>
<figcaption><span>3</span> Autorize a depuração no painel, se lhe for pedido</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-allow-dark.png" width="520" height="263" alt="O instalador USB aguarda enquanto toca em Permitir no ecrã do painel">
<img class="dark:sl-hidden" src="/screenshots/usb-allow-light.png" width="520" height="263" alt="O instalador USB aguarda enquanto toca em Permitir no ecrã do painel">
</figure>
<figure>
<figcaption><span>4</span> Selecione Instalar</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-confirm-dark.png" width="520" height="323" alt="O instalador USB está pronto a instalar e mostra um único botão Instalar">
<img class="dark:sl-hidden" src="/screenshots/usb-confirm-light.png" width="520" height="323" alt="O instalador USB está pronto a instalar e mostra um único botão Instalar">
</figure>
<figure>
<figcaption><span>5</span> Instalação concluída</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-done-dark.png" width="520" height="308" alt="O instalador USB confirma a instalação e abre a configuração do painel">
<img class="dark:sl-hidden" src="/screenshots/usb-done-light.png" width="520" height="308" alt="O instalador USB confirma a instalação e abre a configuração do painel">
</figure>
</div>

<a id="on-your-network"></a>

### Na sua rede

Use esta opção se o painel já estiver na parede. Ligue-o à sua rede na aplicação Definições do painel. Procure o endereço do painel nessa aplicação, se estiver visível, ou na lista de dispositivos ligados ao router.

<div class="pa-steps" role="region" aria-label="Adicionar um painel na sua rede, passo a passo" tabindex="0">
<figure>
<figcaption><span>1</span> Escolha Adicionar um painel na sua rede</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-menu-dark.png" width="580" height="330" alt="Passo Configurar um painel no Home Assistant, com as opções Adicionar um painel na sua rede e Instalar por USB neste computador">
<img class="dark:sl-hidden" src="/screenshots/ha-menu-light.png" width="580" height="330" alt="Passo Configurar um painel no Home Assistant, com as opções Adicionar um painel na sua rede e Instalar por USB neste computador">
</figure>
<figure>
<figcaption><span>2</span> Indique o endereço do painel</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-address-dark.png" width="580" height="377" alt="Passo Adicionar um painel, com o endereço IP do painel preenchido">
<img class="dark:sl-hidden" src="/screenshots/ha-address-light.png" width="580" height="377" alt="Passo Adicionar um painel, com o endereço IP do painel preenchido">
</figure>
<figure>
<figcaption><span>3</span> Escolha uma versão, se lhe for pedido</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-version-dark.png" width="580" height="304" alt="Passo Escolher uma versão, com a versão mais recente no topo da lista">
<img class="dark:sl-hidden" src="/screenshots/ha-version-light.png" width="580" height="304" alt="Passo Escolher uma versão, com a versão mais recente no topo da lista">
</figure>
<figure>
<figcaption><span>4</span> Autorize a depuração, se lhe for pedido</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-authorize-dark.png" width="580" height="354" alt="O Home Assistant aguarda que assinale Permitir sempre a partir deste computador e toque em Permitir no painel. Depois, prossegue automaticamente.">
<img class="dark:sl-hidden" src="/screenshots/ha-authorize-light.png" width="580" height="354" alt="O Home Assistant aguarda que assinale Permitir sempre a partir deste computador e toque em Permitir no painel. Depois, prossegue automaticamente.">
</figure>
</div>

Se o painel pedir autorização para a depuração, assinale **Permitir sempre a partir deste computador** e toque em **Permitir**. Depois, confirme a instalação.

<a id="4-finish-the-setup-wizard"></a>

## 4. Concluir o assistente de configuração

Após uma instalação pela rede, termine a configuração no painel ou abra a ligação de configuração disponibilizada pelo Home Assistant. Abra a ligação num navegador na mesma rede do painel. Se o Home Assistant pedir uma nova verificação, termine a configuração e depois selecione **Enviar** no Home Assistant.

Após uma instalação por USB, siga as instruções na janela do instalador.

O painel liga-se com a conta do Home Assistant usada no início de sessão. Se já tiver sessão iniciada no navegador com a sua conta, o painel poderá ligar-se com essa conta. Para que o painel tenha uma conta própria, inicie sessão com essa conta.

<div class="pa-steps pa-steps--panel" role="region" aria-label="Assistente de configuração do painel, passo a passo" tabindex="0">
<figure>
<figcaption><span>1</span> Dê um nome ao painel</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-name-dark.png" width="524" height="662" alt="Passo Dê um nome ao painel, com os campos ID do painel e Nome de apresentação e exemplos de IDs de entidades">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-name-light.png" width="524" height="662" alt="Passo Dê um nome ao painel, com os campos ID do painel e Nome de apresentação e exemplos de IDs de entidades">
</figure>
<figure>
<figcaption><span>2</span> Inicie sessão no Home Assistant</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-sign-in-dark.png" width="524" height="688" alt="O assistente permite iniciar sessão neste navegador ou no painel, com a conta do Home Assistant que o painel deve usar para se ligar">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-sign-in-light.png" width="524" height="688" alt="O assistente permite iniciar sessão neste navegador ou no painel, com a conta do Home Assistant que o painel deve usar para se ligar">
</figure>
<figure>
<figcaption><span>3</span> Escolha o painel de controlo e a área</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-dashboard-dark.png" width="524" height="485" alt="O assistente mostra o painel de controlo e a área do Home Assistant selecionados para o painel">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-dashboard-light.png" width="524" height="485" alt="O assistente mostra o painel de controlo e a área do Home Assistant selecionados para o painel">
</figure>
<figure>
<figcaption><span>4</span> Ative o filtro de entidades, se lhe for pedido</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-filter-dark.png" width="524" height="636" alt="O assistente recomenda o filtro de entidades para este painel e indica o número de entidades do Home Assistant">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-filter-light.png" width="524" height="636" alt="O assistente recomenda o filtro de entidades para este painel e indica o número de entidades do Home Assistant">
</figure>
<figure>
<figcaption><span>5</span> Tudo pronto</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-done-dark.png" width="524" height="526" alt="O assistente confirma que o painel está configurado e apresenta o painel de controlo">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-done-light.png" width="524" height="526" alt="O assistente confirma que o painel está configurado e apresenta o painel de controlo">
</figure>
</div>

Se o assistente apresentar um aviso sobre o motor do navegador do painel, siga o [guia do WebView](/pt-pt/hardware/guides/update-the-webview/). Pode concluir o assistente, mas o Home Assistant aguarda até que o painel consiga apresentar o seu painel de controlo.
