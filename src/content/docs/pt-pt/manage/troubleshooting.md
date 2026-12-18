---
title: Resolução de problemas
description: Os problemas mais comuns num painel de parede e o que verificar primeiro.
---

Comece pela página do dispositivo do painel no Home Assistant, onde encontra um sensor de estado e pode descarregar o diagnóstico. Para abrir a página de estado do próprio painel, selecione **Visitar** (Visit) na página do dispositivo. O relatório `/diag` do painel responde à maioria das perguntas abaixo.

Para acompanhar em direto o que o painel está a fazer, abra o separador **Logs** (Registos) nessa página. O separador mostra o registo da aplicação do painel em tempo real, com os tokens e as palavras-passe ocultados. No Panel Assistant 1.1, para ver numa só lista as entradas de todos os painéis ligados, abra **Todos os painéis** na barra lateral do Panel Assistant e selecione **Registos**. Pode filtrar as entradas por painel, origem (Aplicação, Sistema ou Consola do navegador) e nível mínimo. Quando o destino em **Definições**, na mesma página, está definido como **Desativado**, o separador só mostra as entradas em direto enquanto está aberto. O separador mantém as entradas apenas em memória, por isso são apagadas quando o Home Assistant reinicia. O destino que escolher pode guardar uma cópia própria.

![Separador Registos da interface web do painel, com o registo da aplicação em direto, um campo de filtro e controlos para seguir e pausar](/screenshots/ui-logs-dark.png)

<a id="the-dashboard-is-blank-half-drawn-or-full-of-script-errors"></a>

## O painel de controlo está em branco, incompleto ou cheio de erros de script

Verifique primeiro o WebView do sistema. É de longe a causa mais comum de falhas no primeiro arranque. Um WebView antigo pode causar precisamente estes sintomas e dar a impressão de que a aplicação do painel tem um problema. O guia [Atualizar o WebView do sistema](/pt-pt/hardware/guides/update-the-webview/) indica o método de atualização disponível para cada painel.

