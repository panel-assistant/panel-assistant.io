---
title: Primeiros passos
description: Passe de um painel de parede Android sem configuração ao seu painel de controlo do Home Assistant em poucos minutos, com a ajuda do Home Assistant em cada passo.
---

Se já configurou um painel de parede ou um quiosque, provavelmente lembra-se de como correu: instalar aplicações de outras fontes, procurar um motor de navegador capaz de apresentar o painel de controlo, experimentar definições às cegas e desconfiar do próximo reinício. Configurar um painel com o Panel Assistant vai surpreendê-lo pela positiva. Pode ficar pronto em poucos minutos, mesmo com o painel na parede, sem se levantar da cadeira. Está bem, talvez uma vez ;-)

A primeira hora é a mais difícil. O Panel Assistant trata dela a partir do Home Assistant. Se o painel já estiver na sua rede, indique o endereço à integração e deixe-a fazer o resto. Se ainda estiver na caixa, ligue-o ao portátil com um cabo USB e instale diretamente no navegador, antes de o montar na parede. Se o painel pedir autorização para a depuração, aceite o pedido no ecrã e acompanhe a instalação até ao fim.

## 1. Instalar a integração

No Home Assistant **2026.11 ou posterior**, instale o Panel Assistant em **Configuração** → **Marketplace**. Nas versões anteriores suportadas, da **2026.8.3 à 2026.10**, instale-o pelo HACS e reinicie o Home Assistant. O Marketplace pode permitir que o configure logo a seguir. Se lhe for pedido que reinicie, faça-o primeiro. Só tem de instalar esta integração manualmente. Consulte [Instalar a integração](/pt-pt/home-assistant/custom-integration/) para ver os dois métodos e como atualizar.

## 2. Ativar a depuração no painel

Abra as opções de programador no painel. Na maioria dos painéis, abra **Definições** (Settings) → **Acerca do dispositivo** (About) e toque sete vezes em **Número da compilação** (Build number). Para ligar o painel por USB, ative a **Depuração USB** (USB debugging). Para o adicionar pela rede, ative o **ADB pela rede na porta TCP 5555**. Nem todos os painéis têm uma opção para ativar o ADB pela rede. As [páginas de hardware](/pt-pt/hardware/) indicam os métodos conhecidos e os casos em que ainda não foi possível verificar o acesso inicial. Se o acesso pela rede não estiver disponível, use USB depois de confirmar que o seu modelo permite a depuração USB e tem uma porta USB de dados. Veja os pormenores em [Preparar o painel](/pt-pt/install/prepare-a-panel/).

## 3. Adicionar o painel

No Home Assistant, abra **Configuração** → **Dispositivos e serviços** → **Adicionar integração** e escolha **Panel Assistant**. A seguir, indique como o painel está ligado.

### Ligado ao computador

Pode configurar um painel novo antes de o montar na parede. Ligue-o ao computador com um cabo USB e instale diretamente no navegador. Precisa do Chrome ou do Edge. Selecione **Instalar por USB neste computador** (Install using USB on this computer) e depois **Abrir o instalador USB** (Open the USB installer). Mantenha a versão recomendada e selecione **Continuar**. O instalador abre numa nova janela. O painel ainda precisa de Wi-Fi para concluir a configuração. Ligue-o à sua rede nas Definições do próprio painel, antes ou depois da instalação.

