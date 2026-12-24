---
title: Formato e compatibilidade dos perfis
description: Uma visão comentada dos perfis de painel de esquema 2, com as regras de validação, correspondência e compatibilidade aplicadas pela aplicação do painel.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

Os perfis de painel usados em execução são documentos YAML com esquema fechado e versionado. Esta página dá uma visão comentada. A aplicação do painel em execução fornece o descritor de autoria legível por máquinas e o catálogo de controladores. Na versão publicada 1.0 da aplicação do painel, use a página autónoma <span lang="en">**Profile**</span>. Na pilha de desenvolvimento compatível do Panel Assistant 1.1, escolha um painel em **Verificar em**, dentro de **Todos os painéis** → **Perfis**. O editor usa o esquema desse painel e **Verificar** faz a validação nele.

<a id="document-model"></a>

## Modelo documental

Todos os perfis incluem estas secções conceptuais:

| Secção                       | Finalidade                                                                                                                  |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Esquema                      | Seleciona a linguagem de documentos de perfil reconhecida pelo ha-paneld.                                                   |
| Identidade                   | Identificador estável do perfil e conteúdo com versão independente.                                                         |
| Metadados                    | Nome legível, autor, origem, ligações informativas, licença, maturidade, firmware testado e limitações conhecidas.          |
| Requisitos                   | Núcleo mínimo compatível do ha-paneld e controladores e funcionalidades compilados exigidos pelo documento.                 |
| Correspondência              | Regras delimitadas sobre a impressão digital do painel.                                                                     |
| Capacidades e controladores  | Dados de hardware, seleção de controladores compilados e parâmetros tipados.                                                |
| Estratégias nomeadas         | Regras opcionais do núcleo para o pequeno conjunto de valores dependentes do firmware ou modelo.                            |
| Intenção de aprovisionamento | Recomendações de software e ecrã, estado pretendido de pacotes e receitas selecionadas do núcleo. Nunca concede permissões. |

Os campos de raiz incluem `schema`, `id`, `version`, `display_name`, `soc_class`, `soc`, `metadata`, `requires`, `match`, `platform`, `hardware`, `sensors`, `identity`, `input`, `cpu`, `display` e `provisioning`. Os nomes dos campos usam `snake_case` em minúsculas. Os valores distinguem maiúsculas de minúsculas salvo indicação em contrário na descrição do campo. Veja o [exemplo comunitário mínimo](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml).

Os valores enumerados permitidos e os identificadores de controladores e artefactos são definidos pelo esquema e pelo catálogo fornecidos pela versão em execução. Valide na mesma versão que vai ativar o perfil.

<a id="closed-schema"></a>

## Esquema fechado

Campos desconhecidos provocam erros. Isto deteta gralhas que poderiam remover silenciosamente uma propriedade de segurança ou deixar uma capacidade por configurar. O esquema 2 não tem uma área livre para extensões. Indique em `metadata` o autor, a origem HTTPS, a licença no estilo SPDX, a maturidade `draft`/`experimental`/`verified`, o firmware testado e as limitações. Estes valores não podem definir correspondência, controladores, acesso ou comportamento em execução.

Chaves YAML duplicadas, aliases e chaves recursivas provocam erros. Só é permitido um documento YAML. As etiquetas YAML não podem construir objetos Java ou da aplicação e os perfis não podem conter predicados de expressão regular. O carregador aceita até 20 níveis de aninhamento, 20 000 eventos de análise, 512 entradas por mapa ou lista e 16 384 caracteres por cadeia. Mantenha os documentos simples e explícitos, mesmo que o editor YAML aceite sintaxe mais elaborada.

Cada revisão YAML tem um limite de 128 KiB. O catálogo importado de cada painel, separado da biblioteca do Home Assistant, admite 128 revisões no total, 16 por identificador de perfil e 4 MiB de YAML. Exporte e elimine as revisões locais obsoletas e inativas antes de guardar outras. As revisões ativas, pendentes e últimas funcionais conhecidas continuam protegidas. Estes limites impedem que a troca de perfis esgote o armazenamento do painel ou obrigue à análise de um catálogo ilimitado no arranque.

Os campos obrigatórios não podem ser nulos. Geralmente, o leitor atual trata o valor nulo como ausência num campo opcional. Omita valores desconhecidos para que a intenção fique clara. Cadeias, listas e mapas vazios, zeros e valores falsos são valores efetivos e podem diferir da omissão ou de uma predefinição documentada.

<a id="identity-and-versions"></a>

## Identidade e versões

Use um identificador de perfil estável e distinto, com 1 a 128 letras ASCII minúsculas ou algarismos, permitindo pontos e hífen apenas no interior. Não são permitidos pontos consecutivos. Prefira um prefixo de autor ou organização quando um nome de modelo genérico puder colidir, por exemplo `org.example.wallpanel-x1`. Não inclua um número de firmware no identificador se um perfil e as suas estratégias nomeadas puderem abranger a família de hardware.

A versão do conteúdo pertence ao autor e muda quando mudam os dados ou o comportamento do perfil. Se o perfil for partilhado, use versões semânticas:

