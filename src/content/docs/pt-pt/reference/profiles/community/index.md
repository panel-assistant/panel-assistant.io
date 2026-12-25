---
title: Perfis de painel da comunidade
description: Importe um perfil da comunidade, sobretudo para painéis sem perfil incluído na aplicação, ou ative uma câmara que o perfil não declare.
sidebar:
  label: Visão geral
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Procure o seu painel no [catálogo](#catalogue), transfira o respetivo ficheiro YAML e siga os passos para a sua versão. Se o painel não constar da lista, pode [criar um perfil](/pt-pt/reference/profiles/).

A aplicação do painel nunca seleciona estes perfis automaticamente. Um perfil pode descrever um painel modificado ou uma única instalação comunicada. A presença de um painel no catálogo não significa que a aplicação do painel, ha-paneld, funcione nesse painel tal como é vendido.

<a id="trying-a-community-profile-safely"></a>

## Experimentar um perfil da comunidade em segurança

Faça isto apenas enquanto alguém puder ver o painel e tocar-lhe. Siga a [lista de verificação para testar perfis](/pt-pt/reference/profiles/testing/).

Leia o YAML antes de o importar. O firmware, as alterações e todas as regras de um [grupo de correspondência](/pt-pt/reference/profiles/format/#match) completo têm de corresponder ao seu painel.

Para consultar os valores do painel, abra `http://<panel-ip>:8888/diag`. No fim de `Device` aparece o modelo, seguido do dispositivo entre parênteses retos. `Firmware` corresponde a `build_display` e `ha-paneld` é a versão da aplicação. Para consultar um valor com o nome `ro.…` no catálogo, execute `adb shell getprop` seguido desse nome.

<a id="released-panel-app-10"></a>

### Aplicação do painel 1.0 (versão publicada)

1. No Home Assistant, abra a página do dispositivo do painel, selecione **Aceder** e abra **Perfil**. Em alternativa, abra `http://<panel-ip>:8888/profiles` (porta predefinida).
2. Exporte a revisão ativa e [faça uma cópia de segurança completa do painel](/pt-pt/manage/updates-and-recovery/#make-a-backup).
3. Selecione **Importar** e depois **Validar YAML**. Pare se a correspondência da identidade estiver incompleta, se faltar um controlador necessário ou se for indicado um mapeamento de entrada inseguro.
4. Selecione **Guardar revisão**.
5. Selecione **Ativar**. A aplicação do painel reinicia.
6. Confirme a revisão ativa e teste os controlos e as entidades do Home Assistant. Uma ativação bem-sucedida não prova que todos funcionam.
7. Teste **Reverter** antes de deixar o painel sem supervisão. Se a aplicação não arrancar corretamente, pode voltar automaticamente ao último perfil que funcionou.

**Usar perfil automático** repõe o perfil incluído na aplicação para o painel ou o perfil Generic se nenhum corresponder.

<a id="panel-assistant-11-with-the-11-panel-app"></a>

### Panel Assistant 1.1 com a versão 1.1 da aplicação do painel

1. [Faça uma cópia de segurança completa do painel](/pt-pt/manage/updates-and-recovery/#make-a-backup).

   No Home Assistant, abra **Todos os painéis** → **Perfis** e depois o perfil ativo. Copie todo o texto do perfil e guarde-o junto do novo YAML.

2. Selecione **Novo perfil** e substitua o texto do editor pelo novo YAML.
3. Escolha o painel em **Verificar em** e selecione **Verificar**. Pare se faltar um controlador necessário ou se for indicado um mapeamento de entrada inseguro.

   **Verificar** não avisa se o perfil se destinar a outro hardware. Compare pessoalmente as regras de correspondência.

4. Selecione **Guardar perfil**. Se optar por editar um perfil partilhado, pode atualizar todos os painéis aos quais esse perfil está atribuído.
5. Use o botão **Experimentar em** que mostra o nome do seu painel. A aplicação do painel reinicia.
6. Confirme a revisão em execução e teste os controlos e as entidades do Home Assistant. Uma ativação bem-sucedida não prova que todos funcionam.
7. Teste o regresso ao perfil anterior antes de deixar o painel sem supervisão. Em **Os seus painéis**, escolha **Automático** ou o perfil anterior do painel.

Em qualquer das versões, se o ecrã ficar escuro ou deixar de responder, siga [estes passos de recuperação](/pt-pt/reference/profiles/testing/#the-panel-is-dark-or-unresponsive).

<a id="enabling-the-camera-on-a-panel-whose-profile-does-not-declare-one"></a>

## Ativar a câmara num painel cujo perfil não a declare

Na maioria dos painéis com câmara funcional, não é preciso alterar o perfil. Se a câmara não estiver disponível, abra a página do dispositivo do painel no Home Assistant, selecione **Aceder** e depois **Configurar**. O cartão Câmara indica um dos seguintes motivos:

- **O perfil suprime a câmara.** `hardware.camera: false` identifica um dispositivo que não pode ser usado como câmara da divisão, como uma entrada de captura HDMI. Remova a linha ou defina-a como `true` para disponibilizar a câmara.
- **O Android não encontrou nenhuma câmara.** Se o painel tiver uma, defina `hardware.camera: true` no respetivo perfil.
- **O Android ainda não respondeu.** Aguarde alguns segundos e recarregue **Configurar**.

Para alterar o perfil, crie uma cópia, edite-a e use-a no painel seguindo os [passos para a versão 1.1](/pt-pt/reference/profiles/#panel-assistant-11) ou os [passos para a versão 1.0](/pt-pt/reference/profiles/#panel-app-10). A [referência do formato](/pt-pt/reference/profiles/format/#platform-and-hardware) explica `hardware.camera`.

Se declarar uma câmara que o painel não tem, a tentativa de a abrir falha com o erro `no_camera_id`. Com o ecrã desligado, a câmara só funciona se o painel tiver um indicador LED funcional.

A câmara fica desligada até a ativar. Se a ligar através da respetiva entidade do Home Assistant, é pedida aprovação no ecrã do painel.

<a id="catalogue"></a>

## Catálogo

Todos estes perfis são rascunhos. Os ficheiros sem ligação própria encontram-se em [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial) e exigem o Panel Assistant 1.1 com a versão 1.1 da aplicação do painel.

O desbloqueio, a instalação de firmware e a manutenção de ROM estão fora do âmbito deste guia.

<a id="amazon-echo-show-5--8-and-echo-spot"></a>

### Amazon Echo Show 5 / 8 e Echo Spot

Para unidades MT8163 com LineageOS 18.1 instalado pelo proprietário. O Fire OS de origem não é suportado. Procure o nome de código do seu painel na [tabela de modelos](/pt-pt/hardware/panels/amazon/echo-show-5-gen2/#models) e leia as [notas de evidência](/pt-pt/reference/profiles/community/echo-show-5-gen2/).

- [`community-cronos-lineageos18.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml): `cronos`.
- `community-amazon-echo-show-lineageos18.yaml`: `checkers`, `cronos` e `crown`.
- `community-amazon-echo-spot-lineageos18.yaml`: Echo Spot `rook`.

O rascunho `cronos` indicado na ligação exige a versão 1.1 da aplicação do painel. Na versão 1.0, use a [versão 1.0 do rascunho `cronos`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-cronos-lineageos18.yaml), que desliga o ecrã com `brightness-zero`.

A versão 1.0 não verifica se o sistema é LineageOS e pressupõe que as aplicações têm acesso root. Só corresponde ao nome de modelo Android exato `AMZN Echo Show 5 (2nd Generation)`.

No Panel Assistant 1.1, os três rascunhos:

- exigem `ro.product.system.device` e uma identidade de compilação do LineageOS;
- funcionam sem root através do `AccessibilityService` do Android, sem `su` na aplicação;
- desligam o ecrã com `brightness-zero` por predefinição;
- pressupõem que o `rook` não tem sensor de proximidade. O seu `OPT3001` deteta apenas a luz ambiente;
- mantêm o interruptor da tampa de privacidade da câmara dos Show 5/8 em modo só de leitura.

O rascunho `cronos` indicado na ligação também define `dashboard_zoom: 85`.

<a id="aqara-magicpad-s1-and-s1-pro"></a>

### Aqara MagicPad S1 e S1 Pro

Para unidades preparadas pelo proprietário. As unidades de origem não têm nenhuma definição de ADB acessível ao proprietário. A preparação exige FEL (S1) ou MediaTek BROM/fastboot (S1 Pro).

|                       | MagicPad S1                             | MagicPad S1 Pro                                    |
| --------------------- | --------------------------------------- | -------------------------------------------------- |
| Ficheiro              | `community-aqara-magicpad-s1.yaml`      | `community-aqara-magicpad-s1-pro.yaml`             |
| Modelo                | `lumi.controller.a4acn1`                | `lumi.controller.acn002` / `AIP10A`                |
| Processador           | Allwinner R311                          | MediaTek MT8788                                    |
| Android               | 8.1                                     | 9                                                  |
| ABI                   | Apenas `armeabi-v7a`                    | `arm64-v8a` + `armeabi-v7a`                        |
| Sensor de proximidade | `Si1151` com `TYPE_PROXIMITY` invertido | `STK3x1x`/`EPL2219` com `TYPE_PROXIMITY` invertido |
| Rádio                 | `EFR32MG21` por UART em `/dev/ttyS2`    | Sem rádio Zigbee                                   |
| Relés                 | Nenhum                                  | Nenhum                                             |

### JBL Link View

- `community-jbl-link-view.yaml`: unidades `opal` preparadas pelo proprietário com Android Things 8.1 (`OIMK.211005.001`).
- Exige que o valor de `ro.oem.product.brand` seja `jbl`, independentemente das maiúsculas e minúsculas, pelo que nunca corresponde a um Lenovo Smart Display 8/10.
- Desliga o ecrã com `brightness-zero`.
- Mantenha `com.google.android.things.sparrow.oem` ativado. Consulte as [notas de evidência](/pt-pt/reference/profiles/community/jbl-link-view/).

### Lenovo Smart Clock 2

- `community-lenovo-smart-clock-2.yaml`: unidades `CD-24502F` (`Helios`) preparadas pelo proprietário com Android 10 Go de origem.
- Destina-se a uma configuração sem root como iniciador ou quiosque, com `armeabi-v7a` de 32 bits. Consulte as [notas de evidência](/pt-pt/reference/profiles/community/lenovo-smart-clock-2/).

<a id="lenovo-smart-display-7-8-and-10"></a>

### Lenovo Smart Display 7, 8 e 10

- `community-lenovo-smart-display-8-10.yaml`: unidades 8 (`amber`) e 10 (`blueberry`) preparadas pelo proprietário com Android Things `OIMK`.
- `community-lenovo-smart-display-7.yaml`: apenas unidades 7 (`ivy`) preparadas pelo proprietário com `OIMC`. Não corresponde ao sistema `ivy-aosp81` da comunidade.
- Compare o número de modelo e o firmware do seu painel com os indicados nas [notas de evidência](/pt-pt/reference/profiles/community/lenovo-smart-display/).
- Ambos os perfis se destinam exclusivamente a `armeabi-v7a` de 32 bits e desligam o ecrã com `brightness-zero`.
- Mantenha `com.google.android.things.sparrow.oem` ativado.

### Lenovo ThinkSmart View

[`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) destina-se a unidades com LineageOS 15.1 (Android 8.1) instalado pelo proprietário. Corresponde a `lenovo starview` / `starfire`.

- Desliga o ecrã com `KEYCODE_SLEEP`.
- O toque não reativa o painel, mas um botão de volume reativa-o.
- O colaborador confirmou que é possível reduzir o brilho, desligar o ecrã e reativá-lo a partir do Home Assistant. Consulte os [passos de configuração](/pt-pt/reference/profiles/community/lenovo-thinksmart-view/).

O rascunho indicado na ligação (`0.4.1`) exige a versão 1.1 da aplicação do painel e `ro.lineage.device=starfire`. Na versão 1.0, use o [rascunho `0.3.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml).

### Portworld YC-SM10P

[`community-yc-sm10p.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-yc-sm10p.yaml) destina-se à versão do [Portworld YC-SM10P](/pt-pt/hardware/panels/portworld/yc-sm10p/) com RK3566 e Android 11. Exige que as aplicações tenham acesso root. Use o mesmo ficheiro nas versões 1.0 e 1.1.

### Raspberry Pi 4

[`community-rpi4-konstakang-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-rpi4-konstakang-lineageos.yaml) destina-se ao KonstaKANG LineageOS (Android 16) com um ecrã tátil adquirido em separado. O toque só reativa o ecrã depois de adicionar um ficheiro de configuração de entrada do Android para esse ecrã. Use o mesmo ficheiro nas versões 1.0 e 1.1.

### Sunworld YC-SM55P

Experimente primeiro o perfil `sunworld-p76s01` incluído na aplicação. Desde a versão 1.0.10 da aplicação do painel, este perfil identifica o prefixo `P76S01-` no nome de apresentação da compilação tanto no YC-SM55P como no YC-SM08P. Na versão 1.1, também lê o sensor de movimento, quando presente.

[`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml) baseia-se no YC-SM55P de 5,5 polegadas de um colaborador, com um RK3576S.

- Usa a placa Portworld P76S01, também presente no YC-SM08P de 8 polegadas e nas variantes comercializadas pelas marcas Wiren Board, ALLNET e herry-24.
- Os sensores opcionais e a câmara permanecem desativados até serem testados num painel real. Consulte as [notas de evidência](/pt-pt/reference/profiles/community/sunworld-yc-sm55p/).
- O rascunho indicado na ligação exige a versão 1.1 da aplicação do painel. Na versão 1.0, use a [revisão `0.1.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml).
