---
title: Innan du tar bort ha-paneld
description: Vad som händer när du tar bort ha-paneld, vilka paneler och firmwareversioner som kan förlora åtkomsten till Android-inställningarna och vad du bör kontrollera först.
---

<div id="removal-this-panel" class="removal-this-panel" hidden>
<p><strong>Din panel:</strong> <span id="removal-this-panel-name"></span></p>
<p id="removal-this-panel-verdict"></p>
</div>

Öppna panelens meny **Konfigurera** i Home Assistant, välj **Ta bort från den här panelen** (**Remove from this panel**) och läs varningen innan du skickar formuläret. I Panel Assistant 0.9 heter alternativet **Remove ha-paneld from this panel**. Efter borttagning kan du på vissa paneler varken öppna Android-inställningarna eller återställa nätverksfelsökning från panelens startskärm. Du kan behöva använda tillverkarens återställningsmetod innan du kan installera om Panel Assistant, till exempel genom att logga in på ett konto hos tillverkaren eller ansluta en dator via USB.

När borttagningen lyckas försvinner panelen även från Home Assistant. Panelens enhetssida har också knappen **Ta bort från den här panelen** (**Remove from this panel**). Den skapar en väntande begäran under **Inställningar → System → Lagningar** och lämnar panelen som den är. I Panel Assistant 1.0.7 heter reparationen **Remove Panel Assistant from &lt;panel&gt;**. I förhandsversionen av 1.1 heter den **Bekräfta att Panel Assistant ska tas bort från &lt;panel&gt;** (**Confirm removal of Panel Assistant from &lt;panel&gt;** på engelska). Välj **Behåll Panel Assistant** (**Keep Panel Assistant**) i reparationens meny för att återkalla begäran. Om du vill fortsätta väljer du **Ta bort Panel Assistant** (**Remove Panel Assistant**), läser varningen och väljer **Bekräfta** (**Submit**). Om reparationen ber dig att godkänna Home Assistant på panelen följer du anvisningarna och bekräftar sedan borttagningen igen när formuläret visas på nytt.

Om du tar bort panelens post i Home Assistant förblir ha-paneld installerat. Använd alternativet ovan för att avinstallera appen innan du tar bort posten.

Om du redan har tagit bort posten lägger du till panelen igen i Home Assistant och använder därefter alternativet ovan.

Läs avsnittet om din panel innan du bekräftar.

<a id="what-removal-does"></a>

## Vad som händer vid borttagning

1. Panel Assistant försöker lämna tillbaka startskärmen till panelens egen startapp och återaktivera tillverkarappar som den stängt av.
2. Före avinstallationen kontrollerar Panel Assistant att en annan startapp hanterar startskärmen. Om överlämningen misslyckas avbryter Panel Assistant före avinstallationen. Vissa av tillverkarens appar eller inställningar kan redan ha ändrats.
3. Panel Assistant försöker återställa de tillverkar- och skärminställningar som ändrades vid installationen. Om inställningarna inte kan återställas loggar Panel Assistant en varning och kan ändå avinstallera ha-paneld. Omedelbart före avinstallationen kontrollerar Panel Assistant på nytt att en annan startapp hanterar startskärmen. När ha-paneld avinstalleras raderas appens inställningar från panelen.
4. När borttagningen lyckas tas även panelens post bort från Home Assistant.

Om borttagningen avbryts under arbetets gång följer du anvisningarna i felmeddelandet innan du försöker igen. Panel Assistant kontrollerar panelens aktuella tillstånd vid nästa försök.

<a id="reinstalling-this-panel"></a>

## Installera om Panel Assistant på panelen

