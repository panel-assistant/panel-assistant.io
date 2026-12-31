---
title: 'Reparații'
description: 'Cum să rezolvi fiecare problemă semnalată de Panel Assistant în secțiunea Reparații din Home Assistant.'
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

În Home Assistant, deschide **Setări → Sistem → Reparații** și alege mesajul Panel Assistant. **Află mai multe** deschide secțiunea corespunzătoare de mai jos. Dacă nu există o astfel de secțiune, urmează instrucțiunile din mesajul de reparație.

Dacă niciun mesaj de reparație nu explică problema, consultă [Depanare](/ro/manage/troubleshooting/).

<a id="remove-panel-assistant-from-panel"></a>

## Elimină Panel Assistant de pe &lt;panel&gt;

Pe panou nu se schimbă nimic până nu confirmi.

- **Pentru a păstra aplicația:** alege **Păstrează Panel Assistant**.
- **Pentru a o elimina:** alege **Elimină Panel Assistant**, citește [ce efecte are eliminarea și cum poți reinstala aplicația](/ro/manage/removal-risks/), apoi selectează **Trimite**.

Dacă eliminarea reușește, panoul este șters și din Home Assistant. Dacă mesajul de reparație îți cere să autorizezi Home Assistant pe panou, fă acest lucru, apoi confirmă din nou eliminarea.

<a id="panel-app-too-old"></a>

## Aplicația de pe panou este prea veche

În Home Assistant, deschide **Setări → Sistem → Actualizări**, instalează actualizarea aplicației pentru acest panou și așteaptă să se reconecteze. Dacă nu este disponibilă nicio actualizare, urmează [ghidul pentru un panou care nu poate fi actualizat](/ro/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). Nu instala o versiune mai veche la întâmplare.

<a id="old-app-needs-090"></a>

<a id="panel-still-runs-the-old-app"></a>

## Pe panou rulează încă aplicația veche

Panel Assistant 1.0 și versiunile ulterioare nu pot migra automat aplicația veche ha-paneld. După înlocuirea acesteia, panoul va apărea în Home Assistant ca dispozitiv nou, cu un istoric nou.

1. În interfața web a aplicației vechi, deschide **Instalare** și folosește **Exportă setările**. În versiunile mai vechi de 0.9.5, folosește în schimb **Exportă pachetul** din **Configurare**.

   Salvează fișierul înainte de a elimina aplicația. În mod implicit, acesta nu include parolele și tokenurile, așa că notează-le pe cele de care vei mai avea nevoie.

