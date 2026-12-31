---
title: Resolução de problemas
description: Os problemas mais comuns num painel de parede e o que verificar primeiro.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Se nenhuma das secções abaixo corresponder ao seu problema, abra o relatório do próprio painel:

1. No Home Assistant, abra **Definições → Dispositivos e serviços → Panel Assistant**. Abra a página do dispositivo do painel e verifique o sensor de estado.
2. Selecione **Visitar**.
3. No cartão **Capacidades**, abra **Relatório de diagnóstico** (`/diag`).

Se o Home Assistant não conseguir contactar o painel, verifique a alimentação elétrica e a ligação à rede do painel. Depois, abra `http://<panel-address>:8888/diag` num navegador.

<a id="the-dashboard-is-blank-half-drawn-or-full-of-script-errors"></a>

## O painel de controlo está em branco, incompleto ou cheio de erros de script

1. Verifique o WebView do sistema, que apresenta o painel de controlo. A causa mais comum é um WebView desatualizado. O guia [Atualizar o WebView](/pt-pt/hardware/guides/update-the-webview/) indica como o atualizar no seu painel.
2. Prima **Recarregar o painel de controlo** na página do dispositivo do painel.
3. No Panel Assistant 1.1, [ative e prima **Reiniciar a aplicação do painel**](/pt-pt/home-assistant/custom-integration/#reload-the-dashboard-or-restart-the-app) se o painel de controlo integrado continuar bloqueado. Esta opção só está disponível nos painéis suportados.

Se o WebView estiver atualizado, consulte a secção sobre [arranque e recuperação](/pt-pt/manage/built-in-renderer/#startup-and-recovery).

<a id="the-dashboard-is-slow"></a>

## O painel de controlo está lento

Consulte [Desempenho](/pt-pt/manage/performance/) para saber o que medir e o que costuma ajudar.

<a id="the-installer-cannot-reach-the-panel"></a>

## O instalador não consegue contactar o painel

Pela rede:

1. Confirme o endereço do painel na lista de dispositivos do router.
2. Nas Definições do painel, verifique se a depuração pela rede (ADB pela rede na porta TCP 5555) continua ativa. Alguns painéis desativam-na quando são reiniciados.
3. Se o painel pedir autorização para estabelecer a ligação, aceite.

Por USB:

1. Use o Chrome, o Edge ou outro navegador baseado em Chromium no computador ao qual o cabo está ligado.
2. Verifique se a depuração USB está ativa e experimente outro cabo.

O guia [Preparar o painel](/pt-pt/install/prepare-a-panel/) e as [páginas de hardware](/pt-pt/hardware/) explicam como ativar a depuração. Se o painel não aceitar ligações pela rede, [instale por USB](/pt-pt/install/install-over-usb/).

<a id="a-network-install-stopped-partway"></a>

## Uma instalação pela rede parou a meio

Não desinstale o Panel Assistant, não apague os dados da aplicação nem reponha o painel.

Procure abaixo a mensagem que recebeu e siga os passos indicados.

O painel já tinha sido adicionado e estava a permitir atualizações em **Configurar** ou numa Reparação? Nesse caso, volte a tentar aí. Não volte a adicionar a integração, mesmo que algum passo o indique.

<a id="no-apk-was-installed"></a>

### Não foi instalado nenhum APK

A mensagem indica que não foi instalado nada ou que a aplicação ou o APK (o ficheiro de instalação da aplicação) não foi instalado. Também pode indicar que não foi feita nenhuma alteração no painel.

1. Verifique se o painel está ligado e se continua na sua rede com o mesmo endereço.
2. Volte a adicionar a integração Panel Assistant e introduza esse endereço.
3. Se a instalação voltar a parar no mesmo ponto e o Panel Assistant estiver no painel, siga a secção seguinte. Caso contrário, [peça ajuda](#the-install-may-have-changed-the-panel).

<a id="installed-but-not-started-or-checked"></a>

### A aplicação foi instalada, mas não arrancou ou a verificação não foi concluída

A mensagem indica que o Panel Assistant está instalado, mas o Home Assistant não conseguiu iniciá-lo, contactá-lo ou concluir a verificação.

1. Abra o Panel Assistant na lista de aplicações do painel e aguarde até aparecer o ecrã de configuração ou o painel de controlo. Se nenhum dos dois aparecer, não volte a tentar a instalação automática: [peça ajuda](#the-install-may-have-changed-the-panel).
2. Volte a adicionar a integração Panel Assistant com o mesmo endereço. Quando a aplicação responde, o Home Assistant não instala nada.
3. Se aparecer «Concluir a configuração deste painel», selecione **Abrir o assistente de configuração** e siga os passos até ao fim.
4. Se aparecer «O Panel Assistant está instalado, mas não está ligado», selecione **Ligar ao Home Assistant**.

O Home Assistant pode indicar que o painel já tem uma compilação diferente. Nesse caso, abra a aplicação no painel, feche a caixa de diálogo e volte a adicionar o painel.

<a id="the-install-may-have-changed-the-panel"></a>

### A instalação pode ter alterado o painel

A mensagem indica que a instalação parou a meio, que pode não ter sido concluída ou que não foi possível confirmar a sua conclusão. Nas versões anteriores, o instalador «parou com um resultado não reconhecido» ou não consegue confirmar que é seguro prosseguir.

Para já, não volte a tentar a instalação automática. Numa Reparação, selecione **Tentar novamente** só depois de verificar o painel e o [relatório de suporte](/pt-pt/home-assistant/support-report/). Observe o painel:

- **O Panel Assistant está visível ou abre a partir da lista de aplicações:** siga a [secção anterior](#installed-but-not-started-or-checked) para o ligar.
- **O Panel Assistant não está no painel:** peça ajuda na [lista de problemas da integração](https://github.com/panel-assistant/ha-integration/issues). Inclua o modelo do painel, a versão que escolheu, a mensagem completa e as linhas do registo do Home Assistant que contêm `panel_assistant`.

<a id="the-panels-hardware-is-missing-from-home-assistant"></a>

## O hardware do painel não aparece no Home Assistant

As [páginas de hardware](/pt-pt/hardware/) indicam o que cada painel disponibiliza.

<a id="the-panel-is-stuck-on-a-black-screen-or-frozen-app"></a>

## O painel fica com o ecrã preto ou com uma aplicação bloqueada

Siga o guia [Recuperar um painel bloqueado](/pt-pt/hardware/guides/rescue-a-stuck-panel/). Leia primeiro as recomendações de segurança elétrica. Se não conseguir recuperar o painel, consulte [Substituir um painel avariado](/pt-pt/manage/replace-a-panel/).

<a id="https-and-lets-encrypt-certificate-errors"></a>

## Erros de certificados HTTPS e da Let's Encrypt

Estas indicações aplicam-se quando só o painel indica que o certificado não é de confiança. Verifique se o proxy inverso apresenta uma cadeia exclusivamente ECDSA com `ISRG Root X2`, sem assinatura cruzada pela `ISRG Root X1`. Nesse caso, configure o proxy ou o cliente ACME para apresentar o certificado predefinido com cadeia ancorada na `ISRG Root X1`.

Os painéis de parede com ROM integral arquivada têm as seguintes raízes:

- **ISRG Root X1 (`6187b673.0`):** presente em todos os painéis.
- **ISRG Root X2 (`8794b4e3.0`):** presente nos painéis com Android 14, como o Sunworld P76S01 e o ZHICAI SMT1019. Também está presente no Shelly Wall Display com firmware 2.8.5 ou posterior. Está ausente de todos os outros painéis arquivados com Android 8.1, 9, 10 ou 11.

No Panel Assistant 1.1, a linha `[tls-trust]` do relatório `/diag` do painel mostra em quais dessas raízes o painel confia.

<a id="the-panels-clock-or-timezone-is-wrong"></a>

## A hora ou o fuso horário do painel está incorreto

No Panel Assistant 1.1, com a versão 1.1 da aplicação do painel, verifique se a opção **Usar a hora e o fuso horário do Home Assistant** está ativa. A cada cinco minutos, o painel verifica a hora do Home Assistant.

Se o desvio for tão grande que impeça o painel de estabelecer uma ligação segura, pode ser necessário acertar o relógio manualmente.

<a id="see-the-panels-live-log"></a>

## Ver o registo do painel em direto

- **Panel Assistant 1.1:** abra **Todos os painéis** na barra lateral do Panel Assistant e selecione **Registos**.
- **Panel Assistant 1.0:** use o separador **Registos** na página do próprio painel.

Na versão 1.1, mantenha o separador aberto: se não definir um destino para o registo, o separador só mostra as entradas enquanto estiver aberto. As entradas são apagadas quando o Home Assistant reinicia.

<a id="something-else"></a>

## Outros problemas

Peça ajuda na [lista de problemas da integração](https://github.com/panel-assistant/ha-integration/issues) ou, para questões sobre a própria aplicação do painel, na [lista de problemas do ha-paneld](https://github.com/panel-assistant/android/issues). Inclua o modelo do painel, a versão indicada na página do dispositivo e o ficheiro de diagnóstico descarregado dessa página.

Leia o diagnóstico antes de o publicar. Remova qualquer informação que identifique o painel, a sua rede ou a sua instalação do Home Assistant.
