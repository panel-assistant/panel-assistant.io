---
title: Shelly Wall Display X2i
description: Configurează Shelly Wall Display X2i cu Panel Assistant și vezi ce funcționează pe acest panou de 6,9 inchi cu Android 11.
vendor: Shelly
model: Wall Display X2i
soc: RK3326-S
android: '11'
screen: 6,9 inchi, 1440 × 720
support: Complet
root: 'Nu necesită root; configurarea necesită depanare USB, a cărei deblocare depinde de firmware'
webview_ships_with: 'Chromium 131.0.6778.200 pe firmware 2.5.4'
webview_can_reach: 'Chromium 131 — numai de la producător, conform măsurătorilor anterioare firmware-ului 2.8.5; nu era disponibil niciun furnizor mai nou semnat de Shelly. Versiunea 2.8.5 permite proprietarului să aleagă WebView; furnizorii disponibili nu au fost verificați pe acest X2i. Chromium 131 nu mai primește corecții de securitate de la proiectul Chromium'
released: '2025-12 (estimare)'
evidence: [bench, mostly-open, firmware, documented]
sidebar:
  label: Wall Display X2i
  order: 4
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

:::danger[Păstrează firmware-ul 2.8.5 sau o versiune anterioară]
**Nu actualiza încă panoul X2i la firmware-ul 2.8.6 sau la o versiune ulterioară.** În versiunile 2.8.6 și 2.8.7, lansatorul Shelly, aplicația proprie pentru ecranul de pornire, înlocuiește Panel Assistant ca ecran de pornire. Nu poți reveni la versiunea anterioară din Setări, iar X2i refuză instalarea versiunilor mai vechi.