2. Citește [ce efecte poate avea eliminarea asupra panoului](/ro/manage/removal-risks/) înainte de a schimba ecranul de pornire. Lasă activat ADB prin rețea pe portul **5555**, pentru ca Panel Assistant să poată instala aplicația nouă.

   Nu reporni panoul între eliminarea aplicației vechi și instalarea celei noi. Unele ecrane de pornire nu permit deschiderea setărilor Android. Printre acestea se numără cele de pe dispozitivele Shelly Wall Display și de pe panourile Sonoff NSPanel Pro cu firmware mai vechi de 4.0.0.

   Ai nevoie de acces la setările Android dacă panoul nu este în Panel Assistant sau dacă aplicația veche are o versiune mai veche de 0.9.8. Verifică acum dacă poți [deschide setările Android din aplicația veche](/ro/manage/removal-risks/#opening-android-settings-from-ha-paneld). Dacă nu poți, oprește-te aici și continuă să folosești aplicația veche.

   Dacă ai folosit aplicația veche pentru a limita activitatea aplicațiilor producătorului, deschide pagina **Instalare** din aplicația veche și folosește **Restabilește ecranul de pornire**. În versiunile mai vechi de 0.9.8, selectează în schimb **Reactivează** lângă fiecare aplicație din **Pachetele producătorului** (în **Configurare** pentru versiunile mai vechi de 0.9.5).

3. Elimină aplicația veche. Dacă panoul este în Panel Assistant și rulează versiunea 0.9.8 sau o versiune ulterioară a aplicației vechi, deschide meniul **Configurare** al panoului în Home Assistant.

   Alege **Elimină de pe acest panou** și selectează **Trimite**. Astfel se dezinstalează aplicația veche și se șterge panoul din Home Assistant.

   În caz contrar sau dacă eliminarea se oprește din cauza unei erori pe care nu o poți remedia, deschide setările Android din aplicația veche. În secțiunea Aplicații, alege mai întâi altă aplicație implicită pentru ecranul de pornire. Apoi deschide ha-paneld și alege **Dezinstalează**.

   Dacă nu poți deschide setările Android sau nu poți alege o altă aplicație pentru ecranul de pornire, nu dezinstala aplicația veche. Continuă să o folosești. Nu reseta panoul.

4. Elimină orice înregistrare a acestui panou rămasă în Panel Assistant. Apoi [adaugă panoul](/ro/install/installing-ha-paneld/) folosind versiunea actuală de Panel Assistant. Când ți se cere să alegi o versiune, alege cea mai recentă versiune 1.0. Versiunea 1.1.0-rc2 a aplicației și cele mai noi nu pot importa setările aplicației vechi.

   Finalizează configurarea panoului pe pagina indicată de link, apoi revino în Home Assistant și selectează **Trimite**.

5. În interfața web a aplicației noi, deschide **Instalare**, alege **Importă setările…** și selectează fișierul exportat. Verifică modificările înainte de a le aplica.

   Setările MQTT nu se transferă. Valorile implicite ale aplicației vechi le pot înlocui pe cele ale aplicației noi, așa că verifică asistentul vocal și filtrul de entități în **Configurare**.

6. Deschide **Configurare → Conexiune la Home Assistant** și folosește **Reconectează** de lângă **Autentificare în browser**. Importul poate șterge o parte din datele de autentificare.

   Verifică dacă se încarcă tabloul de bord și dacă panoul se conectează la Home Assistant. Apoi actualizează automatizările care folosesc entitățile vechi.

<a id="panel-permissions"></a>

## Permisiunile panoului

Unele funcții ale panoului nu pot fi utilizate până când Android nu acordă permisiunile necesare. Tabloul de bord funcționează în continuare.

1. Pe panou, deschide Setări Android → Aplicații → Panel Assistant. Acordă permisiunile pentru cameră, microfon și notificări acolo unde apar în listă.
2. În secțiunea Acces special pentru aplicații, activează opțiunile Modificarea setărilor de sistem și Afișarea peste alte aplicații.
3. Activează Panel Assistant în secțiunea Accesibilitate.
4. Revino la mesajul de reparație și selectează **Trimite**.

Permisiunea pentru cameră este necesară cât timp camera este activă. Permisiunea pentru microfon este necesară cât timp camera sau funcția vocală este activă.

<a id="finish-setting-up"></a>

## Finalizează configurarea

1. Asigură-te că panoul este pornit și conectat. Dacă este necesar, parcurge până la capăt expertul de configurare al panoului.
2. Așteaptă să se termine orice instalare sau actualizare în curs pe panoul respectiv.
3. Deschide mesajul de reparație, alege **Finalizează configurarea acum** dacă opțiunea este disponibilă și selectează **Trimite**.
4. Autorizează Home Assistant pe panou dacă ți se solicită. Dacă Android solicită drepturi de administrator al dispozitivului, confirmă acordarea lor pentru ca aplicația să poată bloca ecranul.

Dacă operațiunea eșuează în continuare, remediază problema indicată la **Rezultatul verificării** în mesajul de reparație, apoi încearcă din nou.

Pentru a lăsa panoul așa cum este, alege **Nu mai întreba** dacă opțiunea este disponibilă. La următoarea instalare sau actualizare pe care o inițiezi pentru panoul respectiv, etapa de configurare se va executa din nou.

<a id="panel-proximity-setup"></a>

## Configurarea senzorului de proximitate al panoului

Panoul nu se poate activa la un gest al mâinii până când nu îi configurezi senzorul de proximitate. Activarea prin atingere funcționează în continuare pe panourile compatibile.

1. Deschide pagina **Configurare** a acestui panou, mergi la **Prezență și activare** și alege **Configurează senzorul de proximitate pe panou**.
2. Stai în fața panoului și urmează instrucțiunile afișate.

Dacă nu dorești acest lucru sau configurarea nu se poate finaliza, dezactivează **Activare la un gest al mâinii** sau alege **Ignoră** în mesajul de reparație.

Trecerea automată în repaus poate necesita aceeași configurare când opțiunea **Prezență** este setată la **Automat**, **Manual** sau **Hibrid**. Trecerea automată în repaus se suspendă până la calibrarea senzorului. Pe unele panouri, modurile **Automat** și **Hibrid** pot învăța din atingerile tale.

<a id="dashboard-unfiltered"></a>

## Tablou de bord nefiltrat

Panoul încarcă toate entitățile din Home Assistant în loc să le încarce doar pe cele folosite de tabloul său de bord.

1. Deschide acest panou în bara laterală Panel Assistant, apoi deschide **Entități** pentru a vedea ce așteaptă panoul.
2. Pentru fiecare regulă semnalată acolo, ia o decizie dacă ți se solicită.
3. Dacă Home Assistant a refuzat autentificarea, autentifică-te din nou în secțiunea **Configurare**.
4. Dacă Panel Assistant oferă o versiune mai nouă a motorului de browser pentru panou, instaleaz-o.

Panoul revine apoi la tabloul de bord filtrat, iar mesajul de reparație dispare automat.

<a id="voice-microphone-silent"></a>

## Microfonul asistentului vocal nu detectează sunete distincte

Panoul nu încearcă să detecteze cuvântul de activare deoarece, la verificarea microfonului, s-a înregistrat doar liniște sau un zgomot de fond constant.

1. Deschide acest panou în bara laterală Panel Assistant, apoi deschide **Configurare → Asistent vocal**.
2. Dezactivează și reactivează asistentul vocal pentru a rula o nouă verificare.
3. Dacă verificarea eșuează din nou, modifică setarea avansată **Sursă audio** din același card.

Mesajul de reparație dispare dacă verificarea reușește. Dispare și dacă dezactivezi funcția vocală.

<a id="voice-microphone-no-audio"></a>

## Microfonul asistentului vocal nu transmite semnal audio

Panoul nu încearcă să detecteze cuvântul de activare deoarece, la verificarea microfonului, nu s-a primit niciun semnal audio. Urmează pașii din [Microfonul asistentului vocal nu detectează sunete distincte](#voice-microphone-silent).

<a id="voice-microphone-no-audio-detail"></a>

## Detalii despre lipsa semnalului audio de la microfonul asistentului vocal

La verificarea microfonului nu s-a primit niciun semnal audio, iar mesajul de reparație afișează eroarea raportată de panou. Urmează pașii din [Microfonul asistentului vocal nu detectează sunete distincte](#voice-microphone-silent).

<a id="wake-word-kept"></a>

## Cuvânt de activare păstrat

Acest panou are propriul model cu același ID al cuvântului de activare, așa că nu folosește modelul comun. Dacă asta ai intenționat, lasă configurația așa cum este.

Pentru a folosi modelul partajat, deschide panoul în Panel Assistant, apoi selectează **Configurare**, **Cuvinte de activare**. În 1.1, afișează mai întâi setările avansate ale cardului **Voce**.

Importă acolo manifestul .json și fișierul .tflite corespunzătoare modelului partajat. Această operație înlocuiește copia partajată și poate actualiza și alte panouri.

Dacă panoul afișează în schimb **Modifică în Toate panourile**, urmează instrucțiunile pentru [înlocuirea unui cuvânt de activare partajat](/ro/manage/custom-wake-words/#replacing-a-shared-wake-word). Ai nevoie de ambele fișiere și de un nume nou pentru ele. Dacă nu ai fișierele, lasă configurația așa cum este.

<a id="wake-word-refused"></a>

## Cuvânt de activare refuzat

Acest panou a refuzat cuvântul de activare partajat. Celelalte cuvinte de activare ale panoului funcționează în continuare.

1. Folosește motivul indicat în notificarea de remediere pentru a corecta sau a reantrena modelul microWakeWord.
2. Deschide acest panou în Panel Assistant, apoi selectează **Configurează**, **Cuvinte de activare**.
3. În 1.1, afișează mai întâi setările avansate ale cardului **Voce**. Importă manifestul .json și fișierul .tflite corespunzătoare. Această operație înlocuiește copia partajată și poate actualiza și alte panouri.
4. Selectează cuvântul de activare dacă vrei ca panoul să îl detecteze.

Dacă panoul afișează în schimb **Modifică în Toate panourile**, urmează instrucțiunile pentru [înlocuirea unui cuvânt de activare partajat](/ro/manage/custom-wake-words/#replacing-a-shared-wake-word) folosind fișierele corectate. Păstrează vechiul cuvânt de activare până când cel nou funcționează, deoarece, dacă îl elimini, va dispărea de pe toate panourile.

<a id="volume-number-removed"></a>

## Entitatea numerică pentru volum a fost eliminată

Playerul media al panoului controlează acum volumul acestuia, iar entitatea numerică separată pentru volum a fost eliminată.

1. Deschide Automatizări sau Scripturi și caută automatizările sau scripturile enumerate în notificarea de remediere.
2. Înlocuiește acțiunile number.set_value pentru entitatea numerică eliminată cu media_player.volume_set pentru playerul media al panoului.
3. Setează volume_level la o valoare între 0 și 1, de exemplu 0.5 pentru 50%.
4. Actualizează toate celelalte referințe la vechea entitate numerică, salvează și verifică dacă fiecare funcționează. Apoi ignoră notificarea de remediere.

<a id="restart-required"></a>

## Este necesară repornirea

Home Assistant rulează în continuare versiunea anterioară de Panel Assistant. Deschide notificarea de remediere și selectează **Trimite** când ești gata să repornești Home Assistant.

<a id="panel-user-mismatch"></a>

## Utilizatorul nu corespunde panoului

Un utilizator autentificat în Home Assistant a solicitat să se conecteze sub identitatea acestui panou. Selectează **Trimite** doar dacă ai configurat pentru acest panou utilizatorul menționat în notificarea de remediere. Dacă nu te așteptai la această solicitare, închide caseta de dialog și ignoră notificarea de remediere.

Dacă panoul are deja un alt cont, după confirmare acel cont nu va mai fi acceptat.

<a id="no-update-route"></a>

## Nu există nicio cale de actualizare

Urmează [ghidul pentru un panou care nu poate fi actualizat](/ro/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). Restabilește accesul pentru depanare sau reconectează panoul prin USB doar când ghidul îți cere acest lucru.

Panoul continuă să funcționeze cu versiunea actuală a aplicației.

<a id="merged-panel-identity"></a>

## Identitățile panourilor au fost comasate

Mai multe panouri raportează aceeași identitate, așa că Home Assistant nu le poate deosebi.

1. Actualizează aplicația pe fiecare panou afectat, astfel încât fiecare să își raporteze propria identitate.
2. Șterge din Home Assistant dispozitivul rezultat din comasare. Se vor șterge și comenzile, senzorii, istoricul stocării și înregistrările de activare ale dispozitivului, dar nu și aplicația de pe panou sau setările acesteia.
3. Adaugă din nou fiecare panou separat.
4. Verifică toate entitățile dezactivate de o versiune anterioară. Acestea nu sunt restabilite automat.

<a id="installer-failure"></a>

## Eroare a programului de instalare

Deschide [raportul de asistență](/ro/home-assistant/support-report/#copy-the-report-instead) din notificarea de remediere, înlătură cauza indicată, apoi alege **Încearcă din nou**.

Până când afli ce este instalat, nu începe o nouă instalare automată, nu dezinstala și nu reseta nimic. Consultă [recuperarea după o instalare întreruptă](/ro/manage/troubleshooting/#a-network-install-stopped-partway).

**Șterge eroarea** șterge raportul fără a modifica panoul.

<a id="installer-failure-authorization-failed"></a>

## Eroare a programului de instalare: autorizarea a eșuat

Instalarea s-a oprit înainte de a se modifica ceva pe panou. Adaugă din nou panoul cu aceeași adresă și autorizează Home Assistant pe panou dacă ți se solicită. Dacă nu reușești, trimite un [raport de asistență](/ro/home-assistant/support-report/).

<a id="installer-failure-preflight-rejected"></a>

## Eroare a programului de instalare: panoul nu a trecut verificarea preliminară

Aplicația nu a fost instalată deoarece panoul nu a trecut o verificare. Rezolvă problema indicată în [raportul de asistență](/ro/home-assistant/support-report/#copy-the-report-instead). Verifică dacă panoul și versiunea sunt în continuare cele dorite, apoi alege **Încearcă din nou**.

<a id="installer-failure-artifact-rejected"></a>

## Eroare a programului de instalare: pachet respins

Aplicația nu a fost instalată deoarece versiunea nu a putut fi verificată sau pregătită. Rezolvă problema indicată în [raportul de asistență](/ro/home-assistant/support-report/#copy-the-report-instead), apoi încearcă din nou din notificarea de remediere.

<a id="installer-failure-transport-failed"></a>

## Eroare a programului de instalare: transferul a eșuat

Home Assistant nu a putut finaliza transferul sau instalarea aplicației. Restabilește conexiunea panoului, apoi alege **Încearcă din nou**. Panel Assistant verifică panoul înainte de a continua.

<a id="installer-failure-install-failed"></a>

## Eroare a programului de instalare: instalarea a eșuat

Android a respins instalarea. Remediază eroarea Android indicată în [raportul de asistență](/ro/home-assistant/support-report/#copy-the-report-instead), apoi alege **Încearcă din nou**.

<a id="installer-failure-launch-failed"></a>

## Eroare a programului de instalare: lansarea a eșuat

Aplicația este instalată, dar nu a pornit. Deschide Panel Assistant din lista de aplicații a panoului, apoi alege **Încearcă din nou**. Dacă aplicația nu se deschide, citește [raportul de asistență](/ro/home-assistant/support-report/#copy-the-report-instead).

<a id="installer-failure-health-check-failed"></a>

## Eroare a programului de instalare: verificarea funcționării a eșuat

Home Assistant nu a primit niciun răspuns de la aplicație pe portul TCP 8888.

1. Verifică dacă panoul este pornit și conectat la rețeaua obișnuită, apoi deschide Panel Assistant pe panou.
2. Verifică în setările routerului dacă adresa panoului este cea introdusă în Home Assistant.
3. Dacă adresa corespunde, configurează regulile de firewall sau de rețea astfel încât Home Assistant să poată accesa panoul pe portul TCP 8888.
4. Adaugă din nou panoul folosind adresa sa actuală.
5. Dacă notificarea de remediere apare în continuare după aceea, alege **Șterge eroarea**.

<a id="installer-failure-ambiguous-mutation"></a>

## Eroare a programului de instalare: nu se știe dacă panoul a fost modificat

Panel Assistant nu poate stabili dacă încercarea eșuată a modificat panoul. Nu dezinstala aplicația, nu șterge datele aplicației și nu reseta panoul pentru a elimina mesajul.

Citește [raportul de asistență](/ro/home-assistant/support-report/#copy-the-report-instead) din notificarea de remediere.

Dacă Panel Assistant este instalat pe panou și se deschide, alege **Încearcă din nou**. În caz contrar, [cere ajutor](/ro/manage/troubleshooting/#the-install-may-have-changed-the-panel) înainte de a încerca din nou.

<a id="installer-failure-verification-required"></a>

## Eroare a programului de instalare: este necesară o verificare

Panel Assistant trebuie să verifice panoul înainte de a mai instala ceva.

Nu dezinstala aplicația, nu șterge datele aplicației și nu reseta panoul pentru a elimina mesajul. Citește [raportul de asistență](/ro/home-assistant/support-report/#copy-the-report-instead).

Dacă Panel Assistant este instalat pe panou și se deschide, alege **Încearcă din nou**. În caz contrar, [cere ajutor](/ro/manage/troubleshooting/#the-install-may-have-changed-the-panel) înainte de a încerca din nou.

<a id="installer-failure-update"></a>

## Eroare a programului de instalare: actualizare

Home Assistant nu a putut confirma finalizarea actualizării. Este posibil ca aplicația să fie deja actualizată, dar motorul browserului (WebView) să nu fie încă actualizat. Nu dezinstala aplicația și nu reseta panoul cât timp ai îndoieli.

1. Dacă notificarea de remediere oferă opțiunea **Permite actualizările**, folosește-o pentru a autoriza Home Assistant pe panou.
2. Citește [raportul de asistență](/ro/home-assistant/support-report/#copy-the-report-instead) și rezolvă problema de conectare sau de instalare indicată în acesta.
3. Alege **Încearcă din nou**. Dacă mai trebuie actualizat doar motorul browserului și versiunea aplicației este confirmată, aplicația nu se reinstalează.

Dacă motorul browserului nu poate fi actualizat, consultă [ghidul WebView](/ro/hardware/guides/update-the-webview/).

<a id="installer-failure-retry-hold"></a>

## Eroare a programului de instalare: reîncercare suspendată

O verificare de siguranță sau o eroare neașteptată a suspendat reîncercarea. Nu reinstala, nu dezinstala și nu reseta nimic până nu știi sigur ce este instalat.

Înlătură cauza indicată în [raportul de asistență](/ro/home-assistant/support-report/#copy-the-report-instead). Verifică dacă panoul și versiunea sunt în continuare cele dorite, apoi alege **Încearcă din nou**.

<a id="panel-address-unreachable"></a>

## Adresa panoului nu poate fi accesată

Home Assistant poate controla în continuare panoul, dar adresa salvată a panoului nu mai răspunde. Reconectează panoul la rețea sau [adaugă din nou același panou](/ro/install/installing-ha-paneld/) la adresa actuală. Nu aproba un alt panou la acea adresă.

<a id="panel-address-unverified"></a>

## Adresa panoului nu a fost verificată

Home Assistant poate controla în continuare panoul, dar nu a putut verifica adresa acestuia. Reconectează panoul la rețea sau [adaugă din nou același panou](/ro/install/installing-ha-paneld/) la adresa actuală. Nu aproba un alt panou la acea adresă.

<a id="panel-identity-mismatch"></a>

## Identitatea panoului nu corespunde

Este posibil ca la adresa acestui panou să răspundă un alt panou sau o altă instalare, motiv pentru care datele de stare și comenzile panoului sunt respinse.

Verifică panoul și adresa acestuia. Dacă adresa panoului s-a schimbat, adaugă-l din nou la adresa actuală. Nu aproba niciodată o altă identitate doar pentru că folosește vechea adresă.

<a id="panel-link-shared"></a>

## Legătură comună mai multor panouri

Panel Assistant nu poate determina cărei înregistrări existente îi corespunde un panou reinstalat. Păstrează înregistrările panourilor pe care le folosești în continuare. Elimină doar înregistrările neutilizate sau adaugă separat panoul reinstalat.

<a id="panel-identity-confirmation"></a>

## Confirmarea identității panoului

Panel Assistant nu a putut asocia panourile care au identități noi cu configurațiile lor existente. Verifică numele și adresa fiecărui panou din listă. Selectează **Trimite** numai dacă fiecare panou din listă corespunde configurației sale existente.

<a id="installer-failure-adb-authorization"></a>

## Eroare a programului de instalare: autorizare ADB

1. În notificarea de reparare, alege **Permite actualizările** și selectează **Trimite**.
2. Pe panoul indicat, bifează **Permite întotdeauna de pe acest computer** și atinge **Permite**.
3. Revino la notificarea de reparare și alege **Încearcă din nou**.

<a id="adb-update-authorization"></a>

## Autorizarea actualizărilor prin ADB

Home Assistant nu poate actualiza acest panou până când panoul nu îi acordă permisiunea. Deschide notificarea de reparare și selectează **Trimite**. Pe panoul indicat, bifează **Permite întotdeauna de pe acest computer** și atinge **Permite**.

<a id="home-assistant-certificate"></a>

## Certificatul Home Assistant

Panoul este autentificat, dar nu poate verifica certificatul de la adresa Home Assistant configurată pe panou. Recuperarea certificatului necesită Panel Assistant 1.1 și o aplicație pentru panou compatibilă cu această funcție.

1. Dacă notificarea de reparare indică faptul că recuperarea este în curs, acordă-i panoului timp să se reconecteze.
2. În caz contrar, verifică dacă adresa de pe panou indică instanța ta Home Assistant.
3. Verifică dacă certificatul este valabil și acoperă adresa respectivă.
4. Dacă certificatul este prezentat de un proxy invers, configurează pe proxy un certificat în care panoul are deja încredere. Poți folosi și o adresă Home Assistant cu un certificat de încredere.

După cinci minute fără conexiune, unele panouri pot reactiva accesul gestionat la ADB prin rețea pentru recuperarea certificatului. La reconectare, panourile dezactivează din nou acest acces.

<a id="local-https-for-new-panels"></a>

### HTTPS local pentru panouri noi

Dacă Home Assistant folosește HTTP necriptat, poți adăuga o adresă HTTPS separată pentru panourile noi. Ai nevoie de Panel Assistant 1.1.0-rc2 sau mai nou și de o aplicație pentru panou compatibilă cu această funcție.

1. În Home Assistant, deschide **Setări → Dispozitive și servicii → Panel Assistant** și alege **Configurare** pe oricare dintre panouri.
2. Alege **HTTPS local**, activează opțiunea **Activează HTTPS local pentru panourile noi** și selectează **Trimite**.

Se folosește portul TCP 8124 la adresa IP privată detectată pentru Home Assistant. Portul HTTP actual, clienții existenți și panourile configurate rămân neschimbate.

Finalizează autentificarea pe un panou nou pentru ca acesta să poată folosi adresa și certificatul.

<a id="panel-storage-low"></a>

## Spațiu de stocare redus pe panou

Panoul funcționează în continuare, dar este posibil să nu aibă loc pentru următoarea actualizare a aplicației.

1. Repornește panoul și deblochează-l dacă ți se cere.
2. Dacă remedierea apare și după zece minute, elimină aplicațiile nefolosite din setările Android ale panoului.

Păstrează Panel Assistant și datele sale pe panou. Ștergerea datelor aplicației elimină setările și asocierea.

<a id="another-home-assistant"></a>

## O altă instanță Home Assistant

Acest panou este configurat pentru o altă instanță Home Assistant. Adăugarea lui aici nu modifică serverul sau contul salvat pe panou.

Dacă panoul trebuie să rămână pe celălalt server, lasă setările neschimbate și ignoră această notificare de reparare. Pentru a-l conecta aici:

1. Direct pe ecranul panoului, deschide **Configurare**, apoi **Conexiune Home Assistant**.
2. Introdu adresa acestei instanțe Home Assistant și salvează.
3. Reconectează-te și autentifică-te cu contul pe care vrei să îl folosească panoul.

<a id="entity-filter-not-converged"></a>

## Filtrul de entități nu s-a sincronizat

Au trecut cel puțin 30 de minute fără ca panoul să accepte aceeași actualizare a filtrului de entități. Tabloul de bord al panoului folosește în continuare setul anterior de entități. Această notificare de reparare este disponibilă începând cu Panel Assistant 1.1.

Dacă lipsește ceva din tabloul de bord sau unele informații nu sunt la zi, repornește panoul. Deblochează-l dacă ți se cere. Notificarea de remediere dispare când panoul acceptă actualizarea.

<a id="entity-filter-analysis-unavailable"></a>

## Analiza filtrului de entități nu este disponibilă

Panel Assistant nu a putut citi sau analiza un tablou de bord. Verifică dacă tabloul de bord se deschide în Home Assistant. Dacă starea persistă, caută erori Panel Assistant în **Setări → Sistem → Jurnale**.

Această stare este disponibilă începând cu Panel Assistant 1.1.

<a id="panel-storage-writes"></a>

## Scrieri în memoria de stocare a panoului

Panoul funcționează în continuare. În ultima vreme, a scris atât de multe date în memoria de stocare, încât aceasta s-ar putea uza prematur. Notificarea de reparare arată volumul de date scrise zilnic și limita pentru acest panou.

1. Instalează orice actualizare a aplicației oferită de Home Assistant pentru acest panou. Versiunile mai noi ale aplicației scriu mai puține date.
2. Din setările Android ale panoului, dezinstalează aplicațiile pe care nu le folosești. Păstrează Panel Assistant și datele sale pe panou.
3. Dacă notificarea de reparare apare și după o săptămână, deschide-o, alege **Întreabă dezvoltatorul**, lasă selectată opțiunea **Automat** și selectează **Trimite**.

O singură zi cu activitate intensă, de exemplu la actualizarea unei aplicații, de obicei nu declanșează această notificare de reparare. Notificarea apare doar dacă media pe o perioadă de trei până la șapte zile este ridicată și dispare automat când media scade. Acest lucru poate dura câteva zile.

Pentru a vedea mai repede dacă o modificare a ajutat, verifică **Scris în spațiul de stocare pe zi** pe pagina dispozitivului corespunzător panoului. Valoarea se referă la ultimele 24 de ore.

Această notificare de reparare este disponibilă începând cu Panel Assistant 1.1.

<a id="home-screen-kept"></a>

## Ecranul de pornire a fost păstrat

Pe acest panou, Android își păstrează propria aplicație de lansare ca ecran de pornire. Panel Assistant rulează în continuare, iar configurarea s-a încheiat. Selectează **Ignoră**.

<a id="root-access-lost"></a>

## Accesul root a fost pierdut

Repornește panoul pentru a recupera accesul root. Home Assistant îl poate reporni din notificarea de remediere dacă panoul nu are activată blocarea ecranului. În caz contrar, repornește-l manual și deblochează-l.
