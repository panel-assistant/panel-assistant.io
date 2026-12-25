---
title: Antes de remover o ha-paneld
description: Saiba o que acontece ao remover o ha-paneld, em que painéis e versões de firmware pode perder o acesso às Definições do Android e o que verificar primeiro.
---

<div id="removal-this-panel" class="removal-this-panel" hidden>
<p><strong>O seu painel:</strong> <span id="removal-this-panel-name"></span></p>
<p id="removal-this-panel-verdict"></p>
</div>

Para remover o ha-paneld, abra o menu **Configurar** do painel no Home Assistant, escolha **Remover deste painel** e leia o aviso antes de enviar o formulário. No Panel Assistant 1.0.7, a opção chama-se <span lang="en">**Remove from this panel**</span>. Na versão 0.9, chama-se <span lang="en">**Remove ha-paneld from this panel**</span>. Em alguns painéis, depois da remoção, deixa de ser possível aceder às Definições do Android ou à depuração pela rede a partir do ecrã inicial. Pode ter de usar o método de recuperação do fabricante antes de reinstalar o Panel Assistant, por exemplo iniciando sessão numa conta do fabricante ou ligando um computador por USB.

Quando a remoção é concluída, o painel é eliminado do Home Assistant. A página do dispositivo também tem um botão **Remover deste painel** (no Panel Assistant 1.0.7, <span lang="en">**Remove from this panel**</span>). Ao carregar no botão, é criado um pedido de remoção pendente em **Configuração → Sistema → Correções**, sem alterar o painel. No Panel Assistant 1.0.7, a Reparação chama-se <span lang="en">**Remove Panel Assistant from &lt;panel&gt;**</span>. Na versão de pré-lançamento 1.1, chama-se **Confirmar a remoção do Panel Assistant de &lt;painel&gt;**. Para cancelar o pedido, escolha **Manter o Panel Assistant** (na versão 1.0.7, <span lang="en">**Keep Panel Assistant**</span>) no menu da Reparação. Para avançar, escolha **Remover o Panel Assistant** (na versão 1.0.7, <span lang="en">**Remove Panel Assistant**</span>), leia o aviso e selecione **Enviar**. Se a Reparação pedir que autorize o Home Assistant no painel, siga as instruções e volte a confirmar a remoção quando o formulário de confirmação reaparecer.

Eliminar a entrada do painel no Home Assistant deixa o ha-paneld instalado. Antes de eliminar a entrada, remova a aplicação com a opção descrita acima.

Se já eliminou a entrada, volte a adicionar o painel no Home Assistant e use a opção de remoção descrita acima.

Leia a secção do seu painel antes de confirmar.

<a id="what-removal-does"></a>

## O que acontece durante a remoção

1. O Panel Assistant tenta devolver o ecrã inicial ao lançador do painel e voltar a ativar as aplicações do fabricante que desativou.
2. Antes de desinstalar a aplicação, o Panel Assistant verifica se outro lançador está a controlar o ecrã inicial. Se a devolução falhar, interrompe a remoção antes de desinstalar. Algumas aplicações ou definições do fabricante podem já ter sido alteradas.
3. O Panel Assistant tenta repor as definições do fabricante e do ecrã que aplicou durante a instalação. Se não conseguir repô-las, regista um aviso e ainda pode desinstalar o ha-paneld. Imediatamente antes de desinstalar, verifica novamente se o ecrã inicial está sob o controlo de outro lançador. A desinstalação elimina as definições do ha-paneld do painel.
4. Quando a remoção é concluída, a entrada do painel também é eliminada do Home Assistant.