- correção: esclarecimentos ou metadados sem alterar a correspondência nem o comportamento em execução;
- secundária: novas informações sobre capacidades, uma variante de firmware compatível ou uma recomendação mais segura;
- principal: alteração da identidade para correspondência, da seleção de controladores, das permissões necessárias ou outra alteração que requeira migração deliberada.

A versão do esquema pertence ao ha-paneld. Não a incremente para indicar a versão do seu próprio perfil.

<a id="annotated-schema-2-field-overview"></a>

## Campos do esquema 2 comentados

«Obrigatório» significa que a chave tem de estar presente com o tipo indicado. «Opcional, predefinição …» significa que a omissão (ou um valor nulo num campo opcional) produz esse valor. `metadata.maturity`, `field` e `op` de um predicado, e `desired_state` e `importance` de um pacote podem ser omitidos, mas não podem ser nulos. Uma chave desconhecida provoca um erro a qualquer nível. Todos os inteiros têm de caber num valor de 32 bits com sinal antes da verificação do intervalo específico do campo. Os números têm de continuar finitos quando convertidos para vírgula flutuante de 32 bits nos campos que usam esse tipo.

<a id="root-fields"></a>

### Campos de raiz

| Campo          | Presença                        | Tipo e validação                                                                                                                                                                                                                                                                                      |
| -------------- | ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `schema`       | Obrigatório                     | Inteiro com o valor exato `2`. O esquema 1 não é aceite.                                                                                                                                                                                                                                              |
| `id`           | Obrigatório                     | Cadeia de 1 a 128 caracteres. Letras ASCII minúsculas e algarismos, com `.` ou `-` só no interior. `..` é proibido.                                                                                                                                                                                   |
| `version`      | Obrigatório                     | Versão do conteúdo do perfil: exatamente três componentes separados por pontos, cada um `0` ou entre 1 e 9 algarismos sem zero inicial. Permite identificadores opcionais de pré-lançamento separados por pontos, formados por letras ASCII, algarismos e `-`. Sem sufixo de metadados de compilação. |
| `display_name` | Obrigatório                     | Cadeia não vazia de 1 a 100 caracteres.                                                                                                                                                                                                                                                               |
| `soc_class`    | Obrigatório                     | Cadeia não vazia de 1 a 100 caracteres.                                                                                                                                                                                                                                                               |
| `soc`          | Opcional, predefinição: ausente | Dados estruturados do SoC sustentados pelo perfil. Campos abaixo.                                                                                                                                                                                                                                     |
| `metadata`     | Obrigatório                     | Mapa. Campos abaixo.                                                                                                                                                                                                                                                                                  |
| `requires`     | Obrigatório                     | Mapa. Campos abaixo.                                                                                                                                                                                                                                                                                  |
| `match`        | Obrigatório                     | Mapa. Campos abaixo.                                                                                                                                                                                                                                                                                  |
| `platform`     | Obrigatório                     | Mapa. Campos abaixo.                                                                                                                                                                                                                                                                                  |
| `hardware`     | Obrigatório                     | Mapa. Campos abaixo.                                                                                                                                                                                                                                                                                  |
| `sensors`      | Opcional, predefinição: `{}`    | Mapa. Campos abaixo.                                                                                                                                                                                                                                                                                  |
| `identity`     | Opcional, predefinição: `{}`    | Mapa. Campos abaixo.                                                                                                                                                                                                                                                                                  |
| `input`        | Opcional, predefinição: `{}`    | Mapa. Campos abaixo.                                                                                                                                                                                                                                                                                  |
| `cpu`          | Opcional, predefinição: `{}`    | Mapa. Campos abaixo.                                                                                                                                                                                                                                                                                  |
| `display`      | Opcional, predefinição: `{}`    | Dados físicos do ecrã. Campos abaixo.                                                                                                                                                                                                                                                                 |
| `provisioning` | Obrigatório                     | Mapa de intenções de aprovisionamento. Campos abaixo.                                                                                                                                                                                                                                                 |

<a id="metadata-and-requires"></a>

### `metadata` e `requires`

