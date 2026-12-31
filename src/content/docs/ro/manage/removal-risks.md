---
title: Înainte de a elimina ha-paneld
description: Ce se întâmplă când elimini ha-paneld, pe ce panouri și versiuni de firmware poți pierde accesul la setările Android și ce să verifici înainte.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Panoul nu mai funcționează? Această procedură de eliminare necesită un panou funcțional. Consultă [Înlocuiește un panou defect](/ro/manage/replace-a-panel/) înainte de a-i șterge intrarea.

<div id="removal-this-panel" class="removal-this-panel" hidden>
<p><strong>Panoul tău:</strong> <span id="removal-this-panel-name"></span></p>
<p id="removal-this-panel-verdict"></p>
</div>

:::caution
Pe unele panouri, după eliminare, nu mai poți accesa setările Android sau depanarea prin rețea de pe ecranul de pornire al panoului. Pentru reinstalare, poate fi nevoie de o metodă de recuperare, cum ar fi un cont la producător sau un computer conectat prin USB.
:::

1. Citește secțiunea pentru panoul tău: [Sonoff NSPanel Pro](#sonoff-nspanel-pro), [Shelly Wall Display](#shelly-wall-display), [Tuya TPA10](#tuya-tpa10) sau [alte panouri](#other-panels).
2. [Descarcă o copie de rezervă](/ro/manage/install-safety/#backed-up-before-app-updates). Dezinstalarea șterge de pe panou setările ha-paneld.
3. În Home Assistant, deschide **Setări → Dispozitive și servicii → Panel Assistant** și selectează **Configurare** pentru panou. Alege **Elimină de pe acest panou** (**Elimină ha-paneld de pe acest panou** în 0.9).
4. Citește avertismentul, apoi trimite formularul.

Dacă eliminarea reușește, panoul este șters din Home Assistant. Pentru a elimina și Panel Assistant, consultă [Eliminarea integrării](#removing-the-integration).

Nu reporni panoul după eliminare cât timp mai ai nevoie de depanare, de exemplu pentru reinstalare. Firmware-ul panoului poate dezactiva depanarea.

Pe pagina dispozitivului găsești și butonul **Elimină de pe acest panou**. Nu se schimbă nimic până când nu [confirmi remedierea](/ro/home-assistant/repairs/#remove-panel-assistant-from-panel) în **Setări → Sistem → Remedieri**.

În 1.0.7, remedierea se numește **Elimină Panel Assistant de pe &lt;panel&gt;**. În versiunea preliminară 1.1, se numește **Confirmă eliminarea Panel Assistant de pe &lt;panel&gt;**.

Ștergerea intrării panoului din Home Assistant lasă ha-paneld instalat. Înainte de a șterge intrarea, folosește opțiunea de eliminare descrisă mai sus ca să dezinstalezi aplicația.

Dacă ai șters deja intrarea, adaugă din nou panoul în Home Assistant, apoi folosește opțiunea de eliminare descrisă mai sus.

<a id="find-your-firmware-version"></a>

## Află versiunea de firmware

Pe pagina dispozitivului din Home Assistant, selectează **Vizitează**, apoi deschide **Tablou de bord** și caută _Firmware_. Pe un Sonoff, folosește numărul de acolo, de exemplu 4.0.12, nu valoarea de la _Versiunea produsului_.

Pe un Shelly Wall Display, _Firmware_ indică numărul versiunii Shelly începând cu versiunea 1.1.0-rc2 a aplicației panoului. În versiunile anterioare, nu îl indică. Pe un X2i, deschide **Setări → General → Despre dispozitiv** în aplicația de setări Shelly și citește valoarea de la **Versiune FW**.

## Sonoff NSPanel Pro

<div class="removal-make" data-make="sonoff">

Din ecranul de pornire eWeLink nu poți accesa setările Android. Pașii de urmat depind de [versiunea de firmware](/ro/hardware/panels/sonoff/#firmware-quirks-by-version).

**Firmware 4.0.0 sau mai nou**

1. Deschide F-Droid din meniul panoului și instalează un lansator de aplicații, adică o aplicație care afișează lista celorlalte aplicații de pe panou.
2. Deschide lansatorul din același meniu și verifică dacă poți deschide din el setările Android. Dacă nu poți, încearcă alt lansator înainte de a elimina ha-paneld.

**Firmware mai vechi de 4.0.0**

Panoul nu are magazin de aplicații și nu oferă acces la setările Android.

- **Panou asociat cu eWeLink:** înainte de eliminare, actualizează firmware-ul panoului din eWeLink la 4.0.0 sau mai nou, apoi urmează pașii de mai sus. Dacă ai eliminat ha-paneld fără să faci actualizarea, reactivează depanarea din aplicația eWeLink de pe telefon. În setările dispozitivului, apasă pe _ID dispozitiv_ până apare _Mod pentru dezvoltatori_, apoi activează ADB acolo.
- **Panou neasociat sau _Mod pentru dezvoltatori_ nu apare niciodată:** singura soluție rămasă este să pornești panoul în modul de recuperare cu un computer conectat prin USB. **Această operațiune șterge aplicațiile și setările panoului.** De asemenea, reinstalează firmware-ul din partiția de recuperare, adesea o versiune mai veche.

Asocierea ulterioară a panoului cu un cont poate să nu funcționeze. Pentru pașii de recuperare, vezi [Obținerea accesului adb și root](/ro/hardware/panels/sonoff/#gaining-adb-and-root-access).

</div>

## Shelly Wall Display

<div class="removal-make" data-make="shelly">

Din ecranul de pornire Shelly nu poți accesa setările Android.

- **X2i:** pe versiunile mai vechi de firmware, puteai debloca opțiunile pentru dezvoltatori din aplicația de setări Shelly. Un proprietar semnalează că metoda nu mai funcționează în 2.8.4. Vezi [Deblocarea modului pentru dezvoltatori](/ro/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode).
- **Alte modele Wall Display:** nu a fost confirmată o astfel de procedură. Consideră eliminarea ireversibilă dacă nu știi cum să reactivezi depanarea.

</div>

## Tuya TPA10

<div class="removal-make" data-make="tuya">

Pentru a deschide opțiunile pentru dezvoltatori, apasă de șapte ori pe numărul versiunii în aplicația de setări a panoului. Depanarea prin USB funcționează din aplicația de diagnosticare. Vezi [Obținerea accesului adb și root](/ro/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access). Dacă depanarea prin rețea a fost dezactivată, trebuie să repeți pasul cu USB pentru a o reactiva.

</div>

<a id="other-panels"></a>

## Alte panouri

<div class="removal-make" data-make="other">

Înainte de a elimina ha-paneld, verifică cum poți reactiva depanarea. Dacă ai nevoie de setările Android, asigură-te că le poți deschide de pe ecranul de pornire al panoului sau dintr-un alt lansator.

</div>

<a id="opening-android-settings-from-ha-paneld"></a>

## Deschiderea setărilor Android din ha-paneld

Cât timp este instalat, ha-paneld poate deschide setările Android chiar dacă ecranul de pornire al producătorului nu oferă acces la ele. După eliminarea ha-paneld, această opțiune nu mai este disponibilă.

1. Dacă bara de navigare ha-paneld este ascunsă, glisează în sus de la marginea de jos a ecranului pentru a o afișa.
2. Dacă bara lipsește sau nu are butonul **Lansator**, deschide **Configurare** pe pagina aplicației ha-paneld. Setează **Modul barei de navigare** la **Întotdeauna activat**.
3. Apasă pe **Lansator**, butonul cu robotul Android.
4. Apasă pe **Setări**. Dacă s-a deschis un alt lansator, caută Setări acolo.

Dacă se deschide ecranul de pornire al producătorului, revino la selecția automată pentru **Aplicația de lansare** din **Configurare**.

Dacă tabloul de bord reapare singur, deschide setările avansate din **Configurare**. Dezactivează **Blochează Android pe tabloul de bord** (**Blocare în modul chioșc** înainte de 0.9.6).

Pe un Shelly Wall Display, ai nevoie de ha-paneld 0.9.9 sau mai nou. Procedura a fost verificată doar pe un X2i.

Dacă nu poți accesa astfel setările Android, nu dezinstala manual ha-paneld.

<a id="what-removal-does"></a>

## Ce se întâmplă la eliminare

1. Panel Assistant încearcă să restabilească lansatorul propriu al panoului și să reactiveze aplicațiile producătorului pe care le-a dezactivat.
2. Dacă niciun alt lansator nu a preluat controlul ecranului de pornire, Panel Assistant se oprește înainte de dezinstalare. Este posibil ca unele aplicații sau setări ale producătorului să se fi schimbat deja.
3. Panel Assistant încearcă să readucă la valorile anterioare setările producătorului și setările de afișare pe care le-a modificat la instalare. Dacă nu le poate restabili, poate totuși dezinstala ha-paneld.
4. Panel Assistant verifică din nou ecranul de pornire, apoi dezinstalează ha-paneld.

Începând cu versiunea 1.1.0-rc2, eliminarea anulează și actualizarea motorului browserului instalată cu versiunea 1.1.0-rc2 sau ulterioară a aplicației panoului. Orice altă actualizare rămâne pe panou. Firmware-ul panoului poate dezactiva ulterior depanarea prin rețea, inclusiv după o repornire.

Dacă eliminarea se oprește pe parcurs, urmează indicațiile din mesajul de eroare înainte de a încerca din nou.

<a id="reinstalling-this-panel"></a>

## Reinstalarea panoului

1. Reactivează depanarea. Consultă secțiunea de mai sus pentru panoul tău și ghidul [Pregătește panoul](/ro/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).
2. Urmează ghidul [Adaugă un panou](/ro/install/installing-ha-paneld/).
3. [Restaurează setările](/ro/manage/install-safety/#backed-up-before-app-updates) din copia de rezervă descărcată.

Panel Assistant 1.0 își șterge copiile de rezervă la eliminarea panoului. Panel Assistant 1.1 păstrează copiile de rezervă ale unui panou eliminat timp de 30 de zile.

În 1.1, un administrator poate restaura o copie după ce adaugi din nou panoul. În bara laterală din Panel Assistant, deschide **Toate panourile**, **Copii de rezervă**, **Restaurează din copia altui panou**.

<a id="removing-the-integration"></a>

## Eliminarea integrării

1. Mai întâi elimină ha-paneld de pe toate panourile. Dezinstalarea integrării nu elimină aplicația de pe panouri.
2. În Panel Assistant 1.1, deschide **Copii de rezervă** în bara laterală din Panel Assistant și șterge copiile pe care nu vrei să le păstrezi. Dacă nu mai există panouri, această opțiune dispare din bara laterală după repornire.
3. În Home Assistant 2026.11 sau o versiune mai nouă, deschide Panel Assistant din **Setări**, **Marketplace** și alege **Dezinstalează** din meniul cu trei puncte. În versiunile mai vechi, deschide Panel Assistant în HACS și alege **Elimină** din același meniu.
4. Repornește Home Assistant.

Unele fișiere de setări și copiile de rezervă păstrate rămân în dosarul de configurare Home Assistant. Poți șterge utilizatorul **Panel Assistant** pe care este posibil să-l fi creat versiunea 1.1.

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
    const name = [make, model].filter(Boolean).join(' ') || 'Panou necunoscut';
    document.getElementById('removal-this-panel-name').textContent =
      fw ? `${name}, versiune firmware ${fw}` : name;
    let verdict = 'Vezi mai jos secțiunea pentru panoul tău.';
    if (key === 'sonoff' && fw && /^\d+(\.\d+)*$/.test(fw)) {
      const major = Number(fw.split('.')[0]);
      verdict =
        major >= 4
          ? 'Acest firmware include F-Droid în meniu. Înainte de a elimina ha-paneld, instalează de acolo un lansator de aplicații și verifică dacă poate deschide setările Android.'
          : 'Cu acest firmware nu poți accesa setările Android de pe panou. Pentru a reactiva depanarea, folosește aplicația eWeLink de pe telefon dacă panoul este deja asociat cu un cont sau pornește panoul în modul de recuperare cu un computer. Pornirea în modul de recuperare șterge toate datele de pe panou. Dacă panoul este asociat cu un cont, actualizează mai întâi firmware-ul la 4.0.0 sau mai nou.';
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
