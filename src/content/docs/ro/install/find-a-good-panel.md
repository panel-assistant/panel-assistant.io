---
title: Găsește un panou bun
description: Un ghid de cumpărare dacă nu ai încă un panou de perete. Află de ce un panou de la un producător mai puțin cunoscut este adesea o alegere mai bună decât un ecran inteligent de marcă, ce probleme sunt reale și ce să verifici înainte să plătești.
sourceCommit: 4c4363fb17bb354237170a8254b0b35ef2cf5a01
---

**Panoul cel mai simplu de folosit zi de zi vine adesea de la un producător de care n-ai auzit.** Anunțul oferă puține detalii, același panou se vinde sub mai multe mărci și, de obicei, nu vine cu documentație. Dar e construit pentru montarea pe perete și rulează adesea o versiune obișnuită de Android cu depanarea lăsată accesibilă, de care Panel Assistant are nevoie pentru instalare.

Cu un ecran inteligent de la o marcă cunoscută, situația se inversează. Hardware-ul e bine construit, iar software-ul e conceput să țină dispozitivul în ecosistemul producătorului. Unele modele permit accesul în anumite condiții. Pe altele, Panel Assistant nu poate rula deloc pe firmware-ul cu care sunt livrate.

<a id="two-kinds-of-panel"></a>

## Două tipuri de panouri

