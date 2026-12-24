---
title: Remedieri
description: Ce înseamnă fiecare remediere Panel Assistant, de ce apare și cum o rezolvi.
---

În Home Assistant, deschide **Configurare → Sistem → Remedieri** (**Settings → System → Repairs**, în Home Assistant 2026.8.3 **Reparații**) și alege mesajul Panel Assistant. Primul link deschide setarea relevantă sau pașii de recuperare. Alege **Mai multe informații** (**Learn more**) pentru explicația de mai jos.

În Panel Assistant 1.1, dacă alegi **Submit** (Trimite) într-o remediere și pagina rămâne deschisă cu un mesaj de eroare, poți alege pe aceeași pagină **Încearcă din nou**, **Trimite dezvoltatorului** sau **Raport pentru asistență**.

Păstrează raportul pentru asistență salvat cât timp verifici o instalare sau o actualizare eșuată. Acțiunea **Clear error** (Șterge eroarea) elimină raportul și lasă panoul neschimbat.

Folosește acțiunea **Try again** (Încearcă din nou) din remedierea existentă numai după ce i-ai verificat raportul și ai verificat panoul. Acțiunea face verificări înainte să continue. Cât timp nu știi ce este instalat pe panou, nu porni o nouă instalare automată, o dezinstalare sau o resetare. Vezi [recuperarea după o instalare eșuată](/ro/manage/troubleshooting/#a-network-install-stopped-partway) și [rapoartele pentru asistență](/ro/home-assistant/support-report/).

Denumirile localizate ale opțiunilor Panel Assistant de mai jos se referă la versiunea preliminară 1.1. Versiunea 1.0.7 afișează denumirile în engleză.

<a id="find-your-repair"></a>

## Găsește remedierea

- [Eliminarea Panel Assistant de pe &lt;panel&gt;](#remove-panel-assistant-from-panel)
- [Aplicația de pe panou este prea veche](#panel-app-too-old)
- [Panoul rulează încă aplicația veche](#old-app-needs-090)
- [Permisiunile panoului](#panel-permissions)
- [Finalizează configurarea](#finish-setting-up)
- [Configurează senzorul de proximitate](#panel-proximity-setup)
- [Tabloul de bord este afișat fără filtrare](#dashboard-unfiltered)
- [Microfonul asistentului vocal captează doar liniște](#voice-microphone-silent)
- [Microfonul asistentului vocal nu livrează sunet](#voice-microphone-no-audio)
- [Microfonul asistentului vocal nu livrează sunet și raportează detalii](#voice-microphone-no-audio-detail)
- [Panoul a păstrat propriul cuvânt de activare](#wake-word-kept)
- [Panoul a refuzat cuvântul de activare](#wake-word-refused)
- [Entitatea numerică de volum a fost eliminată](#volume-number-removed)
- [Este necesară repornirea](#restart-required)
- [Contul pentru panou trebuie confirmat](#panel-user-mismatch)
- [Panoul nu se poate actualiza](#no-update-route)
- [Panouri cu aceeași identitate](#merged-panel-identity)
- [Instalarea sau actualizarea a eșuat](#installer-failure)
- [Instalare eșuată la autorizare](#installer-failure-authorization-failed)
- [Instalare respinsă la verificările preliminare](#installer-failure-preflight-rejected)
- [Instalare eșuată la verificarea fișierelor de instalare](#installer-failure-artifact-rejected)
- [Instalare eșuată la transfer](#installer-failure-transport-failed)
- [Android a respins instalarea](#installer-failure-install-failed)
- [Aplicația instalată nu a pornit](#installer-failure-launch-failed)
- [Aplicația nu a trecut verificarea de funcționare](#installer-failure-health-check-failed)
- [Instalarea poate să fi modificat panoul](#installer-failure-ambiguous-mutation)
- [Panoul trebuie verificat înainte de altă instalare](#installer-failure-verification-required)
- [Actualizarea nu s-a încheiat](#installer-failure-update)
- [Reîncercarea instalării este suspendată](#installer-failure-retry-hold)
- [Adresa panoului este inaccesibilă](#panel-address-unreachable)
- [Adresa panoului nu a putut fi verificată](#panel-address-unverified)
- [Identitatea panoului nu corespunde](#panel-identity-mismatch)
- [Identificator de conectare partajat între panouri](#panel-link-shared)
- [Identitatea panoului trebuie confirmată](#panel-identity-confirmation)
- [Actualizare blocată până la autorizarea ADB](#installer-failure-adb-authorization)
- [Autorizare ADB pentru actualizare](#adb-update-authorization)
- [Certificatul Home Assistant](#home-assistant-certificate)
- [Spațiu de stocare redus pe panou](#panel-storage-low)
- [Altă instanță Home Assistant](#another-home-assistant)

<a id="remove-panel-assistant-from-panel"></a>

## Eliminarea Panel Assistant de pe &lt;panel&gt;

**Ce înseamnă:** Cineva a apăsat **Remove from this panel** (în 1.1, **Elimină de pe acest panou**) pe pagina dispozitivului. Butonul creează o solicitare în așteptare și lasă panoul neschimbat.

**De ce apare:** Panel Assistant îți cere confirmarea înainte să înceapă să redea controlul asupra ecranului de pornire și să încerce să dezinstaleze ha-paneld. Dacă eliminarea reușește, panoul este șters și din Home Assistant.

**Cum rezolvi:** Pentru a retrage solicitarea, alege **Keep Panel Assistant** (în 1.1, **Păstrează Panel Assistant**) din meniul remedierii. Pentru a continua, alege **Remove Panel Assistant** (în 1.1, **Elimină Panel Assistant**), citește [ce presupune eliminarea și cum reinstalezi](/ro/manage/removal-risks/), apoi apasă **Submit** (Trimite). Dacă remedierea îți cere să autorizezi Home Assistant pe panou, urmează indicațiile și confirmă din nou eliminarea când reapare formularul de confirmare.

<a id="panel-app-too-old"></a>

## Aplicația de pe panou este prea veche

**Ce înseamnă:** Home Assistant nu poate vedea sau controla panoul prin protocolul de conectare actual.

**De ce apare:** Aplicația de pe panou nu raportează niciun protocol de conectare acceptat sau intervalul ei de versiuni ale protocolului nu se suprapune cu cel oferit de această versiune Panel Assistant.

**Cum rezolvi:** Deschide **Actualizări** (**Updates**) în Home Assistant și instalează o actualizare compatibilă a aplicației pentru acest panou, dacă este oferită. Așteaptă să se reconecteze. Dacă nu este oferită nicio actualizare, urmează ghidul de recuperare a actualizărilor. Nu reveni la o versiune mai veche fără să verifici compatibilitatea.

<a id="old-app-needs-090"></a>

<a id="panel-still-runs-the-old-app"></a>

## Panoul rulează încă aplicația veche

**Ce înseamnă:** Panoul rulează încă vechea aplicație ha-paneld. Panel Assistant actual nu poate migra panoul automat.

**De ce apare:** Migrarea automată de la vechea aplicație ha-paneld a fost eliminată în 1.0.

**Cum rezolvi:** Folosește versiunea actuală Panel Assistant ca să înlocuiești vechea aplicație. Aceasta creează un dispozitiv nou în Home Assistant, cu un istoric nou. Verifică automatizările care folosesc entitățile vechi.

1. În interfața web a aplicației vechi, deschide **Install** (Instalare) și alege **Export settings** (Exportă setările). Păstrează fișierul înainte de a elimina aplicația. Exportul omite implicit parolele și tokenurile, așa că păstrează orice date de autentificare pe care va trebui să le introduci din nou.
2. Dacă ai folosit aplicația veche să dezactivezi aplicațiile producătorului, folosește **Restore the home screen** (Restabilește ecranul de pornire) pe pagina **Install** înainte de a o elimina. Lasă ADB prin rețea activ pe portul **5555**, ca Panel Assistant să poată instala noua aplicație.
3. Conectează-te la panou prin ADB și elimină doar aplicația veche:

   ```sh
   adb connect PANEL_IP:5555
   adb uninstall io.github.maxlyth.hapaneld
   ```

   Înlocuiește `PANEL_IP` cu adresa panoului. Nu reseta panoul.

4. Dacă panoul are deja o intrare Panel Assistant în Home Assistant, elimin-o. Cu versiunea actuală Panel Assistant instalată, [adaugă panoul](/ro/install/installing-ha-paneld/) pentru a instala aplicația actuală. Finalizează pagina de configurare a panoului accesată din link, inclusiv numele, adresa Home Assistant, autentificarea și tabloul de bord. Revino în Home Assistant și selectează **Submit** (Trimite).
5. În interfața web a aplicației noi, deschide **Install** (în 1.1, **Instalare**), alege **Import settings…** (în 1.1, **Importă setările…**) și selectează fișierul exportat. Verifică lista de modificări înainte să le aplici. Setările MQTT nu se transferă. Setările salvate cu valorile implicite ale aplicației vechi pot înlocui valorile implicite ale aplicației noi. Verifică apoi asistentul vocal și filtrul de entități din **Configure** (în 1.1, **Configurare**).
6. După import, deschide **Configure → Home Assistant connection** (Configurare → Conexiune Home Assistant) și alege **Reconnect** (în 1.1, **Reconectează**) lângă **Browser sign-in** (în 1.1, **Autentificare în browser**). Importul poate șterge o parte din datele de autentificare și poate afișa **Home Assistant sign-in rejected** când se reînnoiește tokenul. Verifică dacă se încarcă tabloul de bord și dacă panoul se conectează în Home Assistant, apoi verifică setările și automatizările.

<a id="panel-permissions"></a>

## Permisiunile panoului

**Ce înseamnă:** Unele funcții ale panoului nu pot fi folosite deoarece Android nu le-a acordat permisiunile necesare. Tabloul de bord rămâne disponibil.

**De ce apare:** După o instalare mai veche sau o schimbare de permisiuni în Android, poate lipsi o permisiune necesară. Permisiunea camerei este necesară cât timp camera este activată, iar cea a microfonului cât timp este activată camera sau funcția vocală. Dacă nu se cunoaște starea funcției, avertismentul rămâne până când aceasta poate fi verificată.

**Cum rezolvi:** Pe panoul fizic deschide Setări Android → Aplicații → Panel Assistant. Acordă permisiunile pentru cameră, microfon și notificări acolo unde apar. La Acces special pentru aplicații, permite Modificarea setărilor de sistem și Afișarea peste alte aplicații, apoi activează Panel Assistant în Accesibilitate. Dacă navigarea este setată la Swipe reveal (Afișare prin glisare) sau Always on (Mereu activă) și lipsește permisiunea de suprapunere, glisează în sus de la baza tabloului de bord pentru a deschide Afișare peste alte aplicații, acordă permisiunea, revino și glisează din nou. Revino la remediere și apasă Submit (Trimite). Home Assistant trebuie să verifice din nou fiecare permisiune relevantă. O citire eșuată sau doar o actualizare a aplicației nu poate închide remedierea.

<a id="finish-setting-up"></a>

## Finalizează configurarea

**Ce înseamnă.** Ultimul pas al configurării a rămas neterminat după instalare sau actualizare. Acest pas aplică setările pentru modelul panoului și setează Panel Assistant ca ecran de pornire dacă s-a solicitat acest lucru. Tot în acest pas, aplicația panoului poate primi drepturi de administrator al dispozitivului pentru a bloca ecranul.

**De ce apare.** Panel Assistant are nevoie de un răspuns recent de la panoul corect, cu configurarea locală terminată și o conexiune care îi permite să finalizeze operațiunea. Remedierea se închide după ce verificările de configurare au trecut cu succes, iar panoul confirmă că solicitarea privind ecranul de pornire nu mai este în așteptare. Dacă la configurare se solicită drepturi de administrator al dispozitivului, Android trebuie să le confirme. Dacă după trimitere remedierea afișează **What the check found** (**Rezultatul verificării**), acolo apare verificarea care a oprit încercarea.

**Cum rezolvi.** Asigură-te că panoul este pornit și conectat, termină configurarea ghidată dacă este nevoie și așteaptă să se termine orice instalare sau actualizare pe acel panou. Deschide remedierea, alege **Finish the setup now** (Finalizează configurarea acum) dacă apare și apasă **Submit** (Trimite). Autorizează Home Assistant pe panou dacă ți se cere. Dacă verificarea eșuează în continuare, rezolvă cauza afișată înainte să încerci din nou.

Dacă remedierea oferă **Stop asking** (Nu mai întreba), alege opțiunea pentru a închide remedierea și a lăsa panoul neschimbat. La următoarea instalare sau actualizare pe care o pornești pentru acel panou, pasul de configurare se execută din nou. Panel Assistant 1.0.4 afișează direct **Submit** și dă o eroare generală dacă panoul încă nu este gata.

<a id="panel-proximity-setup"></a>

## Configurează senzorul de proximitate

**Ce înseamnă:** Panoul nu se poate trezi la un gest cu mâna înainte să fie configurat senzorul de proximitate. Proximitatea este opțională. Atingerea ecranului trezește întotdeauna panoul. Numai funcția Wake on wave (în 1.1, Activare prin gest) folosește senzorul.

**De ce apare:** Wake on wave este activată, iar panoul raportează că senzorul de proximitate nu are o calibrare salvată. Calibrarea măsoară condițiile din locul de instalare și necesită prezența cuiva în fața panoului.

**Cum rezolvi:** Pentru a folosi Wake on wave, deschide pagina Configure (Configurare) a panoului, intră la Presence & wake (în 1.1, Prezență și activarea ecranului), alege Set up proximity on panel (în 1.1, Configurează senzorul de proximitate pe panou) și urmează instrucțiunile de pe panou. Durează aproximativ un minut. Poți porni și de pe panou, din tabloul de bord, cu Open proximity setup (în 1.1, Deschide configurarea senzorului de proximitate). Remedierea dispare când panoul raportează o calibrare salvată. Dacă nu vrei să trezești panoul cu un gest sau configurarea nu se poate termina pe acest panou, dezactivează Wake on wave sau alege Ignore (Ignoră) în remediere.

<a id="dashboard-unfiltered"></a>

## Tabloul de bord este afișat fără filtrare

**Ce înseamnă:** Panoul afișează tabloul de bord cu toate entitățile Home Assistant în loc să afișeze doar entitățile folosite de el.

**De ce apare:** Cât timp panoul identifică entitățile folosite de tabloul de bord, afișează un ecran care spune ce așteaptă. Dacă așteptarea depășește 90 de secunde, panoul afișează tabloul de bord fără filtrare ca să îl poți folosi. O perioadă scurtă fără filtrare produce doar un avertisment în jurnalul Home Assistant. Remedierea apare dacă tabloul de bord rămâne nefiltrat după 30 de minute. Cauze frecvente sunt o scanare la care Home Assistant nu a răspuns, o autentificare refuzată de Home Assistant, reguli ale tabloului de bord care așteaptă o decizie și un motor de browser prea vechi pentru filtrare. Panoul continuă încercările în fundal.

**Cum rezolvi:** Deschide panoul din bara laterală Panel Assistant și alege Entities (în 1.1, Entități) ca să vezi ce așteaptă. Ia decizia cerută pentru regulile semnalate sau autentifică-te din nou din Configure (în 1.1, Configurare) dacă Home Assistant a refuzat autentificarea. Dacă Panel Assistant oferă un motor de browser mai nou pentru panou, instalează-l. Panoul revine singur la tabloul de bord filtrat, iar remedierea dispare.

<a id="voice-microphone-silent"></a>

## Microfonul asistentului vocal captează doar liniște

**Ce înseamnă:** Panoul nu ascultă cuvântul de activare, deoarece verificarea capturii de la microfon a înregistrat doar liniște.

**De ce apare:** Verificarea a găsit doar liniște sau un nivel de zgomot de fond constant.

**Cum rezolvi:** Deschide panoul din bara laterală Panel Assistant, apoi Configure → Voice assistant (în 1.1, Configurare → Asistent vocal). Dezactivează și reactivează asistentul pentru o nouă verificare. Dacă tot eșuează, schimbă Audio source (în 1.1, Sursă audio) în același card al asistentului vocal. Linkul direct la această opțiune afișează setarea avansată. O verificare reușită închide remedierea. Dezactivarea asistentului vocal o retrage și ea, deoarece panoul nu mai trebuie să asculte.

<a id="voice-microphone-no-audio"></a>

## Microfonul asistentului vocal nu livrează sunet

**Ce înseamnă:** Panoul nu ascultă cuvântul de activare, deoarece verificarea capturii de la microfon nu a primit sunet.

**De ce apare:** Captura Android nu a livrat sunet și nu a furnizat o eroare mai specifică.

**Cum rezolvi:** Deschide panoul din bara laterală Panel Assistant, apoi Configure → Voice assistant (în 1.1, Configurare → Asistent vocal). Dezactivează și reactivează asistentul pentru o nouă verificare. Dacă tot eșuează, schimbă Audio source (în 1.1, Sursă audio) în același card al asistentului vocal. Linkul direct la această opțiune afișează setarea avansată. O verificare reușită închide remedierea. Dezactivarea asistentului vocal o retrage și ea, deoarece panoul nu mai trebuie să asculte.

<a id="voice-microphone-no-audio-detail"></a>

## Microfonul asistentului vocal nu livrează sunet și raportează detalii

**Ce înseamnă:** Panoul nu ascultă cuvântul de activare, deoarece verificarea capturii de la microfon nu a primit sunet.

**De ce apare:** Captura Android nu a returnat sunet. Detaliul raportat de panou explică eroarea de captură.

**Cum rezolvi:** Deschide panoul din bara laterală Panel Assistant, apoi Configure → Voice assistant (în 1.1, Configurare → Asistent vocal). Dezactivează și reactivează asistentul pentru o nouă verificare. Dacă tot eșuează, schimbă Audio source (în 1.1, Sursă audio) în același card al asistentului vocal. Linkul direct la această opțiune afișează setarea avansată. O verificare reușită închide remedierea. Dezactivarea asistentului vocal o retrage și ea, deoarece panoul nu mai trebuie să asculte.

<a id="wake-word-kept"></a>

## Panoul a păstrat propriul cuvânt de activare

**Ce înseamnă:** Panoul și-a păstrat propriul model cu ID-ul cuvântului de activare partajat, așa că nu folosește modelul partajat.

**De ce apare:** Modelul instalat are o valoare SHA-256 diferită de a modelului partajat și nu este o copie partajată anterioară. Panel Assistant păstrează un model importat separat în loc să-l suprascrie.

**Cum rezolvi:** Deschide acest panou în Panel Assistant, apoi Configure → Wake words (în 1.1, Configurare → Cuvinte de activare). Dacă vrei modelul partajat pe acest panou, importă aici manifestul .json și modelul .tflite corespunzătoare. Dacă ai ales intenționat modelul actual, lasă-l așa. Partajarea automată nu îl înlocuiește niciodată. Importarea prin bara laterală face din modelul importat și copia partajată. Partajarea nu activează cuvintele de activare.

Importarea prin bara laterală înlocuiește copia partajată și poate actualiza alte panouri. Vezi [cuvintele de activare personalizate](/ro/manage/custom-wake-words/).

<a id="wake-word-refused"></a>

## Panoul a refuzat cuvântul de activare

**Ce înseamnă:** Cuvântul de activare partajat nu a fost instalat pe panou. Celelalte cuvinte de activare instalate rămân disponibile.

**De ce apare:** Panoul a refuzat modelul importat și a indicat motivul. Modelul poate avea un manifest nevalid, poate depăși limitele admise, poate eșua la verificarea motorului de activare vocală sau poate să nu se salveze. Un model acceptat de un panou poate fi refuzat de altul.

**Cum rezolvi:** Deschide acest panou în Panel Assistant, apoi Configure → Wake words (în 1.1, Configurare → Cuvinte de activare). Folosește motivul raportat pentru a corecta sau a reantrena modelul microWakeWord, apoi importă acolo manifestul .json și fișierul .tflite corespunzătoare. Importul afișează răspunsul panoului și, dacă modelul este refuzat, păstrează ultimul model funcțional. Partajarea nu activează cuvântul de activare. Selectează-l dacă vrei ca panoul să-l asculte. Comenzile neacceptate de aplicațiile mai vechi și expirarea timpului de conectare produc avertismente, fără a declanșa această remediere.

Importarea prin bara laterală înlocuiește copia partajată și poate actualiza alte panouri. Vezi [cuvintele de activare personalizate](/ro/manage/custom-wake-words/).

<a id="volume-number-removed"></a>

## Entitatea numerică de volum a fost eliminată

**Ce înseamnă:** Unele automatizări sau scripturi încă fac referire la o entitate numerică de volum eliminată de pe un panou care are acum un player media. Acțiunile respective trebuie actualizate.

**De ce apare:** Volumul este controlat acum de playerul media al panoului. După pornirea Home Assistant, Panel Assistant elimină doar vechea entitate numerică de volum pentru acel panou și indică automatizările și scripturile care încă o folosesc.

**Cum rezolvi:** Deschide Automatizări sau Scripturi și caută automatizările sau scripturile indicate în remediere. Înlocuiește acțiunile number.set_value care folosesc entitatea eliminată cu media_player.volume_set pentru playerul media al panoului. Setează volume_level între 0 și 1, de exemplu 0.5 pentru 50%. Actualizează celelalte referințe în funcție de rolul lor. Salvează, verifică dacă automatizarea sau scriptul funcționează, apoi ignoră remedierea. Panel Assistant nu le rescrie automat.

<a id="restart-required"></a>

## Este necesară repornirea

**Ce înseamnă:** Home Assistant rulează încă versiunea anterioară Panel Assistant.

**De ce apare:** Versiunea sau build-ul instalat al integrării diferă de codul deja încărcat în Home Assistant.

**Cum rezolvi:** Deschide remedierea, verifică versiunea instalată și cea în execuție, apoi apasă Submit (Trimite) când ești gata să repornești Home Assistant și să încarci versiunea instalată.

<a id="panel-user-mismatch"></a>

## Contul pentru panou trebuie confirmat

**Ce înseamnă:** O solicitare privind contul panoului așteaptă confirmarea ta.

**De ce apare:** Un utilizator autentificat în Home Assistant a cerut să conecteze acest panou cu contul său. Aprobarea ta este necesară pentru prima asociere sau pentru schimbarea contului salvat.

**Cum rezolvi:** Deschide remedierea și compară panoul și utilizatorul afișate cu contul pe care ai ales să-l configurezi. Apasă Submit (Trimite) numai dacă recunoști solicitarea. Dacă panoul folosește deja alt cont, confirmarea schimbării face ca acel cont să nu mai fie acceptat. Dacă solicitarea este neașteptată, închide dialogul și ignoră remedierea. Orice utilizator autentificat poate solicita conectarea unui panou.

<a id="no-update-route"></a>

## Panoul nu se poate actualiza

**Ce înseamnă:** Panel Assistant nu poate instala actualizările aplicației. Panoul rămâne pe versiunea actuală, iar celelalte funcții ale lui continuă să meargă.

**De ce apare:** Panoul nu mai oferă o metodă de actualizare utilizabilă, de exemplu după o schimbare de firmware sau o resetare.

**Cum rezolvi:** Urmează [ghidul pentru un panou care nu poate fi actualizat](/ro/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). Recuperarea depinde de model și firmware. Restabilește accesul pentru depanare sau reconectează prin USB numai dacă ghidul o cere. Remedierea dispare când Home Assistant are din nou o cale funcțională de actualizare.

<a id="merged-panel-identity"></a>

## Panouri cu aceeași identitate

**Ce înseamnă:** Mai multe intrări revendică aceeași identitate, iar integrarea nu poate asocia panoul în siguranță.

**De ce apare:** Identificatorii clonați sau partajați de versiuni mai vechi fac sesiunea ambiguă. Integrarea refuză să aleagă un panou.

**Cum rezolvi:** Actualizează aplicația pe fiecare panou fizic afectat, ca fiecare să raporteze propria identitate. Apoi șterge din Home Assistant dispozitivul rezultat din reunirea panourilor și lasă-le să se înregistreze din nou. Verifică entitățile dezactivate de o versiune anterioară. Ele nu sunt reactivate automat.

<a id="installer-failure"></a>

## Instalarea sau actualizarea a eșuat

**Ce înseamnă:** Instalarea sau actualizarea nu s-a terminat.

**De ce apare:** Eșecul nu s-a încadrat într-o cauză de remediere mai specifică.

**Cum rezolvi:** Deschide Support report (Raport pentru asistență) pentru a vedea ce s-a întâmplat. După rezolvarea cauzei raportate, alege Try again (Încearcă din nou).

<a id="installer-failure-authorization-failed"></a>

## Instalare eșuată la autorizare

**Ce înseamnă:** Programul de instalare nu s-a putut conecta la Android pe panou.

**De ce apare:** Panoul nu a acceptat conexiunea ADB de la Home Assistant.

**Cum rezolvi:** Verifică depanarea și solicitarea de aprobare de pe panou folosind ghidul Pregătirea unui panou, apoi alege Try again (Încearcă din nou) în remediere.

<a id="installer-failure-preflight-rejected"></a>

## Instalare respinsă la verificările preliminare

**Ce înseamnă:** Aplicația solicitată nu a fost instalată.

**De ce apare:** Verificările programului de instalare au respins panoul înainte de instalare.

**Cum rezolvi:** Deschide Support report (Raport pentru asistență) și rezolvă problema găsită de verificare. Alege apoi Try again (Încearcă din nou) dacă panoul și versiunea selectată corespund în continuare.

<a id="installer-failure-artifact-rejected"></a>

## Instalare eșuată la verificarea fișierelor de instalare

**Ce înseamnă:** Aplicația solicitată nu a fost instalată.

**De ce apare:** Versiunea nu a putut fi autentificată sau au eșuat verificările locale pentru pregătirea fișierelor, inclusiv atunci când calea de pregătire este nesigură sau deja ocupată.

**Cum rezolvi:** Deschide Support report (Raport pentru asistență) pentru a identifica versiunea respinsă sau verificarea de pregătire eșuată. După rezolvarea cauzei, reîncearcă prin remediere.

<a id="installer-failure-transport-failed"></a>

## Instalare eșuată la transfer

**Ce înseamnă:** Home Assistant nu a putut termina transferul sau instalarea aplicației.

**De ce apare:** O operațiune de transfer a eșuat. Cauza poate fi o problemă de conexiune sau respingerea unei operațiuni de transfer sau de instalare.

**Cum rezolvi:** Restabilește conexiunea panoului, apoi alege Try again (Încearcă din nou) în remediere, astfel încât Panel Assistant să verifice starea actuală înainte să continue.

<a id="installer-failure-install-failed"></a>

## Android a respins instalarea

**Ce înseamnă:** Android a respins instalarea solicitată.

**De ce apare:** Instalarea pachetului pe panou a eșuat. Rezultatul apare în Support report (Raport pentru asistență).

**Cum rezolvi:** Citește Support report (Raport pentru asistență) și rezolvă eroarea Android raportată, apoi alege Try again (Încearcă din nou) în remediere.

<a id="installer-failure-launch-failed"></a>

## Aplicația instalată nu a pornit

**Ce înseamnă:** Aplicația este instalată, dar nu a pornit.

**De ce apare:** Programul de instalare nu a putut porni Panel Assistant după instalare.

**Cum rezolvi:** Deschide Panel Assistant din lista de aplicații a panoului, apoi alege Try again (Încearcă din nou) în remediere pentru a verifica și a termina operațiunea. Dacă aplicația nu se deschide, folosește raportul pentru asistență ca să ceri ajutor.

<a id="installer-failure-health-check-failed"></a>

## Aplicația nu a trecut verificarea de funcționare

**Ce înseamnă:** Aplicația a pornit, dar nu s-a confirmat că funcționează corect.

**De ce apare:** Programul de instalare nu a primit răspunsul necesar pentru a confirma că aplicația funcționează corect.

**Cum rezolvi:** Verifică aplicația pe panou, apoi alege Try again (Încearcă din nou) în remediere pentru a-i verifica starea. Dacă tot nu funcționează corect, folosește raportul pentru asistență ca să ceri ajutor.

<a id="installer-failure-ambiguous-mutation"></a>

## Instalarea poate să fi modificat panoul

**Ce înseamnă:** Panel Assistant nu poate stabili dacă încercarea eșuată a modificat panoul.

**De ce apare:** Rezultatul instalării nu confirmă starea finală a pachetului pe panou.

**Cum rezolvi:** Verifică ce se află pe panoul fizic și deschide Support report (Raport pentru asistență) din remediere. Folosește acțiunea Try again (Încearcă din nou), care face verificări înainte să continue, numai după ce verifici starea raportată. Nu dezinstala aplicația, nu-i șterge datele și nu reseta panoul ca să înlături mesajul.

<a id="installer-failure-verification-required"></a>

## Panoul trebuie verificat înainte de altă instalare

**Ce înseamnă:** O nouă instalare este blocată până când panoul poate fi verificat.

**De ce apare:** Încercarea anterioară impune o verificare înainte de orice altă instalare.

**Cum rezolvi:** Verifică panoul și raportul său pentru asistență, apoi alege Try again (Încearcă din nou) în remediere pentru a verifica din nou starea actuală. Nu dezinstala aplicația, nu-i șterge datele și nu reseta panoul ca să înlături mesajul.

<a id="installer-failure-update"></a>

## Actualizarea nu s-a încheiat

**Ce înseamnă:** Home Assistant nu a putut confirma încheierea actualizării. Aplicația poate fi deja instalată pe panou, în timp ce actualizarea motorului său de browser este încă neterminată.

**De ce apare:** Actualizarea aplicației sau a motorului său de browser a eșuat ori nu a putut fi verificată. Remedierea păstrează raportul întregii încercări.

**Cum rezolvi:** Citește raportul pentru asistență, restabilește conexiunea sau îndeplinește condiția de instalare indicată, apoi alege **Try again** (Încearcă din nou). Dacă numai actualizarea motorului de browser mai este neterminată și Panel Assistant confirmă că versiunea solicitată a aplicației este instalată, continuă acea etapă fără să reinstaleze aplicația. Dacă apare **Allow updates** (Permite actualizările), folosește opțiunea pentru a autoriza mai întâi Home Assistant pe panou. Vezi [ghidul WebView](/ro/hardware/guides/update-the-webview/) dacă motorul de browser nu poate fi actualizat.

<a id="installer-failure-retry-hold"></a>

## Reîncercarea instalării este suspendată

**Ce înseamnă:** Reîncercarea a fost suspendată și continuarea ei nu a fost autorizată.

**De ce apare:** O verificare de siguranță sau o eroare neașteptată a oprit reîncercarea. Raportul salvat arată ce s-a observat. Suspendarea nu acordă permisiunea de a reinstala.

**Cum rezolvi:** Citește eroarea de reîncercare raportată și raportul pentru asistență, verifică dacă panoul și versiunea sunt în continuare cele dorite, apoi alege Try again (Încearcă din nou) după ce ai rezolvat problema. Ștergerea erorii elimină doar remedierea și raportul salvat.

<a id="panel-address-unreachable"></a>

## Adresa panoului este inaccesibilă

**Ce înseamnă:** Comenzile rămân disponibile prin conexiunea activă, dar operațiunile HTTP nu au o adresă verificată și accesibilă.

**De ce apare:** Adresa salvată nu a mai răspuns. Recuperarea automată nu a găsit o adresă de folosit sau nu a putut s-o verifice.

**Cum rezolvi:** Restabilește accesul HTTP la panou prin rețea sau adaugă același panou la adresa lui curentă. Nu ocoli verificarea identității.

<a id="panel-address-unverified"></a>

## Adresa panoului nu a putut fi verificată

**Ce înseamnă:** Comenzile rămân disponibile prin conexiunea activă, dar operațiunile HTTP nu au o adresă verificată și accesibilă.

**De ce apare:** Adresa salvată nu a mai răspuns. Recuperarea automată nu a găsit o adresă de folosit sau nu a putut s-o verifice.

**Cum rezolvi:** Restabilește accesul HTTP la panou prin rețea sau adaugă același panou la adresa lui curentă. Nu ocoli verificarea identității.

<a id="panel-identity-mismatch"></a>

## Identitatea panoului nu corespunde

**Ce înseamnă:** Starea panoului și comenzile sale nu pot fi accesate la un punct de conectare care are altă identitate.

**De ce apare:** La adresă răspunde acum altă instalare sau datele salvate despre identitate nu pot fi reconciliate în siguranță.

**Cum rezolvi:** Verifică panoul fizic și adresa. Dacă panoul cunoscut și-a schimbat adresa, adaugă-l din nou cu adresa curentă. Nu aproba niciodată o identitate diferită doar pentru că folosește adresa veche.

<a id="panel-link-shared"></a>

## Identificator de conectare partajat între panouri

**Ce înseamnă:** Panoul reinstalat nu poate fi asociat în siguranță cu una dintre configurațiile existente.

**De ce apare:** Mai multe intrări au înregistrat același identificator de conectare vechi. Accesibilitatea adresei nu este cauza problemei.

**Cum rezolvi:** Păstrează celelalte panouri active. Elimină doar intrările nefolosite sau adaugă separat panoul reinstalat.

<a id="panel-identity-confirmation"></a>

## Identitatea panoului trebuie confirmată

**Ce înseamnă:** Configurațiile existente așteaptă confirmarea ta după ce panourile au raportat noi identități de dispozitiv.

**De ce apare:** Panel Assistant nu a putut dovedi automat că fiecare identitate nouă aparține configurației anterioare a panoului respectiv.

**Cum rezolvi:** Verifică fiecare nume de panou și fiecare adresă din listă. Alege Submit (Trimite) numai dacă fiecare panou din listă corespunde configurației sale existente. Deschiderea dialogului nu schimbă nimic.

<a id="installer-failure-adb-authorization"></a>

## Actualizare blocată până la autorizarea ADB

**Ce înseamnă:** Actualizarea eșuată nu poate continua până când panoul nu autorizează Home Assistant.

**De ce apare:** Încrederea pentru conexiunea ADB încă trebuie aprobată. Raportul actualizării eșuate rămâne disponibil.

**Cum rezolvi:** Alege Allow updates (Permite actualizările) în remediere, apoi Submit (Trimite). Pe panoul indicat bifează Always allow from this computer (Permite întotdeauna de pe acest computer) și apasă Allow (Permite). Revino în remediere și alege Try again (Încearcă din nou) pentru actualizarea eșuată.

<a id="adb-update-authorization"></a>

## Autorizare ADB pentru actualizare

**Ce înseamnă:** Home Assistant nu poate folosi ADB pentru a actualiza panoul până când panoul nu îi permite acest lucru.

**De ce apare:** Metoda de actualizare necesită aprobarea explicită a încrederii pe panou.

**Cum rezolvi:** Deschide remedierea și apasă Submit (Trimite). Pe panoul indicat bifează Always allow from this computer (Permite întotdeauna de pe acest computer) și apasă Allow (Permite). Android poate numi Home Assistant „computer”. Fluxul continuă după aprobare.

<a id="home-assistant-certificate"></a>

## Certificatul Home Assistant

> Recuperarea certificatului și HTTPS local sunt disponibile în Panel Assistant 1.1. Indicațiile de mai jos necesită atât o aplicație de panou, cât și o integrare Home Assistant care acceptă aceste funcții.

**Ce înseamnă.** Panoul este autentificat, dar nu poate verifica certificatul de la adresa sa Home Assistant. Tabloul de bord și comenzile Home Assistant pot fi indisponibile până la reconectare.

**Cum funcționează recuperarea.** Dacă Home Assistant oferă el însuși HTTPS, Panel Assistant poate trimite certificatul printr-o conexiune Android Debug Bridge (ADB) deja autorizată. Un panou care acceptă ADB gestionat prin rețea îl poate redeschide după cinci minute fără conexiune Panel Assistant, dacă eroarea de certificat persistă. Panoul închide din nou ADB gestionat prin rețea când se reconectează.

**Cum rezolvi.** Dacă remedierea arată că recuperarea este în curs, lasă panoul să se reconecteze. Altfel, deschide **Jurnale** (**Logs**) pe panou pentru a verifica eșecul conexiunii. Confirmă că adresa URL de pe panou indică instanța ta Home Assistant, că certificatul este valabil și că acoperă adresa respectivă. Dacă certificatul este prezentat de un proxy invers, configurează acolo un certificat în care panoul are deja încredere sau folosește o adresă Home Assistant cu un certificat de încredere. Remedierea dispare când panoul se reconectează.

<a id="local-https-for-new-panels"></a>

### HTTPS local pentru panouri noi

Dacă Home Assistant folosește HTTP simplu, poți activa o adresă HTTPS separată pentru panouri. Adaugă următorul fragment în `configuration.yaml` al Home Assistant, îmbinându-l cu blocul `panel_assistant` dacă acesta există deja, apoi repornește Home Assistant.

```yaml
panel_assistant:
  local_https: true
```

Panel Assistant folosește portul TCP 8124 la adresa privată detectată a Home Assistant. Home Assistant își păstrează portul HTTP actual, iar clienții existenți și panourile configurate își păstrează adresele URL. Un panou nou compatibil poate primi adresa HTTPS și certificatul în timpul configurării. Finalizează autentificarea pe panou ca acesta să poată folosi certificatul primit.

<a id="panel-storage-low"></a>

## Spațiu de stocare redus pe panou

**Ce înseamnă:** Panoul funcționează în continuare, dar este posibil să nu aibă loc pentru următoarea actualizare a aplicației. Începând cu versiunea 1.1.0-rc2, Panel Assistant trimite actualizarea doar dacă panoul are suficient spațiu. Actualizările automate așteaptă până când există suficient spațiu.

**De ce apare:** Instalarea necesită spațiu pentru mai multe copii ale aplicației simultan. Android rezervă și el o parte din spațiu. Pe Android 11, versiunile anterioare puteau lăsa o copie veche după fiecare actualizare până la repornirea panoului. Versiunea 1.1.0-rc2 previne acest lucru, dar instalarea ei poate lăsa o ultimă copie.

**Cum rezolvi:** Repornește panoul și deblochează-l dacă ți se cere. Dacă remedierea apare și după zece minute, elimină aplicațiile nefolosite din setările Android ale panoului. Păstrează Panel Assistant și datele sale. Ștergerea datelor aplicației elimină setările și asocierea. Remedierea dispare automat când există suficient spațiu.

<a id="another-home-assistant"></a>

## Altă instanță Home Assistant

**Ce înseamnă:** Adăugarea panoului aici îi lasă neschimbate serverul și contul salvate.

**De ce apare:** Adresa Home Assistant salvată de panou identifică un alt server.

**Cum rezolvi:** Dacă vrei ca panoul să se conecteze aici, deschide din remediere linkul către Configure (în 1.1, Configurare), introdu adresa acestei instanțe Home Assistant și salvează. Apoi reconectează panoul și autentifică-te cu contul pe care vrei să îl folosească. Dacă panoul aparține celuilalt server, lasă setările neschimbate și ignoră remedierea. Dacă bara laterală nu poate ajunge la panou, deschide Configure direct din rețeaua panoului.

<a id="entity-filter-not-converged"></a>

## Filtrul de entități nu s-a aplicat

> Filtrarea entităților administrată de server este disponibilă în Panel Assistant 1.1.

Panoul a refuzat aceeași actualizare a filtrului de entități sau a eșuat la aplicarea ei timp de cel puțin 30 de minute. Tabloul său de bord continuă să folosească setul anterior de entități.

Deschide **setările entităților** din remediere ca să verifici filtrul și starea conexiunii panoului. Urmează eventualele instrucțiuni afișate. Avertismentul dispare când panoul acceptă actualizarea sau raportează că setul corespunzător a fost aplicat ori este în așteptare.

<a id="entity-filter-analysis-unavailable"></a>

## Analiza filtrului de entități nu este disponibilă

> Filtrarea entităților administrată de server este disponibilă în Panel Assistant 1.1.

Aceasta este o stare a analizei tabloului de bord. Panel Assistant îl poate afișa când nu poate citi sau analiza un tablou de bord. Verifică dacă tabloul de bord se deschide în Home Assistant. Dacă această stare persistă, caută erori Panel Assistant în **Configurare → Sistem → Jurnale** (**Settings → System → Logs**).
