---
title: Innan du tar bort ha-paneld
description: Vad som händer när du tar bort ha-paneld, vilka paneler och firmwareversioner som kan förlora åtkomsten till Android-inställningarna och vad du bör kontrollera först.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Har panelen slutat fungera? För att ta bort ha-paneld på det här sättet behöver du en fungerande panel. Se [Byt ut en trasig panel](/sv/manage/replace-a-panel/) innan du tar bort panelens post.

<div id="removal-this-panel" class="removal-this-panel" hidden>
<p><strong>Din panel:</strong> <span id="removal-this-panel-name"></span></p>
<p id="removal-this-panel-verdict"></p>
</div>

:::caution
Efter borttagningen kan du på vissa paneler varken öppna Android-inställningarna eller återaktivera nätverksfelsökning från panelens startskärm. För att installera om appen kan du då behöva använda en återställningsmetod, till exempel ett konto hos tillverkaren eller en dator ansluten via USB.
:::

1. Läs avsnittet om din panel: [Sonoff NSPanel Pro](#sonoff-nspanel-pro), [Shelly Wall Display](#shelly-wall-display), [Tuya TPA10](#tuya-tpa10) eller [andra paneler](#other-panels).
2. [Ladda ned en säkerhetskopia](/sv/manage/install-safety/#backed-up-before-app-updates). När du avinstallerar ha-paneld raderas appens inställningar från panelen.
3. Öppna **Inställningar → Enheter och tjänster → Panel Assistant** i Home Assistant och välj **Konfigurera** för panelen. Välj **Ta bort från den här panelen** (**Ta bort ha-paneld från den här panelen** i 0.9).
4. Läs varningen och skicka sedan formuläret.

När borttagningen lyckas försvinner panelen även från Home Assistant. Om du också vill ta bort Panel Assistant, se [Ta bort integrationen](#removing-the-integration).

Starta inte om panelen efter borttagningen så länge du fortfarande behöver felsökning, till exempel för att installera om appen. Panelens firmware kan stänga av felsökningen.

Panelens enhetssida har också knappen **Ta bort från den här panelen**. Inget ändras förrän du [bekräftar reparationen](/sv/home-assistant/repairs/#remove-panel-assistant-from-panel) under **Inställningar → System → Reparationer**.

I 1.0.7 heter reparationen **Ta bort Panel Assistant från &lt;panel&gt;**. I förhandsversionen av 1.1 heter den **Bekräfta att Panel Assistant ska tas bort från &lt;panel&gt;**.

Om du tar bort panelens post i Home Assistant förblir ha-paneld installerat. Använd alternativet ovan för att avinstallera appen innan du tar bort posten.

Om du redan har tagit bort posten lägger du till panelen igen i Home Assistant och använder därefter alternativet ovan.

<a id="find-your-firmware-version"></a>

## Hitta din firmwareversion

Välj **Besök** på panelens enhetssida i Home Assistant, öppna sedan **Kontrollpanel** och leta efter _Firmware_. På en Sonoff ska du använda det numret, till exempel 4.0.12, och inte _Produktversion_.

På en Shelly Wall Display visar _Firmware_ Shellys versionsnummer från och med panelappen 1.1.0-rc2. I äldre versioner gör det inte det. På en X2i öppnar du **Inställningar → Allmänt → Om enheten** i Shellys egen inställningsapp och läser av **FW-version**.

## Sonoff NSPanel Pro

<div class="removal-make" data-make="sonoff">

Från eWeLinks startskärm går det inte att öppna Android-inställningarna. Hur du ska göra beror på [firmwareversionen](/sv/hardware/panels/sonoff/#firmware-quirks-by-version).

**Firmware 4.0.0 och senare**

1. Öppna F-Droid från panelens meny och installera en appstartare, en app som listar de andra apparna på panelen.
2. Öppna appstartaren från samma meny och kontrollera att den kan öppna Android-inställningarna. Om det inte går, prova en annan appstartare innan du tar bort ha-paneld.

**Firmware äldre än 4.0.0**

Det finns ingen appbutik och det går inte att öppna Android-inställningarna från panelen.

- **Kopplad till eWeLink:** Uppdatera panelen i eWeLink till 4.0.0 eller senare innan du tar bort ha-paneld och följ sedan stegen ovan. Om du tog bort ha-paneld utan att uppdatera använder du eWeLink-appen på telefonen för att slå på felsökningen igen. Tryck på _Enhets-ID_ i panelens enhetsinställningar tills _Utvecklarläge_ visas och aktivera sedan ADB där.
- **Panelen är inte kopplad eller _Utvecklarläge_ visas aldrig:** Då återstår bara att starta panelen i återställningsläge med en dator ansluten via USB. **Detta raderar panelens appar och inställningar.** Det återställer också den firmware som finns på återställningspartitionen, ofta en äldre version.

Det är inte säkert att det går att koppla panelen till ett konto senare. Anvisningar för återställning finns i [Få adb-åtkomst och rootbehörighet](/sv/hardware/panels/sonoff/#gaining-adb-and-root-access).

</div>

## Shelly Wall Display

<div class="removal-make" data-make="shelly">

Shellys startskärm kan inte öppna Android-inställningarna.

- **X2i:** Med äldre firmware gick det att låsa upp utvecklaralternativen från Shellys inställningsapp. En ägare uppger att det inte längre fungerar i 2.8.4. Se [Lås upp utvecklarläget](/sv/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode).
- **Övriga Wall Display-modeller:** Ingen sådan metod har bekräftats. Räkna med att du inte kan gå tillbaka efter borttagningen om du inte vet hur du återaktiverar felsökningen.

</div>

## Tuya TPA10

<div class="removal-make" data-make="tuya">

Öppna utvecklaralternativen från panelens inställningsapp genom att trycka sju gånger på versionsnumret. Felsökning via USB fungerar genom diagnostikappen. Se [Få adb-åtkomst och rootbehörighet](/sv/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access). Om nätverksfelsökningen har stängts av behöver du upprepa USB-steget för att aktivera den igen.

</div>

<a id="other-panels"></a>

## Andra paneler

<div class="removal-make" data-make="other">

Kontrollera hur du aktiverar felsökningen igen innan du tar bort ha-paneld. Om det kräver Android-inställningarna kontrollerar du att du kan öppna dem från panelens egen startskärm eller via en annan startapp.

</div>

<a id="opening-android-settings-from-ha-paneld"></a>

## Öppna Android-inställningarna från ha-paneld

Så länge ha-paneld är installerat kan appen öppna Android-inställningarna även om det inte går från tillverkarens startskärm. Den möjligheten försvinner när du tar bort ha-paneld.

1. Svep uppåt från skärmens nederkant för att visa navigeringsfältet i ha-paneld om det är dolt.
2. Om fältet eller knappen **Appstartare** saknas öppnar du **Konfigurera** på ha-panelds egen sida. Ställ in **Läge för navigeringsfältet** på **Alltid på**.
3. Tryck på **Appstartare**, knappen med Android-roboten.
4. Tryck på **Inställningar**. Om en annan startapp öppnades letar du efter Inställningar där.

Om tillverkarens startskärm öppnas återställer du **Startapp** under **Konfigurera** till automatiskt val.

Om kontrollpanelen visas igen av sig själv öppnar du de avancerade inställningarna under **Konfigurera**. Stäng av **Lås Android till kontrollpanelen** (**Kiosklås** före 0.9.6).

På en Shelly Wall Display krävs ha-paneld 0.9.9 eller senare. Detta har bara kontrollerats på en X2i.

Om du inte kan öppna Android-inställningarna på det här sättet ska du inte avinstallera ha-paneld manuellt.

<a id="what-removal-does"></a>

## Vad som händer vid borttagning

1. Panel Assistant försöker återställa panelens egen startapp och återaktivera de av tillverkarens appar som Panel Assistant stängt av.
2. Om ingen annan startapp har tagit över startskärmen avbryter Panel Assistant före avinstallationen. Vissa av tillverkarens appar eller inställningar kan redan ha ändrats.
3. Panel Assistant försöker återställa de tillverkar- och skärminställningar som ändrades vid installationen. Om det misslyckas kan Panel Assistant ändå avinstallera ha-paneld.
4. Panel Assistant kontrollerar startskärmen igen och avinstallerar sedan ha-paneld.

Från och med 1.1.0-rc2 tas även en uppdatering av webbläsarmotorn bort när du tar bort appen om uppdateringen installerades med panelappen 1.1.0-rc2 eller senare. Andra uppdateringar finns kvar på panelen. Panelens egen firmware kan stänga av nätverksfelsökningen senare, även efter en omstart.

Om borttagningen avbryts under arbetets gång följer du anvisningarna i felmeddelandet innan du försöker igen.

<a id="reinstalling-this-panel"></a>

## Installera om ha-paneld på panelen

1. Aktivera felsökningen igen. Se avsnittet om din panel ovan och [Förbered en panel](/sv/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).
2. Följ anvisningarna i [Lägg till en panel](/sv/install/installing-ha-paneld/).
3. [Återställ dina inställningar](/sv/manage/install-safety/#backed-up-before-app-updates) från säkerhetskopian du laddade ned.

Panel Assistant 1.0 raderar sina säkerhetskopior när panelen tas bort. Panel Assistant 1.1 behåller säkerhetskopiorna för en borttagen panel i 30 dagar.

I 1.1 kan en administratör återställa en säkerhetskopia när du har lagt till panelen igen. Öppna **Alla paneler**, **Säkerhetskopior**, **Återställ från en annan panel** i sidofältet i Panel Assistant.

<a id="removing-the-integration"></a>

## Ta bort integrationen

1. Ta först bort ha-paneld från alla paneler. Appen finns kvar på panelerna om du bara avinstallerar integrationen.
2. I Panel Assistant 1.1 öppnar du **Säkerhetskopior** i sidofältet i Panel Assistant och raderar de kopior du inte vill behålla. När det inte finns några paneler kvar försvinner posten i sidofältet efter en omstart.
3. I Home Assistant 2026.11 eller senare öppnar du Panel Assistant under **Inställningar**, **Marknadsplats** och väljer **Avinstallera** i menyn med tre punkter. I äldre versioner öppnar du Panel Assistant i HACS och väljer **Ta bort** i samma meny.
4. Starta om Home Assistant.

Några inställningsfiler och de säkerhetskopior du har behållit finns kvar i konfigurationsmappen för Home Assistant. Du kan ta bort användaren **Panel Assistant** som version 1.1 kan ha skapat.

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
          ? 'Den här firmwareversionen har F-Droid i menyn. Innan du tar bort ha-paneld ska du installera en appstartare därifrån och kontrollera att den kan öppna Android-inställningarna.'
          : 'Den här firmwareversionen ger ingen åtkomst till Android-inställningarna från panelen. För att återaktivera felsökningen behöver du använda eWeLink-appen på telefonen med panelen redan kopplad till ett konto eller starta panelen i återställningsläge med en dator. Då raderas allt på panelen. Om panelen är kopplad till ett konto uppdaterar du den först till 4.0.0 eller senare.';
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
