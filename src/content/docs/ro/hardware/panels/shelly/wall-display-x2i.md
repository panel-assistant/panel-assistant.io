---
title: Shelly Wall Display X2i
description: Date hardware pentru Shelly Wall Display X2i, un panou RK3326-S de 6,9 inchi cu Android 11, nume de cod Jenna, măsurat pe un dispozitiv fizic.
vendor: Shelly
model: Wall Display X2i
soc: RK3326-S
android: '11'
screen: 6,9 inchi, 1440 × 720
support: Complet
root: 'Nu necesită root; configurarea necesită depanare USB, a cărei deblocare depinde de firmware'
webview_ships_with: 'Chromium 131.0.6778.200 pe firmware 2.5.4'
webview_can_reach: 'Chromium 131 — numai de la producător, conform măsurătorilor anterioare firmware-ului 2.8.5; nu era disponibil niciun furnizor mai nou semnat de Shelly. 2.8.5 adaugă alegerea WebView de către proprietar; furnizorii săi nu au fost verificați pe acest X2i. Chromium 131 nu mai primește corecții de securitate Chromium upstream'
released: '2025-12 (estimare)'
evidence: [bench, mostly-open, firmware, documented]
sidebar:
  label: Wall Display X2i
  order: 4
sourceCommit: a604a8cfdca999d594084f39aedb89b953bb8edf
---