Se o WebView estiver atualizado, a secção sobre [arranque e recuperação](/pt-pt/manage/built-in-renderer/#startup-and-recovery) explica o que o painel faz quando não consegue carregar um painel de controlo e como descobrir a causa da falha.

<a id="https-and-lets-encrypt-certificate-errors"></a>

## Erros de certificados HTTPS e da Let's Encrypt

Se o Home Assistant carregar por HTTPS num navegador de computador, mas o painel de parede indicar que o certificado não é de confiança, verifique que cadeia de confiança da Let's Encrypt o proxy inverso apresenta e compare-a com as raízes abaixo. No Panel Assistant 1.1, a linha `[tls-trust]` do relatório `/diag` do painel mostra em quais dessas raízes o painel confia.

- **ISRG Root X1 (`6187b673.0`):** consta do repositório de autoridades de certificação do Android em todos os painéis de parede com ROM integral arquivada. As cadeias RSA normais da Let's Encrypt e os certificados ECDSA predefinidos, com cadeia ancorada na X1, são validados sem alterações em todos estes painéis.
- **ISRG Root X2 (`8794b4e3.0`):** nos painéis de parede com ROM integral arquivada, só consta do repositório do sistema em painéis com Android 14, como o Sunworld P76S01 e o ZHICAI SMT1019, e em Shelly Wall Display com firmware 2.8.5 ou posterior. Está ausente de todos os outros painéis arquivados com Android 8.1, 9, 10 ou 11.

Se um painel sem `ISRG Root X2` não validar o TLS através de um proxy inverso com certificado da Let's Encrypt, mas os navegadores de computador o fizerem, confirme se o proxy apresenta uma cadeia exclusivamente ECDSA com `ISRG Root X2`, sem assinatura cruzada pela `ISRG Root X1`. Configure o proxy inverso ou o cliente ACME para apresentar o certificado predefinido com cadeia ancorada na `ISRG Root X1`. Assim, todos os painéis podem validar a cadeia de certificados sem enfraquecer a verificação TLS.

<a id="the-dashboard-is-slow"></a>

## O painel de controlo está lento

O desempenho depende tanto do painel como do painel de controlo. A página de [desempenho](/pt-pt/manage/performance/) explica o que a página de estado do painel consegue medir e o que costuma ajudar. A [referência de hardware](/pt-pt/hardware/) ordena os painéis compatíveis por desempenho, para que possa perceber se o painel de controlo está a exigir demasiado do hardware.

<a id="the-installer-cannot-reach-the-panel"></a>

## O instalador não consegue contactar o painel

Se estiver a instalar pela rede, confirme o endereço do painel e verifique nas Definições do próprio painel se a depuração pela rede (ADB na porta TCP 5555) continua ativa. Alguns painéis desativam-na quando são reiniciados. Se aparecer um pedido de autorização, aceite-o no ecrã do painel. Se estiver a instalar por USB, certifique-se de que está a usar um navegador baseado em Chromium, que o cabo está ligado ao computador onde o navegador está aberto e que a depuração USB está ativa. Os passos para abrir as opções de programador e ativar a depuração variam consoante o modelo. Consulte [Preparar o painel](/pt-pt/install/prepare-a-panel/) e as [páginas de hardware](/pt-pt/hardware/). Se o painel não aceitar ligações pela rede, [instale por USB](/pt-pt/install/install-over-usb/). O painel não precisa de ADB pela rede e o navegador mantém-se ligado ao Home Assistant para obter a versão verificada.

<a id="a-network-install-stopped-partway"></a>

## Uma instalação pela rede parou a meio

Quando o Home Assistant interrompe uma instalação pela rede, a mensagem indica até que ponto a instalação avançou. Procure abaixo a frase que corresponde à mensagem que viu. Em todos os casos, não desinstale o Panel Assistant, não apague os dados da aplicação nem reponha o painel. É o estado do painel que permite saber onde parou a instalação.

Os passos abaixo podem indicar que deve voltar a adicionar a integração. Se o painel já tiver sido adicionado e a mensagem tiver aparecido ao permitir atualizações em **Configurar** ou numa Reparação, volte a tentar aí, sem adicionar novamente a integração.

<a id="no-apk-was-installed"></a>

### Não foi instalado nenhum APK

<span lang="en">If the message says that no APK was installed or that no panel change was made, the install stopped before it changed anything. Check that the panel is switched on and on your network at the same address, then add the Panel Assistant integration again and enter the same address.</span> O Home Assistant volta a verificar o painel antes de fazer alterações. Se a instalação voltar a parar no mesmo ponto, verifique o painel. Se o Panel Assistant estiver instalado, siga a secção seguinte.

<a id="installed-but-not-started-or-checked"></a>

### A aplicação foi instalada, mas não arrancou ou não passou na verificação

Se a mensagem indicar que o APK foi instalado, mas o Panel Assistant não arrancou ou não passou na verificação, a aplicação já está no painel e só falta o último passo. Abra o Panel Assistant na lista de aplicações do painel e aguarde pelo ecrã de configuração. Volte a adicionar a integração Panel Assistant com o mesmo endereço. Quando a aplicação responder, o Home Assistant propõe ligá-la («O Panel Assistant está instalado, mas ainda não está ligado») e não instala nada. <span lang="en">If Home Assistant says the installed app is not the release you chose, choose the version that is installed, which the panel's Android Settings show under Apps › Panel Assistant.</span> Se o Panel Assistant não abrir ou o ecrã de configuração não aparecer, não volte a tentar a instalação automática. Peça ajuda conforme indicado na secção seguinte.

<a id="the-install-may-have-changed-the-panel"></a>

### A instalação pode ter alterado o painel

A mensagem pode dizer que o instalador parou com um resultado desconhecido, que a instalação pode ter alterado o painel ou que o Home Assistant não conseguiu verificar o resultado ou confirmar que é seguro prosseguir. Nesses casos, o Home Assistant interrompe a instalação porque não conseguiu determinar até onde esta avançou. Não volte já a tentar a instalação automática. Veja primeiro o que está no painel. Se estiver visível o ecrã de configuração do Panel Assistant ou o painel de controlo, ou se a aplicação abrir pela lista de aplicações, siga a secção anterior para a ligar. Se o Panel Assistant não estiver no painel, peça ajuda na [lista de problemas da integração](https://github.com/panel-assistant/ha-integration/issues). Indique o modelo do painel, a versão que escolheu, a mensagem completa e as entradas do registo do Home Assistant relativas à instalação (procure `panel_assistant` no registo).

<a id="the-panels-hardware-is-missing-from-home-assistant"></a>

## O hardware do painel não aparece no Home Assistant

Quando aparecem algumas entidades e faltam outras, a causa costuma ser o perfil de hardware do modelo. As [páginas de hardware](/pt-pt/hardware/) indicam o que cada painel disponibiliza.

<a id="something-else"></a>

## O painel fica com o ecrã preto ou com uma aplicação bloqueada

A maioria dos painéis de parede não tem botões físicos de volume ou de ligar, pelo que as indicações habituais de recuperação do Android não se aplicam. [Recuperar um painel bloqueado](/pt-pt/hardware/guides/rescue-a-stuck-panel/) começa pela segurança elétrica e pelas soluções que preservam os dados e indica depois o método de recuperação do fabricante para cada painel.

## A hora ou o fuso horário do painel está incorreto

No Panel Assistant 1.1, com a aplicação do painel 1.1, **Usar a hora e o fuso horário do Home Assistant** está ativo por predefinição. A cada cinco minutos, o painel verifica a hora do Home Assistant pela ligação existente e aplica as alterações de hora e fuso horário que o painel permite. É apresentado um aviso se houver um desvio grande no relógio ou uma diferença de fuso horário que o painel não consiga corrigir. As definições de hora automática do Android e qualquer servidor NTP que tenha configurado são mantidos. Desative esta opção para deixar o Android gerir a hora. Se o desvio for tão grande que impeça o painel de estabelecer uma ligação segura, pode ser necessário acertar o relógio manualmente.

## Outros problemas

Se não encontrar a resposta neste site nem na documentação de referência indicada, peça ajuda na [lista de problemas da integração](https://github.com/panel-assistant/ha-integration/issues). Para questões sobre a própria aplicação do painel, use a [lista de problemas do ha-paneld](https://github.com/panel-assistant/android/issues). Inclua o modelo, a versão indicada na página do dispositivo e o ficheiro de diagnóstico descarregado. Estes são os dados necessários para começar a investigar. O ficheiro de diagnóstico já tem dados sensíveis ocultados. Leia-o antes de o publicar e remova qualquer informação que ainda possa identificar o painel, a sua rede ou a sua instalação do Home Assistant.