Återställ först åtkomsten till felsökning med hjälp av avsnittet om din panel nedan och guiden [Förbered en panel](/sv/install/prepare-a-panel/#1-developer-options-and-debugging-are-on). Följ sedan [Lägg till en panel](/sv/install/installing-ha-paneld/) för att installera Panel Assistant på nytt. Borttagningen raderar appens inställningar. Inställningarna kommer inte tillbaka vid en ominstallation.

<a id="why-a-panel-can-get-stuck"></a>

## Varför en panel kan bli låst

Om funktionen för att behålla nätverks-ADB är aktiverad och stöds kan ha-paneld återställa nätverks-ADB efter en omstart. Det stödet försvinner när appen tas bort, och tillverkarens firmware kan stänga av felsökning, även efter en omstart.

Om nätverksfelsökningen stängs av beror vägen tillbaka på panelen och dess firmware. Ett steg kan vara att öppna Android-inställningarna. Vissa paneler kräver en tillverkarapp eller en USB-anslutning.

## Sonoff NSPanel Pro

<div class="removal-make" data-make="sonoff">

Från eWeLinks startskärm går det inte att öppna Android-inställningarna. Firmwareversionen avgör därför hur svårt det är att aktivera felsökningen igen.

- **Firmware 4.0.0 och senare.** Sonoff lade till F-Droid i panelens meny. Appar som installeras därifrån kan öppnas från menyn. Installera en appstartare från F-Droid innan du tar bort ha-paneld. Den listar Android-inställningarna bland panelens appar så att du kan slå på felsökningen senare.
- **Firmware äldre än 4.0.0.** Det finns ingen appbutik och det går inte att öppna Android-inställningarna från panelen. Om panelen redan är kopplad till ett eWeLink-konto kan du slå på felsökningen från eWeLink-appen på telefonen. Tryck på _Device ID_ i panelens enhetsinställningar tills _Developer mode_ visas och aktivera sedan ADB där. Det är inte säkert att det går att koppla panelen till ett konto senare. På en panel förblev parkopplingskoden nedtonad i vänteläget. Om panelen saknar kopplat konto är den återstående vägen att starta i återställningsläge med en dator ansluten via USB. Se [Få åtkomst via ADB och root](/sv/hardware/panels/sonoff/#gaining-adb-and-root-access). Om panelen är kopplad till eWeLink uppdaterar du den där till 4.0.0 eller senare innan du tar bort ha-paneld.

Jämför firmwareversionen som visas i eWeLink-appen och Panel Assistant, exempelvis 4.0.12. Det interna värdet `ro.product.version` används inte i jämförelsen. Se [Skillnader mellan firmwareversioner](/sv/hardware/panels/sonoff/#firmware-quirks-by-version).

</div>

## Shelly Wall Display

<div class="removal-make" data-make="shelly">

Shellys startskärm kan inte öppna Android-inställningarna. På X2i kan du låsa upp utvecklaralternativen från Shellys inställningsapp. Se [Lås upp utvecklarläget](/sv/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode). På övriga Wall Display-modeller har någon sådan väg inte bekräftats. Räkna med att du inte kan gå tillbaka efter borttagningen om du inte vet hur du återaktiverar felsökning.

</div>

## Tuya TPA10

<div class="removal-make" data-make="tuya">

Öppna utvecklaralternativen från panelens inställningsapp genom att trycka sju gånger på versionsnumret. Felsökning via USB fungerar genom diagnostikappen. Se [Få åtkomst via ADB och root](/sv/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access). Om nätverksfelsökningen har stängts av behöver du upprepa USB-steget för att aktivera den igen.

</div>

<a id="other-panels"></a>

## Andra paneler

<div class="removal-make" data-make="other">

Kontrollera hur du aktiverar felsökning igen för just din panel och firmware innan du tar bort ha-paneld. Om metoden går via Android-inställningarna behöver du säkerställa att du fortfarande kan öppna dem från panelens egen startskärm eller via en annan startapp.

</div>

<a id="check-before-you-remove"></a>

## Kontrollera före borttagning

- **Kontrollera firmwareversionen.** Panel Assistant visar den överst på sidan när den länkar hit. Välj **Besök** på panelens enhetssida i Home Assistant för att öppna ha-panelds egen sida, till exempel `http://<panel>:8888` med standardporten. Där visas versionen under _Firmware_.
- **Ta reda på hur du återaktiverar felsökning** för din panel och firmware enligt avsnitten ovan.
- **Behåll en startapp som öppnar Android-inställningarna** om tillverkarens startskärm saknar den möjligheten.
- **Starta inte om panelen** mellan borttagningen av ha-paneld och det du fortfarande behöver felsökning till.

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
    const name = [make, model].filter(Boolean).join(' ') || 'Okänd panel';
    document.getElementById('removal-this-panel-name').textContent =
      fw ? `${name}, firmware ${fw}` : name;
    let verdict = 'Se avsnittet om din panel nedan.';
    if (key === 'sonoff' && fw && /^\d+(\.\d+)*$/.test(fw)) {
      const major = Number(fw.split('.')[0]);
      verdict =
        major >= 4
          ? 'Den här firmwareversionen har F-Droid i menyn. Installera en appstartare därifrån innan du tar bort ha-paneld.'
          : 'Den här firmwareversionen ger ingen åtkomst till Android-inställningarna från panelen. För att återaktivera felsökning behöver du eWeLink-appen på telefonen och en panel som redan är kopplad till ett konto, eller starta panelen i återställningsläge med en dator. Om panelen är kopplad till ett konto uppdaterar du den först till 4.0.0 eller senare.';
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
