---
title: Ambiente de desenvolvimento
description: As ferramentas para compilar a aplicação do painel, as opções Docker e devcontainer e o que é preciso saber sobre a assinatura de uma derivação.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Compile o ha-paneld por conta própria apenas para contribuir para o projeto ou executar uma derivação. Para explorar o código-fonte, consulte a [visita guiada ao código no DeepWiki](https://deepwiki.com/panel-assistant/android).

Se o painel tiver a aplicação oficial, [substitua-a](#switch-between-the-official-app-and-your-own-build) para instalar a sua própria compilação.

<a id="toolchain"></a>

## Ferramentas

No macOS ou no Windows, use o [Docker](#docker) ou o [devcontainer](#devcontainer). Para compilar sem nenhum dos dois, use um computador Linux com um processador Intel ou AMD de 64 bits. Instale:

- **JDK 17**
- Python 3
- Um Android SDK com **plataforma 37.0, Build-Tools 36.0.0, NDK 27.0.12077973 e CMake 3.22.1**

```sh
./gradlew :app:assembleDebug      # debug APK -> app/build/outputs/apk/debug/
./gradlew :app:assembleRelease    # release APK (unsigned unless signing configured)
```

## Docker

Com o Docker instalado, o script em [`tools/build/`](https://github.com/panel-assistant/android/tree/main/tools/build) executa a compilação num contentor.

```sh
./tools/build/build.sh                       # debug APK -> app/build/outputs/apk/debug/
./tools/build/build.sh :app:assembleRelease  # any Gradle task(s) instead
```

Para executar o script num contentor que usa um daemon Docker externo, leia primeiro a nota sobre `HOST_WORKDIR` em `build.sh`.

Num computador ARM, como um Mac com processador Apple silicon, use o devcontainer em alternativa. O software de contentores tem de conseguir executar programas Intel (x86-64), por exemplo através do Rosetta.

## Devcontainer

Abra o repositório no VS Code, escolha **Reabrir no contentor** e execute os comandos da secção [Ferramentas](#toolchain).

<a id="measuring-dashboard-performance-from-a-computer"></a>

## Medir o desempenho do painel de controlo a partir de um computador

Para o uso diário, consulte [Desempenho](/pt-pt/manage/performance/). Para comparar um painel de controlo com e sem o filtro de entidades, use uma cópia de trabalho do [repositório ha-paneld](https://github.com/panel-assistant/android).

Não pode fazer esta comparação se a opção **Filtragem de entidades** não aparecer na página **Configurar** do painel. Nesse caso, o Panel Assistant 1.1 gere o filtro e não permite desativá-lo.

Se o painel usar a aplicação 1.1 e for gerido pelo Panel Assistant 1.1, a **API REST** tem de estar ativada. Caso contrário, o script recebe um erro HTTP 403. Enquanto a **API REST** estiver ativada, qualquer pessoa na sua rede pode usar a API sem palavra-passe.

1. Se o painel precisar da **API REST**, ative-a em **Configurar**, **Sistema**. Use o próprio painel ou o Panel Assistant. Não use a página Web do painel noutro computador.
2. Ative a **Filtragem de entidades** na página **Configurar** e aguarde que o painel de controlo recarregue. Abra a vista que pretende medir e execute o seguinte comando com o endereço do painel:

   ```bash
   python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect filtered --label filtered --output filtered.json
   ```

3. Desative a **Filtragem de entidades** e aguarde que o painel de controlo recarregue. O script não deteta mudanças de vista, pelo que deve manter a mesma vista e a mesma carga de trabalho. Em seguida, execute:

   ```bash
   python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect unfiltered --label unfiltered --pair-with filtered.json --output unfiltered.json
   ```

4. Compare os dois resultados:

   ```bash
   python3 tools/measure-dashboard-performance.py compare filtered.json unfiltered.json --output comparison.json
   ```

5. Reponha a **Filtragem de entidades** no estado anterior. Se ativou a **API REST** para esta comparação, volte a desativá-la.

Por predefinição, cada ensaio dura três minutos, com 30 segundos de aquecimento e consultas a cada 10 segundos. O script nunca substitui um ficheiro de saída existente. O primeiro pedido pode criar uma chave privada de instalação na aplicação do painel.

O script rejeita o ensaio se:

- o modo de filtragem esperado não estiver ativo ou a filtragem entrar em modo de contingência;
- a revisão do filtro, a geração do renderizador, a compilação ou a configuração mudar durante o ensaio;
- conservar menos de três amostras, menos de três amostras de utilização do processador de todo o painel ou menos de três amostras de utilização do processador pelo renderizador nativo.

O ficheiro de resultados indica os motivos exatos. A comparação também pode ser rejeitada se o painel, o Home Assistant, o painel de controlo ou alguma definição relevante for diferente.

As medições do navegador efetuadas há mais de 15 segundos são assinaladas como bloqueadas e excluídas dos resumos.

A contagem de entidades sem filtragem é a última contagem sincronizada, não uma contagem em tempo real.

O JSON omite os URL do painel e do Home Assistant, o identificador do painel, o caminho do painel de controlo e os identificadores das entidades.

<a id="signing"></a>

## Assinatura

As compilações de depuração não requerem configuração da assinatura. Usam o ficheiro `debug.keystore` do repositório ou a sua própria chave se estiver indicada em `keystore.properties`. As versões oficiais usam a chave privada do projeto.

<a id="switch-between-the-official-app-and-your-own-build"></a>

### Alternar entre a aplicação oficial e a sua própria compilação

O Android recusa atualizações assinadas com uma chave diferente. Para alternar entre uma versão oficial, uma versão assinada com a sua própria chave de publicação e uma compilação de depuração, desinstale primeiro a aplicação.

1. Crie uma cópia de segurança completa e encriptada em formato `.hpb` com **Descarregar cópia de segurança** em **Instalar → Cópia de segurança e restauro**. Confirme que guardou o ficheiro, pois a desinstalação elimina os perfis, os dados aprendidos e o histórico.
2. Leia a secção relativa ao seu painel em [Antes de remover o ha-paneld](/pt-pt/manage/removal-risks/).

   Em alguns painéis, após a remoção, deixa de ser possível aceder às Definições do Android ou à depuração pela rede. Nesse caso, a reinstalação pode exigir um método de recuperação.

3. No Home Assistant, selecione **Configurar → Remover deste painel**. Não reinicie o painel até instalar a outra compilação.

   Se preferir desinstalar através de ADB, execute os dois comandos:

   ```sh
   adb shell am broadcast --include-stopped-packages -n io.panelassistant.android/io.panelassistant.android.platform.ReleaseDeviceAdminReceiver
   adb shell pm uninstall io.panelassistant.android
   ```

   O primeiro retira o acesso de administrador do dispositivo, que impede a desinstalação. Ignore-o se a aplicação não estiver ativa como administrador do dispositivo. Se `pm uninstall` devolver `DELETE_FAILED_DEVICE_POLICY_MANAGER`, execute o primeiro comando, aguarde um segundo e tente novamente.

4. Instale a outra compilação e [restaure a cópia de segurança](/pt-pt/manage/updates-and-recovery/) em **Instalar → Restaurar**. O painel volta a aprender o catálogo de entidades e a registar os históricos de proximidade e de condições ambientais.

Para voltar à versão anterior, repita estes passos com uma nova cópia de segurança. Para a aplicação oficial, consulte [Reinstalar este painel](/pt-pt/manage/removal-risks/#reinstalling-this-panel).

<a id="sign-your-own-builds"></a>

### Assinar as suas próprias compilações

1. Crie uma chave:

   ```sh
   keytool -genkeypair -storetype PKCS12 -keystore release.jks -alias ha-paneld \
     -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=ha-paneld"
   ```

2. Copie [`keystore.properties.example`](https://github.com/panel-assistant/android/blob/main/keystore.properties.example) para `keystore.properties` e preencha-o. A partir daí, `assembleRelease` usa a assinatura de publicação.

Uma derivação que publique versões com etiquetas através do GitHub Actions tem também de:

- fornecer a mesma chave através dos segredos do repositório em vez de usar `keystore.properties`: `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` e `ANDROID_KEY_PASSWORD`;
- substituir a impressão digital SHA-256 do certificado de assinatura oficial pela do seu próprio certificado em todos os locais do repositório onde apareça (procure `ac619330`);
- alterar `RELEASE_REPOSITORY` em `.github/workflows/release.yml` para indicar o seu próprio repositório.

O fluxo de trabalho de publicação rejeita qualquer APK assinado com outra chave.

:::danger
Nunca inclua `keystore.properties` nem o ficheiro `.jks` num commit (ambos estão excluídos pelo gitignore). Guarde uma cópia de segurança do ficheiro de chaves e da respetiva palavra-passe. Sem eles, nunca mais poderá atualizar as suas próprias compilações sem as desinstalar primeiro.
:::