Vezi [avertismentul privind firmware-ul](/ro/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

<a id="install-panel-assistant"></a>

## Instalarea Panel Assistant

1. [Deblochează modul pentru dezvoltatori](#unlocking-developer-mode) și activează depanarea USB. Dacă așezi panoul pe birou, îl poți alimenta prin cablul USB de la pasul 2, deci nu ai nevoie de alimentare de la rețeaua electrică.
2. Conectează panoul la computer cu un cablu **USB-A la USB-C** care permite transferul de date. Un cablu USB-C la USB-C nu funcționează.
3. Rulează [programul de instalare prin USB](/ro/install/install-over-usb/) din Home Assistant. Dacă panoul îți cere să accepți o cheie de la computer, accept-o.
4. Conectează-te la Wi-Fi când programul de instalare deschide setările Wi-Fi pe panou. Dacă nu le deschide sau dacă omiți acest pas, folosește mai târziu **Setări de rețea** pe panou.
5. Dacă panoul îți cere să alegi o aplicație pentru ecranul de pornire, urmează instrucțiunea de pe ecran.
6. Fă mișcările cu mâna cerute la configurare. Astfel, panoul învață să detecteze când se apropie cineva.

Dacă programul de instalare nu găsește panoul, [încearcă alt cablu](/ro/hardware/panels/shelly/#connecting-a-panel-to-a-computer).

Începând cu versiunea 1.0, Panel Assistant setează dimensiunea afișajului și a textului. De asemenea, dezactivează mica comandă Shelly care apare peste toate aplicațiile.

Pentru a deschide aplicația Shelly, afișează bara de navigare și lasă opțiunea **Aplicație de lansare** din **Configurare** pe modul automat. Apoi deschide **Lansator** și selectează aplicația Shelly dacă apare în listă.

<a id="unlocking-developer-mode"></a>

## Deblocarea modului pentru dezvoltatori

Această metodă ascunsă de deblocare a funcționat pe versiuni anterioare de firmware, inclusiv 2.5.4. [Un proprietar semnalează că nu mai funcționează pe 2.8.4](https://github.com/RapierXbox/ShellyElevate/issues/125).

1. Deschide **Setări → General → Despre dispozitiv**.
2. Atinge **valorile** din dreapta celor două rânduri, în ordinea de mai jos. Păstrează un ritm constant, deoarece ecranul revine la pagina de pornire după câteva secunde fără nicio atingere.

   > **Versiune firmware:**, **Revizie hardware:**, **Versiune firmware:**, **Versiune firmware:**, **Revizie hardware:**, **Versiune firmware:**, **Revizie hardware:**, **Revizie hardware:**

   ![Ecranul Despre dispozitiv al X2i. Cardul Informații hardware enumeră numărul de serie, ID-ul dispozitivului, ID-ul numeric al dispozitivului și revizia hardware. Primele trei valori sunt ascunse în această captură. Cardul Informații software de dedesubt enumeră versiunea firmware-ului, data firmware-ului, WebView și versiunea WebView. Pe rândul Revizie hardware din cardul de sus și pe rândul Versiune firmware din cel de jos, valoarea din dreapta are un contur continuu, iar eticheta din stânga are un contur întrerupt. Sub carduri sunt un comutator pentru rapoartele de blocare și un buton de verificare a actualizărilor.](../../../../../../assets/shelly-x2i-developer-mode-taps.png)

3. Dacă nu se deschide nimic, repetă aceeași secvență pe cele două **etichete** cu contur întrerupt.
4. Activează depanarea USB în **Opțiuni pentru dezvoltatori**, disponibile acum în Setări.

Dacă deblocarea nu funcționează, cere echipei Shelly instrucțiunile de activare a modului pentru dezvoltatori pentru modelul tău exact și versiunea de firmware instalată. Nu cunoaștem nicio metodă de activare a ADB prin rețea fără computer, așa că prima instalare necesită USB.

<a id="screen-off-and-waking"></a>

## Stingerea și trezirea ecranului

Începând cu Panel Assistant 1.0, aplicația panoului poate opri complet iluminarea de fundal fără root. Poți trezi ecranul astfel:

- **Atingere:** atinge ecranul o singură dată.
- **Apropiere:** fă un gest cu mâna sau apropie-te de panou. Pentru aceasta, trebuie să fi făcut mișcările cu mâna de la configurare.
- **Home Assistant:** aprinde ecranul manual sau printr-o automatizare.

Începând cu 1.1.0-rc2, dacă protecția prin parolă Shelly este activată, panoul folosește în schimb temporizarea stingerii ecranului sau blocarea ecranului din Android. Dacă niciuna nu funcționează, panoul poate doar să reducă luminozitatea ecranului.

Cu o parolă Shelly setată, o atingere simulată nu a trezit panoul nostru. Nu am testat o atingere fizică. Home Assistant a reaprins ecranul după ce am eliminat parola.

<a id="relays"></a>

## Relee

Începând cu versiunea 1.0.1 a aplicației panoului, Panel Assistant poate comuta releele din baza de alimentare fără root. Comutarea a funcționat pe X2i testat. Comenzile apar în Home Assistant când profilul panoului și firmware-ul le acceptă.

- **Releele nu funcționează cât timp panoul este alimentat prin USB.** Au nevoie de alimentare de la rețeaua electrică prin baza de alimentare.
- O actualizare a firmware-ului Shelly poate bloca accesul la comenzile releelor.
- Începând cu 1.1.0-rc2, un întrerupător cu revenire conectat la borna SW pornește sau oprește Releul 1, chiar și fără Home Assistant. Cu firmware-ul Shelly 2.8.6 sau mai nou, funcționează doar cât timp ecranul este aprins. Nu poți dezactiva această funcție.

<a id="what-this-panel-does-not-have"></a>

## Ce nu oferă acest panou

- **Recente:** firmware-ul nu are un selector de sarcini.
- **Hardware:** nu are cameră, senzori de temperatură sau umiditate ori butoane fizice.
- **Root:** firmware-ul din fabrică nu oferă nicio metodă acceptată de obținere a accesului root. Repornirea din aplicația panoului necesită root.

Capturile de ecran și atingerile de la distanță pot funcționa fără root prin serviciul de accesibilitate. Atingerile de la distanță depind și de setările tale de securitate.

Metoda comunității de obținere a accesului root modifică partiția de pornire și nu avem o imagine verificată pentru restaurarea ei. Nu scrie niciodată partiția `security` sau `trust` de pe alt dispozitiv. Citește [notele despre copierea de rezervă a firmware-ului Shelly](/ro/hardware/guides/firmware-backup-and-restore/#per-panel-notes) înainte de a copia orice partiție.

<a id="firmware-and-why-the-shipped-version-matters"></a>

## De ce contează versiunea de firmware din fabrică

Aceste rezultate provin de la un singur X2i, livrat cu versiunea 2.5.4.

| Firmware                     | Ce am constatat pe acel panou                                                                                                                                                                                         |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2.5.4                        | Niciun proprietar sau administrator al dispozitivului                                                                                                                                                                 |
| 2.7.4                        | Lansatorul Shelly preia rolul de „proprietar al dispozitivului” în Android și nu mai poate fi dezactivat. Nu a impus restricții altor aplicații. Panel Assistant a rămas ecranul de pornire și a continuat să ruleze  |
| 2.8.2                        | O actualizare a aplicației prin Home Assistant a păstrat setările și ecranul de pornire                                                                                                                               |
| 2.8.3                        | O instalare nouă prin rețea s-a încheiat cu succes. Nu am testat actualizările aplicației prin Home Assistant pe această versiune                                                                                     |
| 2.8.2 și 2.8.3               | Restaurarea setărilor, păstrarea luminozității după repornire și stingerea ecranului (fără parolă Shelly) au funcționat. Restaurarea omite setările pentru dezactivarea sunetului de pornire și pentru ADB prin rețea |
| 2.8.4 și 2.8.5               | Testate parțial. Vezi [pagina familiei](/ro/hardware/panels/shelly/#current-firmware-and-compatibility)                                                                                                               |
| Pachetul de securitate 2.8.5 | După instalarea acestui pachet descărcat separat, diferit de actualizarea standard 2.8.5, panoul a cerut acceptarea pe ecran a cheii computerului                                                                     |

Pe 2.8.2 și 2.8.3, nu am testat trezirea prin atingerea cu degetul și nu am făcut măsurători cu senzorii de proximitate și lumină.

Versiunile de firmware de la 2.8.0 la 2.8.5 au opțiunea **Dezinstalează toate actualizările**, care readuce aplicația Shelly la versiunea din fabrică. **Dacă panoul a fost livrat cu o versiune de firmware anterioară versiunii 2.6.2, această operație restabilește și setările din fabrică ale panoului.** Nu am verificat dacă Panel Assistant rămâne instalat după această operație.

Salvează mai întâi copii de rezervă separate pentru setările Panel Assistant și Shelly. Niciuna nu este o copie de rezervă completă a sistemului Android. Apoi citește [notele de recuperare](/ro/hardware/panels/shelly/#returning-to-the-shipped-version).

<a id="specifications"></a>

## Specificații

Firmware-ul are numele de cod **Jenna** și folosește canalul de actualizare **WallDisplayV2**. Panoul poate folosi AppStore integrat de Shelly.

|          |                                                                                                                                                                                                                                                                                                                             |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC      | RK3326-S conform specificației Shelly. Cipul raportează familia RK3326, cu patru nuclee Cortex-A35                                                                                                                                                                                                                          |
| Ecran    | **1440×720**, 6,9 inchi, 240 dpi                                                                                                                                                                                                                                                                                            |
| Android  | 11 (API 30), arm64-v8a, versiune `user`                                                                                                                                                                                                                                                                                     |
| WebView  | Chromium **131.0.6778.200** din fabrică pe 2.5.4, peste versiunea minimă cerută de Panel Assistant. Numai de la producător înainte de 2.8.5. Firmware-ul 2.8.5 a introdus posibilitatea de a alege WebView, funcție neverificată pe acest X2i. Chromium 131 nu mai primește corecții de securitate de la proiectul Chromium |
| Senzori  | Proximitate și lumină ambientală (Sensortek STK3A5x). Niciunul nu necesită permisiuni                                                                                                                                                                                                                                       |
| Microfon | Integrat. Microfonul captează bine vocea din apropierea panoului, dar slab de la celălalt capăt al încăperii                                                                                                                                                                                                                |
| Difuzor  | Integrat                                                                                                                                                                                                                                                                                                                    |
| Releu    | Bază interschimbabilă cu 1 ieșire în varianta standard, bază opțională cu 2 ieșiri                                                                                                                                                                                                                                          |
| Lansare  | În jurul datei de 22 decembrie 2025 în Europa (estimare, [Notebookcheck](https://www.notebookcheck.net/Shelly-quietly-launches-new-Wall-Display-XL-smart-home-hub.1190942.0.html))                                                                                                                                          |

Sursă: [Baza de cunoștințe Shelly Wall Display X2i](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2i).
