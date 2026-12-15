---
title: Perfis de painel da comunidade
description: Perfis da comunidade para painéis sem perfil incluído na aplicação, como importar um em segurança e como ativar uma câmara que o perfil não declare.
sidebar:
  label: Visão geral
  order: 0
sourceCommit: 34b88776010eed59748deb0e3401eff345549535
---

Este catálogo reúne perfis fornecidos pela comunidade que não vêm incluídos no ha-paneld. A presença de um perfil no catálogo não significa que o ha-paneld funcione no equipamento comercial indicado tal como é vendido. Cada perfil pode retratar a reinstalação de um sistema específico, uma alteração do firmware ou uma única instalação comunicada, em vez do software original do fabricante.

Os perfis da comunidade não entram na correspondência automática de perfis incluídos na aplicação do painel. Transfira o ficheiro YAML individual e examine a origem, o firmware testado e as limitações. Siga os passos para a sua versão.

Antes de guardar, confirme que a verificação ou pré-visualização indica que todos os predicados de um grupo de correspondência completo concordam com os dados imutáveis do painel. Um nome coincidente não basta. A ativação nativa verifica estritamente essa identidade e rejeita capturas exclusivas inseguras do ecrã tátil, mas não testa antecipadamente todas as vias de acesso em funcionamento. Após o reinício controlado, os controladores de cada capacidade sondam as respetivas interfaces e permissões quando inicializados ou usados. As capacidades indisponíveis continuam indisponíveis, e a verificação de saúde no arranque determina se o candidato continua ativo ou se é revertido. Uma verificação, importação ou ativação bem-sucedida nunca prova que todas as capacidades declaradas funcionam.

<a id="trying-a-community-profile-safely"></a>

## Experimentar um perfil da comunidade em segurança

**Versão 1.0 publicada da aplicação do painel**

1. Abra a página do dispositivo no Home Assistant, selecione **Aceder** e abra <span lang="en">**Profile**</span>. Exporte a revisão ativa e faça uma cópia de segurança completa e atualizada do painel. Para uma ligação direta, use a porta HTTP que o painel indica (`http://<panel-ip>:8888/profiles` com a porta predefinida).
2. Transfira e inspecione o YAML. Confirme que o firmware exato e as alterações pressupostas correspondem ao painel que tem à sua frente.
3. Use <span lang="en">**Import**</span> e <span lang="en">**Validate YAML**</span> na página <span lang="en">**Profile**</span>. Pare se a identidade corresponder apenas em parte, se faltar um controlador compilado necessário ou se for indicado um mapeamento de entrada inseguro. A validação não prova que o hardware está acessível em funcionamento.
4. Use <span lang="en">**Save revision**</span> para guardar uma revisão local inativa. Guardar deixa o perfil em execução como está.
5. Teste e use <span lang="en">**Activate**</span> apenas quando alguém puder ver e tocar no painel, seguindo a [lista de verificação para testar perfis](/pt-pt/reference/profiles/testing/). A ativação está vinculada ao identificador de perfil, à revisão e ao hash de conteúdo exatos.
6. Depois do reinício, inspecione os resultados das capacidades em funcionamento e confirme a revisão ativa, os controlos previstos e as entidades do Home Assistant. Uma via indisponível deve continuar indisponível. Experimente <span lang="en">**Rollback**</span> antes de depender do perfil sem alguém presente. Se falhar a verificação de saúde no arranque, o painel pode voltar automaticamente à última revisão funcional conhecida.

No processo autónomo da versão 1.0, <span lang="en">**Use automatic**</span> restitui a correspondência com os perfis incluídos ou o perfil Generic.

**Versões de desenvolvimento do Panel Assistant 1.1 com uma aplicação do painel compatível**

1. Faça uma cópia de segurança completa e atualizada do painel e guarde o YAML exato do perfil ativo e do candidato. No Home Assistant, abra **Todos os painéis** → **Perfis**. Escolha o destino em **Verificar em**, cole no editor o YAML inspecionado e selecione **Verificar**. Aplique as mesmas verificações de identidade, compatibilidade e entrada antes de guardar.
2. Selecione **Guardar perfil** para guardar um perfil independente na biblioteca. Se editar um perfil partilhado, guardar pode atualizar os painéis que lhe estão atribuídos.
3. Com alguém presente junto ao dispositivo, use o botão **Experimentar em {panel}**, que mostra o nome do painel de teste. Confirme a revisão em execução, as capacidades e as entidades quando a aplicação regressar.
4. Em **Ferramentas do painel**, escolha o painel e abra **Recuperação**. Uma atribuição central ou política predefinida pode sobrepor-se à recuperação ou impedi-la. Com alguém ainda junto ao painel, confirme que existe uma via de recuperação e teste-a antes de depender do perfil sem ninguém presente.

<a id="enabling-the-camera-on-a-panel-whose-profile-does-not-declare-one"></a>

## Ativar a câmara num painel cujo perfil não a declare

A câmara é disponibilizada em qualquer painel que tenha uma: seja uma câmara declarada no perfil com `hardware.camera`, seja uma câmara identificada pelo Android num painel cujo perfil nada indica. Uma placa com câmara funcional, portanto, geralmente dispensa uma entrada no perfil. O grupo da câmara aparece em **Configurar** sem ser preciso editar YAML.