| Campo                       | Presença                        | Tipo e validação                                                                                                                                                                                                                                                                                                                               |
| --------------------------- | ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `metadata.author`           | Obrigatório                     | Cadeia não vazia de 1 a 100 caracteres.                                                                                                                                                                                                                                                                                                        |
| `metadata.source`           | Opcional, predefinição: ausente | URL HTTPS absoluto até 500 caracteres, com anfitrião preenchido e sem componente de informações de utilizador.                                                                                                                                                                                                                                 |
| `metadata.links`            | Opcional, predefinição: `[]`    | Lista de até oito ligações externas apenas informativas. O ha-paneld nunca as consulta, pré-carrega ou usa para aprovisionamento. Os URL e rótulos têm de ser únicos. Nenhuma ligação pode repetir `metadata.source`.                                                                                                                          |
| `metadata.links[].label`    | Obrigatório por item            | Rótulo não vazio de 1 a 48 caracteres, sem caracteres de controlo ou de formatação Unicode. A interface de perfis também mostra o nome do anfitrião de destino num segmento de texto isolado.                                                                                                                                                  |
| `metadata.links[].url`      | Obrigatório por item            | URL HTTPS absoluto com as mesmas regras de 500 caracteres, anfitrião e ausência de informações de utilizador que `metadata.source`.                                                                                                                                                                                                            |
| `metadata.license`          | Obrigatório                     | Cadeia no estilo SPDX com um ou mais identificadores de 1 a 64 caracteres que correspondam a `[A-Za-z0-9][A-Za-z0-9.+-]*`, separados apenas por `AND` ou `OR`. Não são aceites parênteses, `WITH` nem texto livre.                                                                                                                             |
| `metadata.maturity`         | Opcional, predefinição: `draft` | `draft`, `experimental` ou `verified`.                                                                                                                                                                                                                                                                                                         |
| `metadata.tested_firmware`  | Opcional, predefinição: `[]`    | Lista de até 32 cadeias não vazias, cada uma com até 120 caracteres.                                                                                                                                                                                                                                                                           |
| `metadata.limitations`      | Opcional, predefinição: `[]`    | Lista de até 32 cadeias não vazias, cada uma com até 500 caracteres.                                                                                                                                                                                                                                                                           |
| `requires.min_core_version` | Opcional, predefinição: ausente | Versão de publicação com pontos, até 64 caracteres: 1 a 4 componentes numéricos de 1 a 6 algarismos cada e um sufixo opcional de pré-lançamento com componentes separados por pontos, formados por caracteres ASCII alfanuméricos ou `-`. O núcleo em execução tem de ser da mesma versão ou posterior, incluindo a ordem dos pré-lançamentos. |
| `requires.drivers`          | Obrigatório                     | Lista de identificadores de controladores do núcleo. Um identificador desconhecido provoca um erro. Um controlador necessário para uma capacidade preenchida tem de constar da lista. Um controlador que não seja usado de outra forma produz um aviso.                                                                                        |

### `soc`

O campo `soc_class` continua a ser a designação genérica obrigatória da família. O bloco estruturado opcional regista factos que o Android geralmente não consegue identificar com fiabilidade, como o uso de núcleos Cortex-A35 ou Cortex-A55 num painel anunciado com quatro núcleos. O painel de controlo do dispositivo e a página <span lang="en">**Profile**</span> da versão publicada 1.0 podem mostrar estes valores. O relatório público conciso em `/diag` omite-os. Adicione apenas factos sustentados por uma fonte pública ou por evidência de hardware. Omita os campos desconhecidos.

| Campo                          | Presença                               | Tipo e validação                                                                                                                                                    |
| ------------------------------ | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `soc.model`                    | Obrigatório quando `soc` está presente | Nome de modelo não vazio, de 1 a 100 caracteres, sem controlos C0 ou DEL.                                                                                           |
| `soc.introduced_year`          | Opcional, predefinição: ausente        | Inteiro de 1970 a 2100. Use o ano de apresentação pública do SoC, independentemente do ano de lançamento do painel.                                                 |
| `soc.cpu_cores`                | Opcional, predefinição: `[]`           | Até oito grupos de arquitetura e 256 núcleos no total. Uma lista vazia significa que o modelo é conhecido, mas falta evidência suficiente sobre a topologia da CPU. |
| `soc.cpu_cores[].architecture` | Obrigatório por item                   | Arquitetura de núcleo não vazia, de 1 a 64 caracteres, sem caracteres de controlo. As arquiteturas têm de ser únicas, sem distinguir maiúsculas de minúsculas.      |
| `soc.cpu_cores[].count`        | Obrigatório por item                   | Inteiro de 1 a 128.                                                                                                                                                 |

### `match`

Em `match.any`, os grupos são combinados por OU. A lista `all` de um grupo combina predicados por E. A lista `values` de um predicado combina valores por OU. As comparações distinguem maiúsculas de minúsculas e usam dados da compilação que o ha-paneld já converteu para minúsculas.

| Campo                      | Presença                         | Tipo e validação                                                                                                                                                                                                                                                             |
| -------------------------- | -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `match.priority`           | Obrigatório                      | Inteiro de 0 a 1000. Desempata perfis depois da prioridade do grupo correspondente.                                                                                                                                                                                          |
| `match.fallback`           | Obrigatório                      | Booleano. `true` só é válido para o perfil incluído com identificador `generic`. Perfis importados ou comunitários não podem ser alternativas.                                                                                                                               |
| `match.any`                | Obrigatório                      | Lista de até 64 objetos de grupo. Um perfil que não seja uma alternativa exige pelo menos um grupo. O Generic incluído pode usar uma lista vazia.                                                                                                                            |
| `match.any[].priority`     | Obrigatório                      | Inteiro de 0 a 1000. Especificidade do ramo usada antes da prioridade do perfil.                                                                                                                                                                                             |
| `match.any[].all`          | Obrigatório                      | Lista de 1 a 8 objetos de predicado.                                                                                                                                                                                                                                         |
| `match.any[].all[].field`  | Opcional, predefinição: `model`  | `model`, `device`, `product_version` ou `build_display`. A aplicação do painel 1.1 também aceita: `lineage_device`, `system_device`, `smatek_show_navigationbar`, `oem_product_brand`, `px30_evb_variant`, `oem_product_name`, `build_type`, `hardware`, `board`, `product`. |
| `match.any[].all[].op`     | Opcional, predefinição: `equals` | `equals`, `starts_with` ou `contains`. A aplicação do painel 1.1 também aceita: `not_equals`. Na versão 1.1, um grupo precisa de pelo menos um predicado que não use `not_equals`.                                                                                           |
| `match.any[].all[].values` | Obrigatório                      | Lista de 1 a 32 cadeias não vazias em minúsculas, cada uma com até 100 caracteres, sem caracteres de controlo C0 ou DEL.                                                                                                                                                     |

