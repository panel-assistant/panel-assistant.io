---
title: Formato e compatibilidade dos perfis
description: Visão geral dos campos, valores e limites dos perfis de painel de esquema 2 e das regras de correspondência e compatibilidade aplicadas pela aplicação do painel.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Comece pelo [exemplo comunitário mínimo](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml) e edite os campos abaixo. Depois, verifique o ficheiro no painel que o vai usar:

- **Panel Assistant 1.1 com a aplicação do painel 1.1:** abra **Todos os painéis** → **Perfis**. Escolha o painel em **Verificar em** e selecione **Verificar**.
- **Aplicação do painel 1.0:** abra a página **Perfil** do painel e selecione **Validar YAML**.

Faça a verificação na versão da aplicação que vai ativar o perfil. Esta página dá uma visão geral. O esquema e o catálogo de controladores dessa versão definem todos os campos e valores permitidos. Para consultar todos os passos, veja [Perfis de painel em tempo de execução](/pt-pt/reference/profiles/).

Se a verificação falhar, consulte o caminho do campo e a linha indicados no erro. Veja [Não é possível importar o YAML](/pt-pt/reference/profiles/testing/#the-yaml-will-not-import).

<a id="writing-rules"></a>

## Regras de escrita

- Os nomes dos campos usam `snake_case` em minúsculas. Os valores distinguem maiúsculas de minúsculas salvo indicação em contrário na descrição do campo.
- Campos que a aplicação do painel desconhece, chaves duplicadas, aliases e chaves recursivas provocam erros.
- As etiquetas YAML não podem criar objetos. Não são suportadas expressões regulares.
- Os campos obrigatórios não podem ser nulos. Omita os campos opcionais cujo valor desconheça.
- Cadeias, listas ou mapas vazios, zero e `false` podem ter um efeito diferente da omissão do campo.

<a id="syntax-and-storage-quotas"></a>

### Limites de sintaxe e armazenamento

| Âmbito                                          | Limite                                                     |
| ----------------------------------------------- | ---------------------------------------------------------- |
| Uma revisão YAML em bruto                       | 128 KiB em bytes UTF-8.                                    |
| Número de documentos YAML                       | Exatamente um. Uma entrada vazia é inválida.               |
| Aliases YAML                                    | Zero.                                                      |
| Aninhamento                                     | No máximo 20 níveis de coleções.                           |
| Trabalho do analisador                          | No máximo 20 000 eventos de análise.                       |
| Um mapa ou uma lista                            | No máximo 512 entradas. Alguns campos permitem menos.      |
| Uma cadeia                                      | No máximo 16 384 caracteres. Alguns campos permitem menos. |
| Perfis importados num painel                    | No máximo 128 revisões.                                    |
| Um identificador de perfil importado num painel | No máximo 16 revisões.                                     |
| Armazenamento de YAML importado num painel      | No máximo 4 MiB no total.                                  |

Os últimos três limites não se aplicam à biblioteca do Home Assistant. Para libertar espaço num painel, veja [O catálogo local de perfis está cheio](/pt-pt/reference/profiles/testing/#the-local-profile-catalogue-is-full).

<a id="identity-and-versions"></a>

## Identidade e versões

Escolha um `id` que não mude. Se o nome do modelo puder coincidir com outro, adicione um prefixo, por exemplo `org.example.wallpanel-x1`.

Incremente `version` quando alterar o perfil. Mantenha `schema` em `2`. Se partilhar o perfil, use versões semânticas:

- correção: sem alterações à correspondência ou ao comportamento;
- secundária: novas capacidades, uma nova variante de firmware compatível ou uma recomendação mais segura;
- principal: alteração da identidade usada na correspondência, dos controladores ou dos privilégios necessários, ou qualquer outra alteração que exija migração.

<a id="fields"></a>

## Campos

As chaves assinaladas como «Obrigatório» têm de estar presentes e, nos campos com `[]`, têm de constar de cada item. «Opcional» por si só indica que não há valor predefinido. Na maioria dos campos opcionais, um valor nulo equivale a omitir a chave.

«Texto simples» significa uma cadeia que não esteja vazia nem contenha apenas espaços em branco e que não inclua caracteres de controlo C0 ou DEL.

Estes campos opcionais não podem ser nulos:

- `metadata.maturity`;
- `field` e `op` de um predicado;
- `desired_state` e `importance` de um pacote.

Os inteiros têm de caber num valor de 32 bits com sinal. Nos campos que usam números de vírgula flutuante de 32 bits, os restantes números têm de ser finitos nesse formato.

<a id="root-fields"></a>

### Campos de raiz

| Campo          | Presença                     | Tipo e validação                                                                                                                                                                                                                                                        |
| -------------- | ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `schema`       | Obrigatório                  | Inteiro com o valor exato `2`.                                                                                                                                                                                                                                          |
| `id`           | Obrigatório                  | Cadeia de 1 a 128 caracteres. Letras ASCII minúsculas e algarismos, com `.` ou `-` só no interior. `..` é proibido.                                                                                                                                                     |
| `version`      | Obrigatório                  | Exatamente três componentes separados por pontos, cada um `0` ou entre 1 e 9 algarismos sem zero inicial. Permite identificadores opcionais de pré-lançamento separados por pontos, formados por letras ASCII, algarismos e `-`. Sem sufixo de metadados de compilação. |
| `display_name` | Obrigatório                  | Cadeia de 1 a 100 caracteres que não contenha apenas espaços em branco.                                                                                                                                                                                                 |
| `soc_class`    | Obrigatório                  | Designação genérica da família de chips. Cadeia de 1 a 100 caracteres que não contenha apenas espaços em branco.                                                                                                                                                        |
| `soc`          | Opcional                     | Mapa.                                                                                                                                                                                                                                                                   |
| `metadata`     | Obrigatório                  | Mapa.                                                                                                                                                                                                                                                                   |
| `requires`     | Obrigatório                  | Mapa.                                                                                                                                                                                                                                                                   |
| `match`        | Obrigatório                  | Mapa.                                                                                                                                                                                                                                                                   |
| `platform`     | Obrigatório                  | Mapa.                                                                                                                                                                                                                                                                   |
| `hardware`     | Obrigatório                  | Mapa.                                                                                                                                                                                                                                                                   |
| `sensors`      | Opcional, predefinição: `{}` | Mapa.                                                                                                                                                                                                                                                                   |
| `identity`     | Opcional, predefinição: `{}` | Mapa.                                                                                                                                                                                                                                                                   |
| `input`        | Opcional, predefinição: `{}` | Mapa.                                                                                                                                                                                                                                                                   |
| `cpu`          | Opcional, predefinição: `{}` | Mapa.                                                                                                                                                                                                                                                                   |
| `display`      | Opcional, predefinição: `{}` | Mapa.                                                                                                                                                                                                                                                                   |
| `provisioning` | Obrigatório                  | Mapa.                                                                                                                                                                                                                                                                   |

<a id="metadata-and-requires"></a>

### `metadata` e `requires`

| Campo                       | Presença                        | Tipo e validação                                                                                                                                                                                                                                                                                                                                                                  |
| --------------------------- | ------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `metadata.author`           | Obrigatório                     | Cadeia de 1 a 100 caracteres que não contenha apenas espaços em branco.                                                                                                                                                                                                                                                                                                           |
| `metadata.source`           | Opcional                        | URL HTTPS absoluto até 500 caracteres, com anfitrião preenchido e sem componente de informações de utilizador.                                                                                                                                                                                                                                                                    |
| `metadata.links`            | Opcional, predefinição: `[]`    | Lista de até oito ligações, apenas para apresentação. Os URL e os rótulos têm de ser únicos. Nenhuma ligação pode repetir `metadata.source`.                                                                                                                                                                                                                                      |
| `metadata.links[].label`    | Obrigatório                     | Cadeia de 1 a 48 caracteres que não contenha apenas espaços em branco, sem caracteres de controlo ou de formatação Unicode.                                                                                                                                                                                                                                                       |
| `metadata.links[].url`      | Obrigatório                     | As mesmas regras de `metadata.source`.                                                                                                                                                                                                                                                                                                                                            |
| `metadata.license`          | Obrigatório                     | Um ou mais identificadores no estilo SPDX de 1 a 64 caracteres que correspondam a `[A-Za-z0-9][A-Za-z0-9.+-]*`, separados apenas por `AND` ou `OR`. Não são aceites parênteses, `WITH` nem texto livre.                                                                                                                                                                           |
| `metadata.maturity`         | Opcional, predefinição: `draft` | `draft`, `experimental` ou `verified`.                                                                                                                                                                                                                                                                                                                                            |
| `metadata.tested_firmware`  | Opcional, predefinição: `[]`    | Lista de até 32 cadeias, cada uma com até 120 caracteres. Nenhuma pode estar vazia ou conter apenas espaços em branco.                                                                                                                                                                                                                                                            |
| `metadata.limitations`      | Opcional, predefinição: `[]`    | Lista de até 32 cadeias, cada uma com até 500 caracteres. Nenhuma pode estar vazia ou conter apenas espaços em branco.                                                                                                                                                                                                                                                            |
| `requires.min_core_version` | Opcional                        | Número de versão com componentes separados por pontos, até 64 caracteres. Tem de 1 a 4 componentes numéricos de 1 a 6 algarismos cada e um sufixo opcional de pré-lançamento com componentes separados por pontos, formados por caracteres ASCII alfanuméricos ou `-`. A versão da aplicação do painel tem de ser igual ou posterior, tendo em conta a ordem dos pré-lançamentos. |
| `requires.drivers`          | Obrigatório                     | Lista de identificadores de controladores do núcleo. Um identificador desconhecido provoca um erro. Um controlador não utilizado produz um aviso. Veja a [tabela de controladores](#conditional-driver-requirements).                                                                                                                                                             |

Os metadados não podem afetar a correspondência, os controladores, o acesso ou o comportamento.

### `soc`

Adicione apenas factos confirmados por uma fonte pública ou pela análise do hardware.

| Campo                          | Presença                               | Tipo e validação                                                                                                         |
| ------------------------------ | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `soc.model`                    | Obrigatório quando `soc` está presente | Texto simples de 1 a 100 caracteres.                                                                                     |
| `soc.introduced_year`          | Opcional                               | Inteiro de 1970 a 2100. Indique o ano do SoC, não o do painel.                                                           |
| `soc.cpu_cores`                | Opcional, predefinição: `[]`           | Até oito grupos de arquitetura e 256 núcleos no total. Uma lista vazia significa que se desconhece a organização da CPU. |
| `soc.cpu_cores[].architecture` | Obrigatório                            | Texto simples de 1 a 64 caracteres. Tem de ser único, sem distinguir maiúsculas de minúsculas.                           |
| `soc.cpu_cores[].count`        | Obrigatório                            | Inteiro de 1 a 128.                                                                                                      |

### `match`

Um perfil corresponde ao painel se algum dos grupos de `match.any` corresponder. Todos os predicados (testes de um campo) da lista `all` de um grupo têm de corresponder. Basta que um dos valores de `values` de cada predicado corresponda.

Escreva os valores em minúsculas, pois a aplicação do painel começa por converter os dados da compilação do painel em minúsculas.

Num painel com a versão 1.0 que use Generic, a opção [Gerar rascunho do dispositivo](/pt-pt/reference/profiles/#starting-from-generic) regista os valores do próprio painel. No Panel Assistant 1.1, abra **Todos os painéis** → **Perfis** e escolha o painel em **Ferramentas do painel**. Aí pode ver a versão do produto, o modelo e o dispositivo.

| Campo                      | Presença                         | Tipo e validação                                                                                                                                                                                                                                                                                                                               |
| -------------------------- | -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `match.priority`           | Obrigatório                      | Inteiro de 0 a 1000. Desempata perfis depois de comparada a prioridade dos grupos.                                                                                                                                                                                                                                                             |
| `match.fallback`           | Obrigatório                      | Booleano. `true` só é válido para o perfil `generic` incluído.                                                                                                                                                                                                                                                                                 |
| `match.any`                | Obrigatório                      | Lista de até 64 objetos de grupo. Só o Generic incluído pode usar uma lista vazia.                                                                                                                                                                                                                                                             |
| `match.any[].priority`     | Obrigatório                      | Inteiro de 0 a 1000. Compara-se antes da prioridade do perfil.                                                                                                                                                                                                                                                                                 |
| `match.any[].all`          | Obrigatório                      | Lista de 1 a 8 objetos de predicado.                                                                                                                                                                                                                                                                                                           |
| `match.any[].all[].field`  | Opcional, predefinição: `model`  | `model`, `device`, `product_version` ou `build_display`. A aplicação do painel 1.0.10 e versões posteriores também aceitam `smatek_show_navigationbar`. A aplicação do painel 1.1 também aceita `lineage_device`, `system_device`, `oem_product_brand`, `px30_evb_variant`, `oem_product_name`, `build_type`, `hardware`, `board` e `product`. |
| `match.any[].all[].op`     | Opcional, predefinição: `equals` | `equals`, `starts_with` ou `contains`. A aplicação do painel 1.1 também aceita `not_equals`. Na versão 1.1, um grupo precisa de pelo menos um predicado que não use `not_equals`.                                                                                                                                                              |
| `match.any[].all[].values` | Obrigatório                      | Lista de 1 a 32 valores de texto simples em minúsculas, cada um com até 100 caracteres.                                                                                                                                                                                                                                                        |

Atribua ao grupo de correspondência exata do produto uma prioridade superior à da alternativa mais abrangente. Um nome partilhado como `px30`, `rk3326`, `rk3566` ou `rk3576` não basta, por si só, para justificar o uso de controlos específicos do hardware.

<a id="platform-and-hardware"></a>

### `platform` e `hardware`

Muitas destas opções, incluindo as de desligar o ecrã e controlar os relés, também exigem uma entrada em `requires.drivers`. Veja a [tabela de controladores](#conditional-driver-requirements).

| Campo                                    | Presença                           | Tipo e validação                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ---------------------------------------- | ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `platform.su_form`                       | Obrigatório                        | `none`, `android` ou `toolbox`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `platform.app_can_su`                    | Obrigatório                        | Booleano. Tem de ser `false` quando `su_form` é `none`. Pode ser `false` com `android` ou `toolbox`.                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `platform.has_recents`                   | Opcional, predefinição: `true`     | Booleano.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `platform.has_native_navbar`             | Opcional                           | Booleano. Substitui a verificação da própria aplicação do painel. Omita o campo para manter a verificação.                                                                                                                                                                                                                                                                                                                                                                                                                |
| `platform.launcher.vendor_home_packages` | Opcional, predefinição: vazio      | Lista de até 8 nomes de pacote Android, sem duplicados. Identifica as aplicações de ecrã inicial do fabricante que não são listas de aplicações. O botão Iniciador da barra de navegação ignora-as e, se não houver outro candidato, abre o iniciador do painel.                                                                                                                                                                                                                                                          |
| `hardware.led`                           | Obrigatório                        | Mapa.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `hardware.led.mechanism`                 | Obrigatório                        | `none`, `autodetect`, `rk3576-ioctl`, `rk3576-ioctl-daemon` ou `sysfs-daemon`. A partir da versão 1.1.0-rc2, também `sysfs`, com os caminhos dos LED em `hardware.led.sysfs`. Os mecanismos exclusivos do daemon são rejeitados quando `platform.app_can_su` é `true`.                                                                                                                                                                                                                                                    |
| `hardware.led.transfer`                  | Opcional, predefinição: `identity` | Curva de transferência, por exemplo `identity`, `rk3576-four-bit`, `perceptual`, `gamma` ou `points` medidos. O esquema disponibilizado indica os parâmetros.                                                                                                                                                                                                                                                                                                                                                             |
| `hardware.screen_off`                    | Obrigatório                        | Controlador para desligar o ecrã, como `brightness-zero`, `su-blpower`, `daemon-blpower`, `keyevent`, `screen-timeout`, `device-admin`, `vendor-rpc` ou `accessibility-lock` (1.0.9 e posteriores). `vendor-rpc` também exige `platform.launcher.vendor_service`, um mapa com a `activity` da aplicação do fabricante (por exemplo, `com.example.app/.MainActivity`) e a `port` TCP local. Os requisitos de acesso e de despertar variam consoante o controlador. Consulte o esquema disponibilizado e teste no hardware. |
| `hardware.has_button_backlight`          | Opcional, predefinição: `false`    | Booleano. `true` ativa a retroiluminação dos botões através do auxiliar.                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `hardware.local_wake`                    | Opcional                           | Valores únicos de entre `touch`, `proximity` (um aceno, após a calibração) e `button` (botão físico). Indicam o que desperta um painel com o ecrã totalmente apagado. Omita o campo se não souber. Uma lista vazia ou um valor nulo significa que só o Home Assistant o desperta.                                                                                                                                                                                                                                         |
| `hardware.zigbee_gateway_dir`            | Opcional                           | Apenas `/vendor/bin/siliconlabs_host`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `hardware.relay_base`                    | Opcional                           | Um dos caminhos `/sys/class/relay`, `/sys/class/st_relay` ou `/sys/class/strelay`. A aplicação do painel 1.0.7 e versões posteriores também aceitam `/sys/devices/platform/leds`.                                                                                                                                                                                                                                                                                                                                         |
| `hardware.relay_base_fallbacks`          | Opcional, predefinição: `[]`       | Lista de até três caminhos únicos do mesmo conjunto, sem repetir `relay_base`.                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `hardware.relay_polarity`                | Opcional, predefinição: `normal`   | Aplicação do painel 1.1 e versões posteriores. `normal` (1 significa ligado) ou `inverted` (0 significa ligado). Um valor incorreto inverte o funcionamento de todos os relés.                                                                                                                                                                                                                                                                                                                                            |
| `hardware.button_led_gpio_base`          | Opcional                           | Inteiro de 0 a 4092, o primeiro de quatro GPIO.                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `hardware.camera`                        | Opcional                           | Booleano. Omita o campo para usar as câmaras que o Android lista. `true` propõe uma câmara mesmo que o Android não liste nenhuma. `false` oculta-a. A captura exige sempre um indicador no ecrã. Com o ecrã desligado, exige também um LED ativo. Caso contrário, a captura para.                                                                                                                                                                                                                                         |
| `hardware.microphone`                    | Opcional                           | `true` declara um microfone cuja presença foi comprovada. `false` oculta-o. Omita o campo para usar o microfone que o Android lista, após uma verificação de captura.                                                                                                                                                                                                                                                                                                                                                     |
| `hardware.camera_lens_offset_px`         | Opcional                           | Inteiro. Distância em píxeis desde o topo da área ativa do ecrã até ao centro da objetiva. Define a posição do indicador luminoso de câmara em uso. Omita o campo se não tiver medido a distância. Nesse caso, o indicador usa a posição predefinida.                                                                                                                                                                                                                                                                     |
| `hardware.touch_click_gain`              | Opcional, predefinição: `0.2`      | Número de 0,05 a 1,0. Ajusta o volume do clique de confirmação dos toques.                                                                                                                                                                                                                                                                                                                                                                                                                                                |

<a id="sensors-and-identity"></a>

### `sensors` e `identity`

| Campo                           | Presença                               | Tipo e validação                                                                                            |
| ------------------------------- | -------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `sensors.proximity_technology`  | Opcional                               | Texto simples de 1 a 100 caracteres. Declara um sensor de proximidade Android.                              |
| `sensors.proximity_gpio`        | Opcional                               | Inteiro de 0 a 4095. Requer acesso root.                                                                    |
| `sensors.light_technology`      | Opcional                               | Texto simples de 1 a 100 caracteres. Declara um sensor de luz Android.                                      |
| `sensors.vi530x`                | Opcional, predefinição: `false`        | Booleano. Sensor de distância por tempo de voo VI530x. Requer o auxiliar autenticado.                       |
| `sensors.cht8305`               | Opcional, predefinição: `false`        | Booleano. Sensor das condições ambientais da divisão compatível com CHT8305. Requer o auxiliar autenticado. |
| `sensors.room_temp_offset_c`    | Opcional, predefinição: `0.0`          | Número finito de -30 a 30 °C.                                                                               |
| `identity.manufacturer`         | Opcional                               | Texto simples de 1 a 100 caracteres. Detetado se o campo for omitido.                                       |
| `identity.model`                | Opcional                               | Texto simples de 1 a 100 caracteres. Detetado se o campo for omitido.                                       |
| `identity.model_label_strategy` | Opcional, predefinição: `display-name` | `display-name` ou `nspanel-product-version`.                                                                |

`nspanel-product-version` lê a variante do NSPanel e a designação do firmware a partir da versão do produto do painel.

`sensors.proximity_calibration` pode fornecer valores de calibração predefinidos obtidos por medição para fontes elegíveis em funcionamento.

Quatro chaves retiradas continuam a ser aceites, mas são ignoradas: `proximity_near_below`, `proximity_near_raw`, `proximity_far_raw` e `proximity_graded_strategy`.

<a id="input-cpu-and-display"></a>

### `input`, `cpu` e `display`

| Campo                               | Presença                                              | Tipo e validação                                                                                                                                                                                                                            |
| ----------------------------------- | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `input.evdev_buttons`               | Opcional, predefinição: `[]`                          | Lista de até 32 objetos de mapeamento evdev. Não são permitidos pares `(sw, code)` duplicados, mesmo em nós diferentes. Os mapeamentos com valores de `device_name` diferentes podem partilhar um par.                                      |
| `input.evdev_buttons[].node`        | Obrigatório, exceto se `device_name` estiver definido | Cadeia que corresponde a `/dev/input/eventN`, em que `N` tem de 1 a 3 algarismos.                                                                                                                                                           |
| `input.evdev_buttons[].device_name` | Obrigatório, exceto se `node` estiver definido        | Nome exato do dispositivo de entrada do Android, com um máximo de 128 caracteres. Os eventos das teclas chegam através do `AccessibilityService` do Android, sem o auxiliar. Não pode ser combinado com `node`, `grab: true` ou `sw: true`. |
| `input.evdev_buttons[].code`        | Obrigatório                                           | Código inteiro de entrada ou interruptor Linux de 1 a 767.                                                                                                                                                                                  |
| `input.evdev_buttons[].grab`        | Obrigatório                                           | Booleano. O valor verdadeiro pede `EVIOCGRAB` exclusivo.                                                                                                                                                                                    |
| `input.evdev_buttons[].event_type`  | Obrigatório                                           | Cadeia de até 64 caracteres que corresponde a `KEYCODE_[A-Z0-9_]+`.                                                                                                                                                                         |
| `input.evdev_buttons[].sw`          | Opcional, predefinição: `false`                       | Booleano. O valor falso seleciona `EV_KEY` e o verdadeiro seleciona `EV_SW`.                                                                                                                                                                |
| `input.evdev_buttons[].release`     | Opcional, predefinição: `false`                       | Booleano. O valor verdadeiro também comunica quando a tecla é libertada, com o valor de `event_type` seguido de `_RELEASED`.                                                                                                                |
| `cpu.governors`                     | Opcional                                              | Mapa cujas únicas chaves permitidas são `Performance`, `Efficiency` e `Auto`. Cada valor é um nome de regulador de 1 a 32 caracteres que corresponde a `[a-z][a-z0-9_-]*`.                                                                  |
| `display.physical_ppi`              | Opcional                                              | Inteiro de 50 a 1000.                                                                                                                                                                                                                       |

### `provisioning`

| Campo                                         | Presença                                                           | Tipo e validação                                                                                                                                                                                            |
| --------------------------------------------- | ------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `provisioning.access.shizuku`                 | Retirado                                                           | Aceite e ignorado.                                                                                                                                                                                          |
| `provisioning.software`                       | Opcional, predefinição: `{}`                                       | Mapa.                                                                                                                                                                                                       |
| `provisioning.software.webview.artifact`      | Obrigatório quando `provisioning.software.webview` está presente   | Um identificador da tabela abaixo.                                                                                                                                                                          |
| `provisioning.software.companion.max_version` | Obrigatório quando `provisioning.software.companion` está presente | A mesma sintaxe e o mesmo limite de comprimento de `requires.min_core_version`.                                                                                                                             |
| `provisioning.display.density`                | Opcional                                                           | Inteiro de 80 a 640 dpi ou `nspanel-variant`.                                                                                                                                                               |
| `provisioning.display.font_scale`             | Opcional                                                           | Número finito de 0,5 a 1,5.                                                                                                                                                                                 |
| `provisioning.packages`                       | Opcional, predefinição: `[]`                                       | Lista de até 128 objetos de pacote.                                                                                                                                                                         |
| `provisioning.packages[].package`             | Obrigatório                                                        | Nome de pacote Android único que corresponde a `[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z0-9_]+)+`.                                                                                                                   |
| `provisioning.packages[].desired_state`       | Opcional, predefinição: `disabled`                                 | `disabled`. Indica o estado pretendido, sem autorizar a sua aplicação.                                                                                                                                      |
| `provisioning.packages[].importance`          | Opcional, predefinição: `optional`                                 | `recommended` ou `optional`. Só altera a apresentação. O estado pretendido nunca é aplicado por predefinição.                                                                                               |
| `provisioning.packages[].tags`                | Opcional, predefinição: `[]`                                       | Lista de até oito etiquetas. Cada uma tem 1 a 24 caracteres, começa com uma letra e só pode conter letras ASCII minúsculas, algarismos ou `-`.                                                              |
| `provisioning.packages[].note`                | Opcional, predefinição: cadeia vazia                               | Cadeia de até 500 caracteres.                                                                                                                                                                               |
| `provisioning.recipes`                        | Opcional, predefinição: `[]`                                       | Lista de até 32 receitas.                                                                                                                                                                                   |
| `provisioning.recipes[].id`                   | Obrigatório                                                        | Identificador registado único. O esquema 2 reconhece `nspanel-pro.watchdog-e2big-repair` e `tpa10.vendor-stack-minimize`. Não são permitidos argumentos, comandos, URL ou definições de fluxos de trabalho. |

`nspanel-variant` escolhe a densidade documentada de 86P ou 120P a partir da versão do produto do painel.

`provisioning.software.webview.artifact` aceita estes identificadores:

| Identificador do artefacto | Compilação                                                                                              |
| -------------------------- | ------------------------------------------------------------------------------------------------------- |
| `lineageos-138-arm`        | LineageOS System WebView `138.0.7204.63`. ABI ARM `armeabi-v7a` e `arm64-v8a`. Android 8–9.             |
| `lineageos-150-arm`        | LineageOS System WebView `150.0.7871.63`. ABI ARM `armeabi-v7a`. Android 10 ou posterior.               |
| `lineageos-150-arm64`      | LineageOS System WebView `150.0.7871.63`. ABI ARM `armeabi-v7a` e `arm64-v8a`. Android 10 ou posterior. |
| `lineageos-156-arm`        | LineageOS System WebView `156.0.8078.47`. ABI ARM `armeabi-v7a`. Android 10 ou posterior.               |

Importar ou ativar um perfil não inicia uma atualização. Consulte [Atualizar o WebView](/pt-pt/hardware/guides/update-the-webview/).

<a id="conditional-driver-requirements"></a>

### Requisitos condicionais de controladores

Os controladores estão integrados na aplicação do painel. Inclua em `requires.drivers` todos os controladores selecionados pelos campos do perfil. Vários funcionam sem root.

| Condição do perfil                                                           | Controlador necessário      |
| ---------------------------------------------------------------------------- | --------------------------- |
| `platform.su_form: android` e `platform.app_can_su: true`                    | `access.android-su`         |
| `platform.su_form: toolbox` e `platform.app_can_su: true`                    | `access.toolbox-su`         |
| `hardware.led.mechanism: autodetect`                                         | `led.autodetect`            |
| `hardware.led.mechanism: rk3576-ioctl`                                       | `led.rk3576-ioctl`          |
| `hardware.led.mechanism: rk3576-ioctl-daemon`                                | `led.rk3576-ioctl-daemon`   |
| `hardware.led.mechanism: sysfs-daemon`                                       | `led.sysfs-daemon`          |
| `hardware.led.mechanism: sysfs` (1.1.0-rc2 e posteriores)                    | `led.sysfs`                 |
| `hardware.screen_off: brightness-zero`                                       | `screen.brightness-zero`    |
| `hardware.screen_off: su-blpower`                                            | `screen.su-blpower`         |
| `hardware.screen_off: daemon-blpower`                                        | `screen.daemon-blpower`     |
| `hardware.screen_off: keyevent`                                              | `screen.keyevent`           |
| `hardware.screen_off: screen-timeout`                                        | `screen.screen-timeout`     |
| `hardware.screen_off: device-admin`                                          | `screen.device-admin`       |
| `hardware.screen_off: vendor-rpc`                                            | `screen.vendor-rpc`         |
| `hardware.screen_off: accessibility-lock` (1.0.9 e posteriores)              | `screen.accessibility-lock` |
| `hardware.zigbee_gateway_dir` está presente                                  | `radio.siliconlabs-host`    |
| `hardware.relay_base` está presente ou `relay_base_fallbacks` não está vazio | `relay.sysfs`               |
| `hardware.button_led_gpio_base` está presente                                | `relay.gpio-button-led`     |
| `hardware.has_button_backlight: true`                                        | `input.button-backlight`    |
| `sensors.proximity_technology` ou `sensors.light_technology` está presente   | `sensor.android`            |
| `sensors.proximity_gpio` está presente                                       | `sensor.gpio-proximity`     |
| `sensors.cht8305: true`                                                      | `sensor.cht8305-daemon`     |
| `sensors.vi530x: true`                                                       | `sensor.vi530x-daemon`      |
| `input.evdev_buttons[].node` está presente                                   | `input.evdev`               |
| `input.evdev_buttons[].device_name` está presente                            | `input.android-keys`        |
| `provisioning.software.webview` está presente                                | `update.webview`            |

<a id="capabilities-and-compiled-drivers"></a>

## Capacidades e controladores compilados

Um perfil não pode fornecer:

- comandos de shell ou sequências de argumentos;
- nomes de comandos do daemon auxiliar;
- operações arbitrárias de leitura ou escrita no sistema de ficheiros;
- bibliotecas nativas, números ioctl ou sequências de bytes;
- URL de APKs, hashes de signatários ou novos artefactos de atualização;
- expressões executáveis com acesso à rede, ao sistema de ficheiros, aos processos, à reflexão ou ao relógio;
- credenciais, tokens do Home Assistant ou configuração MQTT.

Declarar uma capacidade não comprova que funciona.

<a id="match-rules"></a>

## Regras de correspondência

O painel escolhe a primeira opção aplicável:

1. um perfil válido que tenha escolhido e fixado numa revisão exata;
2. um perfil incluído (integrado na aplicação) que corresponda exatamente ao produto;
3. uma alternativa de compatibilidade incluída;
4. Generic.

Entre os perfis incluídos que correspondem ao painel, vence o que tiver o grupo correspondente com maior prioridade. Se ainda houver empate, `match.priority` desempata. Em caso de empate exato, o painel usa Generic.

O painel nunca escolhe automaticamente um perfil importado, seja qual for a prioridade. Tem de o escolher e as regras do perfil têm de corresponder ao painel.

Na aplicação do painel 1.0, guarde o perfil e selecione **Ativar** na página **Perfil**. Alguém tem de estar junto do painel. Veja [Aplicação do painel 1.0](/pt-pt/reference/profiles/#panel-app-10).

No Panel Assistant 1.1, abra **Todos os painéis** → **Perfis** para escolher um perfil para um painel ou um tipo de painel. Ao guardar aí uma alteração a um perfil partilhado, os painéis que o usam são atualizados automaticamente.

<a id="compatibility-behaviour"></a>

## Comportamento de compatibilidade

Um perfil incompatível não impede o arranque da aplicação do painel.

- As revisões de esquema 1 podem ser listadas, exportadas e eliminadas, mas não ativadas.
- Se a aplicação não reconhecer um controlador obrigatório ou uma transformação obrigatória, a ativação fica bloqueada.
- O painel volta a verificar as revisões locais após uma atualização da aplicação.
- Se a revisão selecionada for incompatível, o painel recorre à última revisão funcional conhecida, a um perfil incluído correspondente ou a Generic.
- Uma falha de ativação repõe a última revisão funcional conhecida.
- Se nenhum perfil específico do painel funcionar, o painel usa o `generic.yaml` incluído.
- Se esse ficheiro estiver em falta ou corrompido, as páginas de gestão local continuam disponíveis sem funcionalidades de hardware.

<a id="compatibility-checklist-for-authors"></a>

## Lista de verificação de compatibilidade para autores

Antes de partilhar uma nova revisão, confirme que:

- todos os campos e todos os controladores obrigatórios funcionam na versão mais antiga da aplicação do painel que o ficheiro indica como compatível;
- há um teste de correspondência exata para cada modelo e cada família de firmware indicados como compatíveis;
- o ficheiro não corresponde a outro produto com o mesmo SoC;
- cada estratégia nomeada, como `nspanel-variant`, foi testada imediatamente abaixo do ponto de transição, nesse ponto e imediatamente acima;
- cada grupo de correspondência exata tem prioridade superior à da sua alternativa mais abrangente e foram testadas as colisões com outros perfis;
- a falta de hardware opcional ou de acesso não bloqueia o arranque;
- continua a ser possível voltar à revisão anterior.
