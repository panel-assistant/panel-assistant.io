---
title: Palavras de ativação personalizadas
description: Importe um modelo microWakeWord nos seus painéis, teste-o, afine-o ou treine o seu próprio modelo.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Precisa de dois ficheiros. Um é o manifesto, um pequeno ficheiro `.json` que descreve o modelo. O outro é o modelo [microWakeWord](https://github.com/kahrendt/microWakeWord) quantizado para processamento em fluxo contínuo, um ficheiro `.tflite`.

Descarregue os dois ficheiros correspondentes ao mesmo modelo de uma fonte em que confie, como a pasta `models/v2/` do [repositório de modelos de palavras de ativação do ESPHome](https://github.com/esphome/micro-wake-word-models). Ou [treine o seu próprio modelo](#training-a-model).

<a id="importing-the-model"></a>

## Importar o modelo

Num painel com microfone, abra **Configurar**. Se o cartão **Voz** mostrar **Mudar em Todos os painéis**, importe o modelo para todos os painéis. Caso contrário, importe-o num só painel.

<a id="on-all-panels-panel-assistant-11"></a>

### Em todos os painéis (Panel Assistant 1.1)

1. Na barra lateral do Panel Assistant, abra **Todos os painéis → Definições**.
2. Expanda as definições avançadas do cartão **Assistente de voz**. Em **Adicionar uma palavra de ativação**, escolha **Importar uma palavra de ativação treinada…** e prima **Adicionar**.
3. Selecione em conjunto os ficheiros `.json` e `.tflite`.
4. Confirme que a nova palavra está assinalada em **Palavras de ativação** e escolha o respetivo [fluxo](/pt-pt/manage/voice-assistant/#wake-words-and-pipelines) em **Inicia** no mesmo cartão.

O Panel Assistant envia o modelo aos painéis compatíveis com microfone que seguem as definições de voz partilhadas à medida que se ligam.

O ID da palavra de ativação é derivado do nome do ficheiro `.json`. Se já houver ficheiros diferentes com esse ID, siga as instruções em [Substituir uma palavra de ativação partilhada](#replacing-a-shared-wake-word).

<a id="on-one-panel"></a>

### Num só painel

A importação através da barra lateral do Panel Assistant também partilha o modelo com outros painéis compatíveis com microfone. Pode substituir um modelo partilhado com o mesmo ID. Para importar apenas neste painel, abra-o diretamente em `http://<panel>:8888`.

1. Na página **Configurar** do painel, procure **Importar palavra de ativação treinada** nas definições avançadas do cartão **Voz**.
2. Escolha em conjunto os ficheiros `.json` e `.tflite` e prima **Importar**. Se abriu diretamente um painel em modo reforçado a partir de outro dispositivo, aprove a importação nesse painel.
3. Assinale a palavra de ativação em **Palavras de ativação** e escolha o respetivo fluxo em **Fluxos das palavras de ativação**. Na versão 1.0, faça isto em cada painel que deva usar a palavra.

Neste método, o ID é derivado do nome do ficheiro `.tflite`. Tem de começar por uma letra e não pode coincidir com o ID de uma palavra de ativação incluída. Uma nova importação com o mesmo ID substitui a cópia anterior, a menos que o painel não consiga executar o novo modelo.

O manifesto pode ter até 16 KiB e o modelo até 2 MiB.

<a id="if-a-panel-does-not-take-the-model"></a>

### Se um painel não aceitar o modelo

Nas Reparações do Home Assistant, procure [Palavra de ativação mantida](/pt-pt/home-assistant/repairs/#wake-word-kept) ou [Palavra de ativação recusada](/pt-pt/home-assistant/repairs/#wake-word-refused). Se o painel não estiver ligado, pode não aparecer nenhuma reparação.

<a id="replacing-a-shared-wake-word"></a>

### Substituir uma palavra de ativação partilhada

No Panel Assistant 1.1:

1. Mude o nome do ficheiro `.json`. Não basta mudar o nome do ficheiro `.tflite`.
2. Abra **Todos os painéis → Definições** e importe ambos os ficheiros nas definições avançadas do cartão **Assistente de voz**.
3. Em **Inicia**, escolha para a nova palavra a mesma opção que usava para a antiga. Depois, desmarque a antiga. Se ambas tiverem o mesmo nome, a antiga aparece acima da nova.
4. Quando a nova palavra funcionar nos seus painéis, selecione **Remover** na palavra antiga para a remover de todos os painéis. Se a nova não funcionar, volte a assinalar a antiga e a escolher a respetiva opção em **Inicia**.

<a id="testing-and-tuning"></a>

## Testar e afinar

1. No Panel Assistant 1.1, abra **Todos os painéis → Registos** e filtre pelo registo **Aplicação** do painel. Na versão 1.0, abra `http://<panel>:8888/logs`.
2. Mostre as mensagens de nível **Informação** e diga a palavra de ativação enquanto o assistente de voz estiver à escuta.
3. Procure uma tentativa de ativação com uma pontuação abaixo do limiar. Um exemplo é `wake word my_wake_word heard at 0.86, short of its cutoff`.

**As pontuações ficam frequentemente pouco abaixo do limiar:** aumente a **Sensibilidade de ativação** no cartão **Voz**. Ou reduza ligeiramente `probability_cutoff` no manifesto.

**O assistente ativa-se por engano:** reduza a **Sensibilidade de ativação** ou aumente `probability_cutoff`. No Panel Assistant 1.1, use os [clipes de ativação](/pt-pt/manage/voice-assistant/#wake-clips) para ouvir o que o ativou.

**Não aparece nenhuma pontuação abaixo do limiar:** verifique se o microfone funciona e se a palavra de ativação está selecionada. As pontuações muito baixas não são registadas.

**O reconhecimento continua fraco:** volte a treinar o modelo com amostras mais variadas.

Depois de alterar o manifesto ou o modelo, volte a importar ambos os ficheiros. Para uma palavra de ativação partilhada na versão 1.1, siga as instruções em [Substituir uma palavra de ativação partilhada](#replacing-a-shared-wake-word).

<a id="training-a-model"></a>

## Treinar um modelo

Siga o [notebook de treino do microWakeWord](https://github.com/kahrendt/microWakeWord/blob/main/notebooks/basic_training_notebook.ipynb) de Kevin Ahrendt. Defina a expressão pretendida e o notebook gera amostras de voz, treina o modelo e exporta um ficheiro `.tflite`. Depois, [escreva o respetivo manifesto](#writing-the-manifest).

O notebook descreve os modelos treinados com os seus conjuntos de dados de exemplo como adequados para uso pessoal e não comercial.

<a id="writing-the-manifest"></a>

## Escrever o manifesto

Adapte este exemplo, o manifesto incluído para Hey Jarvis, ao seu modelo:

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

| Campo                 | Valor                                                                                                                                                        |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `type`                | `micro`                                                                                                                                                      |
| `model`               | O nome do ficheiro `.tflite`, sem o caminho da pasta                                                                                                         |
| `probability_cutoff`  | De 0 a 1. Um valor mais alto reduz as ativações indevidas, mas deixa mais palavras por detetar. Os modelos incluídos usam valores de `0.9` a `0.97`.         |
| `feature_step_size`   | Número inteiro de milissegundos, de 1 a 30 na versão 1.1. Os modelos incluídos usam 10.                                                                      |
| `sliding_window_size` | Número de pontuações usadas no cálculo da média, de 1 a 1 000 na versão 1.1. Uma janela menor reage mais depressa. Uma maior ignora melhor os ruídos breves. |
| `wake_word`           | Opcional. O nome apresentado nas definições. Por predefinição, é o ID.                                                                                       |
| `tensor_arena_size`   | Opcional, até 1 MiB                                                                                                                                          |

Os campos `author`, `website`, `trained_languages` e `version` também são opcionais. O campo `minimum_esphome_version` contém metadados do ESPHome. Comece pelos valores do limiar e da janela sugeridos na documentação do modelo ou nos resultados da execução do notebook.
