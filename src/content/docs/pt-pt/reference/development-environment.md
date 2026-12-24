---
title: Ambiente de desenvolvimento
description: As ferramentas para compilar a aplicação do painel, as opções Docker e devcontainer e o que é preciso saber sobre a assinatura de uma derivação.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

Para usar o ha-paneld basta instalar o painel, o que obtém uma versão publicada e assinada. Esta página destina-se a quem contribui para o projeto ou mantém uma derivação. Para uma visita guiada ao código-fonte, consulte o [percurso no DeepWiki](https://deepwiki.com/panel-assistant/android).

<a id="toolchain"></a>

## Ferramentas

A aplicação do painel é uma aplicação Android escrita em Kotlin e compilada com Gradle. Requer o **JDK 17** e um Android SDK com **plataforma 37.0, Build-Tools 36.0.0, NDK 27.0.12077973 e CMake 3.22.1** (o CMake e o NDK compilam o controlador nativo dos LED). O wrapper do Gradle fixa a versão do Gradle. As versões das dependências constam de [`gradle/libs.versions.toml`](https://github.com/panel-assistant/android/blob/main/gradle/libs.versions.toml).

Com estas ferramentas instaladas localmente:

```sh
./gradlew :app:assembleDebug      # debug APK -> app/build/outputs/apk/debug/
./gradlew :app:assembleRelease    # release APK (unsigned unless signing configured)
```

## Docker

Se preferir instalar apenas o Docker, [`tools/build/`](https://github.com/panel-assistant/android/tree/main/tools/build) cria uma imagem Docker e executa o Gradle dentro dela. O Dockerfile indica os pacotes do SDK incluídos. O APK fica na árvore de trabalho, a imagem é guardada em cache após a primeira compilação e as caches do Gradle persistem num volume Docker com nome.

```sh
./tools/build/build.sh                       # debug APK -> app/build/outputs/apk/debug/
./tools/build/build.sh :app:assembleRelease  # any Gradle task(s) instead
```

Se executar o script num contentor que comunica com um daemon Docker externo, leia a nota sobre `HOST_WORKDIR` em `build.sh`.

## Devcontainer

[`.devcontainer/`](https://github.com/panel-assistant/android/tree/main/.devcontainer) fixa as mesmas ferramentas Android para o VS Code, sem instalar o SDK nem o NDK na sua máquina. Abra o repositório no VS Code, escolha <span lang="en">**Reopen in Container**</span> e execute os comandos Gradle acima. O devcontainer do ramo principal da aplicação publicada usa o JDK 23. No ramo de desenvolvimento 1.1, usa o JDK 17, tal como a integração contínua desse ramo.

<a id="the-root-helper"></a>

## Auxiliar root

Antes de compilar a aplicação, o Gradle compila e verifica automaticamente os dois auxiliares root específicos de cada ABI. A aplicação e os auxiliares incorporam a mesma identidade, derivada de todos os ficheiros de código-fonte, cabeçalhos e definições de comandos do auxiliar. Assim, uma compilação local da aplicação não pode depender silenciosamente de código privilegiado desatualizado.

<a id="measuring-dashboard-performance-from-a-computer"></a>

## Medir o desempenho do painel de controlo a partir de um computador

A página de estado do painel mostra o desempenho em uso normal. Consulte [Desempenho](/pt-pt/manage/performance/). Para registar uma comparação do painel de controlo com e sem o filtro de entidades, medida fora do painel, use o script de recolha do repositório.

Um painel de controlo sem filtragem pode sobrecarregar o WebView que o apresenta e fazer parar a atualização das medições na página. Num computador, o script de recolha consulta a interface de desempenho da própria aplicação do painel, que faz parte da API REST descontinuada (veja a [referência de controlo](/pt-pt/reference/api/#the-rest-api-is-deprecated) (em inglês, se a tradução ainda não estiver disponível)). Continua, assim, a observar o uso do processador em todo o painel e, quando há root ou um auxiliar disponível, a medir nativamente o uso do processador pela thread de renderização do Chromium. Também regista há quanto tempo chegou o último lote de medições do navegador. Acima de 15 segundos, assinala-o como bloqueado em vez de o tratar como atual.

O script não altera a configuração. Nunca liga, desliga nem reescreve o filtro de entidades. O primeiro pedido pode criar uma chave privada de instalação no estado interno da aplicação do painel. Selecione a mesma vista do painel de controlo e a mesma carga de trabalho nos dois ensaios. Altere o filtro na interface Web do painel, espere que o painel de controlo recarregue e execute um comando para cada estado a partir de uma cópia de trabalho do [repositório ha-paneld](https://github.com/panel-assistant/android):

```bash
python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect filtered --label filtered --output filtered.json
```

```bash
python3 tools/measure-dashboard-performance.py collect --panel http://192.168.1.50:8888 --expect unfiltered --label unfiltered --pair-with filtered.json --output unfiltered.json
```

Compare os dois resultados:

```bash
python3 tools/measure-dashboard-performance.py compare filtered.json unfiltered.json --output comparison.json
```

Por predefinição, cada ensaio dura três minutos, com 30 segundos de aquecimento e consultas a cada 10 segundos. A opção `--pair-with` reutiliza um identificador de comparação opaco do primeiro resultado. Assim, a comparação pode rejeitar outro painel físico, outro Home Assistant ou painel de controlo configurado, ou uma alteração de definições que afete a medição, sem registar esses valores privados. Não deteta uma vista escolhida manualmente no mesmo painel de controlo. Mantenha a vista visível e a carga de trabalho iguais.

O script rejeita o ensaio se o modo esperado estiver inativo, se a revisão do filtro ou a geração do renderizador mudar, se a compilação ou configuração mudar durante a recolha, se a filtragem entrar em modo de contingência ou se forem conservadas menos de três amostras, menos de três amostras do processador de todo o painel ou menos de três amostras nativas do processador do renderizador. Mesmo que rejeite o resultado, escreve-o com os motivos exatos. Nunca substitui um ficheiro de saída existente.

O JSON omite o URL e o identificador do painel, o URL do Home Assistant e o caminho do painel de controlo, os identificadores de entidades, os nomes de processos e o hash do filtro. O painel calcula as impressões digitais opacas com uma chave privada de instalação aleatória de 256 bits que nunca sai do painel. As impressões digitais são exclusivas de cada par de comparação, pelo que não permitem ligar medições distintas nem adivinhar o nome do painel. Se não conseguir guardar a chave, o painel recusa a medição. A contagem de entidades sem filtragem é a última contagem sincronizada do catálogo, sem recorrer a uma contagem em direto do WebView sobrecarregado. Se o catálogo estiver vazio, a contagem é assinalada como indisponível. Os contadores de tráfego da rede e do navegador são normalizados pelos intervalos efetivamente observados, para que uma consulta em falta não distorça a comparação. Quando os tempos e as taxas de tráfego do navegador estão desatualizados, ficam fora dos resumos. O script continua a recolher dados do processador, da memória, da rede e do renderizador fornecidos pela própria aplicação do painel.

<a id="signing"></a>

## Assinatura

Pode compilar e executar o ha-paneld sem configurar a assinatura. Uma cópia de trabalho sem essa configuração usa o ficheiro `debug.keystore` do repositório nas compilações de depuração. Se `keystore.properties` fornecer uma configuração, essas compilações usam a chave indicada. As versões oficiais são assinadas com a chave privada de publicação do projeto, que nunca está no repositório.

O Android recusa atualizar uma aplicação instalada com um APK assinado com uma chave diferente. Para mudar um painel entre uma versão oficial, a sua própria chave de publicação e uma compilação de depuração, desinstale primeiro a aplicação. Antes de o fazer, crie uma cópia de segurança completa e encriptada em formato `.hpb` em **Instalar** → **Cópia de segurança e restauro** → **Descarregar cópia de segurança** (na interface em inglês, <span lang="en">**Install** → **Backup & restore** → **Download backup**</span>) e confirme que guardou o ficheiro. Sem a cópia, a desinstalação elimina os perfis, os dados aprendidos e o histórico.

Nas versões de desenvolvimento da série 1.1, o Panel Assistant verifica como o painel desliga o ecrã. Se conseguir identificar o método, só ativa a aplicação do painel como administrador do dispositivo se esse método puder usar o bloqueio de ecrã do Android, mesmo como recurso alternativo.

O Android impede a desinstalação enquanto a aplicação estiver ativa como administrador do dispositivo. Nas instalações mais antigas, a aplicação pode manter este acesso mesmo que o painel não precise dele.

No Home Assistant, selecione **Configurar → Remover deste painel**. Se preferir desinstalar através de ADB, execute o primeiro comando para retirar o acesso de administrador do dispositivo e depois o segundo para desinstalar a aplicação. Ignore o primeiro comando se a aplicação não estiver ativa como administrador do dispositivo.

```sh
adb shell am broadcast --include-stopped-packages -n io.panelassistant.android/io.panelassistant.android.platform.ReleaseDeviceAdminReceiver
adb shell pm uninstall io.panelassistant.android
```

Se `pm uninstall` devolver `DELETE_FAILED_DEVICE_POLICY_MANAGER`, execute o primeiro comando se o tiver ignorado. Aguarde um segundo após o envio da mensagem de difusão e volte a executar `pm uninstall`. Instale a outra compilação e reponha a cópia de segurança em **Instalar** → **Cópia de segurança e restauro** → **Restauro** (na interface em inglês, <span lang="en">**Install** → **Backup & restore** → **Restore**</span>). Consulte [Atualizações e recuperação](/pt-pt/manage/updates-and-recovery/).

Para assinar as suas compilações sempre da mesma forma, copie [`keystore.properties.example`](https://github.com/panel-assistant/android/blob/main/keystore.properties.example) para `keystore.properties` e preencha-o. Com o ficheiro presente, `assembleRelease` usa a assinatura de publicação. Uma derivação que publica versões com etiquetas pelo GitHub Actions fornece a mesma chave através dos segredos do repositório.

```sh
keytool -genkeypair -storetype PKCS12 -keystore release.jks -alias ha-paneld \
  -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=ha-paneld"
```

:::danger
Nunca inclua `keystore.properties` nem o ficheiro `.jks` num commit (ambos estão excluídos pelo gitignore). Guarde uma cópia do ficheiro de chaves e da respetiva palavra-passe. Se os perder, deixa de poder publicar atualizações instaláveis sobre as suas próprias compilações.
:::
