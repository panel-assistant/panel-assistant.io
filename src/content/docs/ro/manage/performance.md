---
title: Performanță
description: De ce un panou de perete se poate mișca greu cu un tablou de bord care funcționează bine pe telefon, ce să măsori și ce remedii au cel mai mare efect.
---

Un panou Android de perete ieftin poate răspunde greu, derula sacadat, afișa un ecran gol sau înceta să se actualizeze, chiar dacă același tablou de bord merge bine pe telefon sau pe calculator. Înainte să te gândești la înlocuirea panoului, uită-te la volumul de lucru trimis de Home Assistant, apoi măsoară ce ține în continuare de tabloul de bord și de limitele hardware.

:::tip
O cauză frecventă este numărul de stări și actualizări ale entităților Home Assistant care ajung la tabloul de bord. [Cursa comparativă](/ro/manage/drag-race/) (în engleză) prezintă două panouri identice filmate unul lângă altul, cu motoare de afișare, motoare WebView și abonamente la entități diferite. Într-o instalație mare, un panou modest poate ajunge să proceseze mii de entități pe care nu le afișează niciodată. Cu [motorul de randare integrat](/ro/manage/built-in-renderer/), încearcă mai întâi filtrarea entităților.
:::

<a id="measure-before-changing-anything"></a>

## Măsoară înainte să schimbi ceva

Butonul **Vizitează** de pe pagina dispozitivului din Home Assistant deschide, de regulă, panoul în bara laterală Panel Assistant. Dacă poți accesa panoul direct, îi poți deschide și interfața web la adresa configurată (de exemplu, `http://<panel-ip>:8888/` cu portul implicit). Deschide fila **Tablou de bord** din aplicația panoului și înregistrează aceeași vizualizare pe durate comparabile înainte și după fiecare modificare. Fila se numește **Dashboard** pe panourile cu interfața 1.0.7 în engleză.

- **Timpul de răspuns al tabloului de bord**: timpul până când tabloul devine interactiv și reîncărcările neașteptate ale motorului de randare. Unde sunt disponibile măsurători WebView, vezi și latența măsurată la atingere, cea mai lentă interacțiune măsurată defalcată în timpii de intrare, de procesare și de afișare, precum și blocarea firului principal.
- **Flux de stări Home Assistant**: actualizările de stare pe secundă, debitul datelor JSON necomprimate, numărul de stări încărcate inițial și o estimare prin eșantionare a întârzierii pe firul principal. Dacă învățarea automată a colectat date de trafic pentru fiecare entitate, cardul afișează și până la trei entități cu cel mai mare volum total observat de date de stare în aproximativ ultima oră și numărul lor de actualizări din același interval.
- **Performanță** și **Procese cu consum ridicat**: procesorul, memoria RAM, GPU-ul, frecvența, temperatura și procesele cele mai active, în funcție de datele disponibile pe panou.
- **Fluxul camerei**, pe panourile care pun la dispoziție o cameră: abonații care mențin sesiunea deschisă, codificatorul utilizat, frecvența de cadre cerută alături de cea livrată și rata de biți livrată alături de limita codificatorului. Dacă frecvența este mult sub cea cerută, cardul semnalează diferența fără să-i atribuie o cauză. Ritmul de captură într-o încăpere slab luminată, traseul de codificare și concurența pentru resursele hardware video sunt toate cauze posibile. Cererea nu este redusă fără semnalare. Când sesiunea nu poate livra frecvența cerută de un flux, cardul arată cererea alături de frecvența transmisă codificatorului. Cardul nu afișează o valoare CPU, deoarece codificarea hardware implică circuitele codecului, compozitorul și aplicația, iar costul camerei nu poate fi atribuit unui singur proces. Consultă **Performanță** și **Procese cu consum ridicat** pentru a vedea încărcarea întregului panou.
- Pagina **Entități**, pe panourile cu comenzi locale pentru filtrul de entități: abonamentele curente ale motorului de randare integrat, rezultatele învățării automate și regulile tabloului de bord pentru care mai trebuie luată o decizie.
- Raportul de diagnostic (`/diag`): un raport pe care îl poți copia într-o sesizare dacă problema rămâne neclară.

