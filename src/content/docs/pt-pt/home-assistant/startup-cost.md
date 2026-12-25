---
title: Impacto no arranque
description: Quanto tempo o Panel Assistant acrescenta ao arranque do Home Assistant e como consultar esse tempo no seu sistema.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

Nos testes em que todos os painéis responderam, o Panel Assistant 1.1 demorou entre 0,3 e 0,4 s durante o arranque do Home Assistant. Um painel bloqueado pode atrasar a configuração cerca de 2,6 s, ou 11,7 s na versão 1.0. Acrescentar painéis quase não aumenta esse tempo.

<a id="see-your-own-setup-time"></a>

## Consultar o tempo de configuração no seu sistema

É necessário o Panel Assistant 1.1. Acrescente o seguinte a `configuration.yaml`:

```yaml
logger:
  logs:
    custom_components.panel_assistant: info
```

Reinicie o Home Assistant. Abra **Definições → Sistema → Registos** e escolha **Mostrar registos em bruto** no menu. A linha com `Panel Assistant set up in` indica:

- o tempo de configuração do próprio Panel Assistant
- o número de painéis
- o tempo de configuração do painel mais lento
- quantos painéis não responderam a tempo

<a id="what-it-costs"></a>

## Quanto tempo demora

| Painéis | Todos os painéis respondem | Os painéis estão ligados, mas a aplicação não está em execução | Os painéis estão bloqueados |
| ------- | -------------------------- | -------------------------------------------------------------- | --------------------------- |
| 1       | 0,3 s                      | 0,1 s                                                          | 2,6 s                       |
| 10      | 0,3 s                      | 0,1 s                                                          | 2,6 s                       |
| 30      | 0,4 s                      | 0,2 s                                                          | 2,6 s                       |

Estes valores foram medidos no Panel Assistant 1.1 com painéis simulados. Cada valor é a mediana dos tempos de três arranques de uma instalação nova do Home Assistant.

Não foram feitas medições com painéis desligados. Conte com uma espera de até 2,5 s, como no caso de um painel bloqueado.

Numa instalação de grande dimensão do Home Assistant, com cerca de 200 integrações e dez painéis, o Home Assistant registou 8,3 s enquanto um dos painéis estava a reiniciar. Tratava-se de uma compilação de desenvolvimento da versão 1.1, anterior às alterações para reduzir o tempo de configuração.

<a id="when-a-panel-does-not-answer"></a>

## Quando um painel não responde

O Panel Assistant 1.1 espera no máximo 2,5 s pela primeira resposta de um painel e depois prossegue sem ela. As entidades do painel são atualizadas assim que este responde.