<a id="platform-and-hardware"></a>

### `platform` e `hardware`

| Campo                                    | Presença                           | Tipo e validação                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| ---------------------------------------- | ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `platform.su_form`                       | Obrigatório                        | `none`, `android` ou `toolbox`.                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `platform.app_can_su`                    | Obrigatório                        | Booleano. Tem de ser `false` quando `su_form` é `none`. As formas `android` ou `toolbox` podem ser declaradas com `false` se a aplicação estiver bloqueada pela caixa de isolamento.                                                                                                                                                                                                                                                                                                          |
| `platform.has_recents`                   | Opcional, predefinição: `true`     | Booleano.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `platform.has_native_navbar`             | Opcional, predefinição: ausente    | Omita para sondar a visibilidade da barra de navegação no firmware. Um `true` ou `false` explícito substitui a sondagem.                                                                                                                                                                                                                                                                                                                                                                      |
| `platform.launcher.vendor_home_packages` | Opcional, predefinição: vazio      | Lista de até 8 nomes de pacote Android, sem duplicados. Aplicações do fabricante registadas como ecrã inicial do Android, mas que não são listas de aplicações, como uma aplicação de controlo do fabricante. O botão Launcher da barra de navegação ignora-as e, se não houver outro candidato, abre Panel launcher, que as continua a listar como aplicações.                                                                                                                               |
| `hardware.led`                           | Obrigatório                        | Mapa com os campos LED abaixo.                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `hardware.led.mechanism`                 | Obrigatório                        | `none`, `autodetect`, `rk3576-ioctl`, `rk3576-ioctl-daemon` ou `sysfs-daemon`. Mecanismos exclusivos do daemon são rejeitados quando `platform.app_can_su` é `true`.                                                                                                                                                                                                                                                                                                                          |
| `hardware.led.transfer`                  | Opcional, predefinição: `identity` | Seleciona uma curva de transferência compilada. Por exemplo, `identity`, `rk3576-four-bit`, `perceptual`, `gamma` e `points` medidos. Consulte o esquema disponibilizado para os parâmetros.                                                                                                                                                                                                                                                                                                  |
| `hardware.screen_off`                    | Obrigatório                        | Seleciona um controlador compilado para desligar o ecrã, como `brightness-zero`, `su-blpower`, `daemon-blpower`, `keyevent`, `screen-timeout`, `device-admin` ou `vendor-rpc`. As permissões e o despertar local dependem da via escolhida. Consulte o esquema disponibilizado e confirme o mecanismo no hardware.                                                                                                                                                                            |
| `hardware.has_button_backlight`          | Opcional, predefinição: `false`    | Booleano. Quando verdadeiro, seleciona a capacidade delimitada de retroiluminação dos botões suportada pelo auxiliar.                                                                                                                                                                                                                                                                                                                                                                         |
| `hardware.local_wake`                    | Opcional, predefinição: ausente    | Lista de valores únicos de entre `touch`, `proximity` e `button`: as formas de despertar um painel com o ecrã totalmente apagado no próprio local. `touch` significa que qualquer toque o desperta. `proximity` significa que um gesto o desperta depois de calibrar a proximidade. `button` significa que um botão físico o desperta. Omita se não souber. Uma lista vazia declara que só o Home Assistant o desperta. Como o Home Assistant pode sempre despertá-lo, nunca consta da lista. |
| `hardware.zigbee_gateway_dir`            | Opcional, predefinição: ausente    | Caminho exato autorizado `/vendor/bin/siliconlabs_host`. Nenhum outro caminho é aceite.                                                                                                                                                                                                                                                                                                                                                                                                       |
| `hardware.relay_base`                    | Opcional, predefinição: ausente    | Um caminho exato autorizado: `/sys/class/relay`, `/sys/class/st_relay` ou `/sys/class/strelay`. A aplicação do painel 1.1 também aceita: `/sys/devices/platform/leds`.                                                                                                                                                                                                                                                                                                                        |
| `hardware.relay_base_fallbacks`          | Opcional, predefinição: `[]`       | Lista de até três caminhos da mesma lista de relés autorizada. Têm de ser únicos e não podem repetir `relay_base`.                                                                                                                                                                                                                                                                                                                                                                            |
| `hardware.button_led_gpio_base`          | Opcional, predefinição: ausente    | Inteiro de 0 a 4092, o primeiro GPIO de um bloco de quatro.                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `hardware.camera`                        | Opcional, predefinição: ausente    | Booleano com três estados. Omitir permite a enumeração do Android. `true` declara uma candidata mesmo que a enumeração falhe. `false` suprime a câmara. A captura exige sempre um indicador associado no ecrã. Com o ecrã desligado, exige ainda indicação por LED em funcionamento. Sem indicação independente do ecrã, a captura para quando o ecrã se desliga.                                                                                                                             |
| `hardware.microphone`                    | Opcional, predefinição: ausente    | `true` declara um microfone comprovado. `false` suprime-o. Omitir recorre à enumeração de microfones incorporados do Android, seguida de uma verificação de captura antes de escutar. É independente da presença da câmara.                                                                                                                                                                                                                                                                   |
| `hardware.camera_lens_offset_px`         | Opcional                           | Inteiro. Píxeis de ecrã entre o topo da área ativa do ecrã e o centro da objetiva da câmara. O indicador de câmara em uso é desenhado como um arco centrado na objetiva, e este valor posiciona-o. É uma medida da moldura que varia de placa para placa. Omita se não a tiver medido, para usar a posição predefinida.                                                                                                                                                                       |
| `hardware.touch_click_gain`              | Opcional, predefinição: `0.2`      | Número de 0,05 a 1,0. Ajusta o volume do clique de confirmação dos toques numa placa em que o som seja demasiado alto ou baixo com a predefinição do sistema.                                                                                                                                                                                                                                                                                                                                 |

