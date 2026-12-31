---
title: Antes de remover o ha-paneld
description: Saiba o que acontece ao remover o ha-paneld, em que painéis e versões de firmware pode perder o acesso às Definições do Android e o que verificar primeiro.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

O painel deixou de funcionar? Para fazer esta remoção, o painel tem de estar a funcionar. Consulte [Substituir um painel avariado](/pt-pt/manage/replace-a-panel/) antes de eliminar a respetiva entrada.

<div id="removal-this-panel" class="removal-this-panel" hidden>
<p><strong>O seu painel:</strong> <span id="removal-this-panel-name"></span></p>
<p id="removal-this-panel-verdict"></p>
</div>

:::caution
Em alguns painéis, depois da remoção, deixa de ser possível aceder às Definições do Android ou à depuração pela rede a partir do ecrã inicial do painel. Para reinstalar, pode ter de recorrer a um método de recuperação, como uma conta do fabricante ou um computador ligado por USB.
:::

1. Leia a secção do seu painel: [Sonoff NSPanel Pro](#sonoff-nspanel-pro), [Shelly Wall Display](#shelly-wall-display), [Tuya TPA10](#tuya-tpa10) ou [outros painéis](#other-panels).
2. [Transfira uma cópia de segurança](/pt-pt/manage/install-safety/#backed-up-before-app-updates). A desinstalação elimina as definições do ha-paneld do painel.
3. No Home Assistant, abra **Configuração → Dispositivos e serviços → Panel Assistant** e selecione **Configurar** para o painel. Escolha **Remover deste painel** (**Remover o ha-paneld deste painel** na versão 0.9).
4. Leia o aviso e envie o formulário.

Quando a remoção é concluída, o painel é eliminado do Home Assistant. Para remover também o Panel Assistant, consulte [Remover a integração](#removing-the-integration).

Depois da remoção, não reinicie o painel enquanto ainda precisar da depuração, por exemplo para reinstalar. O firmware do painel pode desativá-la.

A página do dispositivo também tem um botão **Remover deste painel**. Nada muda até [confirmar a correção](/pt-pt/home-assistant/repairs/#remove-panel-assistant-from-panel) em **Configuração → Sistema → Correções**.

Na versão 1.0.7, a correção chama-se **Remover o Panel Assistant de &lt;painel&gt;**. Na versão de pré-lançamento 1.1, chama-se **Confirmar a remoção do Panel Assistant de &lt;painel&gt;**.

Eliminar a entrada do painel no Home Assistant deixa o ha-paneld instalado. Antes de eliminar a entrada, remova a aplicação com a opção descrita acima.

Se já eliminou a entrada, volte a adicionar o painel no Home Assistant e use a opção de remoção descrita acima.

<a id="find-your-firmware-version"></a>

## Consultar a versão do firmware

Selecione **Aceder** na página do dispositivo no Home Assistant, abra **Painel de controlo** e procure _Firmware_. Num Sonoff, use esse número, por exemplo 4.0.12, e não o da _Versão do produto_.

Num Shelly Wall Display, _Firmware_ indica o número da versão da Shelly a partir da versão 1.1.0-rc2 da aplicação do painel. Nas versões anteriores, não indica esse número. Num X2i, abra **Definições → Geral → Acerca do dispositivo** na própria aplicação Definições da Shelly e consulte **Versão do firmware**.

## Sonoff NSPanel Pro

<div class="removal-make" data-make="sonoff">

O ecrã inicial da eWeLink não dá acesso às Definições do Android. Os passos a seguir dependem da [versão do firmware](/pt-pt/hardware/panels/sonoff/#firmware-quirks-by-version).

**Firmware 4.0.0 e posterior**

1. Abra o F-Droid no menu do painel e instale um lançador de aplicações, uma aplicação que lista as restantes aplicações do painel.
2. Abra o lançador no mesmo menu e verifique se consegue abrir as Definições do Android a partir dele. Se não conseguir, experimente outro lançador antes de remover o ha-paneld.

**Firmware anterior a 4.0.0**

O painel não tem loja de aplicações nem acesso às Definições do Android.

- **Associado à eWeLink:** antes da remoção, atualize o painel na eWeLink para a versão 4.0.0 ou posterior e siga os passos acima. Se removeu o ha-paneld sem atualizar, volte a ativar a depuração na aplicação eWeLink no telemóvel. Nas definições do dispositivo do painel, toque em _ID do dispositivo_ até aparecer _Modo de programador_ e ative aí o ADB.
- **Sem associação à eWeLink ou se o _Modo de programador_ nunca aparecer:** resta arrancar em modo de recuperação com um computador ligado por USB. **Esta operação apaga as aplicações e as definições do painel.** Também reinstala o firmware da partição de recuperação, muitas vezes uma versão mais antiga.

Pode não conseguir associar o painel a uma conta mais tarde. Para saber como fazer a recuperação, consulte [Obter acesso adb e root](/pt-pt/hardware/panels/sonoff/#gaining-adb-and-root-access).

</div>

## Shelly Wall Display

<div class="removal-make" data-make="shelly">

O ecrã inicial da Shelly não dá acesso às Definições do Android.

- **X2i:** nas versões anteriores do firmware, era possível desbloquear as opções de programador na aplicação de definições da Shelly. Segundo um proprietário, este método deixou de funcionar na versão 2.8.4. Consulte [Desbloquear o modo de programador](/pt-pt/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode).
- **Outros modelos Wall Display:** ainda não foi confirmado um método equivalente. Considere a remoção irreversível, a menos que saiba como voltar a ativar a depuração.

</div>

## Tuya TPA10

<div class="removal-make" data-make="tuya">

Para abrir as opções de programador, toque sete vezes no número da versão nas Definições do painel. A depuração por USB funciona através da aplicação de diagnóstico. Consulte [Obter acesso adb e root](/pt-pt/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access). Se a depuração pela rede tiver sido desativada, repita o passo por USB para a voltar a ativar.

</div>

<a id="other-panels"></a>

## Outros painéis

<div class="removal-make" data-make="other">

Antes de remover o ha-paneld, confirme como voltar a ativar a depuração. Se precisar das Definições do Android, verifique se consegue abri-las a partir do ecrã inicial do próprio painel ou de outro lançador.

</div>

<a id="opening-android-settings-from-ha-paneld"></a>

## Abrir as Definições do Android a partir do ha-paneld

Enquanto estiver instalado, o ha-paneld permite abrir as Definições do Android mesmo que o ecrã inicial do fabricante não o permita. Depois de remover o ha-paneld, deixa de ter essa possibilidade.

1. Se a barra de navegação do ha-paneld estiver oculta, deslize o dedo para cima a partir da margem inferior do ecrã para a mostrar.
2. Se não houver barra ou se faltar o botão **Lançador**, abra **Configurar** na página do próprio ha-paneld. Defina **Modo da barra de navegação** como **Sempre ativa**.
3. Toque em **Lançador**, o botão com o robô do Android.
4. Toque em **Definições**. Se abrir outro lançador, procure aí as Definições.

Se abrir o ecrã inicial do fabricante, volte a selecionar a opção automática em **Aplicação de lançamento** na página **Configurar**.

Se o painel de controlo voltar a aparecer sozinho, abra as definições avançadas em **Configurar**. Desative **Bloquear o Android no painel de controlo** (**Bloqueio de quiosque** antes da versão 0.9.6).

Num Shelly Wall Display, é necessário o ha-paneld 0.9.9 ou posterior. Este método só foi verificado num X2i.

Se não conseguir aceder às Definições do Android desta forma, não desinstale o ha-paneld manualmente.

<a id="what-removal-does"></a>

## O que acontece durante a remoção

1. O Panel Assistant tenta repor o lançador do próprio painel e voltar a ativar as aplicações do fabricante que desativou.
2. Se o ecrã inicial não tiver voltado a ser controlado por outro lançador, o Panel Assistant interrompe a remoção antes de desinstalar a aplicação. Algumas aplicações ou definições do fabricante podem já ter sido alteradas.
3. O Panel Assistant tenta repor as definições do fabricante e do ecrã que alterou durante a instalação. Mesmo que não consiga repô-las, o Panel Assistant pode desinstalar o ha-paneld.
4. Verifica novamente o ecrã inicial e desinstala o ha-paneld.

A partir da versão 1.1.0-rc2, a remoção também reverte qualquer atualização do motor do navegador instalada com a versão 1.1.0-rc2 ou posterior da aplicação do painel. As restantes permanecem no painel. O próprio firmware do painel pode desativar a depuração pela rede mais tarde, inclusive após um reinício.

Se a remoção parar a meio, siga as instruções do erro antes de tentar novamente.

<a id="reinstalling-this-panel"></a>

## Reinstalar neste painel

1. Volte a ativar a depuração. Consulte a secção do seu painel acima e [Preparar um painel](/pt-pt/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).
2. Siga os passos de [Adicionar um painel](/pt-pt/install/installing-ha-paneld/).
3. [Restaure as suas definições](/pt-pt/manage/install-safety/#backed-up-before-app-updates) a partir da cópia de segurança que transferiu.

O Panel Assistant 1.0 elimina as suas cópias de segurança quando o painel é removido. O Panel Assistant 1.1 conserva as cópias de segurança do painel removido durante 30 dias.

Na versão 1.1, um administrador pode restaurar uma dessas cópias depois de voltar a adicionar o painel. Na barra lateral do Panel Assistant, abra **Todos os painéis**, **Cópias de segurança**, **Restaurar a partir de outro painel**.

<a id="removing-the-integration"></a>

## Remover a integração

1. Remova primeiro o ha-paneld de todos os painéis. Desinstalar a integração não remove a aplicação dos painéis.
2. No Panel Assistant 1.1, abra **Cópias de segurança** na barra lateral do Panel Assistant e elimine as cópias que não quer guardar. Quando já não houver painéis, esta opção desaparece da barra lateral após um reinício.
3. No Home Assistant 2026.11 ou posterior, abra o Panel Assistant em **Configuração**, **Marketplace** e escolha **Desinstalar** no menu de três pontos. Em versões anteriores, abra o Panel Assistant no HACS e escolha **Remover** nesse menu.
4. Reinicie o Home Assistant.

Alguns ficheiros de definições ficam na pasta de configuração do Home Assistant juntamente com as cópias de segurança que guardou. Pode eliminar o utilizador **Panel Assistant** que a versão 1.1 poderá ter criado.

<script>
  // Panel Assistant links here with the panel's make, model and firmware
  // (make, model, fw). Each is optional; an unrecognised value is ignored.
  (() => {
    const query = new URLSearchParams(location.search);
    const clean = (value) =>
      value && /^[0-9A-Za-z][0-9A-Za-z ._+-]{0,79}$/.test(value) ? value : null;
    const make = clean(query.get('make'));
    const model = clean(query.get('model'));
    const fw = clean(query.get('fw'));
    const lower = (make || '').toLowerCase();
    const key = ['sonoff', 'shelly', 'tuya'].find((name) => lower.includes(name));
    if (!make && !fw) return;
    const box = document.getElementById('removal-this-panel');
    const name = [make, model].filter(Boolean).join(' ') || 'Painel desconhecido';
    document.getElementById('removal-this-panel-name').textContent =
      fw ? `${name}, versão de firmware ${fw}` : name;
    let verdict = 'Consulte a secção do seu painel abaixo.';
    if (key === 'sonoff' && fw && /^\d+(\.\d+)*$/.test(fw)) {
      const major = Number(fw.split('.')[0]);
      verdict =
        major >= 4
          ? 'O menu deste firmware inclui o F-Droid. Antes de remover o ha-paneld, instale um lançador de aplicações a partir do F-Droid e verifique se permite abrir as Definições do Android.'
          : 'Esta versão de firmware não permite abrir as Definições do Android a partir do painel. Para recuperar a depuração, use a aplicação eWeLink no telemóvel se o painel já estiver associado a uma conta ou arranque em modo de recuperação com um computador. O arranque em modo de recuperação apaga todos os dados do painel. Se o painel já estiver associado a uma conta, atualize-o primeiro para a versão 4.0.0 ou posterior.';
    }
    document.getElementById('removal-this-panel-verdict').textContent = verdict;
    box.hidden = false;
    const section = document.querySelector(`.removal-make[data-make="${key || 'other'}"]`);
    if (section) section.classList.add('removal-make-match');
  })();
</script>

<style>
  .removal-this-panel {
    border: 2px solid var(--sl-color-accent);
    border-radius: 0.5rem;
    padding: 0.5rem 1rem;
  }
  .removal-make-match {
    border-inline-start: 4px solid var(--sl-color-accent);
    padding-inline-start: 1rem;
  }
</style>
