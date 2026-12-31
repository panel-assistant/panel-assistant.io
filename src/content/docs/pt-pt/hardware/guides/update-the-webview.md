---
title: Atualizar o WebView do sistema
description: Atualize o Android System WebView se estiver desatualizado para poder ver o painel de controlo do Home Assistant no painel de parede.
sidebar:
  label: Atualizar o WebView
  order: 2
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Se o painel de controlo ficar em branco, apresentar falhas, tiver cartões em falta ou mostrar a mensagem «navegador não suportado», atualize o **Android System WebView** do painel. É este componente que apresenta o painel de controlo.

<a id="update-from-home-assistant"></a>

## Atualizar a partir do Home Assistant

1. Abra **Definições → Sistema → Atualizações** e escolha a atualização do painel. Se aparecer **+ WebView** após o número da versão, apenas o WebView será atualizado.
2. Instale a atualização. Num NSPanel Pro 86P ou 120P, a atualização pode incluir o WebView. Num TPA10 com a versão `2.6.8-beta.33`, é preciso substituir primeiro o WebView com root.
3. Se a atualização não terminar, abra **Definições → Sistema → Reparações**. Selecione **Tentar novamente** na [reparação](/pt-pt/home-assistant/repairs/) da atualização do painel.

Se o painel tiver **Google Play**, atualize o _Android System WebView_ na Play Store.

Para consultar a versão instalada, selecione **Visitar** na página do dispositivo do painel no Home Assistant. Abra **Painel de controlo** e procure _WebView do sistema_.

Procure usar uma versão do WebView acima do [limiar da interface moderna](/pt-pt/hardware/guides/home-assistant-frontend-floor/) do Home Assistant. Abaixo desse limiar, o painel de controlo é mais antigo e mais lento ou pode nem ser apresentado.

<a id="if-the-webview-cannot-be-updated"></a>

## Se não for possível atualizar o WebView

A partir da versão 1.1.0-rc2, o Panel Assistant pode instalar em alguns painéis uma aplicação com o seu próprio motor de navegação, o GeckoView. Fá-lo automaticamente num Fire HD 10 ou quando o WebView de um NSPanel Pro ou TPA10 é demasiado antigo e recusa a atualização. O painel precisa de cerca de 1.5 GB de espaço livre. Para escolher este motor, no cartão do painel em **Todos os painéis**, defina **Motor para a próxima atualização** como **GeckoView**, se a opção estiver disponível.

Com o GeckoView, as notificações do painel não funcionam, as chamadas a partir do cartão Transmissão não tocam e as videochamadas só enviam som.

<a id="stock-versions-and-known-working-replacements"></a>

## Versões de fábrica e substituições com funcionamento confirmado

Se o Home Assistant não disponibilizar um WebView, siga o método indicado nesta tabela. Ainda não confirmámos num painel as opções assinaladas como «por confirmar».