<a id="sensors-and-identity"></a>

### `sensors` e `identity`

| Campo                           | Presença                               | Tipo e validação                                                                                                                                                   |
| ------------------------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `sensors.proximity_technology`  | Opcional, predefinição: ausente        | Cadeia não vazia de 1 a 100 caracteres, sem controlos C0 ou DEL. Quando presente, declara o uso do sensor de proximidade Android.                                  |
| `sensors.proximity_gpio`        | Opcional, predefinição: ausente        | Inteiro de 0 a 4095 para a via binária GPIO suportada por root.                                                                                                    |
| `sensors.light_technology`      | Opcional, predefinição: ausente        | Cadeia não vazia de 1 a 100 caracteres, sem controlos C0 ou DEL. Quando presente, declara o uso do sensor de luz ambiente Android.                                 |
| `sensors.vi530x`                | Opcional, predefinição: `false`        | Booleano. Expõe uma fonte de distância por tempo de voo VI530x iniciada pelo auxiliar via ioctl e consultada depois periodicamente. Requer o auxiliar autenticado. |
| `sensors.cht8305`               | Opcional, predefinição: `false`        | Booleano. Ativa uma entrada de climatização da divisão com compatibilidade exata CHT8305 suportada pelo núcleo, através do auxiliar autenticado.                   |
| `sensors.room_temp_offset_c`    | Opcional, predefinição: `0.0`          | Número finito de -30 a 30 °C.                                                                                                                                      |
| `identity.manufacturer`         | Opcional, predefinição: ausente        | Cadeia não vazia de 1 a 100 caracteres, sem controlos C0 ou DEL. Na ausência, o valor é inferido em execução.                                                      |
| `identity.model`                | Opcional, predefinição: ausente        | Cadeia não vazia de 1 a 100 caracteres, sem controlos C0 ou DEL. Na ausência, o valor é inferido em execução.                                                      |
| `identity.model_label_strategy` | Opcional, predefinição: `display-name` | `display-name` ou `nspanel-product-version`.                                                                                                                       |

Uma revisão de esquema 2 guardada pode conter `proximity_near_below`, `proximity_near_raw`, `proximity_far_raw` ou `proximity_graded_strategy`. O carregador aceita estas chaves retiradas só para preservar a compatibilidade. Ignora-as ao carregar e omite-as ao serializar um documento de perfil. Exportar uma revisão imutável previamente guardada conserva os bytes originais. O campo separado `sensors.proximity_calibration` pode fornecer predefinições de calibração medidas para fontes elegíveis em funcionamento. O sistema verifica a fonte antes de comunicar valores normalizados e pode usar a calibração guardada na configuração guiada.

<a id="input-cpu-and-display"></a>

### `input`, `cpu` e `display`

| Campo                               | Presença                                              | Tipo e validação                                                                                                                                                                                                                |
| ----------------------------------- | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `input.evdev_buttons`               | Opcional, predefinição: `[]`                          | Lista de até 32 objetos de mapeamento evdev. Rejeita pares `(sw, code)` duplicados mesmo com nós diferentes. Os mapeamentos com valores de `device_name` diferentes podem partilhar um par.                                     |
| `input.evdev_buttons[].node`        | Obrigatório, exceto se `device_name` estiver definido | Cadeia que corresponde a `/dev/input/eventN`, em que `N` tem de ser de 1 a 3 algarismos decimais. Nenhum outro caminho de dispositivo é aceite.                                                                                 |
| `input.evdev_buttons[].device_name` | Obrigatório, exceto se `node` estiver definido        | Nome exato do dispositivo de entrada do Android, com um máximo de 128 caracteres. As teclas chegam através do `AccessibilityService` do Android, sem o auxiliar. Não pode ser combinado com `node`, `grab: true` ou `sw: true`. |
| `input.evdev_buttons[].code`        | Obrigatório por item                                  | Código inteiro de entrada ou interruptor Linux de 1 a 767.                                                                                                                                                                      |
| `input.evdev_buttons[].grab`        | Obrigatório por item                                  | Booleano. Verdadeiro pede `EVIOCGRAB` exclusivo.                                                                                                                                                                                |
| `input.evdev_buttons[].event_type`  | Obrigatório por item                                  | Cadeia de até 64 caracteres que corresponde a `KEYCODE_[A-Z0-9_]+`.                                                                                                                                                             |
| `input.evdev_buttons[].sw`          | Opcional, predefinição: `false`                       | Booleano. Falso seleciona `EV_KEY`. Verdadeiro seleciona `EV_SW`.                                                                                                                                                               |
| `input.evdev_buttons[].release`     | Opcional, predefinição: `false`                       | Booleano. Verdadeiro também comunica quando a tecla é libertada, com o valor de `event_type` seguido de `_RELEASED`.                                                                                                            |
| `cpu.governors`                     | Opcional, predefinição: ausente                       | Mapa cujas únicas chaves permitidas são `Performance`, `Efficiency` e `Auto`. Cada valor é um nome de regulador de 1 a 32 caracteres que corresponde a `[a-z][a-z0-9_-]*`.                                                      |
| `display.physical_ppi`              | Opcional, predefinição: ausente                       | Inteiro de 50 a 1000.                                                                                                                                                                                                           |