O Panel Assistant deixa inalteradas a depuração pela rede e as eventuais atualizações do motor do navegador. No entanto, o firmware do painel pode desativar a depuração mais tarde. Para remover também o Panel Assistant do Home Assistant, consulte [Remover a integração](#remover-a-integração).

Se a remoção parar a meio, siga as instruções do erro antes de tentar novamente. Na tentativa seguinte, o Panel Assistant verifica o estado atual do painel.

<a id="reinstalling-this-panel"></a>

## Reinstalar neste painel

Recupere primeiro o acesso à depuração com a secção do seu painel abaixo e o guia [Preparar um painel](/pt-pt/install/prepare-a-panel/#1-developer-options-and-debugging-are-on). Em seguida, siga [Adicionar um painel](/pt-pt/install/installing-ha-paneld/) para voltar a instalar o Panel Assistant. A remoção elimina as definições da aplicação. A reinstalação, por si só, não as repõe. [Transfira uma cópia de segurança por sua iniciativa](/pt-pt/manage/install-safety/#backed-up-before-app-updates) antes de remover a aplicação.

O Panel Assistant 1.1 conserva ainda as cópias de segurança que tem do painel durante 30 dias após a remoção do painel. Depois de voltar a adicionar o painel, um administrador pode abrir **Todos os painéis** → **Cópias de segurança** na barra lateral do Panel Assistant e escolher uma cópia em **Restaurar a partir de outro painel**. O Panel Assistant 1.0 elimina as suas cópias de segurança quando o painel é removido.

<a id="why-a-panel-can-get-stuck"></a>

## Porque pode ficar sem acesso à depuração

Se a persistência do ADB pela rede for compatível e estiver ativa, o ha-paneld pode restabelecer esse acesso após um reinício. Depois da remoção, essa função deixa de estar disponível e o firmware do fabricante pode desativar a depuração, inclusive após um reinício.

Se a depuração pela rede for desativada, a forma de a recuperar depende do painel e do firmware. Abrir as Definições do Android pode ser um dos passos. Alguns painéis precisam de uma aplicação do fabricante ou de uma ligação USB.

## Sonoff NSPanel Pro

<div class="removal-make" data-make="sonoff">

O ecrã inicial da eWeLink não dá acesso às Definições do Android. A versão do firmware determina como pode recuperar a depuração.

- **Firmware 4.0.0 e posterior:** a Sonoff adicionou uma entrada para o F-Droid ao menu do painel. As aplicações instaladas a partir do F-Droid abrem nesse menu. Antes de remover o ha-paneld, instale um lançador de aplicações a partir do F-Droid. Trata-se de uma aplicação que lista as restantes aplicações do painel. Abra o lançador e verifique se consegue abrir as Definições do Android a partir dele para poder voltar a ativar a depuração mais tarde. Se não conseguir, experimente outro lançador antes de remover o ha-paneld.
- **Firmware anterior a 4.0.0:** o painel não tem loja de aplicações nem acesso às Definições do Android. Se já estiver associado a uma conta eWeLink, volte a ativar a depuração na aplicação eWeLink no telemóvel. Nas definições do dispositivo, toque em _Device ID_ até aparecer _Developer mode_ e ative aí o ADB. Pode não conseguir associar o painel a uma conta mais tarde. Num painel, o código de emparelhamento ficou cinzento e não chegou a ficar disponível. Se não houver uma conta associada ou se _Developer mode_ nunca aparecer, resta arrancar em modo de recuperação com um computador ligado por USB. **Esta operação apaga as aplicações e as definições do painel** e reinstala o firmware da partição de recuperação do painel. Muitas vezes, trata-se da versão mais antiga com que o painel foi fornecido. Consulte [Obter acesso ADB e root](/pt-pt/hardware/panels/sonoff/#gaining-adb-and-root-access). Se o painel estiver associado à eWeLink, atualize-o aí para a versão 4.0.0 ou posterior antes de remover o ha-paneld.

Para comparar versões, consulte o número apresentado na aplicação eWeLink e no Panel Assistant, como 4.0.12. O valor interno de `ro.product.version` não serve para esta comparação. Consulte as [particularidades de cada versão do firmware](/pt-pt/hardware/panels/sonoff/#firmware-quirks-by-version).

</div>

## Shelly Wall Display

<div class="removal-make" data-make="shelly">

O ecrã inicial da Shelly não dá acesso às Definições do Android. No X2i, as opções de programador são desbloqueadas na aplicação de definições da Shelly. Consulte [Desbloquear o modo de programador](/pt-pt/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode). Nos outros modelos Wall Display, ainda não foi confirmado um método equivalente. Conte com a possibilidade de a remoção ser irreversível, a menos que saiba como voltar a ativar a depuração.

</div>

## Tuya TPA10

<div class="removal-make" data-make="tuya">

Para abrir as opções de programador, toque sete vezes no número da versão nas Definições do painel. A depuração por USB funciona através da aplicação de diagnóstico. Consulte [Obter acesso ADB e root](/pt-pt/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access). Se a depuração pela rede tiver sido desativada, repita o passo por USB para a voltar a ativar.

</div>

<a id="other-panels"></a>

## Outros painéis

<div class="removal-make" data-make="other">

Antes de remover o ha-paneld, confirme como voltar a ativar a depuração no seu painel com a versão de firmware que tem instalada. Se o método passar pelas Definições do Android, confirme que ainda as consegue abrir a partir do ecrã inicial do próprio painel ou de outro lançador.

</div>

<a id="check-before-you-remove"></a>

## O que verificar antes de remover

- **Identifique a versão de firmware.** Quando o Panel Assistant abre uma ligação para esta página, a versão aparece no topo. Selecione **Aceder** na página do dispositivo no Home Assistant para abrir a página do próprio ha-paneld, por exemplo `http://<panel>:8888` com a porta predefinida. A versão aparece como _Firmware_.
- **Confirme como recuperar o acesso à depuração** no seu painel e firmware, na secção acima.
- **Mantenha um lançador que abra as Definições do Android** se o ecrã inicial do fabricante não permitir abri-las.
- **Não reinicie o painel** entre a remoção do ha-paneld e qualquer operação para a qual ainda precise de depuração.

## Remover a integração

1. Remova primeiro o ha-paneld de todos os painéis conforme descrito no início desta página. Desinstalar a integração não remove a aplicação dos painéis.
2. No Panel Assistant 1.1, abra **Cópias de segurança** na barra lateral do Panel Assistant e elimine as cópias que não quer guardar. Faça-o antes de reiniciar o Home Assistant. Quando já não houver painéis, a opção na barra lateral não voltará a aparecer após o reinício. Uma vez desinstalada, a integração deixa de poder eliminar cópias de segurança antigas por si.
3. No Home Assistant 2026.11 ou posterior, abra o Panel Assistant em **Configuração** → **Marketplace** e escolha **Desinstalar** no menu de três pontos. Em versões anteriores, abra o HACS e escolha **Remover** no menu de três pontos do Panel Assistant.
4. Reinicie o Home Assistant.

Alguns ficheiros de definições do Panel Assistant ficam na pasta de configuração do Home Assistant juntamente com as cópias de segurança que guardou. O Panel Assistant 1.1 pode também ter criado um utilizador no Home Assistant com o nome **Panel Assistant**. Esse utilizador mantém-se e pode eliminá-lo.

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
          : 'Esta versão de firmware não permite abrir as Definições do Android a partir do painel. Para recuperar a depuração, use a aplicação eWeLink no telemóvel se o painel já estiver associado a uma conta ou arranque em modo de recuperação com um computador. O arranque em modo de recuperação apaga as aplicações e as definições do painel. Se já estiver associado, atualize primeiro para a versão 4.0.0 ou posterior.';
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