<div class="pa-steps" role="region" aria-label="Instalação por USB, passo a passo" tabindex="0">
<figure>
<figcaption><span>1</span> Escolha Instalar por USB (Install using USB)</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-menu-dark.png" width="580" height="330" alt="Passo Configurar um painel no Home Assistant, com as opções Adicionar um painel na sua rede e Instalar por USB neste computador (Add a panel on your network e Install using USB on this computer)">
<img class="dark:sl-hidden" src="/screenshots/ha-menu-light.png" width="580" height="330" alt="Passo Configurar um painel no Home Assistant, com as opções Adicionar um painel na sua rede e Instalar por USB neste computador (Add a panel on your network e Install using USB on this computer)">
</figure>
<figure>
<figcaption><span>2</span> Ligue o painel, selecione Encontrar o meu painel (Find my panel) e escolha o painel na lista do navegador</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-connect-dark.png" width="520" height="375" alt="O instalador USB pede que ligue o painel e selecione Encontrar o meu painel (Find my panel)">
<img class="dark:sl-hidden" src="/screenshots/usb-connect-light.png" width="520" height="375" alt="O instalador USB pede que ligue o painel e selecione Encontrar o meu painel (Find my panel)">
</figure>
<figure>
<figcaption><span>3</span> Autorize a depuração no painel, se lhe for pedido</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-allow-dark.png" width="520" height="263" alt="O instalador USB aguarda enquanto toca em Permitir (Allow) no ecrã do painel">
<img class="dark:sl-hidden" src="/screenshots/usb-allow-light.png" width="520" height="263" alt="O instalador USB aguarda enquanto toca em Permitir (Allow) no ecrã do painel">
</figure>
<figure>
<figcaption><span>4</span> Selecione Instalar (Install)</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-confirm-dark.png" width="520" height="323" alt="O instalador USB está pronto a instalar e mostra um único botão Instalar (Install)">
<img class="dark:sl-hidden" src="/screenshots/usb-confirm-light.png" width="520" height="323" alt="O instalador USB está pronto a instalar e mostra um único botão Instalar (Install)">
</figure>
<figure>
<figcaption><span>5</span> Acompanhe a instalação</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-progress-dark.png" width="520" height="309" alt="Barra de progresso do instalador USB durante a instalação da aplicação">
<img class="dark:sl-hidden" src="/screenshots/usb-progress-light.png" width="520" height="309" alt="Barra de progresso do instalador USB durante a instalação da aplicação">
</figure>
<figure>
<figcaption><span>6</span> Instalação concluída</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-done-dark.png" width="520" height="308" alt="O instalador USB confirma a instalação e abre a configuração do painel">
<img class="dark:sl-hidden" src="/screenshots/usb-done-light.png" width="520" height="308" alt="O instalador USB confirma a instalação e abre a configuração do painel">
</figure>
</div>

### Na sua rede

Se o painel já estiver na parede, o Home Assistant só precisa do endereço.

<div class="pa-steps" role="region" aria-label="Adicionar um painel na sua rede, passo a passo" tabindex="0">
<figure>
<figcaption><span>1</span> Escolha Adicionar um painel na sua rede (Add a panel on your network)</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-menu-dark.png" width="580" height="330" alt="Passo Configurar um painel no Home Assistant, com as opções Adicionar um painel na sua rede e Instalar por USB neste computador (Add a panel on your network e Install using USB on this computer)">
<img class="dark:sl-hidden" src="/screenshots/ha-menu-light.png" width="580" height="330" alt="Passo Configurar um painel no Home Assistant, com as opções Adicionar um painel na sua rede e Instalar por USB neste computador (Add a panel on your network e Install using USB on this computer)">
</figure>
<figure>
<figcaption><span>2</span> Indique o endereço do painel</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-address-dark.png" width="580" height="377" alt="Passo Adicionar um painel, com o endereço IP do painel preenchido">
<img class="dark:sl-hidden" src="/screenshots/ha-address-light.png" width="580" height="377" alt="Passo Adicionar um painel, com o endereço IP do painel preenchido">
</figure>
<figure>
<figcaption><span>3</span> Escolha uma versão, se houver mais do que uma</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-version-dark.png" width="580" height="304" alt="Passo Escolher uma versão, com a versão recomendada no topo da lista">
<img class="dark:sl-hidden" src="/screenshots/ha-version-light.png" width="580" height="304" alt="Passo Escolher uma versão, com a versão recomendada no topo da lista">
</figure>
<figure>
<figcaption><span>4</span> Autorize a depuração no painel, se lhe for pedido</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-authorize-dark.png" width="580" height="354" alt="O Home Assistant aguarda que selecione Permitir sempre a partir deste computador (Always allow from this computer) e toque em Permitir (Allow) no painel. Depois, prossegue automaticamente.">
<img class="dark:sl-hidden" src="/screenshots/ha-authorize-light.png" width="580" height="354" alt="O Home Assistant aguarda que selecione Permitir sempre a partir deste computador (Always allow from this computer) e toque em Permitir (Allow) no painel. Depois, prossegue automaticamente.">
</figure>
</div>

Se o painel pedir autorização para a depuração, assinale **Permitir sempre a partir deste computador** (Always allow from this computer) e toque em **Permitir** (Allow) no painel. O Home Assistant prossegue automaticamente. Depois, confirme a instalação.

