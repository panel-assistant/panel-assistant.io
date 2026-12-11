---
title: Meta Portal 10" (2.ª geração)
description: Características e informações antes da compra do Meta Portal de 10 pol. (2.ª geração), modelo WD50JM, um ecrã inteligente com Qualcomm QCS605 e Android 10, testado numa unidade física com o Panel Assistant sem acesso root.
vendor: Meta
model: Portal 10" (2.ª geração), WD50JM
soc: Qualcomm QCS605
android: '10'
screen: 10,1 pol., 1280 × 800
support: Preliminary
root: Sem acesso root; basta a opção ADB da Meta para a configuração
webview_ships_with: 'WebView da Meta, Chromium 131.0.6778.39 no firmware 3051355900018050'
webview_can_reach: 'Chromium 131 — apenas o WebView do fabricante no firmware de fábrica verificado, sem uma aplicação mais recente validada como fornecedor de WebView. Esta versão principal deixou de receber correções de segurança do Chromium'
released: '2019'
evidence: [bench, firmware, documented]
sidebar:
  label: Portal 10" (2.ª geração)
  order: 1
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**A configuração e o comportamento do Panel Assistant no firmware de fábrica descritos nesta página foram medidos numa única unidade comercial do Portal 10" (2.ª geração)** com o firmware da Meta `QKQ1.210213.001.3051355900018050` (Android 10, correção de segurança de 2020-08-05), a executar o Panel Assistant sem acesso root. O suporte ao Portal requer a versão 1.0 ou posterior da aplicação do painel. Estes resultados só foram verificados neste modelo Portal. Consulte a [página da família Meta Portal](/pt-pt/hardware/panels/meta/) para saber como são tratados os outros modelos.
:::

O Portal 10" (2.ª geração), modelo **WD50JM**, é um ecrã inteligente horizontal de 10,1 pol. com um Qualcomm QCS605, cerca de 3 GB de RAM, uma câmara de 13 MP com indicador luminoso próprio, dois microfones, um altifalante e um seletor deslizante físico de privacidade. Para o Panel Assistant, basta a [opção ADB](#enabling-adb) da Meta. A aplicação do painel instala-se por USB, reconhece o Portal e carrega o perfil de hardware correspondente. O painel de controlo, a câmara, o microfone, a palavra de ativação, as respostas faladas, o sensor de luz e a possibilidade de desligar totalmente o ecrã funcionam sem acesso root.