| Painel                                                     | ABI                     | WebView de fábrica                                                                                                              | Como atualizar                                                                                                                                                                                                                                                                                                                                                                                                 |
| ---------------------------------------------------------- | ----------------------- | ------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| NSPanel Pro 86P (PX30)                                     | arm64-v8a               | Chromium **107.0.5304.105** no firmware 1.5.0 e 3.5.1, **131.0.6778.200** no 4.0.12                                             | **Instalar manualmente** o [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk) ([APKMirror](https://www.apkmirror.com/apk/lineageos/android-system-webview-2/android-system-webview-138-0-7204-63-2-release/android-system-webview-138-0-7204-63-8-android-apk-download)), verificado                                   |
| NSPanel Pro 120P (RK3326-S)                                | arm64-v8a               | Chromium **129.0.6668.70** no firmware 4.0.12. A versão noutros firmwares está por determinar                                   | **Instalar manualmente** o [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk), verificado                                                                                                                                                                                                                              |
| Smatek T6E / S6E e Sznaner 86M (PX30)                      | arm64-v8a + armeabi-v7a | `com.android.webview` no Android 8.1                                                                                            | **Instalar manualmente** o [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk) (por confirmar)                                                                                                                                                                                                                          |
| Lenovo ThinkSmart View (LineageOS 15.1)                    | **Apenas armeabi-v7a**  | `com.android.webview` no Android 8.1                                                                                            | **Instalar manualmente** o [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk) (por confirmar)                                                                                                                                                                                                                          |
| Aqara Panel Hub S1 Plus (R818)                             | **Apenas armeabi-v7a**  | Chromium **74.0.3729.186** (demasiado antigo)                                                                                   | **Instalar manualmente** o [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk) apenas se já usar uma versão própria do Android no painel (por confirmar)                                                                                                                                                            |
| Amazon Echo Show 5/8 de 1.ª e 2.ª geração (LineageOS 18.1) | **Apenas armeabi-v7a**  | `com.android.webview` no Android 11                                                                                             | **Instalar manualmente** o [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk). Tenha em conta o limite de 1 GB de RAM (por confirmar)                                                                                                                                                                              |
| Tuya TPA10 (rk3566)                                        | armeabi-v7a             | **Chrome 83** (demasiado antigo) na versão 2.6.8-beta.33 e **141.0.7390.111** na versão 3.6.023 (segundo um proprietário)       | Na versão 2.6.8-beta.33, [substitua uma única vez com root](/pt-pt/hardware/panels/tuya/tpa10/#webview-update-this-first) pelo [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk). A instalação direta do APK é rejeitada. Uma atualização posterior com a mesma assinatura permitiu chegar à versão 156.0.8078.47 |
| Electron WF1589T (rk3576)                                  | arm64-v8a               | WebView do Google Play                                                                                                          | **Google Play**                                                                                                                                                                                                                                                                                                                                                                                                |
| ZHICAI SMT1019 / WF2489T (rk3576)                          | arm64-v8a               | `com.google.android.webview` **124.0.6367.179** no Android 14                                                                   | **Google Play**. Não instale `com.android.webview` manualmente, pois o painel pode não o selecionar                                                                                                                                                                                                                                                                                                            |
| ZX-SMT156 (RK3566_T)                                       | arm64-v8a               | Google WebView **149.0.7827.164** (segundo um proprietário)                                                                     | **Google Play**                                                                                                                                                                                                                                                                                                                                                                                                |
| Sunworld YC-SM55P (P76S01)                                 | **Apenas arm64-v8a**    | `com.google.android.webview` no Android 14                                                                                      | **Google Play**. Nunca instale `com.android.webview` manualmente, pois o Android ignora-o                                                                                                                                                                                                                                                                                                                      |
| Shelly Wall Display, original (MT6580)                     | armeabi-v7a             | **Desconhecido** (Android 7)                                                                                                    | [Ficheiro ZIP oficial da Shelly](https://repo.shelly.cloud/firmware/SAWD-0A1XX10EU1/stable/SAWD-0A1XX10EU1-WebViewUpdate.zip), `com.google.android.webview` **119.0.6045.194** (por confirmar). Para preservar o certificado `ISRG Root X2`, aplique o ZIP **antes** de `2.8.x` ou volte a aplicar `2.8.x` depois do ZIP. Consulte [WebView da Shelly](/pt-pt/hardware/panels/shelly/#webview)                 |
| Shelly Wall Display X2 (SC7731E)                           | armeabi-v7a             | **Desconhecido** (Android 8.1)                                                                                                  | Por determinar                                                                                                                                                                                                                                                                                                                                                                                                 |
| Shelly Wall Display X2i (RK3326-S)                         | arm64-v8a               | Chromium **131.0.6778.200** no firmware de fábrica 2.5.4                                                                        | Antes da versão 2.8.5, mantém-se na versão **131** e só aceita o WebView do fabricante. O firmware 2.8.5 permite ao proprietário escolher o WebView nas definições, mas os fornecedores disponíveis ainda não foram verificados                                                                                                                                                                                |
| Shelly Wall Display X1i                                    | arm64-v8a               | **Desconhecido** (Android 11)                                                                                                   | Por determinar                                                                                                                                                                                                                                                                                                                                                                                                 |
| Shelly Wall Display XL                                     | arm64-v8a               | Google WebView **131.0.6778.105** (segundo um proprietário)                                                                     | Por determinar                                                                                                                                                                                                                                                                                                                                                                                                 |
| Smatek S9E (rk3566)                                        | **arm64-v8a**           | Chromium **83.0.4103.120** no firmware de 2024-07, **131.0.6778.200** no de 2025-12                                             | Por determinar                                                                                                                                                                                                                                                                                                                                                                                                 |
| Meta Portal Gen 1, Gen 2, Go, Plus Gen 2                   | arm64-v8a + armeabi-v7a | `com.facebook.portal.webview`, Chromium **131.0.6778.39** no firmware 3051355900018050 do modelo de 10 polegadas de 2.ª geração | **Apenas atualizações da Meta**. A ferramenta de atualização da Meta instalou o WebView 16.0.1 (Chromium **138.0.7204.180**) numa unidade de 10 polegadas de 2.ª geração testada. Os restantes modelos ainda não foram verificados                                                                                                                                                                             |
| Amazon Fire HD 10 (11.ª geração, `KFTRWI`)                 | arm64-v8a + armeabi-v7a | `com.amazon.webview.chromium`, Chromium **120** no Fire OS 7.3.3.1 (`PS7331.4494N`)                                             | **Apenas via Amazon OTA ou Amazon Appstore**. Não instale manualmente `com.android.webview` nem `com.google.android.webview`                                                                                                                                                                                                                                                                                   |

O Chromium 138 é a última versão principal para Android 8 e 9 e já não recebe correções de segurança. A versão do Android, por si só, não permite saber se o painel aceita um WebView mais recente. Se a linha do seu painel indicar **Por determinar**, não conhecemos nenhuma substituição que funcione, pelo que não deve instalar uma manualmente.

Se o seu painel não constar da tabela, não temos nenhuma substituição confirmada.

<a id="provider-regimes"></a>

## Regras de seleção do fornecedor do WebView

O Android ignora ou recusa qualquer WebView que o firmware não aceite. Instale apenas o pacote indicado na linha do seu painel.

<a id="vendor-locked-panels"></a>

### Painéis com restrições do fabricante

O Meta Portal e o Fire HD 10 só aceitam o WebView do respetivo fabricante. Só uma atualização do fabricante o pode substituir.

### Shelly Wall Display V2

Nos painéis V2 (X1i, X2i, XL, U1 e D1) com firmware 2.8.5 ou posterior, use as definições do WebView no próprio firmware.

<a id="manual-fallback"></a>

## Método manual alternativo

Siga estes passos apenas se a tabela indicar **Instalar manualmente**. Precisa de um computador com a ferramenta `adb` do Android. [Ative a depuração](/pt-pt/install/prepare-a-panel/) no painel e, em seguida, [instale o `adb` e estabeleça a ligação](/pt-pt/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

<a id="sideload-and-verify"></a>

## Instalar manualmente e verificar

1. Transfira a compilação indicada na ligação da linha do seu painel.

   Se escolher outra compilação do **Android System WebView**, o nome do pacote tem de ser **`com.android.webview`**. A ABI tem de corresponder à indicada na tabela e a compilação tem de estar assinada com a mesma chave que o WebView instalado. As compilações 150 requerem o Android 10 ou posterior.

   O Cromite 147 bloqueia a reprodução automática, pelo que as transmissões das câmaras no Home Assistant não se iniciam automaticamente.

2. Instale a compilação usando o nome do ficheiro que transferiu:

   ```sh
   adb install -r android-system-webview.apk
   ```

   - `signatures do not match`: o painel não aceita esta compilação. Pare aqui. A substituição com root do TPA10 não é um método geral para outros painéis.
   - `INSTALL_FAILED_NO_MATCHING_ABIS`: a ABI do ficheiro é incorreta.

3. Verifique o WebView ativo e a respetiva versão na linha `Current WebView package`:

   ```sh
   adb shell dumpsys webviewupdate
   ```

4. Se o WebView antigo continuar ativo, abra **Opções de programador → Implementação do WebView**. Se aparecer mais de uma implementação, selecione a nova ou execute:

   ```sh
   adb shell cmd webviewupdate set-webview-implementation com.android.webview
   ```