### `provisioning`

| Campo                                         | Presença                                                           | Tipo e validação                                                                                                                                                                                             |
| --------------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `provisioning.access.shizuku`                 | Campo de compatibilidade retirado                                  | Valores antigos são aceites e ignorados. Não fornecem acesso em execução.                                                                                                                                    |
| `provisioning.software`                       | Opcional, predefinição: `{}`                                       | Mapa de política de software definido no núcleo.                                                                                                                                                             |
| `provisioning.software.webview.artifact`      | Opcional, predefinição: ausente                                    | Identificador do núcleo da tabela abaixo. O perfil não pode fornecer o URL, a versão ou o hash do signatário.                                                                                                |
| `provisioning.software.companion.max_version` | Obrigatório quando `provisioning.software.companion` está presente | Versão de publicação com pontos, com a mesma sintaxe e limite de 64 caracteres que `requires.min_core_version`.                                                                                              |
| `provisioning.display.density`                | Opcional, predefinição: ausente                                    | Inteiro de 80 a 640 dpi ou a estratégia nomeada `nspanel-variant`.                                                                                                                                           |
| `provisioning.display.font_scale`             | Opcional, predefinição: ausente                                    | Número finito de 0,5 a 1,5.                                                                                                                                                                                  |
| `provisioning.packages`                       | Opcional, predefinição: `[]`                                       | Lista de 0 a 128 objetos de estado pretendido de pacotes.                                                                                                                                                    |
| `provisioning.packages[].package`             | Obrigatório por item                                               | Nome de pacote Android único que corresponde a `[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z0-9_]+)+`.                                                                                                                    |
| `provisioning.packages[].desired_state`       | Opcional, predefinição: `disabled`                                 | `disabled`. Descreve o estado pretendido e não consente a execução.                                                                                                                                          |
| `provisioning.packages[].importance`          | Opcional, predefinição: `optional`                                 | `recommended` ou `optional`. A importância só afeta a apresentação. Nunca implica aplicação por predefinição.                                                                                                |
| `provisioning.packages[].tags`                | Opcional, predefinição: `[]`                                       | Lista de até oito etiquetas. Cada uma tem 1 a 24 caracteres, começa com uma letra ASCII minúscula e só pode conter outras minúsculas, algarismos ou `-`.                                                     |
| `provisioning.packages[].note`                | Opcional, predefinição: cadeia vazia                               | Cadeia de até 500 caracteres. As notas são explicações complementares, sem constituírem procedimentos.                                                                                                       |
| `provisioning.recipes`                        | Opcional, predefinição: `[]`                                       | Lista de até 32 seleções de receitas do núcleo.                                                                                                                                                              |
| `provisioning.recipes[].id`                   | Obrigatório por item                                               | Identificador registado único. O esquema 2 reconhece `nspanel-pro.watchdog-e2big-repair` e `tpa10.vendor-stack-minimize`. As entradas não podem conter argumentos, comandos, URL ou definições de processos. |

Os identificadores WebView abaixo correspondem às seguintes compilações e metadados de compatibilidade definidos pelo núcleo:

| Identificador do artefacto | Compilação do núcleo                                                                                    |
| -------------------------- | ------------------------------------------------------------------------------------------------------- |
| `lineageos-138-arm`        | LineageOS System WebView `138.0.7204.63`. ABI ARM `armeabi-v7a` e `arm64-v8a`. Android 8–9.             |
| `lineageos-150-arm`        | LineageOS System WebView `150.0.7871.63`. ABI ARM `armeabi-v7a`. Android 10 ou posterior.               |
| `lineageos-150-arm64`      | LineageOS System WebView `150.0.7871.63`. ABI ARM `armeabi-v7a` e `arm64-v8a`. Android 10 ou posterior. |
| `lineageos-156-arm`        | LineageOS System WebView `156.0.8078.47`. ABI ARM `armeabi-v7a`. Android 10 ou posterior.               |

O campo de artefacto WebView seleciona uma compilação cujo URL de transferência, soma de verificação, pacote, versão e signatário estão compilados no núcleo. Uma atualização da aplicação iniciada no Home Assistant também pode instalar um WebView compatível. Se a atualização ficar por concluir, use a reparação associada para tentar de novo. Importar ou ativar um perfil não inicia uma atualização. Consulte [Atualizar o WebView](/pt-pt/hardware/guides/update-the-webview/).