Motorul de randare integrat colectează direct aceste măsurători din browser, fără acces root sau depanare WebView. Dacă folosești o aplicație separată pentru tabloul de bord, aplicația panoului poate arăta utilizarea CPU a motorului de randare și valorile de randare Android atunci când are acces root sau dispune de componenta auxiliară. Nu poate măsura latența reală a interacțiunilor din cealaltă aplicație.

Pentru evenimentele de stare, valoarea firului principal estimează timpul dintre ascultătorul unui mesaj Home Assistant relevant și apelul programat pentru o sarcină ulterioară. Poate include timpul consumat de observatorul aplicației panoului, de alți gestionari de evenimente și de microsarcini, precum și timpul de așteptare până la acel apel. Debitul reflectă volumul datelor JSON necomprimate din mesajele WebSocket observate.

Caută corelații în graficul cu axă de timp comună. Dacă vârfurile de latență la interacțiuni coincid cu traficul intens de stări și cu ocuparea firului principal de către evenimentele de stare, verifică volumul fluxului de stări. Dacă procesarea interacțiunilor durează mult când traficul este redus, verifică JavaScript-ul tabloului de bord. Întârzierea la afișare și cadrele care se randează lent indică activitate de aranjare a elementelor, animație, cameră sau redare media. Reîncărcările repetate ale motorului de randare indică presiune asupra memoriei sau instabilitate a motorului. Interpretează măsurătorile împreună. O singură măsurare instantanee a procesorului nu poate identifica motivul.

Rândul **Cauză probabilă** aplică prudent aceste reguli și indică nivelul de încredere. Dacă datele nu indică o cauză predominantă, rândul semnalează acest lucru.

<a id="comparing-filtered-and-unfiltered-from-outside-the-panel"></a>

### Compară din afara panoului funcționarea cu și fără filtru

