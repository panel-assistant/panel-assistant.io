---
title: Ce panou să cumperi
description: Ce să verifici înainte să cumperi un panou de perete și pe ce panouri rulează Panel Assistant cu firmware-ul producătorului.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

**Caută un panou de perete cu Android 8.0 sau mai nou pe ARM, pe care poți activa depanarea.** Unele ecrane inteligente de la mărci cunoscute sunt blocate.

<a id="check-before-you-buy"></a>

## Ce să verifici înainte să cumperi

1. **Caută panoul în [Panoul meu este compatibil?](/ro/install/supported-panels/)** sub oricare dintre denumirile lui. Vezi pe pagina hardware pe ce versiune de firmware s-au făcut verificările. O actualizare ulterioară poate schimba ce permite panoul.
   - Pe panourile din categoria **Necesită Android pregătit de proprietar**, Panel Assistant nu se poate instala pe firmware-ul din fabrică.
2. **Verifică dacă anunțul specifică Android 8.0 sau mai nou pe ARM.**
3. **Dacă panoul nu apare în listă, întreabă vânzătorul despre depanare.** Se poate activa depanarea prin USB sau prin rețea (ADB) pe firmware-ul cu care vine panoul?
   - Faptul că în Setări apar Opțiuni pentru dezvoltatori nu e suficient. Producătorii pot restricționa în continuare depanarea.
4. **Verifică doza de perete.** Dimensiunile dozelor, de exemplu 86 mm și 120 mm, diferă de la o țară la alta. Verifică dacă partea din spate a panoului încape în doza ta.
5. **Verifică alimentarea.** Același model poate avea variante cu alimentare de la rețeaua electrică, prin Ethernet (PoE) sau la tensiune joasă.
6. **Verifică curentul nominal al releului dacă vei comuta o sarcină.** Pentru [NSPanel Pro Gen2 86](/ro/hardware/panels/sonoff/nspanel-pro-gen2-86/) sunt declarați 5 A pe releu și 10 A în total pentru sarcini rezistive.
   - Alte tipuri de sarcini pot necesita o limită mai mică. Releele funcționează doar dacă panoul este alimentat de la rețeaua electrică.
7. **Alege în funcție de tabloul de bord.** Un ecran mic și pătrat e potrivit pentru câteva comenzi, iar 2 GB de RAM limitează ce poți face cu un tablou de bord solicitant.

După ce sosește, [pregătește panoul](/ro/install/prepare-a-panel/).

<a id="panels-that-run-on-their-own-firmware"></a>

## Panouri pe care Panel Assistant rulează cu firmware-ul producătorului