|                    | Panou de la un producător mai puțin cunoscut                                                                                                                                                                                                 | Ecran inteligent de marcă                                                                                                                                                                                                                                                          |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Înainte să cumperi | Ai puține informații. [Paginile hardware](/ro/hardware/) arată ce se află în fiecare panou pe care îl cunoaștem și sub ce [alte denumiri](/ro/install/supported-panels/#compatibilitatea-panourilor-și-rapoarte-de-la-proprietari) se vinde. | Găsești multe informații la producător și în recenzii.                                                                                                                                                                                                                             |
| Instalare          | Pe majoritatea panourilor din [Alege un panou](/ro/install/supported-panels/), instalarea se poate face pe firmware-ul din fabrică.                                                                                                          | [Aqara Panel Hub S1 Plus](/ro/hardware/panels/aqara/panel-hub-s1-plus/), [Echo Show](/ro/hardware/panels/amazon/echo-show-5-gen2/) cu Fire OS și [Lenovo ThinkSmart View](/ro/hardware/panels/lenovo/thinksmart-view/) vin blocate și au nevoie de Android pregătit de proprietar. |
| Condiții           | După instalare, producătorul nu impune nicio condiție.                                                                                                                                                                                       | Poți instala Panel Assistant pe un [Meta Portal](/ro/hardware/panels/meta/) doar dacă un cont Meta rămâne conectat. Conexiunea de depanare se pierde la fiecare repornire.                                                                                                         |
| Destinație         | Montare într-o doză de perete. Unele modele au relee, LED-uri, butoane și senzori de climat.                                                                                                                                                 | Așezare pe masă, pentru asistentul producătorului și apeluri video.                                                                                                                                                                                                                |
| Motor de browser   | Adesea vine cu o versiune veche. Pe multe modele, [motorul se poate actualiza](/ro/hardware/guides/update-the-webview/).                                                                                                                     | Depinde de ce permite producătorul. Pe Portal 10" (a doua generație), este Chromium 138, care nu mai primește corecții de securitate.                                                                                                                                              |
| De unde îl cumperi | Nou, de la comercianți de pe platforme de vânzări.                                                                                                                                                                                           | Adesea doar la mâna a doua. Meta a încetat să vândă Portal în 2022.                                                                                                                                                                                                                |

<a id="panels-that-run-on-their-own-firmware"></a>

## Panouri pe care Panel Assistant rulează cu firmware-ul producătorului

Pe toate panourile de mai jos, Panel Assistant a rulat pe firmware-ul producătorului. Panourile sunt grupate după cum pagina hardware descrie sau nu primul pas, activarea depanării. Nivelul de suport este cel folosit în [paginile hardware](/ro/hardware/#panels).

<a id="set-up-from-the-makers-firmware-with-the-steps-recorded"></a>

### Configurare pe firmware-ul producătorului, cu pași documentați

| Panou                                                                                                                         | Suport                        | Ce să verifici mai întâi                                                                                                                                                                                                            |
| ----------------------------------------------------------------------------------------------------------------------------- | ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Sonoff NSPanel Pro 86P](/ro/hardware/panels/sonoff/nspanel-pro-86p/) și [120P](/ro/hardware/panels/sonoff/nspanel-pro-120p/) | Suport complet                | Începând cu firmware-ul 1.4, modul dezvoltator a fost eliminat din setări. [Tabelul versiunilor](/ro/hardware/panels/sonoff/#firmware-quirks-by-version) arată ce permite fiecare versiune.                                         |
| [Tuya TPA10](/ro/hardware/panels/tuya/tpa10/)                                                                                 | Suport complet                | Atât accesul la depanare, cât și motorul de browser depind de versiunea firmware-ului. Pagina enumeră versiunile raportate de proprietari.                                                                                          |
| [Shelly Wall Display X2i](/ro/hardware/panels/shelly/wall-display-x2i/)                                                       | Suport complet                | Posibilitatea de a debloca modul dezvoltator [depinde de firmware](/ro/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode).                                                                                          |
| [Meta Portal 10" (a doua generație)](/ro/hardware/panels/meta/portal-10-gen2/)                                                | Preliminar                    | Un cont Meta trebuie să rămână conectat, iar depanarea trebuie reactivată după fiecare repornire. Citește [Înainte să cumperi](/ro/hardware/panels/meta/portal-10-gen2/#before-you-buy).                                            |
| [Smatek S9E](/ro/hardware/panels/smatek/s9e/)                                                                                 | Testat de comunitate          | Depanarea prin rețea pe portul 5555 este activă la pornire în ambele versiuni examinate. Verifică ce variantă de alimentare cumperi (de la rețea sau prin PoE/DC).                                                                  |
| [Electron WF2489T](/ro/hardware/panels/electron/wf2489t/), vândut și ca Apolosign WF2489T și ZHICAI SMT1019                   | Testat de comunitate          | Versiunea V1.0A din fabrică are opțiunile standard pentru dezvoltatori din Android 14. Pe V2.0 de la furnizor, depanarea prin USB și pe portul 5555 este activă la pornire. Versiunile diferă în privința accesului root.           |
| [Sunworld YC-SM55P](/ro/hardware/panels/sunworld/yc-sm55p/)                                                                   | Testat de comunitate          | Depanarea prin USB și pe portul 5555 este activă la pornire în versiunea Android 14 examinată. Anunțurile oferă și Android 11 sau 13. Verifică ce versiune cumperi.                                                                 |
| [Sonoff NSPanel Pro Gen2 86](/ro/hardware/panels/sonoff/nspanel-pro-gen2-86/)                                                 | Doar raportul unui proprietar | Versiunile de firmware examinate, 4.8.0–4.9.6, folosesc aceeași procedură eWeLink pentru modul dezvoltator. Rapoartele de pe dispozitive funcționale provin în continuare de pe două unități ale unui proprietar cu 4.6.0 și 4.7.0. |

<a id="running-but-the-first-step-is-not-yet-recorded"></a>

### Panel Assistant rulează, dar primul pas nu este încă documentat

Întreabă vânzătorul cum se activează depanarea prin USB pe firmware-ul cu care vine panoul și verifică dacă portul USB permite transferul de date.

| Panou                                                                                         | Suport                        | Ce să verifici mai întâi                                                                   |
| --------------------------------------------------------------------------------------------- | ----------------------------- | ------------------------------------------------------------------------------------------ |
| [Electron WF1589T](/ro/hardware/panels/electron/wf1589t/)                                     | Suport complet                | Activarea depanării. Toți pașii următori sunt documentați.                                 |
| [Electron SMT156](/ro/hardware/panels/electron/smt156/)                                       | Testat de comunitate          | Activarea depanării.                                                                       |
| [Portworld YC-SM10P](/ro/hardware/panels/portworld/yc-sm10p/), vândut și ca Sunworld YC-SM10P | Testat de comunitate          | Sub acest nume se vând două variante. Rapoartele se referă la cea cu RK3566 și Android 11. |
| [Electron SMT97T](/ro/hardware/panels/electron/smt97t/)                                       | Doar raportul unui proprietar | Raportul unui singur proprietar.                                                           |

<a id="where-you-live"></a>

## Ce diferă în funcție de locul în care locuiești

Trei lucruri depind de locul în care locuiești.

- **Doza de perete.** Dimensiunile dozelor diferă de la o țară la alta. [Sonoff NSPanel Pro](/ro/hardware/panels/sonoff/) se vinde ca 86P și 120P, denumiri care vin de la dozele de 86 mm și 120 mm. [NSPanel Pro Gen2 86](/ro/hardware/panels/sonoff/nspanel-pro-gen2-86/) este proiectat pentru doza UE de 86 mm. Verifică dacă partea din spate a panoului încape în doza ta.
- **Alimentarea și releele.** Un model poate avea variante cu alimentare de la rețea, prin Ethernet sau la tensiune joasă. [Smatek S9E](/ro/hardware/panels/smatek/s9e/) se vinde în varianta de 100–240 V c.a., iar S9PE-NZ acceptă PoE sau 9–24 V c.c. Verifică dacă releele sunt dimensionate pentru sarcina pe care o vei comuta. Pentru NSPanel Pro Gen2 86 sunt declarați 5 A pe releu și 10 A în total pentru sarcini rezistive. Alte tipuri de sarcini pot necesita o limită mai mică. Releele au nevoie ca panoul să fie alimentat de la rețeaua electrică. La [Shelly Wall Display X2i](/ro/hardware/panels/shelly/wall-display-x2i/), releele nu funcționează când panoul este alimentat prin USB.
- **Denumirea din anunț.** [Aqara Panel Hub S1 Plus](/ro/hardware/panels/aqara/panel-hub-s1-plus/) are un cod de model pentru Europa, SUA, Australia și Coreea și altul pentru China. [Tuya T6E](/ro/hardware/panels/tuya/t6e/) se vinde și sub mărcile Smatek, Zemismart, Avatto și MOES. În [Alege un panou](/ro/install/supported-panels/) găsești toate denumirile pe care le cunoaștem. Fiecare duce la aceeași pagină pentru hardware-ul respectiv.

<a id="what-about-a-tablet"></a>

## Dar o tabletă?

În continuare recomandăm să eviți montarea unei tablete pe perete. Trebuie să tragi un cablu de alimentare până la ea, iar cablul este greu de ascuns. Bateria rămâne conectată la alimentare ani la rând, iar o baterie cu litiu poate prezenta un risc de incendiu. O tabletă veche pare o soluție ieftină, dar adesea nu mai primește actualizări de securitate și face față cu greu unui tablou de bord modern. Un panou de perete încape într-o doză, se alimentează din perete fără să aibă o baterie de încărcat și arată îngrijit.

<a id="the-fears-honestly"></a>

## Ce motive de îngrijorare rămân?

Cele mai multe povești despre experiențe dezastruoase cu astfel de panouri se reduc la câteva probleme. Unele rămân reale, însă majoritatea sunt deja rezolvate.

<a id="real-so-check-before-you-buy"></a>

### Probleme de verificat înainte de cumpărare

- **Unele panouri Tuya de 4 inchi arată identic, dar rulează Linux.** În anunțurile „4-inch Tuya Smart Control Panel” apar atât panouri Android 8.1 cu Rockchip PX30, cum ar fi [Tuya T6E](/ro/hardware/panels/tuya/t6e/), [Smatek S6E](/ro/hardware/panels/smatek/s6e/) și Sznaner 86M, FX și F7, cu 1–2 GB RAM și 8 GB eMMC, cât și variantele identice la exterior `TPP01-Z` și Smatek `P6EL` cu Rockchip RK3308 (256 MB RAM, 256 MB SPI NAND, Linux 5.10). Panel Assistant rulează doar pe panourile cu Android 8.1 și PX30. Unitățile `TPP01-Z` cu Linux și RK3308 nu rulează aplicații Android. Înainte de a comanda, verifică în anunțul concret că produsul are Android 8.1, PX30 și cel puțin 1 GB RAM / 8 GB de stocare.
- **Terminalele de vânzare arată potrivit, dar sunt alegerea cu cele mai mici șanse.** Un terminal electronic de casă sau de comenzi (EPOS) poate arăta ca un panou de perete elegant. Aproape sigur, acestea sunt dispozitivele Android cele mai restrictive pe care le poți cumpăra și cele mai puțin susceptibile să ruleze Panel Assistant.
- **Unele panouri vin blocate.** Câteva sunt livrate cu depanarea dezactivată, fără o setare pentru a o activa. În pagina Alege un panou, acestea sunt grupate la [Necesită Android pregătit de proprietar](/ro/install/supported-panels/), pentru dispozitivele care au nevoie de Android pregătit de proprietar. Panel Assistant nu se poate instala pe firmware-ul cu care vin. Dispozitivele construite pentru alt scop, cum ar fi [Lenovo ThinkSmart View](/ro/hardware/panels/lenovo/thinksmart-view/) pentru săli de ședință, sunt cel mai probabil blocate.
- **Accesul depinde de firmware.** [Unele versiuni de firmware pentru Sonoff NSPanel Pro](/ro/hardware/panels/sonoff/) ascund opțiunea de depanare. La Shelly Wall Display X2i, [deblocarea depinde de firmware](/ro/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode). Fiecare pagină hardware consemnează firmware-ul pe care s-au făcut verificările.
- **Producătorul poate schimba regulile ulterior.** O actualizare poate schimba ce permite panoul. Pagina NSPanel Pro consemnează [fiecare versiune de firmware](/ro/hardware/panels/sonoff/#firmware-quirks-by-version). Meta nu publică nicio metodă de revenire după o actualizare Portal, așa că [pagina lui](/ro/hardware/panels/meta/portal-10-gen2/#before-you-buy) sugerează să refuzi descărcarea în timpul configurării.
- **Unele motoare de browser nu se pot actualiza.** Pe Portal 10" (a doua generație), doar Meta poate actualiza motorul. În noiembrie 2026, Meta l-a adus la Chromium 138. Panourile cu Android 8 și 9 se opresc la Chromium 138, care nu mai primește remedieri de securitate. O versiune mai nouă de Android oferă mai multă marjă pentru actualizări.
- **Memoria limitează panourile mici.** Cei 2 GB de RAM limitează ce poți face cu un tablou de bord solicitant. [Comparația de performanță](/ro/hardware/#performance-comparison) pune alături un panou de bază, unul de nivel mediu și unul de vârf.

<a id="mostly-solved"></a>

### Probleme în mare parte rezolvate

- **„Tabloul de bord e gol” sau „browser neacceptat”.** De obicei, cauza e un WebView de sistem vechi. În timpul configurării, Panel Assistant poate instala un WebView verificat pe panourile compatibile. [Actualizarea WebView de sistem](/ro/hardware/guides/update-the-webview/) explică ce poți face în celelalte cazuri.
- **„Modelul meu nu e pe nicio listă.”** Panel Assistant rulează și pe un panou care nu apare în listă dacă acesta îndeplinește [cerințele](/ro/install/supported-panels/#cerințe-pentru-panou): Android 8.0 sau mai nou pe ARM, cu acces la depanare. Profilul Generic oferă tabloul de bord, reglarea luminozității, stingerea ecranului, funcții audio și senzorii standard.
- **„Nimeni nu documentează panourile astea.”** În [paginile hardware](/ro/hardware/) găsești ce se află în fiecare panou, sursele informațiilor și toate denumirile sub care este vândut.
- **„Va trebui să obțin acces root.”** Pentru instalare ai nevoie de acces la depanarea Android prin USB sau prin rețea, fără să fie nevoie de root. Accesul root este necesar doar pentru câteva funcții suplimentare pe anumite modele, descrise în paginile hardware.
- **„Panoul are nevoie de o adresă fixă în rețea.”** Nu are nevoie de o adresă fixă. Panel Assistant regăsește panoul când adresa acestuia se schimbă.

<a id="check-before-you-buy"></a>

## Ce să verifici înainte să cumperi

1. **Android 8.0 sau mai nou pe ARM.** Anunțul precizează de obicei versiunea Android. La panourile Tuya de 4 inchi (`T6E`, `S6E`, `86M`), verifică și existența cipului PX30 și a celor 1–2 GB RAM / 8 GB de stocare, ca să eviți un `TPP01-Z` asemănător cu Linux pe RK3308.
2. **Caută panoul în [Alege un panou](/ro/install/supported-panels/)** sub oricare dintre denumirile lui. Dacă îl găsești, citește pagina hardware și verifică pe ce firmware a fost testat. Dacă se află în grupul care necesită Android pregătit de proprietar, Panel Assistant nu se poate instala pe firmware-ul din fabrică.
3. **Dacă nu apare în listă,** întreabă vânzătorul dacă depanarea prin USB sau prin rețea (ADB) se poate activa pe firmware-ul cu care vine panoul. Faptul că în Setări apar Opțiuni pentru dezvoltatori nu e suficient, fiindcă producătorii pot restricționa conexiunea de depanare folosită de programul de instalare.
4. **Verifică montajul și alimentarea.** Uită-te la dimensiunea dozei, la tipul de alimentare (rețea, PoE sau curent continuu) și la valorile nominale ale releului dacă vei comuta o sarcină.
5. **Alege în funcție de tabloul de bord.** Un ecran mic și pătrat e potrivit pentru câteva comenzi, iar un ecran de 10 inchi cu mai multă memorie RAM e potrivit pentru un tablou de bord complet.
6. **Cumperi la mâna a doua un ecran de marcă?** Citește mai întâi pagina hardware pentru condițiile impuse de producător. De exemplu, Meta Portal are nevoie de un cont Meta care să rămână conectat.

După ce sosește panoul, [Pregătește panoul](/ro/install/prepare-a-panel/) te îndrumă prin cele două verificări de făcut înainte de a-l adăuga.
