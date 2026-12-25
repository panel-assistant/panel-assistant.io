---
title: Înainte de a elimina ha-paneld
description: Ce se întâmplă când elimini ha-paneld, pe ce panouri și versiuni de firmware poți pierde accesul la setările Android și ce să verifici înainte.
---

<div id="removal-this-panel" class="removal-this-panel" hidden>
<p><strong>Panoul tău:</strong> <span id="removal-this-panel-name"></span></p>
<p id="removal-this-panel-verdict"></p>
</div>

Pentru a elimina ha-paneld, deschide meniul **Configurare** (**Configure**) al panoului în Home Assistant, alege **Elimină de pe acest panou** (**Remove from this panel** în 1.0.7) și citește avertismentul înainte de a trimite formularul. În Panel Assistant 0.9, opțiunea se numește **Remove ha-paneld from this panel**. Pe unele panouri, după eliminare, nu mai poți accesa setările Android de pe ecranul de pornire și nu mai poți reactiva depanarea prin rețea de acolo. Înainte de a reinstala Panel Assistant, poate fi nevoie să urmezi procedura de recuperare a producătorului, de exemplu să te autentifici într-un cont al producătorului sau să conectezi un computer prin USB.

Dacă eliminarea reușește, panoul este șters din Home Assistant. Pe pagina dispozitivului din Home Assistant găsești și butonul **Elimină de pe acest panou** (**Remove from this panel** în 1.0.7). Apăsarea lui lasă panoul neschimbat și creează o cerere de eliminare în așteptare la **Configurare → Sistem → Remedieri** (în Home Assistant 2026.8.3, **Reparații**). În Panel Assistant 1.0.7, remedierea se numește **Remove Panel Assistant from &lt;panel&gt;**. În versiunea preliminară 1.1, se numește **Confirmă eliminarea Panel Assistant de pe &lt;panel&gt;**. Pentru a retrage cererea, alege **Păstrează Panel Assistant** (**Keep Panel Assistant** în 1.0.7) din meniul remedierii. Pentru a continua, alege **Elimină Panel Assistant** (**Remove Panel Assistant** în 1.0.7), citește avertismentul și selectează **Trimite** (**Submit**). Dacă remedierea îți cere să autorizezi Home Assistant pe panou, urmează instrucțiunile și confirmă din nou eliminarea când reapare formularul de confirmare.

Ștergerea intrării panoului din Home Assistant lasă ha-paneld instalat. Înainte de a șterge intrarea, folosește opțiunea de eliminare descrisă mai sus ca să dezinstalezi aplicația.

Dacă ai șters deja intrarea, adaugă din nou panoul în Home Assistant, apoi folosește opțiunea de eliminare descrisă mai sus.

Înainte de a confirma, citește secțiunea dedicată panoului tău.

<a id="what-removal-does"></a>

## Ce se întâmplă la eliminare

1. Panel Assistant încearcă să redea controlul ecranului de pornire lansatorului propriu al panoului și să reactiveze aplicațiile producătorului pe care le-a dezactivat.
2. Înainte de dezinstalare, Panel Assistant verifică dacă un alt lansator controlează ecranul de pornire. Dacă predarea nu reușește, Panel Assistant se oprește înainte de dezinstalare. Este posibil ca unele aplicații sau setări ale producătorului să se fi schimbat deja.
3. Panel Assistant încearcă să readucă setările producătorului și setările de afișare pe care le-a modificat la instalare la valorile anterioare. Dacă nu le poate restabili, înregistrează un avertisment și poate totuși dezinstala ha-paneld. Imediat înainte de dezinstalare, Panel Assistant verifică încă o dată dacă un alt lansator controlează ecranul de pornire. Dezinstalarea șterge de pe panou setările ha-paneld.
4. Dacă eliminarea reușește, intrarea panoului este ștearsă și din Home Assistant.

