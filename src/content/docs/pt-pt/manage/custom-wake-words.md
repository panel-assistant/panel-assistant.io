---
title: Palavras de ativação personalizadas
description: Como treinar um modelo microWakeWord, importá-lo no painel ou através do Panel Assistant e afiná-lo.
---

As quatro palavras de ativação incluídas são modelos [microWakeWord](https://github.com/kahrendt/microWakeWord). O [assistente de voz](/pt-pt/manage/voice-assistant/) do painel também aceita modelos microWakeWord quantizados e compatíveis com processamento em fluxo contínuo. Veja como treinar o modelo, preparar o manifesto, importar os ficheiros e testar o resultado.

<a id="training-a-model"></a>

## Treinar um modelo

O microWakeWord é um projeto independente de código aberto de Kevin Ahrendt, com licença Apache-2.0. O [notebook de treino](https://github.com/kahrendt/microWakeWord/blob/main/notebooks/basic_training_notebook.ipynb) é a referência oficial e explica todo o processo. Em resumo:

1. **Escolher uma expressão e gerar amostras sintéticas.** Defina a expressão que pretende detetar. O notebook usa o [piper-sample-generator](https://github.com/rhasspy/piper-sample-generator) para sintetizar até 1 000 exemplos em vozes diferentes.
2. **Variar as amostras.** O notebook aplica efeitos ao áudio sintético para que o modelo aprenda a reconhecer mais do que uma gravação limpa. Usa equalização, distorção, alterações de tom, convolução com a resposta ao impulso de uma sala e mistura com ruído de fundo e música de conjuntos de dados de exemplo.
3. **Treinar.** O modelo treina durante um número configurável de passos e é depois convertido do formato sem processamento em fluxo contínuo para o formato em fluxo contínuo que o painel executa. Segundo o notebook, é possível treinar no Google Colab, mas é consideravelmente mais lento do que usar uma GPU local.
4. **Exportar.** O modelo treinado é exportado como ficheiro TensorFlow Lite quantizado para processamento em fluxo contínuo. É esse ficheiro `.tflite` que vai importar.

Se já existir um modelo para a expressão que pretende usar, obtenha o manifesto JSON e o modelo correspondente de uma fonte em que confie. O [repositório de modelos de palavras de ativação do ESPHome](https://github.com/esphome/micro-wake-word-models), com licença Apache-2.0, disponibiliza estes pares em `models/v2/`. O painel verifica sempre se o seu motor consegue executar o modelo. O notebook descreve os modelos treinados com os conjuntos de dados de exemplo como adequados para uso pessoal e não comercial.

<a id="writing-the-manifest"></a>

## Escrever o manifesto

Cada palavra de ativação precisa de um pequeno manifesto JSON a acompanhar o ficheiro `.tflite`. Use como ponto de partida o formato microWakeWord versão 2 do ESPHome. O manifesto tem também de respeitar os limites do painel.

- `"type"` é `"micro"`.
- `"model"` é o nome do ficheiro `.tflite`, sem o caminho da pasta.
- `"micro"` inclui `probability_cutoff` (0 a 1), `feature_step_size` (um inteiro positivo em milissegundos) e `sliding_window_size` (um inteiro positivo). A aplicação do painel e a integração 1.1 limitam os dois últimos valores a 1–30 ms e a 1–1 000 pontuações, respetivamente. Os modelos incluídos usam um passo de 10 ms.

Os campos opcionais incluem `wake_word` (o nome apresentado na interface, que por predefinição é o ID da palavra de ativação), `author`, `website`, `trained_languages`, `version` e `micro.tensor_arena_size` (até 1 MiB). O campo `minimum_esphome_version` do exemplo contém metadados do ESPHome.

O manifesto incluído para Hey Jarvis serve de exemplo da estrutura:

```json
{
  "type": "micro",
  "wake_word": "Hey Jarvis",
  "author": "Kevin Ahrendt",
  "website": "https://www.kevinahrendt.com/",
  "model": "hey_jarvis.tflite",
  "trained_languages": ["en"],
  "version": 2,
  "micro": {
    "probability_cutoff": 0.97,
    "feature_step_size": 10,
    "sliding_window_size": 5,
    "tensor_arena_size": 22860,
    "minimum_esphome_version": "2024.7.0"
  }
}
```

<a id="choosing-probability_cutoff-and-sliding_window_size"></a>

### Escolher `probability_cutoff` e `sliding_window_size`

Os dois parâmetros equilibram as ativações indevidas e as palavras que o modelo não deteta. Os melhores valores variam de modelo para modelo.

- **`probability_cutoff`** é o limiar de confiança que o modelo tem de superar para indicar uma deteção. Um limiar mais alto reduz as ativações por sons semelhantes, mas aumenta a probabilidade de o painel não detetar a expressão verdadeira quando for dita mais baixo ou de forma descontraída. Um limiar mais baixo tem o efeito inverso. Os modelos incluídos usam valores próximos de `0.97`. O notebook aconselha a ajustar o limiar depois de observar o desempenho do modelo treinado.
- **`sliding_window_size`** indica quantas pontuações consecutivas do modelo entram na média antes de o painel decidir se ativa o assistente. Uma janela menor reage mais depressa, mas é mais sensível a um pico isolado de ruído. Uma janela maior suaviza esse pico, mas atrasa ligeiramente a ativação.

Comece pelos valores sugeridos na documentação do modelo ou no resultado do treino. Importe o modelo e afine-o a partir dos registos de palavras quase detetadas, como indicado em [Testar e afinar](#testing-and-tuning).

<a id="importing-the-model"></a>

## Importar o modelo

Os nomes dos controlos em português europeu correspondem à versão 1.1. Na versão 1.0.7, procure os nomes em inglês indicados entre parênteses.

<a id="from-the-panels-configure-page"></a>

### Na página Configurar do painel

Use este método num painel com microfone em que gere as palavras de ativação no próprio painel. Em **Configurar** (<span lang="en">**Configure**</span>), procure **Importar palavra de ativação treinada** (<span lang="en">**Import trained wake word**</span>) no cartão **Voz** (<span lang="en">**Voice**</span>). Se as definições avançadas estiverem recolhidas, expanda-as. Se em **Configurar** aparecer **Mudar: All panels (Todos os painéis)** (<span lang="en">**Change in All panels**</span>), use **Todos os painéis → Definições**. Escolha em conjunto o manifesto `.json` e o ficheiro `.tflite` e prima **Importar** (<span lang="en">**Import**</span>). Na aplicação do painel 1.0.7, uma importação remota iniciada diretamente num painel em modo reforçado (<span lang="en">**Hardened**</span>) requer aprovação nesse painel. O painel valida o modelo com o seu próprio motor. Se a validação falhar, mantém a cópia anteriormente importada com o mesmo ID. O manifesto pode ter até 16 KiB e o modelo até 2 MiB.

Neste método, o ID é derivado do nome do ficheiro `.tflite`. O painel retira a extensão, passa o nome para minúsculas, substitui os grupos de caracteres fora de a–z e 0–9 por caracteres de sublinhado, remove os sublinhados iniciais e finais e usa até 64 caracteres. O ID tem de começar por uma letra e não pode ser o de um modelo incluído. Uma importação bem-sucedida com o mesmo ID substitui a cópia anteriormente importada nesse painel.

Uma importação local disponibiliza a palavra de ativação para seleção. Para a usar, assinale-a em **Palavras de ativação** (<span lang="en">**Wake words**</span>) e escolha o fluxo em **Fluxos das palavras de ativação** (<span lang="en">**Wake word pipelines**</span>). Quando o Home Assistant receber a configuração de voz atualizada do painel, o modelo também aparece no seletor de palavras de ativação da entidade do Assist do painel.

<a id="on-several-panels"></a>

### Em vários painéis

**Com a integração 1.1 e aplicações do painel compatíveis.** Na barra lateral do Panel Assistant, abra **Todos os painéis → Definições** e procure o cartão **Assistente de voz**. Expanda as definições avançadas. Em **Adicionar uma palavra de ativação**, escolha **Importar uma palavra de ativação treinada…**, prima **Adicionar** e selecione em conjunto os ficheiros `.json` e `.tflite`. Neste método, o ID é derivado do nome do ficheiro `.json`. Se também usar a importação local no painel, dê aos dois ficheiros o mesmo nome antes da extensão.

O Panel Assistant verifica os ficheiros enviados e guarda a cópia partilhada no Home Assistant. Envia o modelo aos painéis compatíveis com microfone que seguem as definições de voz partilhadas à medida que se ligam. Cada painel verifica o modelo com o seu próprio motor. A palavra de ativação também é selecionada nas definições partilhadas se ainda houver lugar na lista de palavras selecionadas. Confirme a seleção em **Palavras de ativação** e escolha o fluxo no mesmo cartão. Se o Panel Assistant já tiver ficheiros diferentes com esse ID, retire primeiro a palavra de ativação partilhada ou importe um par de ficheiros com um novo ID.

**Com a aplicação do painel e a integração 1.0.7.** Uma importação feita diretamente num painel fica nesse painel. Para partilhar o modelo, selecione um painel na barra lateral do Panel Assistant e use aí <span lang="en">**Configure**</span>. Depois de esse painel validar o modelo, o Panel Assistant guarda uma cópia partilhada e envia-a aos outros painéis compatíveis com microfone. Uma nova importação através da barra lateral com o mesmo ID pode substituir a cópia partilhada anterior. Selecione a palavra de ativação e o fluxo em cada painel para os usar.

Se o Panel Assistant encontrar um modelo diferente com o ID partilhado e não o reconhecer como uma cópia partilhada anterior, mantém o modelo e cria a reparação [Palavra de ativação mantida](/pt-pt/home-assistant/repairs/#wake-word-kept). Se o painel rejeitar o modelo durante a instalação, procure a reparação [Palavra de ativação recusada](/pt-pt/home-assistant/repairs/#wake-word-refused) e leia o motivo. Se não houver ligação ou o comando de instalação não for suportado, pode aparecer apenas um aviso.

<a id="testing-and-tuning"></a>

## Testar e afinar

Na página do dispositivo do painel no Home Assistant, escolha **Aceder** e abra **Registos** (<span lang="en">**Logs**</span>). Se conseguir aceder diretamente ao painel pela porta predefinida, use `http://<panel>:8888/logs`. No Panel Assistant 1.1 também pode abrir **Todos os painéis → Registos** e filtrar pelo registo **Aplicação** do painel. Confirme que aparecem mensagens de nível **Informação** (<span lang="en">**Info**</span>). Diga uma palavra de ativação selecionada enquanto o assistente de voz estiver à escuta. A aplicação pode registar uma palavra quase detetada com uma mensagem como `wake word my_wake_word heard at 0.86, short of its cutoff`, que indica a pontuação média mais alta dessa tentativa. Se a pontuação ficar repetidamente pouco abaixo do limiar, experimente reduzir ligeiramente `probability_cutoff` no manifesto ou aumentar **Sensibilidade de ativação** (<span lang="en">**Wake sensitivity**</span>) no cartão **Voz**. Se não aparecer nenhuma mensagem desse tipo, verifique se o microfone funciona e se a palavra de ativação está selecionada. As pontuações abaixo do limiar de diagnóstico não geram esta mensagem. Se o reconhecimento continuar fraco, tente usar amostras de treino mais variadas. No Panel Assistant 1.1, os [clipes de ativação](/pt-pt/manage/voice-assistant/#clipes-de-ativação) guardam o som anterior a cada ativação que inicie uma conversa. Pode ouvir o que ativou o painel e descarregar os clipes em formato WAV com as respetivas palavras de ativação e pontuações.