Ambos os instaladores verificam o que já está no painel. Numa instalação nova, o instalador instala a versão selecionada, inicia a aplicação e verifica se esta responde. O instalador pela rede pode ligar um painel que já tenha a aplicação em execução sem a voltar a instalar. Quando reconhece o modelo, a aplicação pode carregar o perfil de hardware correspondente. Consulte [Adicionar um painel](/pt-pt/install/installing-ha-paneld/).

## 4. Concluir no assistente de configuração do painel

Se ainda for necessário configurar o painel, termine a configuração no ecrã do painel ou abra a respetiva página de configuração num navegador na mesma rede. Após uma instalação pela rede, o Home Assistant disponibiliza uma ligação para a configuração e normalmente prossegue quando o painel comunica que a configuração está concluída. Se o Home Assistant pedir uma nova verificação, selecione **Enviar** (Submit) no Home Assistant depois de terminar a configuração. Após uma instalação por USB, siga as instruções de configuração na janela do instalador.

O assistente pede um nome para o painel, inicia sessão no Home Assistant para o painel e pergunta qual o painel de controlo a apresentar e em que área está o dispositivo. O painel liga-se com a conta do Home Assistant usada no início de sessão. Se já tiver sessão iniciada no navegador, o painel poderá ligar-se com a sua conta. Para que use a sua própria conta, inicie sessão com essa conta. Com o filtro de entidades ativo, o painel carrega apenas as entidades usadas pelo painel de controlo, o que permite manter a rapidez. Consulte [Ligar um painel](/pt-pt/home-assistant/connect-a-panel/).

É possível concluir a configuração mesmo quando o motor do navegador do painel é demasiado antigo para apresentar um painel de controlo atual do Home Assistant com o motor de apresentação integrado. O assistente avisa quando precisa de intervir. Siga o [guia do WebView](/pt-pt/hardware/guides/update-the-webview/) antes de contar com o painel de controlo. A conclusão da configuração, por si só, não confirma que o painel de controlo consiga carregar.

<div class="pa-steps pa-steps--panel" role="region" aria-label="Assistente de configuração do painel, passo a passo" tabindex="0">
<figure>
<figcaption><span>1</span> Dê um nome ao painel</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-name-dark.png" width="524" height="702" alt="Passo Dê um nome ao painel, com os campos ID do painel e Nome de apresentação e exemplos de IDs de entidades">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-name-light.png" width="524" height="702" alt="Passo Dê um nome ao painel, com os campos ID do painel e Nome de apresentação e exemplos de IDs de entidades">
</figure>
<figure>
<figcaption><span>2</span> Inicie sessão no Home Assistant</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-sign-in-dark.png" width="524" height="688" alt="O assistente permite iniciar sessão neste navegador ou no painel, com a conta do Home Assistant à qual o painel se deve ligar">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-sign-in-light.png" width="524" height="688" alt="O assistente permite iniciar sessão neste navegador ou no painel, com a conta do Home Assistant à qual o painel se deve ligar">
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
<figcaption><span>5</span> Quase pronto</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-almost-there-dark.png" width="524" height="339" alt="O assistente aguarda enquanto o painel prepara o conjunto filtrado de entidades e carrega o painel de controlo">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-almost-there-light.png" width="524" height="339" alt="O assistente aguarda enquanto o painel prepara o conjunto filtrado de entidades e carrega o painel de controlo">
</figure>
<figure>
<figcaption><span>6</span> Tudo pronto</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-done-dark.png" width="524" height="526" alt="O assistente confirma que o painel está configurado e apresenta o painel de controlo">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-done-light.png" width="524" height="526" alt="O assistente confirma que o painel está configurado e apresenta o painel de controlo">
</figure>
</div>

## O que é necessário

- Home Assistant 2026.8.3 ou posterior. Use o Marketplace integrado a partir da versão 2026.11 ou o HACS nas versões anteriores suportadas.
- Um painel de parede ARM com Android 8.0 ou posterior e acesso à depuração. O [guia de painéis](/pt-pt/install/supported-panels/) reúne os requisitos de firmware e os resultados disponíveis para cada modelo.
- Para instalar por USB, um navegador baseado em Chromium, como o Chrome ou o Edge.

## Onde encontrar mais pormenores

As páginas da secção **Manutenção** descrevem cada funcionalidade da aplicação do painel em pormenor. A secção de referência documenta a [API](/pt-pt/reference/api/), os [perfis de hardware](/pt-pt/reference/profiles/) e o [modelo de segurança](/pt-pt/reference/security/). As [páginas de hardware](/pt-pt/hardware/) descrevem cada painel suportado.