:::danger[Păstrează firmware-ul 2.8.5 sau o versiune anterioară]
**Nu actualiza panoul Shelly Wall Display X2i la firmware-ul 2.8.6 ori 2.8.7 până la confirmarea compatibilității acestor versiuni.** Firmware-ul 2.8.6 elimină excepția în funcție de model de la blocarea impusă prin rolul Device Owner și adaugă un mecanism de supraveghere pentru `ACTION_PREFERRED_ACTIVITY_CHANGED`. Ori de câte ori rulează activitatea principală Stargate sau se schimbă aplicația HOME, mecanismul folosește rolul Device Owner ca să impună din nou, necondiționat, lansatorul Stargate al Shelly ca aplicație HOME preferată permanent. Firmware-ul 2.8.7 păstrează această blocare. Firmware-ul 2.8.6 elimină și opțiunea **Uninstall all updates**. Prin urmare, actualizarea nu poate fi anulată din setări. Vezi [avertismentul privind firmware-ul familiei](/ro/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

:::note
**Acesta este singurul Shelly Wall Display examinat pe hardware real.** Măsurătorile istorice provin de la un singur dispozitiv comercial cu firmware din fabrică 2.5.4, apoi 2.7.4. Ulterior au fost verificate anumite operații pe 2.8.2, 2.8.3, 2.8.4 și 2.8.5 în timpul dezvoltării versiunii 1.0; [secțiunea firmware](#firmware-and-why-the-shipped-version-matters) consemnează limitele lor. Tabelul de specificații combină acele măsurători cu datele de produs Shelly. Ce am aflat de la X2i despre firmware-ul Shelly influențează și suportul [X1i](/ro/hardware/panels/shelly/wall-display-x1i/) și [XL](/ro/hardware/panels/shelly/wall-display-xl/), după cum explică [pagina familiei](/ro/hardware/panels/shelly/#what-the-x2i-means-for-the-rest-of-the-line); datele hardware de aici aparțin numai X2i.
:::

Wall Display X2i, cu numele de cod firmware **Jenna**, este un panou de 6,9 inchi, 1440×720, pe Rockchip RK3326 (patru Cortex-A35), Android 11, arm64-v8a. Specificația Shelly numește varianta RK3326-S; cipul însuși raportează numai familia RK3326, în concordanță cu aceasta. Folosește canalul OTA modern **WallDisplayV2**, alături de X1i, XL, Maverick și Dayna, și are acces la AppStore inclus.

Panel Assistant rulează ca o aplicație Android obișnuită. **Configurarea și comenzile zilnice măsurate funcționează fără root**: instalarea, acordarea propriilor permisiuni, senzorii, luminozitatea, preluarea ecranului de pornire și stingerea completă și trezirea ecranului. [Verificările de dezvoltare pe 2.8.2](#firmware-and-why-the-shipped-version-matters) acoperă numai operațiile enumerate acolo. Root ar oferi încă unele funcții privilegiate, enumerate la [Ce nu oferă acest firmware](#what-this-firmware-does-not-have). Prin urmare, X2i este modelul Shelly Wall Display cu cele mai puține restricții documentat aici și singurul cu o cale de instalare confirmată.

<span id="also-sold-as"></span>

## Vândut și sub denumirile

Shelly Wall Display X2i, nume de cod firmware Jenna.

| Caracteristică | Detalii                                                                                                                                                                                                                                                                                                                            |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC            | RK3326-S conform specificației Shelly; cipul raportează familia RK3326, patru Cortex-A35                                                                                                                                                                                                                                           |
| Ecran          | **1440×720**, 6,9 inchi, 240 dpi                                                                                                                                                                                                                                                                                                   |
| Android        | 11 (API 30), arm64-v8a, versiune `user`                                                                                                                                                                                                                                                                                            |
| WebView        | Chromium **131.0.6778.200** din fabrică, peste minimul Panel Assistant; numai de la producător înainte de 2.8.5, fără furnizor mai nou semnat de Shelly; implementările WebView selectabile introduse de Shelly în 2.8.5 nu au fost verificate pe acest X2i. Chromium 131 nu mai primește corecții de securitate Chromium upstream |
| Senzori        | Proximitate și lumină ambientală, ambii senzori Android obișnuiți fără permisiuni necesare; **fără senzor de temperatură sau umiditate**                                                                                                                                                                                           |
| Microfon       | Integrat; cuvântul de activare și comenzile vocale funcționează aproape de panou, iar captarea de la distanță în încăpere este slabă                                                                                                                                                                                               |
| Releu          | Bază interschimbabilă: 1 ieșire standard, bază opțională cu 2 ieșiri. Comutare fără root confirmată; comanda directă Panel Assistant este disponibilă începând cu aplicația panoului 1.0.1; vedeți [Relee](#relays)                                                                                                                |
| Root           | Nu este necesar. Configurarea folosește depanare USB; consultați [deblocarea modului pentru dezvoltatori](#unlocking-developer-mode), dependentă de firmware                                                                                                                                                                       |
| Lansare        | În jur de decembrie 2025 (estimare); Shelly a lansat discret X2i în Europa în jur de 22 decembrie 2025 ([articol despre lansare, Notebookcheck, decembrie 2025](https://www.notebookcheck.net/Shelly-quietly-launches-new-Wall-Display-XL-smart-home-hub.1190942.0.html))                                                          |

<span id="unlocking-developer-mode"></span>

## Deblocarea modului pentru dezvoltatori

Deblocarea ascunsă de mai jos a fost confirmată pe un X2i cu firmware anterior, inclusiv 2.5.4. Disponibilitatea sa depinde de firmware: [un raport al unui proprietar pe 2.8.4](https://github.com/RapierXbox/ShellyElevate/issues/125) spune că secvența din Despre dispozitiv nu mai deschide modul pentru dezvoltatori. Raportul nu stabilește eliminarea permanentă sau comportamentul fiecărui model. Dacă nu este disponibilă, cereți Shelly procedura acceptată pentru modul de dezvoltare pe modelul și firmware-ul exacte înainte de a încerca instalarea.

Pe firmware-ul confirmat, deschideți <span lang="en">**Settings → General → About Device**</span> (Setări → General → Despre dispozitiv) și atingeți **valorile** din dreapta acestor două rânduri, în această ordine:

> <span lang="en">**FW Version:**, **Hardware Revision:**, **FW Version:**, **FW Version:**, **Hardware Revision:**, **FW Version:**, **Hardware Revision:**, **Hardware Revision:**</span>

![Ecranul Despre dispozitiv al X2i. Un card Informații hardware enumeră numărul de serie, ID-ul dispozitivului, ID-ul numeric și revizia hardware, cu primele trei valori ascunse în această captură; un card Informații software de dedesubt enumeră FW Version, FW Date, WebView și WebView Version. Pe rândul Hardware Revision din cardul de sus și pe rândul FW Version din cel de jos, valoarea din dreapta are un contur continuu, iar eticheta din stânga are un contur întrerupt. Sub carduri sunt un comutator pentru rapoarte de blocare și un buton de verificare a actualizărilor.](../../../../../../assets/shelly-x2i-developer-mode-taps.png)

**Atingeți cele două valori cu contur continuu. Dacă nu se deschide nimic, repetați aceeași secvență pe cele două etichete cu contur întrerupt.** Am deblocat două panouri X2i. Unul a reacționat doar la atingerea valorilor, iar celălalt doar la atingerea etichetelor. Ambele aveau versiunea de firmware 2.5.4 și nu știm de ce au reacționat diferit.

Atingerea titlurilor cardurilor <span lang="en">"Hardware Information"</span> și <span lang="en">"Software Information"</span> nu are niciun efect. Alegerea corectă a țintelor de atingere nu garantează că deblocarea este disponibilă pe firmware-ul dvs.

Ecranul revine la pagina principală după câteva secunde de inactivitate, așa că atingeți într-un ritm constant, fără pauze de verificare între atingeri.

Pe firmware-ul anterior măsurat, Opțiunile pentru dezvoltatori și depanarea USB au apărut apoi în Setări. Un cablu USB-A la USB-C a conectat panoul la adb, **fără o solicitare de autorizare de acceptat pe ecran**. Aceste observații nu stabilesc același comportament de configurare pe firmware ulterior.

Nu se cunoaște o metodă de activare a ADB prin rețea pe X2i fără computer, așa că, după ce depanarea USB devine disponibilă, instalați prin USB cu [programul de instalare din browser](/ro/install/install-over-usb/).

:::caution
Un cablu USB-C la USB-C **nu** alimentează panoul și nu îl face să fie detectat. Portul USB este cablat pentru alimentare de la o gazdă de tip vechi, astfel că o sursă USB-C nu îi activează alimentarea. Folosiți un cablu USB-A la USB-C, conform documentației Shelly.

**Tipul cablului nu explică totul, iar acest detaliu poate consuma o după-amiază.** Un cablu care alimentează perfect panoul poate totuși să nu transporte date, iar ecranul se aprinde în ambele cazuri. Aici au fost necesare cinci cabluri. Consultați [Conectarea unui panou la computer](/ro/hardware/panels/shelly/#connecting-a-panel-to-a-computer) pe pagina familiei.

Rețineți și că **bornele releelor sunt inactive cât timp panoul este alimentat prin USB**. Comportamentul releelor poate fi verificat numai cu panoul alimentat de la rețea prin baza sa de alimentare.
:::

<span id="installing-panel-assistant"></span>

## Instalarea Panel Assistant

[Programul de instalare din browser](/ro/install/install-over-usb/) a finalizat instalarea pe un dispozitiv din fabrică prin USB fără root: a instalat aplicația și i-a acordat toate permisiunile necesare, inclusiv accesibilitate, modificarea setărilor și suprapuneri. Apoi, Panel Assistant 1.0 încheie configurarea X2i:

- **Acordă singura permisiune suplimentară necesară stingerii complete a ecranului.** Firmware-ul Shelly păstrează ecranul aprins cât timp panoul este alimentat, iar aplicația are nevoie de permisiune ca să suspende această regulă când ecranul este stins și să o restabilească ulterior. Panel Assistant o acordă la configurare și din nou după fiecare actualizare.
- **Setează dimensiunea afișajului și a textului** potrivite acestui ecran, astfel încât tabloul de bord și paginile panoului au scara corectă de la prima pornire.
- **Dezactivează suprapunerea Shelly din colț**, mica comandă Shelly pe care firmware-ul o desenează altfel peste orice aplicație, pentru un tablou de bord curat. Cu bara de navigare afișată și lansatorul ei setat la <span lang="en">**Auto**</span> (Automat), deschideți <span lang="en">**Launcher**</span> (Lansator) și selectați aplicația Shelly dacă apare în lista de aplicații, așa cum s-a întâmplat pe X2i măsurat.
- **Vă ghidează prin configurarea proximității.** Câteva mișcări ale mâinii în fața panoului îl învață cum arată apropierea și spațiul liber, ceea ce permite trezirea ecranului printr-un gest.

Două detalii de configurare trebuie cunoscute înainte de a începe:

- **Conectarea la Wi-Fi se face pe panou în timpul instalării.** Un panou abia scos din cutie nu are încă rețea. După instalarea aplicației, programul de instalare USB deschide setările Wi-Fi pe X2i prin cablu, așteaptă cât timp îl conectezi acolo și continuă apoi direct cu configurarea în aceeași filă a browserului. Dacă sari peste acest pas, te poți conecta la Wi-Fi mai târziu din **Setări de rețea** de pe ecranul panoului.
- **Configurarea încearcă să facă Panel Assistant aplicația de pornire și verifică rezultatul.** Urmați eventualele instrucțiuni rămase pentru selector. Setarea ca aplicație de pornire funcționează fără root și rămâne stabilă ulterior. Mecanismul Shelly de revenire la pagina de pornire nu o înlocuiește.

<span id="screen-off-and-waking"></span>

## Stingerea ecranului și trezirea

Începând cu Panel Assistant **1.0**, aplicația panoului oprește complet iluminarea de fundal a X2i prin API-ul local Shelly Stargate, fără root, în timp ce Android rămâne activ. Primul gest de trezire este consumat pentru a nu acționa și asupra tabloului de bord. Versiunile anterioare puteau numai să reducă luminozitatea.

**Dacă protecția prin parolă Shelly este activată**, API-ul ecranului necesită autentificare Digest. Dacă API-ul local nu poate stinge ecranul, aplicația panoului încearcă temporizarea ecranului Android, apoi blocarea ecranului prin administratorul dispozitivului, dacă este disponibilă. Dacă niciuna nu funcționează, poate reduce în schimb luminozitatea. Home Assistant poate cere aprinderea ecranului după repausul Android. În [verificarea firmware-ului](#firmware-and-why-the-shipped-version-matters), ecranul a revenit după eliminarea protecției prin parolă Shelly.

Comenzile de trezire sunt:

- **Atingere.** O singură atingere trezește panoul; nu este necesară o atingere dublă.
- **Un gest cu mâna sau o apropiere.** Panel Assistant urmărește senzorul de proximitate și trezește panoul când se apropie cineva. Necesită calibrarea proximității în timpul configurării.
- **Home Assistant.** Aprindeți ecranul panoului manual sau dintr-o automatizare.

Calibrarea proximității permite și menținerea panoului activ cât timp cineva rămâne aproape. Aceste funcții au fost stabilite în măsurătorile anterioare; [verificările de dezvoltare pe 2.8.2](#firmware-and-why-the-shipped-version-matters) acoperă trezirea injectată și recuperarea din Home Assistant, iar verificările atingerii fizice și proximității rămân de făcut. X2i nu are buton fizic sau ecran de blocare de depășit după trezire.

<span id="sensors"></span>

## Senzori

Proximitatea și lumina ambientală sunt expuse prin API-ul standard Android pentru senzori și nu necesită permisiuni. Panel Assistant a raportat citirea proximității prin calea sa Sensortek brută, nu prin senzorul Android, numită `driver_raw16` în diagnosticele proprii, și o raportează ca semnal cu interval de valori, nu ca indicator aproape/departe. În ambele cazuri le citește ca aplicație obișnuită, fără privilegii. Senzorul de proximitate este înregistrat ca senzor de trezire și continuă să raporteze când ecranul este complet stins, ceea ce face posibilă trezirea cu un gest. Ambele componente sunt dispozitive Sensortek STK3A5x la aceeași adresă I²C.

X2i **nu are butoane fizice**. Configurația butoanelor frontale F1–F4 a XL nu se aplică acestui model.

X2i **nu are senzor de temperatură sau umiditate**, deci panoul însuși nu furnizează citiri ale climatului încăperii.

<span id="relays"></span>

## Relee

Baza de alimentare a X2i expune `/sys/class/strelay/relay1` și `relay2`, cu permisiuni de citire și scriere pentru toți. Scrierile fără privilegii au comutat audibil contactele pe dispozitivul măsurat. **Comanda directă a releelor din Panel Assistant este disponibilă începând cu aplicația panoului 1.0.1**, folosind aceste fișiere ca aplicație obișnuită când profilul selectat declară calea, iar aplicația activă o poate citi și scrie. Aceasta nu stabilește comanda releelor pe toate modelele Shelly.

Două condiții se aplică acestei căi măsurate:

- Releele sunt inactive când panoul este alimentat prin USB. Au nevoie de alimentare de la rețea prin baza de alimentare.
- Firmware-ul măsurat este permisiv. O actualizare care aplică o politică de refuz al accesului poate bloca aplicația chiar dacă permisiunile fișierelor par neschimbate.

Comenzile releelor apar în Home Assistant când profilul panoului și firmware-ul activ le acceptă.

<span id="what-this-firmware-does-not-have"></span>

## Ce nu oferă acest firmware

- **Nu există deloc Recente.** Firmware-ul ignoră tasta Recente, iar acțiunea Recente a accesibilității Android nu face nici ea nimic, ambele testate cu o aplicație obișnuită și cu Setări în prim-plan. Cauza este sub ambele: sistemul raportează în jurnale că directorul sarcinilor recente nu există, deci nicio cale nu poate produce un selector de sarcini. Panel Assistant oferă Înapoi și Acasă pe acest panou, fără comandă Recente.
- **Fără cameră.** Firmware-ul declară funcții de cameră fără hardware corespunzător, iar Android nu enumeră nicio cameră. Nici profilul nu declară cameră, astfel că Panel Assistant nu oferă corect niciuna aici.
- **Fără root.** Nu există `su` sau o cale acceptată de a deveni root din shell-ul din fabrică. Configurarea și utilizarea zilnică a panoului nu necesită root, iar Panel Assistant instalează și actualizează aplicația pe acest panou fără el. Repornirea din aplicația panoului încă necesită root. Bara de navigare poate deschide interfața Shelly pe firmware-ul măsurat, după cum este descris la [Instalarea Panel Assistant](#installing-panel-assistant). Android 11 sau ulterior poate furniza și capturi de ecran și atingeri prin serviciul de Accesibilitate activat, fără root. Atingerile la distanță rămân supuse setărilor de securitate. Releele integrate sunt descrise mai sus.

<span id="firmware-and-why-the-shipped-version-matters"></span>

## Firmware și de ce contează versiunea din fabrică

Dispozitivul examinat aici a sosit nou din fabrică pe **2.5.4** și a fost actualizat ulterior la **2.7.4**, **2.8.2** și **2.8.3**; verificările de mai jos provin de pe acele versiuni. A fost verificat ulterior pe 2.8.4 și 2.8.5, conform [paginii familiei](/ro/hardware/panels/shelly/#firmware-versions-that-affect-third-party-apps). Actualizarea observată la 2.7.4 a schimbat proprietarul dispozitivului fără a întrerupe Panel Assistant:

- Pe 2.5.4 **nu există deloc proprietar al dispozitivului sau administrator al dispozitivului**.
- **2.7.4 instalează lansatorul Shelly ca proprietar al dispozitivului.** Pe dispozitivul examinat aici, Panel Assistant nu a pierdut nimic: a rămas ecranul de pornire, a continuat să ruleze și să fie online în Home Assistant, iar proprietarul dispozitivului nu impune restricții altor aplicații. Din 2.7.4, lansatorul Shelly este un pachet protejat și nu poate fi dezactivat; versiunea din fabrică 2.5.4 se comporta diferit, deci nu vă bazați pe acel comportament.
- **2.8.3 păstrează același proprietar al dispozitivului, tot fără restricții.** Fișierele de proprietate sunt neschimbate față de 2.7.4, iar lansatorul Shelly nu împiedică instalarea altor aplicații, folosirea adb sau rularea unui serviciu de accesibilitate. Pe **2026-10-15**, instalarea curată a unei versiuni preliminare Panel Assistant 1.0 prin calea de rețea Home Assistant a reușit pe 2.8.3, iar panoul a afișat apoi tabloul său de bord Home Assistant.
- **Pachetul de securitate 2.8.5**, descărcare separată de actualizarea standard 2.8.5, a activat autorizarea cheilor adb pe X2i testat: adb a cerut apoi acceptarea cheii pe ecran. Aceasta nu descrie pachetul standard, firmware mai vechi sau alte modele.

Conform verificării din **2026-10-12**, ambele canale firmware oferă **versiunea stabilă 2.8.3**, compilarea `20261012-141904/2.8.3-48174502c`, fără versiune beta. Pe **2026-10-13**, un X2i cu **2.8.3**, compilarea `20261012-141904/2.8.3-48174502c`, a fost verificat cu o versiune semnată în timpul dezvoltării Panel Assistant **1.0**. Actualizarea firmware-ului producătorului a păstrat setările aplicației, alegerea ecranului de pornire și conexiunea Home Assistant. Operațiile măsurate de mai jos au fost verificate și pe 2.8.2, compilarea `20261008-101206/2.8.2-7bb488885`:

- **Restaurarea setărilor:** 84 de setări acceptate au fost restaurate, suprimarea sunetului la pornire și ADB prin rețea fiind explicit indisponibile și omise. Nu s-a raportat nicio eroare de restaurare sau de revenire. O restaurare efectivă a fost verificată pe 2.8.3 după actualizarea producătorului.
- **Actualizarea prin Panel Assistant, numai pe 2.8.2:** o actualizare normală pe loc a reușit prin Home Assistant, cu acceptarea confirmării Android <span lang="en">Install</span> (Instalare). Aplicația și-a păstrat setările și a rămas ecranul de pornire, iar Home Assistant a raportat-o sănătoasă după aceea. Nu au fost necesare repornire, resetare sau dezinstalare. Această cale nu a fost calificată pe 2.8.3.
- **Luminozitatea la pornire și repornire:** luminozitatea cerută s-a păstrat la pornire și repornire. După stingerea prin API și o trezire injectată, luminozitatea s-a menținut la 5 și 30 de secunde; când comenzile de luminozitate s-au suprapus, cea mai nouă a avut prioritate. Primul gest injectat a fost consumat, fără a deschide meniul tabloului de bord de dedesubt.
- **Comanda ecranului:** stingerea prin API a funcționat cu autentificarea Shelly dezactivată. Cu protecția prin parolă activată, repausul Android a oferit alternativa, iar aprinderea din Home Assistant a recuperat panoul după eliminarea protecției prin parolă. O atingere injectată nu a trezit panoul din repaus în acel test; trezirea prin atingere fizică având protecția prin parolă activată rămâne necalificată.

Aceste teste acoperă numai acele operații; corecțiile comenzilor ecranului au fost publicate în 1.0. Nu stabilesc compatibilitatea completă cu niciunul dintre firmware-uri. Atingerea cu degetul și măsurătorile pereche aproape/departe ale proximității și luminii ambientale rămân de calificat. Driverul de proximitate era sănătos, dar încă necesita calibrare. Includeți versiunea firmware când raportați o problemă după actualizare.

Între versiunile **2.8.0** și **2.8.5**, inclusiv, modelele moderne ofereau opțiunea <span lang="en">**Uninstall all updates**</span> (Dezinstalarea tuturor actualizărilor) pentru a reveni la versiunea aplicației producătorului din fabrică. **Firmware-ul 2.8.6 elimină această opțiune** și impune necondiționat aplicația HOME prin rolul Device Owner pe toate modelele WallDisplayV2 (`X2i`, `X1i`, `U1`, `D1` și `XL`). Blocarea se păstrează în 2.8.7. Prima generație `WallDisplay` include o implementare `DeviceAdminBridge` fără efect. Păstrează pe X2i firmware-ul **2.8.5 sau o versiune anterioară** până la confirmarea compatibilității versiunii 2.8.6 și a celor ulterioare. Versiunea 2.5.4 cu care a sosit acest dispozitiv este mai veche de 2.6.2, astfel că Shelly spune că operația restabilește și valorile din fabrică. Păstrați înainte copii de rezervă separate pentru setările Panel Assistant și Shelly; niciuna nu este o imagine completă de restaurare Android. Păstrarea Panel Assistant în urma operației nu a fost verificată. Consultați [notele de recuperare ale familiei](/ro/hardware/panels/shelly/#returning-to-the-shipped-version) pentru limitele exacte.

Consultați [pagina familiei Wall Display](/ro/hardware/panels/shelly/) pentru punctele de acces OTA pe canalul `WallDisplayV2` și istoricul versiunilor firmware.

<span id="lower-level-access"></span>

## Acces la nivel inferior

Pentru completitudine, nu fiindcă Panel Assistant ar avea nevoie de vreuna dintre acestea:

- `adb reboot loader` pune panoul în modul Loader Rockchip, în care tabelul de partiții se citește corect. **Citire eronată de la 32 MiB:** de la LBA absolut `65536` (`32.0 MiB`), citirea returnează fără avertisment octeți de umplutură `0xCC`, deși raportează codul de ieșire `0`. Copia partiției `boot` se trunchiază după 7 MiB, iar copiile `recovery`, `super`, `stback` și `userdata` sunt corupte. Această metodă nu produce imagini fiabile ale partițiilor complete. Verificați octeții de identificare ai formatului. Codul de ieșire `0` nu confirmă integritatea copiei. Nu scrieți niciodată partițiile `security` sau `trust` de pe o unitate pe alta.
- Modul Maskrom refuză un loader nesemnat: ROM-ul de pornire impune o semnătură.
- Bootloaderul se raportează ca securizat și blocat. Metoda root a comunității modifică partiția de pornire activă și nu există o imagine de recuperare verificată pentru restaurarea acelei partiții pe dispozitivul examinat aici. Panel Assistant nu folosește o astfel de modificare.

<span id="source"></span>

## Sursă

[Baza de cunoștințe Shelly Wall Display X2i](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2i).