<a id="conditional-driver-requirements"></a>

### Requisitos condicionais de controladores

Cada controlador selecionado por campos preenchidos tem de constar em `requires.drivers`. O catálogo disponibilizado indica os requisitos de acesso de cada controlador. Várias vias do Android e de serviços do fabricante funcionam sem root.

| Condição do perfil                                                           | Controlador necessário      |
| ---------------------------------------------------------------------------- | --------------------------- |
| `platform.su_form: android` e `platform.app_can_su: true`                    | `access.android-su`         |
| `platform.su_form: toolbox` e `platform.app_can_su: true`                    | `access.toolbox-su`         |
| `hardware.led.mechanism: autodetect`                                         | `led.autodetect`            |
| `hardware.led.mechanism: rk3576-ioctl`                                       | `led.rk3576-ioctl`          |
| `hardware.led.mechanism: rk3576-ioctl-daemon`                                | `led.rk3576-ioctl-daemon`   |
| `hardware.led.mechanism: sysfs-daemon`                                       | `led.sysfs-daemon`          |
| `hardware.screen_off: brightness-zero`                                       | `screen.brightness-zero`    |
| `hardware.screen_off: su-blpower`                                            | `screen.su-blpower`         |
| `hardware.screen_off: daemon-blpower`                                        | `screen.daemon-blpower`     |
| `hardware.screen_off: keyevent`                                              | `screen.keyevent`           |
| `hardware.screen_off: screen-timeout`                                        | `screen.screen-timeout`     |
| `hardware.screen_off: device-admin`                                          | `screen.device-admin`       |
| `hardware.screen_off: vendor-rpc`                                            | `screen.vendor-rpc`         |
| `hardware.screen_off: accessibility-lock` (1.1)                              | `screen.accessibility-lock` |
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

<a id="syntax-and-storage-quotas"></a>

### Limites de sintaxe e armazenamento

| Âmbito                                         | Limite                                                                   |
| ---------------------------------------------- | ------------------------------------------------------------------------ |
| Uma revisão YAML em bruto                      | 128 KiB em bytes UTF-8.                                                  |
| Número de documentos YAML                      | Exatamente um. Uma entrada vazia é inválida.                             |
| Aliases YAML                                   | Zero.                                                                    |
| Aninhamento                                    | No máximo 20 níveis de coleções.                                         |
| Trabalho do analisador                         | No máximo 20 000 eventos de análise.                                     |
| Um mapa ou uma lista                           | No máximo 512 entradas antes dos limites mais restritos dos campos.      |
| Uma cadeia                                     | No máximo 16 384 caracteres antes dos limites mais restritos dos campos. |
| Catálogo importado no painel                   | No máximo 128 revisões.                                                  |
| Um identificador de perfil importado no painel | No máximo 16 revisões.                                                   |
| Armazenamento de YAML importado num painel     | No máximo 4 MiB no total.                                                |

<a id="requirements"></a>

## Requisitos

O perfil declara o comportamento mínimo do núcleo e os controladores compilados de que precisa. Por segurança, a validação falha quando falta um requisito. Um requisito indisponível significa que a compilação do ha-paneld desconhece o mecanismo pedido. Uma sondagem em funcionamento falhada significa que o núcleo conhece o mecanismo, mas este não estava acessível no painel.

Não alargue os requisitos por antecipação. Exigir um controlador privilegiado que não é usado torna o perfil mais difícil de executar e rever sem acrescentar capacidade.

<a id="match-rules"></a>

## Regras de correspondência

As regras usam só os dados imutáveis `match.any[].all[].field` expostos pelo ha-paneld. A lista `match.any` combina por OU. Os predicados da lista `all` de um grupo combinam por E. Os predicados aceitam `equals`, `not_equals` (1.1), `starts_with` e `contains` sobre valores esperados em minúsculas, sem expressões regulares.

Cada grupo tem uma `priority` de ramo de 0 a 1000. Vence o perfil incluído com a maior prioridade de grupo correspondente. A `match.priority` do perfil desempata e, num empate exato, o sistema recorre a Generic. Use prioridades de grupo mais altas para identidades exatas de produto e mais baixas para alternativas abrangentes de compatibilidade. Uma regra que só corresponda a `px30`, `rk3326`, `rk3566`, `rk3576` ou a outro nome de referência reutilizado não comprova os controlos específicos de hardware.

A correspondência escolhe um perfil candidato. Não comprova uma capacidade. Os controladores continuam a verificar a disponibilidade em funcionamento e, quando a evidência contraria a declaração, prevalece o resultado conservador.

<a id="named-model-strategies"></a>

## Estratégias nomeadas de modelo

O esquema não tem uma linguagem de expressões genérica nem uma secção de alterações condicionais arbitrárias. As estratégias nomeadas são deliberadamente limitadas e definidas no núcleo:

- `identity.model_label_strategy: nspanel-product-version` descodifica a variante do NSPanel e a designação do firmware;
- `provisioning.display.density: nspanel-variant` escolhe a densidade documentada de 86P ou 120P;
- a predefinição `display-name` e os valores inteiros fixos evitam essas transformações.

`hardware.relay_base_fallbacks` contém dados delimitados para mudanças de nome conhecidas e suportadas da classe de relés. Não é uma expressão nem pesquisa caminhos arbitrários.