Panel Assistant a rulat pe fiecare dintre aceste panouri. Pagina hardware explică [nivelurile de suport](/ro/hardware/#panels).

<a id="set-up-from-the-makers-firmware-with-the-steps-recorded"></a>

### Configurare pe firmware-ul producătorului, cu pași documentați

| Panou                                                                                                                         | Suport                          | Ce să verifici mai întâi                                                                                                                                                                                         |
| ----------------------------------------------------------------------------------------------------------------------------- | ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Sonoff NSPanel Pro 86P](/ro/hardware/panels/sonoff/nspanel-pro-86p/) și [120P](/ro/hardware/panels/sonoff/nspanel-pro-120p/) | Suport complet                  | Încearcă modul dezvoltator din aplicația eWeLink de pe telefon. Dacă lipsește, pentru [pașii alternativi](/ro/hardware/panels/sonoff/#gaining-adb-and-root-access) ai nevoie de un computer și un cablu USB.     |
| [Tuya TPA10](/ro/hardware/panels/tuya/tpa10/)                                                                                 | Suport complet                  | Atât accesul la depanare, cât și motorul de browser depind de versiunea firmware-ului. Pagina panoului enumeră versiunile raportate.                                                                             |
| [Shelly Wall Display X2i](/ro/hardware/panels/shelly/wall-display-x2i/)                                                       | Suport complet                  | Posibilitatea de a debloca modul dezvoltator [depinde de firmware](/ro/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode). Releele nu funcționează când panoul este alimentat prin USB.          |
| [Meta Portal 10" (a doua generație)](/ro/hardware/panels/meta/portal-10-gen2/)                                                | Preliminar                      | Citește avertismentul de mai jos despre Meta Portal.                                                                                                                                                             |
| [Smatek S9E](/ro/hardware/panels/smatek/s9e/)                                                                                 | Testat de comunitate            | Depanarea prin rețea (portul 5555) este activă la pornire în ambele versiuni examinate. Verifică ce variantă de alimentare cumperi (de la rețea sau prin PoE/DC).                                                |
| [Electron WF2489T](/ro/hardware/panels/electron/wf2489t/), vândut și ca Apolosign WF2489T și ZHICAI SMT1019                   | Testat de comunitate            | Versiunea V1.0A din fabrică are opțiunile pentru dezvoltatori din Android 14. Pe V2.0 de la furnizor, depanarea prin USB și pe portul 5555 este activă la pornire. Versiunile diferă în privința accesului root. |
| [Sunworld YC-SM55P](/ro/hardware/panels/sunworld/yc-sm55p/)                                                                   | Testat de comunitate            | Depanarea prin USB și pe portul 5555 este activă la pornire în versiunea Android 14 examinată. Anunțurile oferă și Android 11 sau 13. Verifică ce versiune cumperi.                                              |
| [Sonoff NSPanel Pro Gen2 86](/ro/hardware/panels/sonoff/nspanel-pro-gen2-86/)                                                 | Doar rapoarte de la proprietari | Versiunile de firmware examinate, 4.8.0–4.9.6, folosesc aceeași procedură eWeLink pentru modul dezvoltator. Proprietarii au raportat funcționarea pe două panouri cu versiunile 4.6.0 și 4.7.0.                  |

<a id="running-but-the-first-step-is-not-yet-recorded"></a>

### Panel Assistant rulează, dar primul pas nu este încă documentat

Întreabă vânzătorul cum se activează depanarea prin USB pe firmware-ul cu care vine panoul și dacă portul USB permite transferul de date.

| Panou                                                                                         | Suport                          | Ce să verifici mai întâi                                                                   |
| --------------------------------------------------------------------------------------------- | ------------------------------- | ------------------------------------------------------------------------------------------ |
| [Electron WF1589T](/ro/hardware/panels/electron/wf1589t/)                                     | Suport complet                  | Activarea depanării. Toți pașii următori sunt documentați.                                 |
| [Electron SMT156](/ro/hardware/panels/electron/smt156/)                                       | Testat de comunitate            | Activarea depanării.                                                                       |
| [Portworld YC-SM10P](/ro/hardware/panels/portworld/yc-sm10p/), vândut și ca Sunworld YC-SM10P | Testat de comunitate            | Sub acest nume se vând două variante. Rapoartele se referă la cea cu RK3566 și Android 11. |
| [Electron SMT97T](/ro/hardware/panels/electron/smt97t/)                                       | Doar rapoarte de la proprietari | Raportul unui singur proprietar.                                                           |

<a id="think-twice-about-these"></a>

## Gândește-te bine înainte să alegi aceste dispozitive

- **Panouri Tuya de 4 inchi.** Variantele cu Linux arată identic, dar nu pot rula aplicații Android. Verifică în anunțul pentru modelul pe care îl cumperi că are Android 8.1 sau mai nou, PX30, cel puțin 1 GB de RAM și cel puțin 8 GB de stocare.
  - Printre variantele cu Android se numără [Tuya T6E](/ro/hardware/panels/tuya/t6e/), [Smatek S6E](/ro/hardware/panels/smatek/s6e/) și Sznaner 86M. Funcționarea Panel Assistant nu a fost încă confirmată pe niciuna dintre aceste variante.
  - Evită modelele cu Linux `TPP01-Z` și Smatek `P6EL` (RK3308, 256 MB RAM, 256 MB de stocare).
- **Ecrane inteligente blocate.** [Aqara Panel Hub S1 Plus](/ro/hardware/panels/aqara/panel-hub-s1-plus/), [Echo Show](/ro/hardware/panels/amazon/echo-show-5-gen2/) cu Fire OS și [Lenovo ThinkSmart View](/ro/hardware/panels/lenovo/thinksmart-view/) au nevoie de Android pregătit de proprietar.
- **Un [Meta Portal](/ro/hardware/panels/meta/) are nevoie de un cont Meta care să rămână conectat.** Depanarea se dezactivează la fiecare repornire. Setarea **Menține ADB prin USB activ** din aplicația panoului poate reactiva depanarea prin USB, dar nu și pe cea prin rețea.
  - Meta nu publică nicio metodă de revenire la versiunea anterioară după o actualizare, așa că [refuză descărcarea în timpul configurării](/ro/hardware/panels/meta/portal-10-gen2/#enabling-adb) dacă poți.
- **Terminale de vânzare (EPOS).** Pot arăta ca niște panouri de perete, dar sunt aproape sigur blocate și au cele mai mici șanse să ruleze Panel Assistant.
- **Panouri cu Android 8 și 9.** Motorul lor de browser se oprește la Chromium 138, care nu mai primește corecții de securitate. Portal 10" (a doua generație) folosește tot Chromium 138 și doar Meta îl poate actualiza.
- **Tablete.** Recomandăm să eviți montarea unei tablete pe perete. O baterie cu litiu conectată la alimentare ani la rând poate prezenta un risc de incendiu.

<a id="common-worries"></a>

## Îngrijorări frecvente

- **Tablou de bord gol sau „browser neacceptat”:** de obicei, cauza e un WebView de sistem vechi. În timpul configurării, Panel Assistant poate instala un WebView verificat pe panourile compatibile. Pe multe alte modele, [îl poți actualiza singur](/ro/hardware/guides/update-the-webview/).
- **Modelul nu apare în listă.** Panel Assistant rulează și pe el dacă îndeplinește [cerințele](/ro/install/supported-panels/#what-a-panel-needs).
- **Acces root.** Nu ai nevoie de el pentru instalare. Pe unele modele, [câteva funcții suplimentare](/ro/hardware/guides/root-access/) necesită acces root.