Panel Assistant nu modifică depanarea prin rețea și nici actualizările deja aplicate motorului browserului. Firmware-ul panoului poate însă dezactiva depanarea mai târziu. Pentru a elimina și Panel Assistant din Home Assistant, consultă secțiunea [Eliminarea integrării](#eliminarea-integrării).

Dacă eliminarea se oprește pe parcurs, urmează indicațiile din mesajul de eroare înainte de a încerca din nou. La următoarea încercare, Panel Assistant verifică starea actuală a panoului.

<a id="reinstalling-this-panel"></a>

## Reinstalarea panoului

Mai întâi, reactivează depanarea conform secțiunii de mai jos pentru panoul tău și ghidului [Pregătește panoul](/ro/install/prepare-a-panel/#1-developer-options-and-debugging-are-on). Apoi urmează ghidul [Adaugă un panou](/ro/install/installing-ha-paneld/) pentru a reinstala Panel Assistant. Eliminarea șterge setările aplicației. Simpla reinstalare nu le restabilește. [Descarcă tu o copie de rezervă](/ro/manage/install-safety/#backed-up-before-app-updates) înainte de a elimina aplicația.

Panel Assistant 1.1 păstrează și copiile de rezervă pe care le are pentru panou timp de 30 de zile după eliminarea acestuia. După ce adaugi din nou panoul, un administrator poate deschide **Toate panourile** → **Copii de rezervă** în bara laterală din Panel Assistant și poate alege o copie din secțiunea **Restaurează din copia altui panou**. Panel Assistant 1.0 își șterge copiile de rezervă la eliminarea panoului.

<a id="why-a-panel-can-get-stuck"></a>

## De ce poți pierde accesul la un panou

Dacă păstrarea accesului ADB prin rețea este acceptată și activată, ha-paneld poate restabili accesul după o repornire. După eliminare, această funcție nu mai este disponibilă, iar firmware-ul producătorului poate dezactiva depanarea, inclusiv după o repornire.

Dacă depanarea prin rețea se dezactivează, modul de reactivare depinde de panou și de firmware. Uneori, unul dintre pași este să deschizi setările Android. Unele panouri au nevoie de o aplicație a producătorului sau de o conexiune USB.

## Sonoff NSPanel Pro

<div class="removal-make" data-make="sonoff">

Din ecranul de pornire eWeLink nu poți accesa setările Android. Cât de ușor poți reactiva depanarea depinde de versiunea de firmware.

- **Firmware 4.0.0 sau mai nou.** Sonoff a adăugat în meniul panoului o opțiune pentru F-Droid. Aplicațiile instalate prin F-Droid se deschid din același meniu. Înainte de a elimina ha-paneld, instalează din F-Droid un lansator de aplicații. Este o aplicație care afișează lista celorlalte aplicații de pe panou. Deschide lansatorul și verifică dacă poți deschide din el setările Android ca să poți reactiva depanarea mai târziu. Dacă nu poți, încearcă alt lansator înainte de a elimina ha-paneld.
- **Firmware mai vechi de 4.0.0.** Panoul nu are magazin de aplicații și nu oferă acces la setările Android. Dacă panoul este deja asociat cu un cont eWeLink, poți reactiva depanarea din aplicația eWeLink de pe telefon. În setările dispozitivului, apasă pe _Device ID_ până apare _Developer mode_, apoi activează ADB acolo. Asocierea ulterioară a panoului cu un cont poate să nu funcționeze. Pe un panou, codul de asociere a rămas gri, în așteptare. Dacă panoul nu este asociat cu un cont sau dacă _Developer mode_ nu apare niciodată, singura soluție rămasă este să pornești panoul în modul de recuperare cu un computer conectat prin USB. **Această operațiune șterge aplicațiile și setările panoului** și reinstalează firmware-ul din partiția de recuperare a panoului. Adesea, aceasta este versiunea mai veche cu care a fost livrat panoul. Vezi [Obținerea accesului adb și root](/ro/hardware/panels/sonoff/#gaining-adb-and-root-access). Dacă panoul este asociat cu eWeLink, actualizează firmware-ul din eWeLink la 4.0.0 sau mai nou înainte de a elimina ha-paneld.

Pentru comparație, folosește versiunea de firmware afișată de aplicația eWeLink și de Panel Assistant, de exemplu 4.0.12. Valoarea internă `ro.product.version` indică altceva. Vezi [particularitățile după versiunea de firmware](/ro/hardware/panels/sonoff/#firmware-quirks-by-version).

</div>

## Shelly Wall Display

<div class="removal-make" data-make="shelly">

Din ecranul de pornire Shelly nu poți accesa setările Android. Pe X2i, poți debloca opțiunile pentru dezvoltatori din aplicația de setări Shelly. Vezi [Deblocarea modului pentru dezvoltatori](/ro/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode). Pentru celelalte modele Wall Display nu a fost confirmată o astfel de procedură. Consideră eliminarea ireversibilă dacă nu știi deja cum să reactivezi depanarea.

</div>

## Tuya TPA10

<div class="removal-make" data-make="tuya">

Poți activa opțiunile pentru dezvoltatori în aplicația de setări a panoului, apăsând de șapte ori pe numărul versiunii. Depanarea prin USB funcționează din aplicația de diagnosticare. Vezi [Obținerea accesului adb și root](/ro/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access). Dacă depanarea prin rețea a fost dezactivată, trebuie să repeți pasul cu USB pentru a o reactiva.

</div>

<a id="other-panels"></a>

## Alte panouri

<div class="removal-make" data-make="other">

Înainte de a elimina ha-paneld, află cum poți reactiva depanarea pentru panoul și versiunea ta de firmware. Dacă procedura folosește setările Android, asigură-te că le poți deschide în continuare de pe ecranul de pornire al panoului sau dintr-un alt lansator.

</div>

<a id="check-before-you-remove"></a>

## Ce să verifici înainte de eliminare

- **Află versiunea de firmware.** Când Panel Assistant te trimite la această pagină, versiunea este afișată în partea de sus. Pe pagina dispozitivului din Home Assistant, alege **Vizitează** (**Visit**) ca să deschizi pagina proprie ha-paneld (de exemplu, `http://<panel>:8888` cu portul implicit). Versiunea apare la _Firmware_.
- **Află cum reactivezi depanarea** pentru panoul și versiunea de firmware pe care le ai, consultând secțiunea corespunzătoare de mai sus.
- **Păstrează un lansator care deschide setările Android** dacă ecranul de pornire al producătorului nu oferă acces la ele.
- **Nu reporni panoul** între eliminarea ha-paneld și finalizarea operațiunilor pentru care mai ai nevoie de depanare.

## Eliminarea integrării

1. Mai întâi elimină ha-paneld de pe toate panourile așa cum se arată la începutul paginii. Dezinstalarea integrării nu elimină aplicația de pe panouri.
2. În Panel Assistant 1.1, deschide **Copii de rezervă** în bara laterală din Panel Assistant și șterge copiile pe care nu vrei să le păstrezi. Fă acest lucru înainte de a reporni Home Assistant. Dacă nu mai există panouri, opțiunea din bara laterală nu reapare după repornire. După dezinstalare, integrarea nu mai poate șterge copiile vechi în locul tău.
3. În Home Assistant 2026.11 sau o versiune mai nouă, deschide Panel Assistant din **Configurare** → **Marketplace** și alege **Dezinstalează** din meniul cu trei puncte. În versiunile mai vechi, deschide HACS și alege **Elimină** din meniul cu trei puncte al Panel Assistant.
4. Repornește Home Assistant.

Unele fișiere de setări ale Panel Assistant rămân în dosarul de configurare Home Assistant împreună cu copiile de rezervă păstrate. Este posibil ca Panel Assistant 1.1 să fi creat și un utilizator Home Assistant numit **Panel Assistant**. Acest utilizator rămâne și îl poți șterge.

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
          : 'Cu acest firmware nu poți accesa setările Android de pe panou. Pentru a reactiva depanarea, folosește aplicația eWeLink de pe telefon dacă panoul este deja asociat cu un cont sau pornește panoul în modul de recuperare cu un computer. Pornirea în modul de recuperare șterge aplicațiile și setările panoului. Dacă panoul este asociat cu un cont, actualizează mai întâi firmware-ul la 4.0.0 sau mai nou.';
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