É um bom painel, com algumas condições pouco habituais, impostas sobretudo pela Meta. As que importa conhecer antes de gastar dinheiro estão em [Antes de comprar](#before-you-buy).

:::tip
**Mantenha a sessão da conta Meta iniciada**, pois a opção ADB exige o respetivo PIN. **A opção ADB tem o mesmo aspeto quando está ativa ou inativa**, pelo que deve verificar o estado no computador. **Conte com ter de voltar a ativar o ADB após reiniciar**, e a depuração pela rede usada pelo Panel Assistant para atualizações perde-se sempre que se reinicia. Para repor as definições de fábrica, mantenha **os dois botões de volume premidos enquanto volta a ligar a alimentação, sem nenhum computador ligado por USB**.
:::

<a id="also-sold-as"></a>

## Também vendido como

Meta Portal, Facebook Portal, Portal (2.ª geração), Portal 10", modelo WD50JM. O Android indica `Portal` como modelo, `omni` como dispositivo e placa, `omni_prod` como produto, `Facebook` como fabricante e marca, e `atlas` como plataforma de hardware.

|               |                                                                                                                                                                                                                                                       |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC           | Qualcomm **QCS605**, 8 núcleos                                                                                                                                                                                                                        |
| RAM           | Cerca de **3 GB** (o Android indica 2,85 GB)                                                                                                                                                                                                          |
| Armazenamento | 6,7 GB para aplicações e dados, com cerca de 3,9 GB livres após a configuração. Sem ranhura para cartão de memória.                                                                                                                                   |
| Ecrã          | **1280×800** na horizontal, 10,1 pol. e **cerca de 149 ppi**, com densidade de base do Android de 160 dpi. Controlador tátil FocalTech com ativação por duplo toque.                                                                                  |
| Android       | 10 (API 29), compilação de produção `user`, SELinux em modo enforcing, arm64-v8a                                                                                                                                                                      |
| WebView       | Chromium **131** da Meta. No firmware de fábrica verificado, só funciona o WebView do fabricante. Não foi validada uma aplicação mais recente como fornecedor de WebView. Esta versão principal deixou de receber correções de segurança do Chromium. |
| Sensores      | **Acelerómetro** e inclinação. **Luz ambiente com cor**. **Sem sensor de proximidade**.                                                                                                                                                               |
| Câmara        | Sensor de **13 MP** no canto superior esquerdo da moldura, com um **indicador verde da câmara** ao lado. A resolução disponibilizada a aplicações como a aplicação do painel é de 1280×720.                                                           |
| Áudio         | **Dois microfones** e um altifalante                                                                                                                                                                                                                  |
| Privacidade   | **Seletor deslizante de três posições**: câmara e microfones ligados, câmara tapada, ou câmara tapada e microfones desligados                                                                                                                         |
| Botões        | Aumentar e baixar o volume. Sem botão de alimentação.                                                                                                                                                                                                 |
| Comunicações  | Wi-Fi e Bluetooth com **Bluetooth Low Energy**                                                                                                                                                                                                        |
| Ligações      | **USB-C**, usado para ADB                                                                                                                                                                                                                             |
| Acesso root   | Nenhum. Sem `su` e sem desbloqueio conhecido do carregador de arranque. O ADB é disponibilizado na opção Debug da Meta.                                                                                                                               |
| Lançamento    | 2019 (anunciado em setembro, à venda em outubro)                                                                                                                                                                                                      |

<a id="before-you-buy"></a>

## Antes de comprar

É mais fácil ter estes pontos em conta antes de comprar um Portal. Por si só, nenhum deles impede a compra.

- **Precisa de uma conta Facebook.** A configuração da Meta exige o início de sessão para chegar às Definições. Oferece Facebook ou WhatsApp. Nos nossos testes, o código QR do WhatsApp nunca apareceu e o início de sessão com o Facebook funcionou. Pode criar uma conta para o painel.
- **A sessão da conta tem de permanecer iniciada.** Para ativar o ADB, é pedido o PIN da conta Meta criada durante a configuração. Sem sessão iniciada, não encontrámos forma de reativar o ADB e a reposição de fábrica no ecrã da Meta também deixou de funcionar. Só a [reposição pelos botões físicos](#recovery-factory-reset) recuperou o Portal. Não remova a conta nem desative a aplicação de configuração da Meta.
- **O ADB não se mantém ativo.** Segundo os relatos, a opção ADB da Meta desativa-se a cada reinício. Conte com ter de a voltar a ativar. Em todos os reinícios que testámos, perdeu-se a ligação de depuração pela rede que o Panel Assistant usa para atualizações. Isto tem consequências para as [atualizações](#updates).
- **Se possível, recuse a transferência de firmware durante a configuração.** A configuração da Meta propõe transferir uma atualização. Recusámo-la, pelo que todos os testes desta página foram realizados com a compilação de firmware indicada acima. Ainda não se sabe se um firmware posterior da Meta altera o acesso ADB, e a Meta não publica um método para voltar atrás.
- **A Meta está a descontinuar o Portal.** A Meta deixou de vender dispositivos Portal em 2022 e retirou funcionalidades desde então. É de esperar que mais serviços da Meta, e possivelmente métodos de início de sessão, deixem de funcionar. A aplicação do painel não depende desses serviços.
- **É preciso um computador com um navegador baseado no Chromium e um cabo de dados USB-C** para instalar, como em qualquer painel instalado [por USB](/pt-pt/install/install-over-usb/).

<a id="enabling-adb"></a>

## Ativar o ADB

A Meta documenta o procedimento para todos os dispositivos Portal ([Meta, configuração do Portal para aplicações Android](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)).

1. No Portal, abra **Settings › Debug**.
2. Toque em **ADB Enabled** e introduza o PIN da conta Meta quando for pedido.
3. Ligue o Portal ao computador por USB-C.
4. Da primeira vez, toque em **Allow** no Portal para autorizar o computador.

:::caution
**A opção ADB Enabled tem exatamente o mesmo aspeto com o ADB ativo ou inativo. Cada toque alterna entre os dois estados.** Nada no ecrã do Portal indica o estado. A confirmação faz-se no computador, verificando se o Portal aparece na lista de dispositivos USB do navegador ou em `adb devices`. Se não aparecer, toque mais uma vez na opção e volte a verificar antes de tocar novamente.
:::

Ainda não se verificou uma forma de ativar o ADB pela rede na porta TCP 5555 sem computador. Use primeiro o procedimento por USB acima. Ativar só a opção ADB da Meta não constitui uma via verificada de instalação pela rede. O instalador por USB prepara a depuração pela rede para atualizações posteriores. Não é preciso acesso root.

<a id="installing-panel-assistant"></a>

## Instalar o Panel Assistant

Instale a aplicação do painel a partir do Home Assistant com o [instalador por USB](/pt-pt/install/install-over-usb/), com o Portal ligado ao computador por USB-C e o ADB ativo conforme descrito acima. É necessário o Panel Assistant para instalar, ligar e atualizar a aplicação. No Portal testado, o instalador concluiu a instalação normalmente, a aplicação abriu no ecrã de configuração do painel de controlo e selecionou automaticamente o perfil Portal 10" (2.ª geração) no primeiro arranque.

Num Portal, o Panel Assistant também prepara o painel durante a instalação. Define a aplicação do painel como ecrã inicial, concede a permissão de microfone e desativa a proteção de ecrã e a barra da Meta que aparece ao deslizar para cima. Nenhuma destas opções pode ser alterada na aplicação Definições da Meta. A permissão da câmara é pedida no ecrã do Portal da primeira vez que a ligar.

Pode escolher o **zoom do painel de controlo**. Com a densidade nativa do Portal, o painel de controlo aparece maior do que noutros painéis horizontais. O perfil do painel define **Zoom (%)** como **85** por predefinição, o que mantém nítidos os ecrãs do Android. Se preferir outro tamanho, altere-o nas definições do [renderizador integrado](/pt-pt/manage/built-in-renderer/).

Depois, [adicione o painel](/pt-pt/install/installing-ha-paneld/) no Panel Assistant como habitualmente.

<a id="what-works"></a>

## O que funciona

- **Painel de controlo.** Funciona com fluidez no WebView da Meta baseado no Chromium 131.
- **Câmara.** Está desligada por predefinição, como em todos os painéis, e pode ativá-la no cartão **Câmara** em Configurar. Disponibiliza uma transmissão de vídeo de 1280×720 e imagens fixas ao Home Assistant. O indicador verde do Portal acende durante a utilização.
- **Microfones, palavra de ativação e respostas faladas.** A palavra de ativação foi reconhecida e o processamento de voz do Home Assistant respondeu pelo altifalante do Portal. Consulte [Assistente de voz](/pt-pt/manage/voice-assistant/).
- **Luz ambiente**, incluindo a cor, como um sensor normal do Android, para o brilho adaptativo e para o Home Assistant.
- **Desligar totalmente o ecrã sem root.** A aplicação do painel desliga o ecrã através do tempo de suspensão do Android. A retroiluminação apaga-se por completo. Reduzir o brilho a zero não chega num Portal, pois a imagem continua visível. Se o tempo de suspensão não produzir efeito, a aplicação tenta primeiro bloquear o ecrã pelo administrador de dispositivos do Android. Se nenhum dos métodos funcionar, reduz o brilho do ecrã.
- **Ativação do ecrã.** Um duplo toque ativa o ecrã. A deteção de movimento da Meta também o ativa quando alguém se move nas proximidades.
- **Botão Ecrã inicial.** Na navegação da aplicação do painel, leva ao iniciador da própria aplicação. O perfil indica que deve ignorar o iniciador da Meta, que apresenta um mostrador de relógio em vez de uma lista de aplicações.

<a id="current-limitations"></a>

## Limitações atuais

- **A suspensão automática está desativada por predefinição e recomendamos que a mantenha assim.** O Portal não tem sensor de proximidade, pelo que a aplicação do painel não consegue saber se alguém está à frente dele. A suspensão após um período sem toques desligou o ecrã enquanto alguém estava sentado em frente ao painel. A deteção de movimento da Meta voltava a ligá-lo e o ciclo repetia-se. Esta deteção ativa o ecrã com qualquer movimento, mesmo quando alguém passa, e por vezes ativou-o sem ninguém na divisão. As outras aplicações não conseguem ler essa deteção, pelo que a aplicação do painel não a pode usar como sinal de presença. Continua a poder ligar e desligar o ecrã pelo Home Assistant.
- **Dois indicadores da câmara.** A aplicação do painel apresenta o próprio indicador de atividade da câmara no centro da margem superior do ecrã. A lente do Portal e o indicador verde ficam no canto superior esquerdo. Neste modelo, o indicador no ecrã é redundante e não pode ser desativado.
- **O controlo de volume da Meta não altera o volume multimédia**, que é o utilizado pelas respostas faladas e pelos anúncios. O volume multimédia pode começar no zero e tornar a primeira resposta inaudível. Ajuste-o na definição **Volume do painel** ou na entidade de volume no Home Assistant. O controlo da Meta não altera esse volume.
- **A maioria das definições do Android está inacessível.** A Meta substitui a aplicação Definições do Android por uma versão reduzida. O Panel Assistant ajusta o que a aplicação do painel precisa durante a instalação. As restantes definições do Android não podem ser alteradas no próprio painel.

:::danger
**Não desative a aplicação de configuração da Meta (`com.facebook.alohaapps.devicesetup`) nem remova a conta Meta.** Com a conta removida e a aplicação desativada, o Portal testado perdeu tanto a opção ADB como a reposição de fábrica no ecrã da Meta. Só a [reposição pelos botões físicos](#recovery-factory-reset) permitiu recuperá-lo. Mantenha a conta, as definições e as aplicações de configuração da Meta.
:::

<a id="updates"></a>

## Atualizações

Um Portal não pode instalar atualizações da aplicação por si só, pois isso requer acesso root. Por esse motivo, o Panel Assistant atualiza-o pela depuração pela rede, que o Portal desativa em cada reinício, incluindo após um corte de energia. Quando isto acontece, o painel continua a funcionar com a versão instalada e o Home Assistant apresenta uma Reparação, como descrito em [Atualizações e recuperação](/pt-pt/manage/updates-and-recovery/#a-panel-that-cannot-be-updated).

Para voltar a permitir que o Panel Assistant o atualize, ative o [ADB](#enabling-adb), ligue o Portal ao computador por USB e inicie o instalador por USB a partir do Home Assistant, como descrito em [Um painel que não pode ser atualizado](/pt-pt/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). Num Portal que já tenha a aplicação, o instalador só volta a ativar a depuração pela rede para que o Panel Assistant a possa atualizar. Após a atualização, verifique se o Portal continua a abrir o painel de controlo como [ecrã inicial](#installing-panel-assistant).

<a id="privacy"></a>

## Privacidade

O Portal continua a ser um dispositivo da Meta com o software da Meta, mesmo com a aplicação do painel. O que se segue são medições da unidade testada, limitadas ao que foi observado no teste.

**Software da Meta.** Durante cerca de 25 minutos após uma reposição de fábrica, todas as aplicações da Meta enviaram em conjunto cerca de 3 MB. Os serviços de análise da câmara e de presença enviaram menos de 0,05 MB cada um. Uma transmissão contínua de vídeo enviaria muito mais dados, pelo que não se observou envio de vídeo durante esse período. O teste foi breve e não exclui envios ocasionais. Vários serviços da Meta mantêm ligações abertas aos seus servidores. O software de sistema da Meta regista eventos de análise, incluindo cada utilização do seletor de privacidade e o estado do indicador da câmara.

**A análise da câmara da Meta não acende o indicador verde.** A deteção de movimento e presença da Meta observa a divisão através de uma transmissão separada e reduzida da câmara. Esta funciona continuamente sem acender o indicador. O indicador verde só assinala a transmissão da câmara usada por outras aplicações. A aplicação do painel não consegue abrir a transmissão para análise da Meta, pelo que, sempre que usa a câmara, o indicador verde está aceso.

**O seletor de privacidade funciona com a aplicação do painel.** Na posição que tapa a câmara, o Android indica que a câmara está indisponível e a câmara da aplicação do painel deixa de fornecer imagens. Na posição que desliga os microfones, o assistente de voz da aplicação do painel não captou som. Na versão 1.0, a aplicação acompanha o evento de privacidade da Meta juntamente com o estado de silenciamento do Android e pode indicar que o microfone está silenciado. As mudanças físicas de posição do seletor e o arranque com o microfone ligado ainda não foram validados para este mecanismo de indicação do estado do microfone.

**Aplicação do painel.** A câmara está desligada até ser ativada. Enquanto estiver ativa, a transmissão fica disponível para clientes na sua rede local, com áudio da divisão se o acesso ao microfone for permitido. O Assist e as entidades do Home Assistant usam a sua ligação ao Home Assistant.

<a id="recovery-factory-reset"></a>

## Recuperação por reposição de fábrica

A reposição pelos botões físicos do Portal funciona sem as aplicações da Meta, sem um ecrã funcional e sem ADB.

1. Desligue a alimentação e **desligue qualquer cabo USB ligado a um computador**.
2. Mantenha **os dois botões de volume** premidos e volte a ligar a alimentação. Não solte os botões até o Portal indicar que está a apagar os dados.

A reposição apaga tudo, incluindo a aplicação do painel e as respetivas definições. Depois, volte a fazer a configuração da Meta, [ative o ADB](#enabling-adb) e [instale o Panel Assistant](#installing-panel-assistant).

:::caution
**Se houver um cabo USB ligado a um computador, a mesma combinação de botões não repõe o Portal.** Inicia o modo de transferência de emergência da Qualcomm. O Portal aparece no computador como um dispositivo USB da Qualcomm. Neste modo, nada é alterado. Desligue a alimentação para sair do modo, desligue o cabo USB e tente novamente.
:::

## Firmware

A investigação da comunidade indica este modelo com o nome de código `omni`, firmware `3051355900018050` e kernel `4.9.227-perf+` como um alvo testado para a CVE-2026-43499. Consulte a [nota sobre segurança e configuração da família](/pt-pt/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) para conhecer os possíveis benefícios, os limites e a fonte. O Panel Assistant ainda não testou este exploit de forma independente.

Consulte o [catálogo de firmware do Portal 10" (2.ª geração)](/pt-pt/hardware/firmware/builds/meta-portal-10-gen2/) para ver as compilações indexadas, os URLs de transferência originais da Meta e as cópias no Internet Archive.

<a id="source"></a>

## Fonte

[Meta for Developers — Configuração do Portal para aplicações Android](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/), com o procedimento ADB e a lista de modelos compatíveis.
