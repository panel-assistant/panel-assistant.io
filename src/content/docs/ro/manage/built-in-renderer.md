---
title: Motorul de randare integrat
description: Cum afișează aplicația panoului tabloul de bord Home Assistant, cum îl restabilește după o eroare și cum filtrează entitățile primite.
---

Aplicația panoului afișează tabloul de bord Home Assistant în propriul WebView, fără să-l deschidă într-o aplicație separată. Astfel revine repede la tabloul de bord după repornirea aplicației. Poate redeschide ultimul tablou de bord verificat de Home Assistant pentru același server, cont și aceeași setare a tabloului de bord principal, în timp ce verifică în fundal lista curentă. Dacă Home Assistant anunță că tabloul a fost eliminat sau că alegerea implicită a contului s-a schimbat, panoul trece la alegerea actuală.

După pornirea tabloului de bord, aplicația poate detecta blocarea conexiunii, elibera memoria acumulată de WebView și limita efectele căderilor motorului de randare. Conexiunea integrată permite și filtrarea entităților tabloului de bord. Panoul continuă să folosească o singură aplicație, pe care o instalezi și o actualizezi.

Motorul integrat este opțiunea recomandată pentru afișarea tabloului de bord, iar configurarea ghidată îl selectează. Poți folosi și o aplicație separată, de exemplu dacă ai nevoie pe panou de mai multe servere Home Assistant sau de notificările push Android ale aplicației Companion (vezi [Limitări](#limits)). Comenzile vocale Assist funcționează cu oricare dintre aplicațiile pentru tabloul de bord. Pe un panou cu microfon, acestea sunt furnizate de [asistentul vocal](/ro/manage/voice-assistant/) al panoului.

<a id="startup-and-recovery"></a>

## Pornire și recuperare

Motorul folosește interfața documentată `?external_auth=1` a Home Assistant. Astfel, aplicația panoului știe când s-a conectat tabloul de bord. Motorul:

- Redeschide ultimul tablou de bord verificat după repornirea aplicației, în timp ce actualizează în fundal lista din Home Assistant. Mai întâi rulează totuși o scurtă verificare de compatibilitate. Tabloul memorat este asociat serverului Home Assistant, contului și tabloului de bord configurat. Panoul folosește tabloul sau fila selectată explicit, dacă este disponibilă.
- Pune tabloul de bord pe pauză cât timp ecranul este stins și îl reia la aprindere. Dacă pagina încă se încarcă atunci când ecranul se stinge, încărcarea mai continuă puțin înainte de pauză.
- Reîncarcă un tablou de bord care s-a deschis, dar nu s-a conectat. După eșecuri repetate, intervalul dintre încercări crește, iar panoul afișează **Se restabilește conexiunea la Home Assistant…** în locul unei pagini de eroare a browserului.
- Repetă verificările care pot reuși ulterior, la intervale din ce în ce mai mari. Dacă autentificarea este respinsă definitiv, încercările se opresc și apar instrucțiuni pentru **Autentificare în browser**. Dacă versiunea Home Assistant nu este acceptată sau WebView este incompatibil, panoul indică actualizarea necesară și o așteaptă.
- Eliberează memoria acumulată prin reîncărcări care nu se văd cât timp ecranul este stins.
- Limitează efectele și frecvența căderilor motorului. Dacă o pagină cade repetat, panoul trece la lansatorul de administrare și oprește repornirile repetate.
- Afișează o notificare nativă pe panou când Home Assistant anunță că se oprește sau devine indisponibil. O elimină doar după ce confirmă că Home Assistant a revenit.

Cu gestul implicit, glisează în jos pornind chiar de la marginea de sus a ecranului pentru a actualiza pagina. Repetă rapid gestul pentru o reîncărcare completă. Motorul oferă și revenirea opțională la tabloul de bord principal după o perioadă de inactivitate, redarea automată a fluxurilor camerelor și conexiuni HTTPS cu o autoritate de certificare privată instalată de utilizator. **Ascunde barele de sistem Android** extinde tabloul de bord până la marginile ecranului. Glisează de la o margine pentru a afișa din nou barele. Pe panourile care folosesc bara de navigare software a aplicației, **Tablou de bord** aduce motorul în prim-plan fără reîncărcare, iar **Reîncarcă** este o acțiune separată de recuperare.

În Panel Assistant 1.1, cu aplicația de panou 1.1, cardul **Gesturi** din **Toate panourile → Setări** stabilește ce face fiecare gest pe toate panourile: glisare în jos de la marginea de sus, glisare spre interior de la marginea stângă sau dreaptă, glisare cu două degete în orice direcție, atingere dublă cu două degete, apăsare lungă în orice colț și gest din mână. Acțiunile includ întoarcerea la pagina anterioară, trecerea la vizualizarea următoare sau anterioară a tabloului de bord, deschiderea unui tablou de bord, reîncărcarea, trezirea sau oprirea ecranului, schimbarea luminozității și pornirea Assist. Alte acțiuni se execută în Home Assistant: aprinderea sau stingerea luminilor din zona panoului, lansarea unui script sau a unei automatizări ori trimiterea unui eveniment **Gest**. Panel Assistant execută aceste acțiuni cu numele și zona panoului, astfel încât aceeași alegere funcționează în orice cameră. Un gest cu o astfel de acțiune apare și pe entitatea de evenimente **Gest** a panoului, pentru a putea fi folosit într-o automatizare. Implicit, doar glisarea în jos de la marginea de sus are o acțiune. Pentru orice gest, poți alege o acțiune proprie panoului în **Gesturi pe acest panou**, din pagina **Configurare**. Celelalte gesturi urmează setările pentru toate panourile. Glisarea în sus de la marginea de jos, șapte atingeri în colțul din stânga sus și trezirea prin atingere funcționează la fel pe toate panourile.

**Zoom tablou de bord (%)** reglează scara la care motorul afișează tabloul de bord. Valoarea implicită este 100%. Motorul adaugă intrarea **App settings** în bara laterală Home Assistant, pentru a deschide pagina de configurare a panoului. La prima rulare, ascunde bara laterală fixată și menține conexiunea activă în repaus. Poți deschide bara laterală sau schimba ulterior aceste setări implicite. Opțiunea separată **Ascunde navigarea Home Assistant (nativ)** cere interfeței Home Assistant să ascundă navigarea cât timp este activ modul chioșc nativ. Dacă doar dimensiunea tabloului de bord este nepotrivită, consultă [dimensionarea afișajului](/ro/manage/display-sizing/).

<a id="requirements-and-compatibility"></a>

## Cerințe și compatibilitate

Motorul integrat are nevoie de ambele:

- **Home Assistant 2026.4.2 sau o versiune mai nouă**.
- Android System WebView cu suport pentru ascultătorul WebMessage și scripturi executate la începutul încărcării documentului. Ambele funcții sunt necesare interfeței native a gazdei Home Assistant.

De obicei este suficient un Android System WebView la zi. Aplicația panoului verifică funcțiile WebView și versiunea Home Assistant înainte de a încărca tabloul de bord. Dacă Home Assistant este temporar inaccesibil, aplicația poate folosi o versiune compatibilă pe care a verificat-o anterior la aceeași adresă Home Assistant.

Dacă panoul afișează **Home Assistant trebuie actualizat**, actualizează Home Assistant și alege **Reîncearcă**. Actualizarea este necesară pe server. Pe un panou cu interfața 1.0.7 în engleză, mesajul este **Home Assistant upgrade required**, iar butonul este **Retry**.

Dacă apare **This panel’s web viewer is too old**, urmează ghidul de [actualizare WebView](/ro/hardware/guides/update-the-webview/). O actualizare a aplicației panoului pornită din Home Assistant poate instala și un WebView verificat și compatibil, dacă panoul permite acest lucru. Pe celelalte panouri, folosește metoda din ghid. După actualizarea WebView, alege **Reîncearcă**.

Motorul integrat păstrează aceeași punte izolată când o verificare de compatibilitate eșuează. Dacă Home Assistant nu poate fi actualizat, o altă aplicație pentru tabloul de bord poate ajuta. Aplicațiile care folosesc același WebView de sistem depind în continuare de funcțiile acestuia.

<a id="setting-it-up"></a>

## Configurare

Pe un panou nou sau resetat, alege **Configurează** direct pe panou ori deschide-i pagina de configurare de pe un laptop sau telefon, de exemplu la `http://<panel>:8888/setup` cu portul implicit. Configurarea ghidată selectează motorul integrat, te conectează la Home Assistant și îți oferă alegerea între tabloul implicit al contului, alt tablou de bord sau o anumită filă. Pe panourile cu comenzi locale pentru filtrarea entităților, configurarea întreabă și despre filtrare înainte de prima încărcare a tabloului de bord. Autorizarea are loc în browserul administratorului, așa că nu introduci date de autentificare pe panou.

Pentru un panou deja configurat, alege **Vizitează** pe pagina dispozitivului din Home Assistant și deschide **Configurare**. În **Conexiune Home Assistant**, introdu adresa Home Assistant și alege **Autentificare în browser**. Apoi, la **Aplicația tabloului de bord**, selectează **Motor de randare integrat (Panel Assistant)**.

În interfața în engleză a aplicației 1.0.7, caută **Set up** pe un panou nou. Pentru un panou configurat, caută **Configure → Home Assistant connection → Browser sign-in**, apoi **Dashboard app → Built-in renderer (Panel Assistant)**.

<a id="dashboard-appearance-and-the-android-lock"></a>

## Aspectul tabloului de bord și blocarea Android

Setările avansate din **Configurare** includ trei comenzi independente, fiecare cu un rol diferit.

| Opțiune în Configurare                                         | Ce schimbă                                                                                                                                                                                                                                                                                                                                         | Ce nu schimbă                                                                                                                                                                                          |
| -------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Ascunde navigarea Home Assistant (nativ)** (oprită implicit) | După conectare, cere interfeței Home Assistant să-și ascundă navigarea. Opțiune disponibilă doar în motorul integrat.                                                                                                                                                                                                                              | Nu blochează Android, nu ascunde barele de sistem Android și nu injectează sau modifică CSS-ul tabloului de bord. Dacă Home Assistant respinge cererea sau nu o acceptă, tabloul rămâne neschimbat.    |
| **Ascunde barele de sistem Android** (pornită implicit)        | Ascunde barele Android de stare și navigare, astfel încât tabloul de bord să ocupe tot ecranul. Glisează de la o margine pentru a le afișa. Opțiune disponibilă doar în motorul integrat.                                                                                                                                                          | Nu împiedică ieșirea din aplicație și nu ascunde meniurile sau navigarea Home Assistant.                                                                                                               |
| **Limitează Android la tabloul de bord** (oprită implicit)     | Când sunt disponibile accesul root și depanarea prin rețea, ascunde barele de sistem Android și revine la tabloul ales în aproximativ trei secunde după deschiderea altei aplicații sau a ecranului de aplicații recente. Descurajează utilizarea ocazională din afara tabloului de bord, fără a oferi protecție împotriva unei persoane hotărâte. | Nu schimbă aspectul tabloului de bord. Nu are efect fără root. După repornire există o fereastră de 60 de secunde pentru recuperare, cu blocarea dezactivată. Apoi se aplică din nou blocarea salvată. |

Pentru un tablou de bord mai simplu, pornește **Ascunde navigarea Home Assistant (nativ)** când nimeni nu mai are nevoie de navigarea Home Assistant pe panou. **Ascunde barele de sistem Android** este deja pornită. Folosește **Limitează Android la tabloul de bord** numai dacă vrei să descurajezi ieșirile ocazionale din aplicație și numai după ce ai testat metodele de ieșire: pagina Configurare, comutatorul Home Assistant, `adb`, șapte atingeri rapide în colțul din stânga sus sau fereastra fără blocare de după repornire.

Cu aplicația de panou și integrarea 1.1, în Panel Assistant, **Toate panourile → Setări → Motor de afișare integrat** stabilește valorile comune pentru tema tabloului de bord, revenirea în repaus, barele de sistem Android și navigarea Home Assistant. Pentru oricare dintre aceste setări, un panou poate păstra o valoare proprie și poate reveni la valoarea comună. În Panel Assistant 1.1, **Ascunde barele de sistem Android** apare și ca entitate de configurare a dispozitivului panoului în Home Assistant, dezactivată la creare.

<a id="entity-filter"></a>

## Filtrul de entități

:::caution
Învățarea automată nu poate verifica toate dependențele unui card personalizat sau ale unui șablon dinamic. Un set incomplet de entități poate face ca unele carduri să lipsească sau să rămână neactualizate. Verifică setul învățat după ce schimbi tabloul de bord și asigură-te că poți opri filtrarea la nevoie.
:::

Filtrul se aplică numai motorului de randare integrat. Modifică abonamentul interfeței la Home Assistant, astfel încât Home Assistant să filtreze stările înainte de a le serializa și trimite panoului. Celelalte aplicații pentru tabloul de bord nu sunt afectate. Pagina [Performanță](/ro/manage/performance/) explică de ce aceasta este de obicei îmbunătățirea cea mai importantă pe un panou lent.

<a id="automatic-workflow"></a>

### Procedura automată

Urmează acești pași pe panourile care gestionează local filtrarea entităților. În interfața în engleză a aplicației 1.0.7, caută **Configure → Dashboard → Entity filtering**, apoi **Entities → Scan dashboard now** și **Apply policy set**.

1. Alege **Vizitează** pe pagina dispozitivului panoului din Home Assistant. Deschide **Configurare**, apoi **Tablou de bord**, selectează **Motor de randare integrat (Panel Assistant)** și pornește **Filtrarea entităților**.
2. Deschide fila **Entități** și alege **Scanează acum tabloul de bord**.
3. Parcurge toate filele tabloului de bord și folosește comenzile, ferestrele pop-up și conținutul condițional, pentru ca panoul să observe de ce depind în timpul rulării.
4. Verifică listele cu entități curente, sugerate și excluse. Fixează entitățile folosite indirect de carduri personalizate sau șabloane și rezolvă orice problemă a filtrului semnalată deasupra tabelelor.
5. Când setul propus este gata, alege **Aplică grupul ales de regulă**. Panoul afișează numărul vechi și nou de entități înainte de confirmare, apoi reîncarcă tabloul de bord cu abonamentul filtrat.

![Fila Entități din interfața web a panoului, cu filtrul abonamentului la entități și listele de entități abonate în prezent și sugerate](/screenshots/ui-entities-dark.png)

Pagina **Entități** explică de ce a fost găsită fiecare entitate, păstrează fixările și excluderile manuale și afișează regulile ample sau dinamice detectate până când le corectezi sau alegi explicit cum să continui. Pot exista și comportamente pe care filtrul nu le recunoaște. Testează toate filele tabloului de bord după ce pornești filtrarea. Dacă lipsește ceva, oprește **Filtrarea entităților** din **Configurare** și reîncarcă tabloul de bord înainte de a revizui setul propus.

<a id="when-the-panel-holds-the-dashboard"></a>

### Când panoul amână deschiderea tabloului de bord

Când filtrarea automată este pornită și filtrul nu este gata, motorul integrat poate afișa un ecran nativ de așteptare înainte de a deschide tabloul de bord. Dacă așteptarea continuă după aproximativ 90 de secunde, motorul poate deschide tabloul fără filtrare, continuând să verifice disponibilitatea filtrului în fundal. Cerințele de autentificare și compatibilitate cu Home Assistant se aplică în continuare. Pe panourile cu filtrare locală, prima scanare, dacă nu s-a finalizat sau a eșuat, este reluată la intervale tot mai mari. Dacă Home Assistant respinge datele de autentificare ale panoului, apar instrucțiuni de conectare. Dacă scanarea găsește o regulă al cărei domeniu nu poate fi delimitat, de exemplu un tablou de bord generat de o strategie sau un selector fără limite, panoul poate propune ignorarea regulilor eligibile și continuarea, oprirea filtrării sau verificarea regulilor în **Entități**. Poți lua decizia pe panou sau de pe orice dispozitiv din rețea. Alege **Vizitează** pe pagina dispozitivului din Home Assistant și deschide **Entități**. Cu portul implicit, adresa este `http://<panel>:8888/entities`. Ecranul de așteptare afișează și el adresa.

Cât timp scanarea entităților așteaptă o decizie, panoul evită scanarea repetată a catalogului. După cinci minute verifică prima dată dacă tabloul de bord s-a schimbat, apoi mărește intervalul până la o oră. O nouă scanare poate porni când se schimbă configurația tabloului de bord, alegerea implicită a contului sau setările Home Assistant ale panoului, ori când iei decizia.

O actualizare a aplicației panoului poate cere o scanare nouă a unui tablou de bord care folosește deja un filtru. Dacă scanarea găsește reguli care pot fi ignorate, panoul le poate marca drept ignorate și poate relua afișarea filtrată dacă păstrează toate entitățile din setul acceptat anterior și nu mai rămâne nicio regulă blocantă. Regulile ignorate rămân vizibile în **Entități** și pot fi reactivate acolo. Această recuperare se aplică doar unei scanări cerute de actualizare. Regulile care nu pot fi ignorate, de exemplu un tablou de bord prea mare pentru a fi analizat, pot declanșa în continuare așteptarea descrisă mai sus.

<a id="templates-and-manual-pins"></a>

### Șabloane și fixări manuale

Aplicația panoului nu execută șabloanele tabloului de bord prelucrate pe serverul Home Assistant. Prin urmare, nu știe ce entități returnează șablonul și nici nu încearcă să le ghicească. Tratează diferit cele două moduri în care șabloanele folosesc entități.

Entitățile pe care un șablon doar le **citește**, cum ar fi o stare testată într-o condiție, nu necesită nicio intervenție. Home Assistant prelucrează șablonul și trimite rezultatul panoului printr-un abonament separat, pe care filtrul nu îl modifică. Este normal ca aceste entități să nu apară în listele din **Entități**. Adăugarea lor ar mări abonamentul fără niciun beneficiu.

Entitățile pe care șablonul le **returnează** devin carduri în tabloul de bord. Cardurile le citesc starea prin abonamentul filtrat, deci entitățile trebuie incluse în el. Fără executarea șablonului, panoul nu le poate descoperi. Dacă alegi să continui după o verificare privind descoperirea entităților, rămân neincluse, dar actualizările automate pot continua fără ele.

Pentru a adăuga una, tastează o parte din nume sau ID în câmpul de căutare din partea de sus a paginii **Entități**. Căutarea acoperă catalogul Home Assistant sincronizat pe panou, inclusiv entitățile încă nedescoperite, și arată câte rezultate se află în fiecare tabel. Alege **Fixată** pentru fiecare entitate de care ai nevoie. Fixarea manuală rămâne până când o elimini, inclusiv după schimbarea tabloului de bord și scanări noi.

<a id="reset-learned-data"></a>

### Resetarea datelor învățate

Folosește **Resetează datele învățate** în **Entități** când informațiile vechi despre tablou sau alegerile manuale anterioare fac ca setul propus să fie nepotrivit. După confirmare, se șterg asocierile și dovezile învățate pentru tabloul de bord, fixările și excluderile manuale și deciziile de a ignora verificări de siguranță. Panoul păstrează filtrul activ verificat și catalogul Home Assistant folosit pentru numele entităților propuse. Dacă învățarea este pornită, începe o nouă scanare. Resetarea reconstruiește setul propus, fără a lărgi imediat abonamentul la toate stările Home Assistant.

<a id="theming"></a>

## Tema tabloului de bord

Setarea **Tema tabloului de bord** din **Configurare → Motor de randare integrat** stabilește cine alege între modul luminos și cel întunecat.

- **Urmează Home Assistant** (implicit) lasă alegerea în sarcina Home Assistant. Panoul oferă doar un punct de pornire: pe Android 13 sau mai nou, urmărește imediat setarea de sistem, pe Android 10–12 o preia la încărcarea tabloului de bord, iar pe Android 9 sau mai vechi se folosește **Mod întunecat** din **Configurare → Afișaj**. O temă selectată în Home Assistant are prioritate față de această valoare inițială.
- **Ambiantă** alege modul luminos sau întunecat pe baza modelului de iluminare a încăperii folosit de luminozitatea automată. Luminozitatea automată trebuie activată. Până la primele măsurători utilizabile se păstrează alegerea Home Assistant. Schimbarea modului necesită un minut întreg de lumină sau întuneric fără întrerupere.
- Cu **Întunecată** sau **Luminoasă**, panoul alege modul. Astfel poți păstra un aspect fix pe un panou montat pe perete.

Forțarea temei schimbă modul luminos sau întunecat, dar păstrează numele temei selectate și setările personalizate de culoare. Dacă alegi din nou **Urmează Home Assistant**, revine modul anterior sau modul automat dacă nu era setat niciunul. Modul impus de panou nu se salvează în contul Home Assistant.

O temă Home Assistant care definește un singur mod poate determina în continuare aspectul. Dacă Home Assistant ignoră modul cerut de panou, cardul **Diagnostic de funcționare** din interfața web a panoului semnalează acest lucru, iar linia `[renderer]` din raportul `/diag` conține `theme_overridden=true`.

Interfața web a panoului este independentă și urmează întotdeauna tema browserului în care o deschizi.

<a id="using-a-separate-dashboard-app-instead"></a>

## Folosirea unei aplicații separate pentru tabloul de bord

Dacă ai nevoie pe panou de una dintre funcțiile descrise în [Limitări](#limits), deschide **Configurare** și selectează cealaltă aplicație instalată la **Aplicația tabloului de bord**. Salvează modificarea pentru a comuta aplicația. Alege explicit aplicația: opțiunea **automat** folosește motorul integrat ori de câte ori acesta este gata.

<a id="limits"></a>

## Limitări

- **Un singur server Home Assistant pe tablou de bord.** Motorul integrat nu primește notificările push Android ale aplicației Companion. Cu aplicația de panou și integrarea 1.1, acceptă [carduri de notificare pe panou](/ro/manage/notifications/), cu un sunet local pe panourile compatibile. Pentru mai multe servere sau notificări push Companion, folosește o aplicație separată care oferă aceste funcții. Pe un panou cu microfon, comenzile Assist provin de la [asistentul vocal](/ro/manage/voice-assistant/) propriu panoului, indiferent de aplicația activă pentru tabloul de bord.
- **Fără selector de fișiere sau redare prin casting.** Motorul integrat acceptă redarea pe tot ecranul a videoclipurilor din tabloul de bord.
- Interfața Home Assistant are în continuare nevoie de un **WebView de sistem compatibil**. Un WebView depășit declanșează un avertisment în interfața web. Actualizează-l folosind [metoda pentru panoul tău](/ro/hardware/guides/update-the-webview/).
- Autentificarea în browser și instalarea avansată neinteractivă funcționează fără root.