Três situações ainda a podem deixar indisponível. Em vez de desaparecer, o cartão da câmara em **Configurar** indica qual se aplica:

- **O perfil suprime a câmara.** `hardware.camera: false` é um terceiro estado deliberado, distinto de omitir a chave. Indica que o dispositivo encontrado não é uma câmara utilizável na divisão, como seria o caso de uma entrada de captura HDMI. Remova a linha ou defina-a como `true` para disponibilizar a câmara.
- **O Android não encontrou uma câmara.** Se o painel tiver uma, declare `hardware.camera: true` no perfil. A declaração prevalece sobre uma lista vazia. É também a solução se o serviço da câmara estiver disponível, mas a enumeração for pouco fiável.
- **A enumeração ainda não respondeu.** Isto não indica nada sobre o hardware. Aguarde alguns segundos e recarregue **Configurar**. Não precisa de editar nada.

Declarar uma câmara que a placa não expõe não causa danos. Uma sondagem leve em execução consulta a lista de identificadores de câmara do Android para indicar a capacidade. A câmara declarada continua disponível na interface, mas uma placa que não a exponha recusa abri-la e devolve a falha classificada `no_camera_id`, cuja ação indica que o perfil está incorreto. Isso não desestabiliza o painel.

Há um requisito associado. Por segurança, só se pode usar a câmara se o painel conseguir indicar à divisão que ela está aberta. Com o ecrã desligado, isso exige uma via independente do ecrã. Para captar imagens com o ecrã desligado, assegure uma via de indicação por LED funcional. Com o ecrã ligado, o indicador no ecrã pode satisfazer o requisito sem LED. Defina `hardware.camera_lens_offset_px` para que o indicador fique por baixo da objetiva, em vez de ao lado.

O resto do comportamento da câmara mantém-se. Fica desligada até ser ativada, o interruptor nunca é uma predefinição sugerida e a ativação pela entidade de câmara do Home Assistant pede aprovação no ecrã do painel. A definição da câmara em **Configurar** constitui uma via separada para o proprietário.

<a id="catalogue"></a>

## Catálogo

- [`community-cronos-lineageos18.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) (e `community-amazon-echo-show-lineageos18.yaml` na versão 1.1.0+ para `checkers`, `cronos`, `crown` e `rook`): rascunhos para LineageOS 18.1 instalado pelo proprietário em unidades Echo Show 5 / 8 e Echo Spot MT8163. O Fire OS de origem não é suportado. O rascunho `cronos` da versão 1.0 indicado na ligação usa `brightness-zero` para desligar o ecrã e é anterior às verificações LineageOS da versão 1.1.0; na versão 1.1.0+, ambos os rascunhos exigem `ro.product.system.device` e uma identidade de compilação LineageOS (pelo que o Fire OS de origem nunca corresponde), passam a usar `KEYCODE_SLEEP` para desligar o ecrã porque a retroiluminação da classe LED da MediaTek não tem `bl_power` e mantêm o interruptor da tampa de privacidade da câmara só de leitura. O desbloqueio, a instalação de firmware e a manutenção de ROM estão fora do âmbito do projeto. Veja as [notas de evidência específicas do perfil](/pt-pt/reference/profiles/community/echo-show-5-gen2/).
- [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml): rascunho para LineageOS 15.1 (Android 8.1) instalado pelo proprietário no Lenovo ThinkSmart View. O rascunho `0.3.0` indicado na ligação corresponde a `lenovo starview` / `starfire` e seleciona a suspensão Android por `KEYCODE_SLEEP` porque, com brilho zero, o ecrã fica visivelmente aceso; a revisão `0.4.0` do perfil (para a aplicação do painel 1.1.0+) acrescenta a verificação `ro.lineage.device=starfire`, pelo que o firmware Lenovo de origem nunca corresponde. Regista que o toque não reativa o painel, mas um botão de volume reativa-o, e a confirmação do colaborador de que o Home Assistant consegue reduzir o brilho, desligar totalmente o ecrã e voltar a reativá-lo. Veja as [notas de evidência específicas do perfil](/pt-pt/reference/profiles/community/lenovo-thinksmart-view/).
- [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml): rascunho para o Sunworld YC-SM55P de 5,5 polegadas de um colaborador, com placa Portworld P76S01. Regista a identidade RK3576S confirmada pelo firmware e mecanismos de controlo Android conservadores, mas deixa os sensores opcionais e a câmara desativados até haver testes físicos. A identidade genérica da compilação Rockchip não permite uma seleção automática em segurança. Veja as [notas de evidência específicas do perfil](/pt-pt/reference/profiles/community/sunworld-yc-sm55p/) (em inglês).

Para o formato dos perfis, as fronteiras de confiança e os requisitos de contribuição, consulte o [guia de perfis em execução](/pt-pt/reference/profiles/) (em inglês, se a tradução ainda não estiver disponível), a [referência do formato](/pt-pt/reference/profiles/format/), a [lista de verificação dos testes](/pt-pt/reference/profiles/testing/) e o [guia de partilha](/pt-pt/reference/profiles/sharing/).
