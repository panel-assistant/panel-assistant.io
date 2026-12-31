---
title: Referência de controlo e integração com o Home Assistant
description: As entidades e os serviços do Home Assistant para automatizar um painel, as páginas do próprio painel e a descontinuação da API REST.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Automatize e monitorize um painel com as respetivas entidades e serviços do Home Assistant. [A API REST está a ser descontinuada](#the-rest-api-is-deprecated).

<a id="automating-a-panel-from-home-assistant"></a>

## Automatizar um painel a partir do Home Assistant

- **Reproduzir áudio ou fazer anúncios.** Execute `media_player.play_media` na entidade Leitor multimédia com um URL ou uma fonte multimédia. Defina `announce: true` para falar por cima do áudio que estiver a tocar.
- **Controlar a reprodução.** Use `media_player.media_pause`, `media_player.media_play`, `media_player.media_stop` e `media_player.volume_mute`.
- **Regular o volume.** Num painel com altifalante, use `media_player.volume_set`. Num painel sem altifalante, use `number.set_value` na entidade numérica Volume.
- **Controlar o ecrã e o painel de controlo.** Use a entidade de luz Ecrã, as entidades de texto Navegar e Painel de controlo inicial e o botão Recarregar painel de controlo. Para abrir um painel de controlo, execute `text.set_value` em Navegar com o respetivo caminho, por exemplo `/lovelace/cameras`.
- **Monitorizar um painel.** Acompanhe o sensor Estado e os [sensores de diagnóstico](#diagnostic-sensors) em vez de consultar periodicamente o painel a partir de um script.

```yaml
action: media_player.play_media
target:
  entity_id: media_player.wall_panel_media_player
data:
  media_content_type: music
  media_content_id: https://example.com/doorbell.mp3
  announce: true
```

Para reproduzir áudio em vários painéis, indique cada entidade Leitor multimédia em `entity_id`.

Um endereço de áudio HTTPS requer um certificado que corresponda ao endereço e no qual o Android do painel confie. Um certificado autoassinado é recusado, salvo se a respetiva autoridade certificadora (CA) estiver instalada no painel. O HTTP simples funciona com fontes de confiança na sua própria rede.

Com o Panel Assistant 1.1 e a aplicação do painel 1.1, o painel também confia no certificado do seu próprio Home Assistant.

<a id="home-assistant-entities"></a>

## Entidades do Home Assistant

O painel não tem entidades para o hardware que o perfil do dispositivo indica estar ausente.

A maioria das entidades de configuração é criada desativada. Ative as que pretender na página do dispositivo do painel no Home Assistant. Pode partilhar ou ocultar as leituras de muitos sensores na página Configurar do painel.

Os IDs abaixo correspondem ao Home Assistant em inglês e `<panel>` é o nome do painel no Home Assistant. Se o painel estiver numa área, o nome da área aparece primeiro. As entidades adicionadas anteriormente mantêm os respetivos IDs, por isso confirme cada ID antes de o usar.

| Entidade                                                           | Comportamento                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `light.<panel>_screen`                                             | Liga e desliga o ecrã e controla a luminosidade (`0` a `255`) através do esquema JSON de luz do Home Assistant. Consoante o perfil, desligar o ecrã desativa a retroiluminação, suspende o Android (como no Meta Portal) ou reduz a luminosidade do ecrã. Se o painel estiver protegido por PIN, padrão ou palavra-passe, pode ser necessário desbloqueá-lo ao sair da suspensão. Nesse caso, um perfil que use a via `keyevent` reduz a luminosidade do ecrã em vez de suspender o painel. |
| `light.<panel>_led`                                                | LED do painel, RGB ou só com controlo de luminosidade, com efeitos em alguns painéis.                                                                                                                                                                                                                                                                                                                                                                                                       |
| `light.<panel>_button_backlight`                                   | Retroiluminação dos botões com controlo de luminosidade, se o perfil a declarar.                                                                                                                                                                                                                                                                                                                                                                                                            |
| `light.<panel>_button_led_1` a `button_led_4`                      | LEDs dos botões, se o perfil os declarar.                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `switch.<panel>_relay_1` a `relay_4`                               | Relés, se o perfil os declarar.                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `text.<panel>_navigate`                                            | Envia o caminho de um painel de controlo para o renderizador ativo, que pode ser o integrado ou uma aplicação de painel de controlo separada. Esta recebe o caminho como uma ligação direta.                                                                                                                                                                                                                                                                                                |
| `text.<panel>_home_dashboard`                                      | Caminho usado pelas ações de regresso ao painel de controlo inicial.                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `number.<panel>_volume`                                            | Volume dos anúncios de `0` a `100` por cento no canal de áudio de música do Android, apenas em painéis sem altifalante.                                                                                                                                                                                                                                                                                                                                                                     |
| `event.<panel>_button`                                             | Eventos dos botões físicos, se a captura pelo serviço de acessibilidade do Android estiver ativa ou o perfil declarar uma via de leitura dos botões verificada.                                                                                                                                                                                                                                                                                                                             |
| `sensor.<panel>_illuminance`                                       | Iluminância ambiente em lux, medida por um sensor de luz padrão do Android.                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `sensor.<panel>_temperature` / `sensor.<panel>_humidity`           | Medições de temperatura e humidade de um sensor disponibilizado pelo Android.                                                                                                                                                                                                                                                                                                                                                                                                               |
| `sensor.<panel>_room_temperature` / `sensor.<panel>_room_humidity` | Substituem as duas entidades acima se o perfil declarar um sensor de temperatura e humidade integrado.                                                                                                                                                                                                                                                                                                                                                                                      |
| `binary_sensor.<panel>_proximity`                                  | Presença próxima ou distante, segundo a calibração. O estado é desconhecido até a calibração do painel ser fiável.                                                                                                                                                                                                                                                                                                                                                                          |
| `sensor.<panel>_proximity_level`                                   | Proximidade de `0` (longe, após calibração) a `100` (perto, após calibração).                                                                                                                                                                                                                                                                                                                                                                                                               |
| `sensor.<panel>_zigbee_gateway_health`                             | Estado da gateway e atributos de diagnóstico com dados sensíveis ocultados, em painéis com suporte para Zigbee.                                                                                                                                                                                                                                                                                                                                                                             |
| `sensor.<panel>_storage_health`                                    | Estado do armazenamento e do SQLite, com atributos sobre espaço livre, crescimento da base de dados e integridade.                                                                                                                                                                                                                                                                                                                                                                          |
| `camera.<panel>_camera`                                            | Vídeo em direto e imagens fixas através de RTSP. Está desligada por predefinição. Para a ligar a partir do Home Assistant, é preciso aprovar o pedido no painel. Para a desligar, não é necessária aprovação. Requer permissão de acesso à câmara no Android e um indicador funcional de utilização da câmara.                                                                                                                                                                              |
| `button.<panel>_reload_dashboard`                                  | Recarrega o renderizador integrado ou reinicia a aplicação de painel de controlo selecionada.                                                                                                                                                                                                                                                                                                                                                                                               |
| `button.<panel>_reboot`                                            | Reinicia o painel se a aplicação tiver uma via de acesso privilegiada. Recusa o reinício se o painel estiver protegido por PIN, padrão ou palavra-passe, pois a aplicação só poderia voltar a arrancar depois de alguém desbloquear o painel.                                                                                                                                                                                                                                               |
| `media_player.<panel>_media_player`                                | Altifalante do painel. Permite reproduzir áudio, fazer anúncios, fazer pausa, retomar, parar, regular o volume ou silenciar.                                                                                                                                                                                                                                                                                                                                                                |
| `sensor.<panel>_status`                                            | Estado do painel, com os valores indicados abaixo. Os atributos são `reachable`, `connected`, `build`, `config_hash` e `home_assistant_state`.                                                                                                                                                                                                                                                                                                                                              |
| `assist_satellite.<panel>`                                         | O [assistente de voz](/pt-pt/manage/voice-assistant/), em painéis com microfone. A entidade fica desativada enquanto o assistente de voz estiver desligado. Se a ativar enquanto o painel estiver ligado ao Home Assistant, o assistente de voz liga-se. Se a desativar manualmente, permanece desativada até voltar a ativá-la.                                                                                                                                                            |

<a id="status-values"></a>

### Valores de estado

- `online`
- `connected`: a sessão está ativa, mas o endereço guardado do painel não responde.
- `restarting_update`, `restarting_settings`, `restarting_recovery`, `restarting_reboot`
- `another_home_assistant`: sessão iniciada noutro Home Assistant.
- `cannot_reach_home_assistant`
- `not_signed_in`
- `certificate_untrusted`: a partir do Panel Assistant 1.1, indica que o painel não confia no certificado do Home Assistant.

<a id="diagnostic-sensors"></a>

### Sensores de diagnóstico

Estes sensores são criados desativados. Ative o sensor pretendido na página do dispositivo do painel no Home Assistant. Depois, na página Configurar do painel, selecione o ícone junto ao sensor para partilhar as respetivas leituras.

Incluem:

- Hora do último arranque
- Utilização da CPU, utilização da memória e temperatura do SoC
- Endereço IP, rede Wi-Fi, intensidade do sinal Wi-Fi e falhas do Wi-Fi (24 h)

O Panel Assistant 1.1, com a versão 1.1 da aplicação do painel, acrescenta mais dois. Os respetivos ícones aparecem em **Diagnóstico** na página Configurar quando as definições avançadas estão visíveis.

- **Hora de início da aplicação** muda sempre que a aplicação do painel é iniciada. Se a **Hora do último arranque** se mantiver, o Android continuou em execução.
- **Motivo do último encerramento da aplicação** requer o Android 11 ou posterior. Pode indicar **Falha**, **Memória insuficiente** ou **Sem resposta** e, no Android 14 ou posterior, **Atualização da aplicação**. **Desconhecido** significa que o registo está em falta, é ambíguo ou não corresponde a nenhum motivo conhecido.

<a id="added-in-panel-assistant-11"></a>

### Novidades do Panel Assistant 1.1

Estas entidades também requerem a aplicação do painel 1.1.

| Entidade                                                                                                | Comportamento                                                                                                                                                                                                                                                                                                                                                                                                             |
| ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Silenciar microfone**                                                                                 | Interruptor publicado por predefinição em painéis com microfone. Consulte [Assistente de voz](/pt-pt/manage/voice-assistant/#settings).                                                                                                                                                                                                                                                                                   |
| **Nível de ruído na divisão**                                                                           | Sensor publicado por predefinição. Só comunica valores enquanto o **Sensor de ruído na divisão** estiver ligado.                                                                                                                                                                                                                                                                                                          |
| **Sensor de ruído na divisão**, **Volume adaptativo da voz**                                            | Interruptores criados desativados.                                                                                                                                                                                                                                                                                                                                                                                        |
| **Volume adaptativo numa divisão silenciosa**                                                           | Entidade numérica criada desativada.                                                                                                                                                                                                                                                                                                                                                                                      |
| **Nível da bateria**, **Estado da bateria**, **Temperatura da bateria**, **Estado de saúde da bateria** | Sensores disponíveis apenas em painéis com uma bateria real.                                                                                                                                                                                                                                                                                                                                                              |
| **Ligado à alimentação externa**                                                                        | Sensor binário disponível apenas em painéis com uma bateria real.                                                                                                                                                                                                                                                                                                                                                         |
| **Espaço livre no painel**                                                                              | Sensor de diagnóstico do espaço livre no armazenamento de dados. Os atributos mostram o que ocupa o espaço.                                                                                                                                                                                                                                                                                                               |
| **Escrito no armazenamento por dia**                                                                    | Sensor de diagnóstico que indica o volume de dados que o painel escreveu no armazenamento nas últimas 24 horas, em MiB. Só aparece ao fim de um dia e apenas nos painéis que conseguem fornecer esta informação. Consulte [Escritas no armazenamento do painel](/pt-pt/home-assistant/repairs/#panel-storage-writes).                                                                                                     |
| **Identificar**                                                                                         | Botão que mostra brevemente o nome do painel em ecrã inteiro e faz piscar o LED. Basta tocar no ecrã para parar.                                                                                                                                                                                                                                                                                                          |
| **Gesto**                                                                                               | Entidade de eventos para gestos cuja ação é executada no Home Assistant. Consulte [o renderizador integrado](/pt-pt/manage/built-in-renderer/).                                                                                                                                                                                                                                                                           |
| **Proxy Bluetooth**                                                                                     | Interruptor criado desativado e desligado por predefinição, também disponível na página Configurar. Encaminha os anúncios Bluetooth que o painel recebe para a integração Bluetooth do Home Assistant. A partir da versão 1.1.0-rc2, o Home Assistant também pode ligar-se a dispositivos próximos do painel, exceto aos que exigem emparelhamento prévio. Ao desligar o proxy ou remover o painel, o detetor é removido. |
| **Ocultar barras do sistema Android**                                                                   | Interruptor de configuração criado desativado.                                                                                                                                                                                                                                                                                                                                                                            |
| **Tempo de espera sem toques**                                                                          | Entidade numérica de configuração em segundos, criada desativada.                                                                                                                                                                                                                                                                                                                                                         |
| **Captura de ecrã**, **Página atual**                                                                   | A partir da versão 1.1.0-rc2, uma câmara com uma imagem do ecrã do painel e um sensor que indica a página aberta do painel de controlo. Ambos são criados desativados. Quem tiver acesso à Captura de ecrã pode ver o ecrã do painel.                                                                                                                                                                                     |
| **Zoom do painel de controlo**, **Brilho automático máximo**                                            | A partir da versão 1.1.0-rc2, valores numéricos de configuração em percentagem, criados desativados. O valor do brilho requer um sensor de luz que sirva de referência ao brilho automático.                                                                                                                                                                                                                              |
| **Reiniciar a aplicação do painel**                                                                     | A partir da versão 1.1.0-rc2, um botão criado desativado. Consulte [os requisitos](/pt-pt/home-assistant/custom-integration/#reload-the-dashboard-or-restart-the-app).                                                                                                                                                                                                                                                    |

<a id="the-panels-own-pages-and-endpoints"></a>

## Páginas e pontos de acesso do painel

Selecione **Aceder** na página do dispositivo do painel no Home Assistant para abrir o painel na barra lateral. Se o Home Assistant não conseguir comunicar com o painel, **Aceder** abre o endereço do próprio painel.

Também pode introduzir o endereço do painel num navegador, por exemplo `http://<panel>:8888/`. A porta predefinida é `8888`.

| Caminho                      | Finalidade                                                                                                                                                                                                                                                             |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                          | Estado, funções, diagnóstico e pré-visualização do painel de controlo. O `configuration_url` do dispositivo só aponta para esta página enquanto o Home Assistant não conseguir comunicar com o painel.                                                                 |
| `/setup`                     | Passos do primeiro arranque e da reposição, incluindo identidade, ligação, renderizador, painel de controlo inicial e filtro de entidades.                                                                                                                             |
| `/configure`                 | Definições do renderizador e do comportamento do painel.                                                                                                                                                                                                               |
| `/profiles`                  | Na aplicação do painel 1.0, permite selecionar, inspecionar e escrever perfis de dispositivo em YAML. Na aplicação do painel 1.1, um pedido direto que chegue à página devolve `404`. No Panel Assistant 1.1, use **Todos os painéis** → **Perfis** no Home Assistant. |
| `/entities`                  | Aprendizagem de entidades, política e substituições do renderizador integrado. Devolve `410` quando o Panel Assistant 1.1 gere o filtro. Use **Todos os painéis** → **Filtro de entidades** no Home Assistant.                                                         |
| `/install`                   | Software, cópias de segurança, restauro e ações de manutenção.                                                                                                                                                                                                         |
| `/logs`                      | Na aplicação do painel 1.0, registos da aplicação em direto, com dados sensíveis ocultados. No Panel Assistant 1.1, use **Todos os painéis** → **Registos** no Home Assistant.                                                                                         |
| `/health` e `/api/v1/health` | [Relatório de estado](#the-health-line) numa só linha.                                                                                                                                                                                                                 |
| `/diag` e `/api/v1/diag`     | Relatório de diagnóstico em texto simples. Reveja-o antes de o partilhar.                                                                                                                                                                                              |
| `/ui`                        | Socket usado pelas páginas do próprio painel. Não é uma interface para scripts e pode mudar de uma versão para outra.                                                                                                                                                  |

Mantenha o serviço HTTP do painel numa rede de confiança e não o exponha diretamente à Internet. Consulte a [referência de segurança](/pt-pt/reference/security/).

Abra a ligação de início de sessão da página Configurar numa janela privada do navegador para evitar introduzir as credenciais do Home Assistant no painel. O início de sessão tem de regressar ao mesmo endereço do painel no prazo de dez minutos.

<a id="the-health-line"></a>

### Linha de estado

| Campo                                | Significado                                                                                                                                                                                                                        |
| ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ha=<state>`                         | `normal`, `shutting_down`, `starting`, `back_online` ou `connection_lost`. `connection_lost` significa que a ligação caiu sem aviso de encerramento.                                                                               |
| `ha_reason=<reason>`                 | Enviado sempre com `ha`. Pode ser `restart`, `host_reboot`, `core_update` ou `unknown`.                                                                                                                                            |
| `ha_net=<verdict>`                   | Avaliação da ligação ao Home Assistant com base nas medições. Pode indicar um estado normal, de aviso ou grave. Nos primeiros três minutos após o arranque da aplicação, só é apresentado `ha_net=settling`.                       |
| `ha_resp=<healthy\|warning\|severe>` | Rapidez de resposta do Home Assistant. Há aviso quando mais de 5% das respostas, e pelo menos duas, demoram mais de 250 ms. A mesma regra com o limite de 1000 ms indica um estado grave. Este campo nunca gera o aviso do painel. |
| `ha_net_p95=<ms>`                    | Percentil 95 do tempo de ida e volta das sondagens WebSocket ou `-1` se nenhuma tiver obtido resposta.                                                                                                                             |
| `ha_net_n=<count>`                   | Número de sondagens no intervalo de medição.                                                                                                                                                                                       |
| `ha_net_miss=<count>`                | Número de sondagens sem resposta.                                                                                                                                                                                                  |
| `ha_net_age=<ms>`                    | Tempo desde a última sondagem que obteve resposta ou `-1` se nenhuma tiver obtido resposta.                                                                                                                                        |

Os campos `ha_net` e `ha_resp` aparecem assim que o painel inicia sessão no Home Assistant e mantêm-se enquanto o painel restabelece a ligação. Não aparecem quando nada no painel precisa da ligação ou quando o painel desistiu de se ligar.

O campo `ha_net` usa as seis sequências mais recentes de sondagens de eco ICMP (ping), tendo em conta a latência e a perda de pacotes. Se o ping não for suportado ou nunca tiver obtido resposta, usa as sondagens WebSocket dos últimos cinco minutos:

- **Aviso:** mais de 5% das sondagens sem resposta, com pelo menos duas falhas.
- **Grave:** duas sondagens consecutivas sem resposta.

As falhas causadas pelo Home Assistant, por exemplo devido a um reinício ou por o servidor estar ocupado, não contam como perdas.

<a id="network-lines-in-the-diagnostics-report"></a>

### Linhas de rede no relatório de diagnóstico

| Linha                                         | Significado                                                                                                                                                                                                    |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `[ha-network]`                                | Avaliações de `ha_net` e `ha_resp`, sem o endereço do Home Assistant, o nome da rede ou amostras individuais.                                                                                                  |
| `[ha-path-probe]`                             | Resultado do ping. `state=unsupported` significa que o Android não permite que a aplicação envie pings. `state=unproven` significa que nenhum ping obteve resposta até ao momento, o que não conta como perda. |
| `family=ipv4`, `family=ipv6` ou `family=none` | Parte de `[ha-path-probe]` que indica a família de endereços da ligação ao Home Assistant. `none` significa que é desconhecida.                                                                                |

<a id="the-rest-api-is-deprecated"></a>

## A API REST está a ser descontinuada

A API REST em `/api/v1` está a ser descontinuada. Se um script fizer pedidos ao painel nestes endereços, passe a usar as respetivas [entidades e serviços do Home Assistant](#automating-a-panel-from-home-assistant).

| Resposta | Campo JSON `error` | Quando                                |
| -------- | ------------------ | ------------------------------------- |
| `410`    | `gone`             | O caminho foi descontinuado.          |
| `403`    | `rest_api_off`     | A opção **API REST** está desativada. |

Com a aplicação do painel 1.1, quando o Panel Assistant 1.1 passa a gerir o painel, a opção **API REST** está desativada por predefinição. O estado e o diagnóstico continuam disponíveis, sujeitos às respetivas verificações. O mesmo se aplica aos pedidos do próprio painel e às leituras que o Panel Assistant tem permissão para efetuar.

Enquanto a opção **API REST** estiver desativada, ao aceder às páginas integradas a partir de outro dispositivo, só pode consultar o conteúdo. Faça as alterações no próprio painel ou na barra lateral do Panel Assistant.

Se o restauro de uma cópia de segurança não for concluído, a opção **API REST** é ativada. Se for concluído, a definição atual mantém-se. Consulte [Se o restauro não for concluído](/pt-pt/manage/updates-and-recovery/#if-a-restore-does-not-complete).

<a id="pairing-and-discovery"></a>

## Emparelhamento e descoberta

O painel anuncia `_ha-paneld._tcp.local.` na sua rede com a versão, as funções, a via de acesso e o nome apresentado ao utilizador. O diagnóstico apresenta um aviso se o anúncio desaparecer e as novas tentativas falharem.