Dacă tabloul fără filtru suprasolicită propriul WebView, valorile din pagină pot înceta să se actualizeze. Colaboratorii care vor o comparație înregistrată a celor două stări, măsurate din afara panoului, pot folosi scriptul de colectare descris în [mediul de dezvoltare](/ro/reference/development-environment/#measuring-dashboard-performance-from-a-computer) (în engleză).

<a id="optional-remote-webview-debugging"></a>

### Depanare WebView la distanță, opțională

Cardurile de performanță integrate nu au nevoie de DevTools. Folosește cardul **Depanare WebView de la distanță** numai dacă ai nevoie să inspectezi în detaliu sursa paginii.

Pentru o aplicație separată de tablou de bord, activează întâi setarea de depanare la distanță a WebView din aplicația respectivă și redeschide tabloul de bord. Altfel, releul nu îi poate găsi WebView-ul. Releul de rețea necesită acces root.

<a id="rule-out-the-stock-nspanel-pro-zigbee-watchdog-defect"></a>

### Verifică dacă există defectul din monitorul Zigbee al firmware-ului original NSPanel Pro

În versiunile mai vechi de firmware original Sonoff NSPanel Pro care conțin atribuirea recursivă `export LD_LIBRARY_PATH=/vendor/bin/siliconlabs_host/:${LD_LIBRARY_PATH}`, chiar scriptul furnizorului `guard_process.sh` poate cauza probleme de performanță. O [investigație a comunității](https://github.com/panel-assistant/android/issues/34) a confirmat defectul pe un NSPanel Pro 120 cu firmware original 3.8.0. Autorul sesizării l-a raportat pe toate cele 16 panouri ale sale. La fiecare cinci secunde, scriptul își adaugă directorul la începutul variabilei. După aproximativ zece ore, șirul depășește limita Linux pentru un singur șir transmis la pornirea unui program, comenzile externe încep să eșueze cu `E2BIG`, iar `sleep` nu mai încetinește bucla. Monitorul poate astfel ocupa complet un nucleu al procesorului. În acest stadiu poate eșua și repornirea unui `zgateway` oprit, lăsând Zigbee indisponibil. Versiunile de firmware de la 1.x la 3.x pot fi afectate oriunde apare aceeași linie, dar acest lucru nu a fost verificat independent.

Caută următoarele semne dacă panoul raportează încărcare periodică pe un NSPanel Pro cu firmware original, care altfel nu este folosit:

- `guard_process.sh` rămâne aproape de 100% dintr-un nucleu, iar dimensiunea procesului depășește cu mult valoarea normală de aproximativ 9 MB.
- `zgateway` lipsește sau nu mai revine.
- Repornirea ajută, dar încărcarea revine după aproximativ zece ore.

Repornirea doar resetează temporar variabila acumulată. În sesizarea indicată, autorul a propus o soluție cu acces root și ADB, pe care proiectul nu a validat-o independent. Aplic-o numai dacă atribuirea recursivă exactă apare o singură dată în scriptul furnizorului. Înainte de orice remediere, verifică existența unei copii de rezervă care nu este goală și păstrează proprietarul, permisiunile și metadatele SELinux. Dacă găsești alt rezultat decât cel așteptat, oprește-te înainte să modifici ceva. După modificare, revino la starea anterioară dacă repornirea sau verificarea eșuează, remontează `/vendor` doar în citire și verifică atât `zgateway`, cât și disponibilitatea sa în Home Assistant. O actualizare de firmware care rescrie `/vendor` elimină modificarea locală, iar defectul reapare numai dacă noul firmware conține în continuare atribuirea. La examinarea versiunilor 4.0.12 și 4.6.0, comunitatea nu a găsit-o.

Defectul este distinct de cazul în care un proces `zgateway` stabil consumă continuu CPU încercând să comunice cu un modul radio care nu răspunde. Senzorul de stare Zigbee de pe panou afișează separat consumul CPU al monitorului și al gateway-ului, dovezile de conectare la rețea și istoricul repornirilor. Avertizează dacă găsește atribuirea recursivă exactă, fără a modifica scripturile furnizorului. După perioada de așteptare de 15 minute, aplicația poate încerca să limiteze problema dacă este configurată să ruleze gateway-ul, îi recunoaște structura și știe dacă este conectat la rețea. Dacă gateway-ul nu este conectat la rețea, încercarea este declanșată după cinci măsurători consecutive în care monitorul sau gateway-ul depășește 50% dintr-un nucleu. Măsurătorile sunt, de regulă, la un minut distanță. Pentru un router conectat la rețea, consumul CPU ridicat și susținut declanșează doar un avertisment. Repornirile repetate ale gateway-ului pot declanșa limitarea și atunci când gateway-ul este conectat la rețea. Senzorul arată dacă măsura de limitare a reușit.

<a id="fixes-in-order-of-impact"></a>

## Remedii în ordinea impactului

<a id="1-filter-the-built-in-renderers-entity-subscription"></a>

### 1. Filtrează abonamentul la entități al motorului de randare integrat

De regulă, interfața Home Assistant se abonează la stările tuturor entităților pe care le poate vedea utilizatorul autentificat. Panoul trebuie să primească și să proceseze toate aceste stări chiar dacă tabloul său folosește doar câteva. Motorul de randare integrat poate adăuga la abonament setul de entități învățat pentru tabloul de bord, astfel încât Home Assistant să filtreze fluxul înainte de serializare și trimitere. Panoul își păstrează conexiunea autentificată obișnuită cu Home Assistant, fără proxy sau server suplimentar.

Filtrul de entități se aplică numai motorului de randare integrat. Pe panourile cu comenzi locale pentru filtru, configurarea asistată îți oferă opțiunea de a-l activa înainte de prima încărcare a tabloului de bord. Pe un panou deja configurat, care are în continuare aceste comenzi:

Pe un panou cu interfața 1.0.7 în engleză, caută **Configure → Dashboard → Entity filtering**, apoi **Entities → Scan dashboard now**. Opțiunea de resetare se numește **Reset learned data**.

1. Deschide pagina **Configurare** a panoului și găsește secțiunea **Tablou de bord**. La **Aplicația tabloului de bord**, selectează **Motor de randare integrat (Panel Assistant)** și activează **Filtrarea entităților**.
2. Deschide fila **Entități** și selectează **Scanează acum tabloul de bord**.
3. Vizitează toate filele tabloului de bord și folosește comenzile, ferestrele pop-up și conținutul condițional pentru ca dependențele folosite în timpul rulării să poată fi observate.
4. Verifică entitățile curente, sugerate și excluse. Fixează orice entitate de care un card personalizat sau un șablon depinde indirect.
5. Rezolvă problemele semnalate de verificările filtrului. Restrânge regulile prea largi sau dinamice ale tabloului, când poți, sau alege explicit cum continui și acceptă avertismentul afișat de panou.
6. Aplică setul, lasă tabloul de bord să se reîncarce și compară aceleași vizualizări folosind cardurile de performanță din fila **Tablou de bord**.

Învățarea automată nu poate demonstra toate dependențele unui card personalizat sau ale unui șablon dinamic. O entitate lipsă poate face ca un card să rămână neactualizat sau să devină indisponibil. Verifică mai întâi rezultatul pe un panou de care nu depinzi și ține filtrarea dezactivată până când setul propus pare potrivit. Poți reveni oricând la abonamentul nefiltrat. Dezactivează **Filtrarea entităților** și reîncarcă tabloul de bord.

Dacă datele învățate sau alegerile manuale nu mai corespund tabloului de bord, folosește **Resetează datele învățate** pe pagina **Entități**. După confirmare, comanda șterge asocierile învățate, entitățile fixate și excluse și deciziile de a ignora avertismentele de siguranță, păstrează filtrul activ a cărui funcționare este cunoscută și pornește o nouă scanare. Filtrul rămâne soluția de rezervă în timp ce se reface setul propus.

În versiunile de dezvoltare ale integrării Panel Assistant 1.1 care oferă **Toate panourile → Filtru de entități**, folosește această pagină pentru a verifica observațiile despre tabloul de bord și a salva alegerile pe server. Salvarea unei alegeri acolo nu o aplică filtrului activ al niciunui panou.

<a id="2-lighten-the-dashboard-itself"></a>

### 2. Simplifică tabloul de bord

- Împarte un tablou aglomerat în vizualizări axate pe câte un scop și evită încărcarea cardurilor de care panoul nu are nevoie.
- Preferă cardurile integrate când un card personalizat afișează animații continue, construiește un arbore mare al documentului sau execută frecvent cod JavaScript.
- Urmărește timpul de procesare a interacțiunilor, cadrele de animație lente și reîncărcările motorului de randare. Dacă o vizualizare este de departe cea mai solicitantă, simplific-o sau folosește butonul de reîncărcare al panoului ca soluție temporară, până identifici cardul cu cost ridicat. Dacă entitatea nativă de reîncărcare este disponibilă în Home Assistant, ID-ul ei poate avea forma `button.<panel>_reload`.
- Testează separat cardurile cu camere și grafice. Decodarea, interogările de istoric și randarea lor pot domina volumul de lucru chiar dacă filtrarea entităților funcționează corect.

<a id="3-reduce-unnecessary-updates-at-the-source"></a>

### 3. Redu actualizările inutile la sursă

Filtrarea protejează panoul de entitățile pe care nu le afișează. Pentru entitățile necesare, costul prelucrării rămâne același. Dacă tabloul afișează într-adevăr un contor de putere, un senzor Bluetooth de distanță, un șablon care se schimbă repede sau o entitate de diagnostic prea activă, redu frecvența actualizărilor la sursă, acolo unde integrarea permite. Poți reduce și volumul de lucru al componentei Recorder și al bazei de date pentru întreaga instalație Home Assistant.

Printre opțiuni se numără filtrele de limitare a frecvenței și de diferență din ESPHome, intervalele de raportare Zigbee, setările `scan_interval` ale integrării și actualizările mai rare ale șabloanelor. Înainte să aplici schimbarea peste tot, verifică dacă automatizările sau vizualizările de istoric rămân la fel de utile.

<a id="4-match-the-remaining-dashboard-to-the-hardware"></a>

### 4. Adaptează tabloul de bord la hardware

Panourile PX30 și RK3566 pot afișa bine un tablou de bord cu un scop clar, dar au în continuare performanță limitată pe un singur fir de execuție și, de regulă, numai 2 GB de RAM. Filtrarea elimină prelucrarea inutilă a stărilor. Fluxurile video supradimensionate, animațiile complexe și graficele de istoric foarte mari continuă să consume resurse. Proiectează pentru dimensiunea logică a ecranului panoului și testează cea mai solicitantă vizualizare, pe lângă fila principală. [Paginile despre hardware](/ro/hardware/) (în engleză) compară panourile compatibile.

<a id="checklist"></a>

## Listă de verificare

- [ ] Motorul de randare acoperă nevoile tabloului de bord, inclusiv notificările push Android prin Companion, dacă sunt necesare
- [ ] Pe panourile cu filtrare locală, filtrarea automată a entităților este activată, tabloul a fost scanat, iar setul a fost verificat și aplicat explicit
- [ ] Toate filele, ferestrele pop-up și căile condiționale au fost folosite în timpul învățării
- [ ] Dependențele cardurilor personalizate și ale șabloanelor sunt fixate sau acoperite în alt mod
- [ ] Problemele semnalate de verificările filtrului au fost rezolvate în mod deliberat sau s-a luat o decizie explicită în privința lor
- [ ] Aceleași vizualizări au fost comparate înainte și după filtrare, folosind cardurile de performanță din fila **Tablou de bord**
- [ ] Dacă pagina se blochează fără filtru, ambele rulări au fost înregistrate și validate cu scriptul de măsurare
- [ ] Cardurile solicitante, fluxurile video și graficele au fost testate separat
- [ ] Entitățile necesare cu actualizări frecvente au fost ajustate la sursă, unde a fost potrivit
- [ ] Pe un NSPanel Pro cu stiva Zigbee originală, s-a verificat `guard_process.sh`
- [ ] S-a încercat reîncărcarea și, unde există comenzi locale, dezactivarea filtrului

<a id="reference"></a>

## Referință

<a id="why-a-large-home-assistant-installation-can-slow-a-panel"></a>

### De ce o instalație Home Assistant mare poate încetini panoul

Interfața Home Assistant menține un abonament WebSocket la starea curentă și la toate actualizările ulterioare ale entităților disponibile utilizatorului. Fără un set restrâns de entități, motorul de randare primește mult mai multe date decât folosește un tablou de perete dedicat. Firul principal JavaScript trebuie să interpreteze mesajele, să actualizeze modelul de stări al interfeței și să stabilească dacă s-a schimbat ceva vizibil.

Panourile ieftine sunt deosebit de sensibile deoarece JavaScript, aranjarea elementelor și desenarea lor depind mult de un singur fir al motorului de randare. Nucleele suplimentare ajută alte sarcini, însă întârzierea pe acel fir persistă. Pe măsură ce WebView consumă mai multă memorie, memoria RAM limitată face eliberarea automată a memoriei tot mai perturbatoare.

<a id="common-symptoms"></a>

### Simptome frecvente

| Simptom                                                                                                                         | Cauză probabilă                                                                                                                      |
| ------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Atingeri cu răspuns întârziat, navigare greoaie sau derulare sacadată                                                           | Lucru excesiv pe firul principal al motorului de randare din cauza fluxului mare de entități, a cardurilor solicitante sau a ambelor |
| O vizualizare se comportă mult mai rău decât celelalte                                                                          | Carduri solicitante, decodare video, date de istoric sau un arbore mare al documentului în acea vizualizare                          |
| Întreaga vizualizare devine goală, dar interfața din jur rămâne vizibilă                                                        | Presiune asupra memoriei WebView sau defecțiune a motorului de randare                                                               |
| Tabloul se degradează treptat în câteva zile                                                                                    | Creșterea consumului de memorie, fragmentare sau un card care acumulează sarcini                                                     |
| Entitățile nu se mai actualizează, apoi actualizările vin toate odată                                                           | Întrerupere WebSocket, reconectare sau motor de randare care nu face față ritmului                                                   |
| Panouri asemănătoare se comportă diferit                                                                                        | Conținut, abonament la entități, versiune WebView, durată de funcționare sau temperatură diferită                                    |
| Un NSPanel Pro cu firmware original devine sacadat la aproximativ zece ore după pornire, iar `guard_process.sh` ocupă un nucleu | Atribuirea recursivă din monitorul Zigbee al furnizorului, care duce la `E2BIG`                                                      |

Mecanismul de eliberare automată a memoriei întrerupe din când în când execuția JavaScript pentru a recupera memoria nefolosită. Aproape de limita memoriei, pauzele devin mai lungi și mai dese și pot întârzia randarea chiar dacă procesul Android nu s-a oprit.
