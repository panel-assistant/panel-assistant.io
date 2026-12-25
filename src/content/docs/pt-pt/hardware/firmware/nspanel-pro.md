---
title: Firmware do Sonoff NSPanel Pro e respetiva instalação
description: Que firmware escolher para usar o Sonoff NSPanel Pro como painel do Home Assistant e como instalá-lo.
sidebar:
  label: NSPanel Pro
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Use apenas [ficheiros de firmware](/pt-pt/hardware/firmware/builds/) para o seu modelo. O **86P** tem um ecrã quadrado de 480×480 e o **120P** tem um ecrã vertical de 750×1334.

O [Gen2 86](/pt-pt/hardware/panels/sonoff/nspanel-pro-gen2-86/), quadrado e com dois relés, é um modelo diferente e não é abordado aqui. [Saiba distinguir os modelos](/pt-pt/hardware/panels/sonoff/#variants-86p-and-120p) antes de descarregar o firmware.

<a id="choosing-a-build-for-a-home-assistant-panel"></a>

## Escolher uma versão para um painel do Home Assistant

- **As últimas versões 3.x** são adequadas para um painel usado apenas para mostrar um dashboard e mantêm o Web Shortcut. Um dashboard moderno pode precisar de uma [atualização do WebView](/pt-pt/hardware/panels/sonoff/#webview-update-this-first).
- **4.0.12** é a escolha mais prudente para aplicações instaladas diretamente. Para manter esta versão, selecione **Definições → Acerca de → Bloquear atualizações de firmware** no painel.
- **As versões mais recentes** acrescentam funcionalidades do fabricante. Consulte os [problemas comunicados](#what-changes-by-version) e comece por testar num único painel que consiga recuperar. Aqui não se instalou nenhuma versão posterior à 4.4.0.

<a id="flashing-a-panel-hardware-verified-through-440"></a>

## Instalar o firmware num painel (testado em equipamento real até à versão 4.4.0)

Este método funciona através da rede e mantém as aplicações, as definições, o ADB e o WebView atualizado. Foi usado para atualizar um 120P da versão 3.7.1 para a 4.0.12 e depois para a 4.4.0.

Precisa de um computador com `adb` e de um [painel com acesso root](/pt-pt/hardware/panels/sonoff/#gaining-adb-and-root-access). Antes de executar os comandos, defina `DEV=<panel-ip>:5555` com o endereço do painel.

<a id="pick-your-files"></a>

### Escolher os ficheiros

Uma ROM completa contém todo o firmware. Uma atualização diferencial permite passar de uma versão específica para outra também específica.

- **Se tiver uma versão 3.x ou uma das primeiras versões 4.0.x:** instale primeiro a ROM completa da 4.0.12. Se quiser uma versão mais recente, instale depois a atualização diferencial da 4.0.12 para essa versão.
- **Para outra versão 3.x:** use atualizações diferenciais. Não se encontrou nenhuma ROM completa para as versões 3.x posteriores à 3.0.0.
- **Se tiver a versão 4.0.12 ou posterior:** procure no [índice de versões](/pt-pt/hardware/firmware/builds/) uma atualização diferencial da versão instalada para a pretendida.
- **As versões que só atualizam aplicações** não têm atualização diferencial da ROM. É o caso da 4.5.3 no 86P e da 4.6.2 em ambos os modelos.

<a id="flash"></a>

### Instalar o firmware

:::danger
Nunca use o firmware do outro modelo. Nunca passe da versão 3.5.0 ou posterior para uma versão anterior à 3.0.0 ([aviso de seaky, um dos responsáveis pela manutenção na comunidade](https://github.com/seaky/nspanel_pro_tools_apk/discussions/134#discussioncomment-10681514)). Faça uma cópia de segurança antes de instalar o firmware.
:::

1. **Verifique o painel.** Execute estes comandos com `adb -s $DEV shell`:

   - O resultado de `getprop ro.product.version` começa por `NSPanel120P` num 120P. Num 86P, começa por `NSPanel86P` ou `s6_android`. O número que se segue não é a versão do firmware.
   - `getprop ro.build.display.id` mostra a versão do firmware.
   - `getprop ro.crypto.state` tem de devolver `unsupported`.
   - `su` tem de funcionar.

2. **Faça uma cópia de segurança de cada partição, exceto `userdata`.** Inclua `STSN`, `keypart` e `smatek`, que guardam os dados de identificação do painel.

   - No painel, como root, execute `dd if=/dev/block/by-name/<p> of=/sdcard/_bk.img`, substituindo `<p>` pelo nome da partição. Depois, copie o ficheiro com `adb pull`.
   - Verifique se o tamanho do ficheiro corresponde ao valor devolvido por `blockdev --getsize64`.
   - Não transfira o conteúdo de uma partição diretamente através de `adb exec-out` ou `adb shell ... dd`. Isso corrompe a cópia de segurança sem dar qualquer aviso.

3. **Copie o ZIP do firmware para o painel.** Pare se a soma de verificação for diferente da do ficheiro no computador.

   ```bash
   adb -s $DEV shell su -c 'rm -f /data/local/tmp/update.zip /cache/recovery/block.map /cache/recovery/command'
   adb -s $DEV push <firmware.zip> /data/local/tmp/update.zip
   adb -s $DEV shell su -c 'sha256sum /data/local/tmp/update.zip'   # must match the host file
   ```

4. **Aplique a atualização:** antes de continuar, confirme que o resultado de `head` corresponde ao indicado no comentário do comando.

   ```bash
   adb -s $DEV shell su -c 'uncrypt /data/local/tmp/update.zip /cache/recovery/block.map'
   adb -s $DEV shell su -c 'head -2 /cache/recovery/block.map'   # line1=/dev/block/by-name/userdata, line2=<size> 4096
   printf -- '--update_package=@/cache/recovery/block.map\n--locale=en_US\n' > rcmd
   adb -s $DEV push rcmd /sdcard/rcmd
   adb -s $DEV shell "su -c 'cp /sdcard/rcmd /cache/recovery/command && chmod 644 /cache/recovery/command && rm -f /sdcard/rcmd'"
   adb -s $DEV shell "su -c 'sync; reboot recovery'"
   ```

   O painel reinicia e mostra o progresso da instalação. Uma ROM completa demora cerca de 5 minutos e uma atualização diferencial cerca de 13. Depois, o painel reinicia automaticamente.

5. **Volte a ligar-se ao painel e verifique a versão** com `getprop ro.build.display.id`.

6. **Instale a atualização diferencial, se necessário,** repetindo os passos 3 a 5. As atualizações diferenciais posteriores à 4.4.0 são experimentais.

<a id="what-changes-by-version"></a>

## O que muda em cada versão

«Relatado» indica que a informação veio de proprietários dos painéis. Muitas das situações relatadas não foram reproduzidas aqui. Um travessão indica que o modelo não foi especificado. Use a versão indicada no eWeLink.

O [registo de alterações da Sonoff](https://sonoff.tech/en-us/blogs/news/sonoff-nspanel-pro-version-update-information-and-faq) descreve as funcionalidades do fabricante.

| Firmware                                                                                                                    | Modelo    | O que pode observar                                                                                                                                                                                                                                                                                                                                                                                                         |
| --------------------------------------------------------------------------------------------------------------------------- | --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1.5.6 e versões 1.x posteriores                                                                                             | 86P       | Relatado: a shell de origem tem [menos comandos](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-1518628048). Verifique os comandos disponíveis no seu painel antes de confiar em scripts ou instruções de cópia de segurança. ([Notas sobre o BusyBox](https://github.com/seaky/nspanel_pro_roottool_apk#is-there-any-benefit-to-update-the-sideloaded-panel))                                     |
| 1.10.0 e posteriores                                                                                                        | 86P       | Relatado: [um toque ativa o ecrã](https://github.com/seaky/nspanel_pro_roottool_apk#is-there-any-benefit-to-update-the-sideloaded-panel). Enquanto o ecrã está desligado, as aplicações [não recebem gestos táteis](https://github.com/seaky/nspanel_pro_tools_apk/issues/91#issuecomment-2143552470).                                                                                                                      |
| Entre a 3.0.0 e a 3.4, aproximadamente (os relatos divergem)                                                                | 86P       | Relatado: o sensor de proximidade deixa de dar leituras por níveis, observadas na 1.11.0, e passa a indicar [apenas perto/longe](https://github.com/seaky/nspanel_pro_tools_apk/issues/171#issuecomment-2592840352).                                                                                                                                                                                                        |
| 3.5 a 3.7                                                                                                                   | –         | Relatado: uma [atualização falhada](https://github.com/seaky/nspanel_pro_roottool_apk/issues/11) terminou num menu de recuperação que pedia para usar os botões de volume e de alimentação.                                                                                                                                                                                                                                 |
| [4.0.0](https://sonoff.tech/en-us/blogs/news/nspanel-pro-v4-0-0-update-now-supports-f-droid-and-home-assistant-app-install) | –         | Permite instalar aplicações diretamente, suporta o F-Droid e inclui o Termux. O Web Shortcut é retirado gradualmente, pelo que é preciso instalar uma aplicação para mostrar um dashboard.                                                                                                                                                                                                                                  |
| Primeiras versões 4.x                                                                                                       | –         | Relatado: com outra aplicação de ecrã inicial, o [gateway Zigbee ficava offline](https://github.com/seaky/nspanel_pro_tools_apk/issues/244#issuecomment-3693102958) até a aplicação de origem ser executada ou se executar o [script de arranque do fabricante](https://github.com/seaky/nspanel_pro_tools_apk/issues/244#issuecomment-3510612164) como root. O Panel Assistant usa esse script.                            |
| [4.0.7](https://forum.ewelink.cc/t/nspanel-pro-v4-0-7-optimized-version-released/205842)                                    | –         | Relatado: reinícios aleatórios, problemas ao ligar o painel, falhas da proteção de ecrã enquanto a aplicação Home Assistant Companion está em execução, um [botão flutuante](https://github.com/seaky/nspanel_pro_tools_apk/issues/244#issuecomment-3899818924) que não se consegue ocultar e uma [sobreposição de teste tátil](https://github.com/seaky/nspanel_pro_roottool_apk/issues/16) que desaparece após os testes. |
| 4.0.12                                                                                                                      | 86P, 120P | O 86P volta a dar [leituras por níveis de proximidade](https://github.com/seaky/nspanel_pro_tools_apk/issues/262#issuecomment-4114068984). Relatado: o 120P continua a indicar [apenas perto/longe](https://github.com/seaky/nspanel_pro_tools_apk/issues/262#issuecomment-4126078182).                                                                                                                                     |
| [4.1.0](https://forum.ewelink.cc/t/nspanel-pro-v4-1-0-release-new-features-enhancements/206443)                             | –         | Adiciona o Matter Bridge e partilha dispositivos Zigbee com o Home Assistant através de MQTT. Relatado: após o reinício do broker, as entidades ficam sem valores até à próxima alteração de cada uma.                                                                                                                                                                                                                      |
| [4.2.0](https://forum.ewelink.cc/t/nspanel-pro-v4-2-0-officially-released-new-features-enhancements/206900)                 | –         | Adiciona o App Switcher, a escolha da aplicação de ecrã inicial e o arranque automático. Relatado: bloqueios, reinícios e reconstrução mais lenta da rede Zigbee.                                                                                                                                                                                                                                                           |
| [4.3.0](https://forum.ewelink.cc/t/nspanel-pro-v4-3-0-officially-released-new-features-enhancements/207281)                 | –         | Adiciona entidades de ecrã, altifalante e nível de luminosidade através de MQTT. Relatado: dificuldades ao tocar no ecrã e reposição dos horários de aquecimento ao alterar a configuração.                                                                                                                                                                                                                                 |
| [4.4.0](https://forum.ewelink.cc/t/nspanel-pro-v4-4-0-officially-released-new-features-enhancements/207640)                 | –         | Adiciona a ativação do ecrã por proximidade, bem como a gravação pelo microfone e a reprodução pelo altifalante através de MQTT. O 120P continua a indicar apenas perto/longe. Relatado: o aquecimento não se desliga ao atingir a temperatura definida e ouve-se um tique-taque associado à deteção de proximidade. Desativar os sons de toque ou a deteção de proximidade pode eliminar o ruído.                          |
| 4.5.1 e 4.5.2                                                                                                               | 86P, 120P | Relatado: reinícios em ciclo, com intervalos de cerca de 10 a 60 minutos.                                                                                                                                                                                                                                                                                                                                                   |
| 4.6.0                                                                                                                       | –         | Adiciona um portal Web local.                                                                                                                                                                                                                                                                                                                                                                                               |
| 4.7.0                                                                                                                       | –         | Relatado: [os subdispositivos perdem a ligação](https://forum.ewelink.cc/t/nspanel-pro-v4-7-0-feeback/208789) após a atualização. Um reinício resolveu o problema em alguns, mas não em todos.                                                                                                                                                                                                                              |
| 4.8.0                                                                                                                       | –         | Não se encontraram relatos. Desconhece-se a estabilidade desta versão.                                                                                                                                                                                                                                                                                                                                                      |

Se o comportamento do sensor de proximidade mudar após uma atualização, execute a configuração guiada de proximidade no Panel Assistant.

Quanto à ligação Ethernet por USB, [um proprietário](https://github.com/seaky/nspanel_pro_tools_apk/discussions/170) conseguiu pôr dois adaptadores a funcionar num 120P, sem indicar a versão do firmware. Um adaptador Ugreen não funcionou no seu 86P com as versões 2.2 e 3.5.

<a id="cdn-url-scheme"></a>

## Estrutura dos URL da CDN

Só precisa desta informação se quiser verificar um endereço de transferência por si próprio.

```text
Full ROM:  https://global-otadl2bsy.coolkit.cc/<channel>/rom/<INDEX>/<full-rom>
Diff:      https://global-otadl2bsy.coolkit.cc/<channel>/rom-diff/<INDEX>/<diff>
```

| Modelo   | SoC      | `<channel>`          | Nome do ficheiro da atualização diferencial |
| -------- | -------- | -------------------- | ------------------------------------------- |
| **86P**  | PX30     | `nspanel-pro`        | `CK_<from>_<to>-diff.zip`                   |
| **120P** | rk3326-S | `nspanel-pro-ver120` | `CK_<from>_<to>V<apk>-diff.zip`             |

`<INDEX>` é um número de série atribuído a cada compilação e não pode ser deduzido do número da versão. Todas as atualizações diferenciais para a mesma versão de destino partilham o mesmo índice.

Para verificar um endereço:

```bash
curl -sS -o /dev/null -D - -r 0-0 -L "<url>"  # 206 + Content-Range total = exists
curl -sS -r 0-3 -L "<url>" | od -An -tx1      # 50 4b 03 04 = real ZIP
```

Mesmo que receba um erro **403**, a versão pode estar disponível noutro endereço.