As estratégias são transformações compiladas e delimitadas com nome no esquema, sem scripts provenientes do perfil. Não podem invocar operações de entrada e saída nem controladores. O esquema disponibilizado descreve as estratégias suportadas e os respetivos dados de entrada.

Crie perfis separados quando nenhuma estratégia abranger a diferença ou quando os produtos precisarem de outros controladores compilados, níveis de acesso, condições de recuperação ou evidência mantida de forma independente.

<a id="capabilities-and-compiled-drivers"></a>

## Capacidades e controladores compilados

Uma declaração de capacidade contém factos de hardware e, quando necessário, o identificador de um controlador com parâmetros tipados. Os identificadores designam implementações compiladas no ha-paneld. O controlador é responsável por validar caminhos, intervalos, códigos de eventos, nomes de pacotes e outros dados sensíveis à segurança. Os caminhos privilegiados são selecionados de listas autorizadas pelo núcleo. Os metadados mantidos em `provisioning.software.webview.artifact` designam um URL, uma versão, a soma de verificação do artefacto e o hash do signatário, todos compilados e auditados com o núcleo. Um perfil não pode redefinir essa raiz de confiança. Uma atualização iniciada pelo proprietário verifica o fornecedor instalado e a sua compatibilidade antes de usar o artefacto. O perfil não pode indicar outra transferência nem raiz de confiança.

Os perfis não podem fornecer:

- comandos de shell ou sequências de argumentos;
- nomes de comandos do daemon auxiliar;
- operações arbitrárias de leitura ou escrita no sistema de ficheiros;
- bibliotecas nativas, números ioctl ou sequências de bytes para ioctl;
- URL de APKs, hashes de signatários ou novos artefactos de atualização;
- expressões executáveis com acesso à rede, ao sistema de ficheiros, aos processos, à reflexão ou ao relógio;
- credenciais, tokens do Home Assistant ou configuração MQTT.

Uma capacidade declarada continua candidata até o controlador a confirmar. A interface e os diagnósticos devem distinguir **declarada**, **disponível**, **indisponível** e **sem acesso**. O YAML não constitui prova.

<a id="compatibility-behaviour"></a>

## Comportamento de compatibilidade

O ha-paneld trata falhas de compatibilidade como problemas de um perfil inativo, sem as tornar falhas de arranque do painel:

- O esquema `2` é o único formato aceite. As revisões de esquema 1 guardadas ainda podem ser listadas, exportadas e eliminadas, mas não ativadas. Uma revisão selecionada incompatível recorre a uma última revisão funcional conhecida de esquema 2, a um perfil incluído correspondente ou ao `generic.yaml` incluído.
- Um controlador ou uma transformação obrigatória desconhecida impede a ativação.
- As revisões locais instaladas voltam a ser validadas após uma atualização da aplicação.
- O YAML original e o respetivo hash de conteúdo continuam identificáveis após a validação e normalização.
- Uma falha de ativação repõe a última revisão funcional conhecida.
- Se nenhum perfil específico do painel funcionar, o ha-paneld inicia com o comportamento conservador do `generic.yaml` incluído. Se esse recurso estiver em falta ou corrompido, um contrato de emergência sem capacidades mantém disponível a interface local de gestão sem presumir as características do hardware.

Os hashes de conteúdo e as assinaturas publicadas separadamente respondem a perguntas distintas. Na transação de ativação nativa do painel, o hash identifica o YAML exato que foi guardado e selecionado. Uma assinatura externa pode ajudar a identificar quem o publicou, mas o carregador de perfis não a interpreta como autorização. Nenhum deles concede root nem permite ignorar a validação e a confirmação.

<a id="matching-precedence"></a>

## Precedência na correspondência

A política de resolução impede que ficheiros comunitários se tornem ativos por implicação em produtos conhecidos:

1. seleção explícita e válida por um administrador, fixada a uma revisão exata incluída ou local;
2. correspondência automática exata com perfis incluídos;
3. alternativas automáticas de compatibilidade entre perfis incluídos;
4. Generic.

As regras de perfis locais ou comunitários só são avaliadas para pré-visualização e comparação. Nunca entram na seleção automática, pelo que importar ou guardar um ficheiro não substitui a deteção integrada. A ativação exige sempre que a revisão seja selecionada e fixada explicitamente.

<a id="compatibility-checklist-for-authors"></a>

## Lista de verificação de compatibilidade para autores

Antes de partilhar uma nova revisão, confirme que:

- o esquema `2` e todos os campos passam a validação na versão mais antiga de núcleo indicada pelo ficheiro;
- todos os controladores necessários estão presentes nessa versão;
- os casos de teste de impressão digital exata cobrem cada modelo e família de firmware anunciados;
- um caso de quase correspondência não aceita outro produto com o mesmo SoC;
- cada limite de estratégia nomeada foi testado imediatamente abaixo, no ponto da transição e imediatamente acima, quando aplicável;
- cada grupo de correspondência exata tem maior prioridade de ramo do que a sua alternativa abrangente, com casos de teste de colisão entre perfis;
- o perfil funciona com hardware opcional indisponível ou falta de acesso sem bloquear o arranque;
- a revisão anteriormente ativa continua a ser um destino de reversão utilizável.
