---
title: Modelul de securitate
description: Cum să limitezi accesul la un panou, ce servicii deschide aplicația panoului în rețea și cum este protejată fiecare componentă.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Păstrează panoul într-o rețea de încredere și [restricționează accesul la panou la anumite dispozitive](/ro/manage/panel-security/#put-the-panel-on-a-separate-network) folosind routerul sau firewallul.

Serviciul web al panoului folosește HTTP necriptat. Un dispozitiv din rețeaua ta îl poate accesa fără autentificare.

Apoi verifică:

- **[Vechiul API REST](/ro/reference/api/#the-rest-api-is-deprecated)**: dezactivat implicit dacă aplicația panoului este la versiunea 1.1 și Panel Assistant 1.1 gestionează panoul.
- **Permite instalarea de APK-uri pe acest panou**: opțiune activată implicit. Debifeaz-o pentru a dezactiva **Instalează un APK**.
- **ADB prin rețea**: această setare este dezactivată implicit, dar o instalare nouă prin USB încearcă să deschidă ADB pe portul 5555. Dacă firmware-ul panoului deschide ADB, acesta rămâne deschis.
- **[Asistent vocal](/ro/manage/voice-assistant/#turn-it-on)**: pe multe panouri cu microfon, este activ de la început și ascultă pentru a detecta cuvântul de activare.
- **Menține ADB dezactivat**: opțiune dezactivată implicit, disponibilă pe panourile acceptate pe care s-a obținut acces root. Închide ADB cât timp panoul este conectat la Home Assistant. ADB se poate redeschide dacă se pierde conexiunea.

<a id="who-the-panel-trusts"></a>

## În cine are încredere panoul

- **Panel Assistant**: cererile folosesc conexiunea autentificată a panoului la Home Assistant și necesită permisiuni de administrator în Home Assistant.
- **Rețeaua ta locală**: serviciul web nu are nici jeton API, nici listă de dispozitive permise. Lista de adrese IP permise și setarea `ip_ban` din Home Assistant nu i se aplică.
- **Software-ul de pe panou**: aplicațiile deja instalate sunt considerate de încredere. Modelul nu acoperă atacatorii cu acces root sau acces la fișiere și nici criptarea datelor de autentificare stocate.

<a id="what-the-panel-opens"></a>

## Ce deschide panoul

| Suprafață                                                                     | Expunere                                                                                                                                                                                                                                                                                                                               | Limite                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ----------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Serviciu web** (implicit `:8888`)                                           | Toate interfețele (`::`, IPv4 și IPv6), fără autentificare, HTTP necriptat                                                                                                                                                                                                                                                             | Vezi [verificările pentru browser](#browser-checks).                                                                                                                                                                                                                                                                                                                                                                                                                            |
| **Depanare WebView la distanță** (releu DevTools, CDP) `:9222`                | Dezactivată până la pornirea din paginile panoului, apoi pe `0.0.0.0`, fără autentificare                                                                                                                                                                                                                                              | Acces complet la sesiunea tabloului de bord cât timp depanarea este activă.                                                                                                                                                                                                                                                                                                                                                                                                     |
| **RTSP pentru cameră** `:8554`                                                | Pe toate interfețele, fără autentificare. Portul este deschis cât timp camera este pornită, aceasta fiind oprită implicit. Începând cu versiunea 1.1.0-rc2, un panou cu difuzor deschide portul și pentru apeluri după ce se conectează la Panel Assistant, indiferent de setarea Cameră, până când elimini panoul din Panel Assistant | Video H.264 și, opțional, sunet ambiental dacă este permis accesul la microfon. Captura necesită un indicator vizibil că este folosită camera. Activarea entității cameră din Home Assistant solicită aprobare pe panou. **Configurare** oferă o cale separată de activare a camerei. Când camera este oprită, nu se transmite nicio imagine. În timpul apelurilor, panoul redă vocea primită și transmite sunetul din cameră numai după ce cineva apasă **Răspunde** pe panou. |
| **ADB prin rețea** `5555`                                                     | Setare dezactivată implicit, dar o instalare nouă prin USB încearcă să deschidă ADB. Când este activ, ADB este accesibil din rețeaua locală                                                                                                                                                                                            | Android poate activa și depanarea wireless cu asociere pe un port TLS dinamic.                                                                                                                                                                                                                                                                                                                                                                                                  |
| **Serviciu auxiliar cu acces root** (socket UNIX abstract `@hapaneld-helper`) | Numai aplicația ha-paneld și utilizatorul root                                                                                                                                                                                                                                                                                         | Vezi [serviciul auxiliar cu acces root](#root-helper).                                                                                                                                                                                                                                                                                                                                                                                                                          |
| **Serviciu de accesibilitate**                                                | Aplicația îl activează la fiecare pornire                                                                                                                                                                                                                                                                                              | Citește conținutul ferestrelor, captează apăsări de taste și trimite atingeri. Face capturi de ecran pe Android 11 sau mai nou. Gestionează în mod limitat selectarea aplicației HOME și confirmarea actualizării aplicației înseși.                                                                                                                                                                                                                                            |
| **Apeluri `su`**                                                              | În cadrul aplicației                                                                                                                                                                                                                                                                                                                   | Regulatorul CPU este verificat după un tipar, iar rolul Zigbee după o listă de valori permise.                                                                                                                                                                                                                                                                                                                                                                                  |

<a id="what-the-web-service-can-do"></a>

## Ce poate face serviciul web

Cât timp **API REST** este dezactivat, de pe alt dispozitiv poți doar să citești paginile web.

- **Schimbă adresa Home Assistant**: șterge datele de autentificare stocate, cu excepția cazului în care furnizezi altele noi la aceeași salvare. Schimbarea poate întrerupe conexiunea.
- **Redă conținut multimedia**: de la orice adresă URL HTTP sau HTTPS. HTTPS folosește certificatele de încredere ale platformei și verificarea obișnuită a numelui gazdei. Cu Panel Assistant 1.1 și versiunea 1.1 a aplicației panoului, panoul are încredere și în certificatul propriei tale instanțe Home Assistant.
- **Schimbă profilul**: salvarea, activarea sau revenirea la o versiune anterioară poate schimba driverele hardware și funcțiile disponibile după repornirea serviciului.
- **Raportează date de diagnosticare**: `GET /diag` returnează informații despre dispozitiv și funcțiile sale.
- **Vizualizează și controlează ecranul**: prin acces root, serviciul auxiliar sau serviciul de accesibilitate. Capturile de ecran prin serviciul de accesibilitate necesită Android 11 sau mai nou.
- **Instalează componente**: versiuni ale ha-paneld sau ale aplicației mobile minimale Home Assistant, cu verificarea unui semnatar predefinit.
- **Instalează un APK**: alte aplicații, dintr-un fișier încărcat sau de la un link `https`. Este necesar acces root sau serviciul auxiliar. Aceste aplicații nu au un semnatar predefinit, așa că verifică semnatarul afișat înainte de instalare.
- **Creează și restaurează copii de rezervă**: o copie de rezervă completă poate conține secrete de configurare. Cu acces root sau cu serviciul auxiliar, poate include și datele de autentificare ale aplicației mobile Home Assistant dacă selectezi această opțiune. Folosește formatul criptat `.hpb`.

<a id="browser-checks"></a>

## Verificări pentru browser

[`OriginGuard`](https://github.com/panel-assistant/android/blob/main/app/src/main/kotlin/io/panelassistant/android/http/OriginGuard.kt) protejează împotriva falsificării cererilor între site-uri (CSRF) și a atacurilor de tip DNS rebinding.

- **Modificări** (`POST`, `PUT`, `PATCH`, `DELETE`): valoarea din `Origin`, dacă nu este goală și nu conține doar spații albe, sau, în lipsa unei astfel de valori, cea din `Referer` trebuie să corespundă antetului `Host` al cererii. Dacă se trimite oricare dintre cele două antete, cererea este refuzată când lipsește `Host` sau nu se poate citi originea. Cererile fără niciunul dintre cele două antete trec de verificare, de exemplu cele de la curl și `rest_command` din Home Assistant.
- **Verificarea antetului Host**: se aplică tuturor metodelor HTTP. Cererile fără antetul `Host` trec de verificare, la fel și cele cu numele de mai jos. Alte nume sunt refuzate, așa că folosește în locul lor adresa IP a panoului.
  - Adrese IP, `localhost` și `*.local` (mDNS).
  - Numele de gazdă și numele de dispozitiv ale panoului, singure sau împreună cu domeniul de căutare al rețelei tale.
  - Numele din `http_allowed_hosts`.
- **Cereri `GET` active** (captură, subproces, eșantionare sau reîmprospătarea informațiilor despre rețea): cererea este refuzată dacă `Sec-Fetch-Site` are valoarea `cross-site` sau `same-site`.
  - În celelalte cazuri, dacă se furnizează `Origin` sau `Referer`, valoarea trebuie să corespundă.
  - Cererile cu caracteristici de browser care nu conțin niciunul dintre aceste antete sunt refuzate. Cererile automatizate fără antete trec de verificare.
- **Cereri `GET` obișnuite**: se aplică doar verificarea antetului Host.

<a id="root-helper"></a>

## Serviciul auxiliar cu acces root

- **Apelanți**: ambele capete ale conexiunii verifică ID-urile utilizatorilor (`SO_PEERCRED`). Serverul trebuie să ruleze ca root, iar clientul ca ha-paneld sau root. Un shell ADB obișnuit este refuzat.
- **Comenzi**: comenzile obișnuite sunt verificate după o listă de comenzi permise, iar caracterele sunt filtrate. O comandă administrativă, disponibilă doar acestor apelanți, rulează orice program ca root, cu limite de timp și de volum al datelor de ieșire.
- **Datele de autentificare ale aplicației mobile Home Assistant**: copierea de rezervă și restaurarea sunt limitate la un pachet din lista de pachete permise și la fișiere prestabilite.

<a id="downloads"></a>

## Descărcări

[`AppInstaller`](https://github.com/panel-assistant/android/blob/main/app/src/main/kotlin/io/panelassistant/android/util/AppInstaller.kt) descarcă pachete APK numai prin HTTPS, inclusiv la fiecare redirecționare. Verificarea ulterioară a semnatarului și a pachetului blochează instalarea unui APK înlocuit, cu excepția cazului în care folosești **Instalează un APK**.

Pentru actualizările WebView, adresa URL HTTPS, versiunea, suma de control și amprenta hash a semnatarului sunt integrate în aplicație la compilare. O actualizare pe care o pornești se execută numai dacă furnizorul instalat, semnatarul, versiunea Android, ABI-ul și calea de instalare sunt compatibile.

<a id="profiles"></a>

## Profiluri

Fișierele de profil sunt tratate ca date care nu sunt de încredere. Pot selecta doar drivere compilate în ha-paneld. Nu pot acorda privilegii și nu pot conține comenzi shell, operațiuni ale serviciului auxiliar, cod nativ sau scripturi.

- **Panel Assistant 1.1**: **Verifică** validează fișierul, dar nu te avertizează în privința setărilor riscante. [Caută aceste setări](/ro/reference/profiles/architecture/#before-you-save-or-activate) înainte de a salva, deoarece salvarea poate actualiza toate panourile care urmăresc profilul.
- **Pagina Profil din versiunea 1.0**: previzualizarea evidențiază declarațiile riscante. La salvare, conținutul YAML trebuie să coincidă exact cu cel previzualizat și este stocat ca revizie imuabilă. Apoi activezi exact acea revizie cu amprenta hash corespunzătoare.
- **Pornire**: aplicația revine la ultima revizie cunoscută ca funcțională.
- **Hardware**: fiecare driver își validează parametrii care afectează securitatea. Declarațiile nu înlocuiesc niciodată verificările directe ale accesului root, ale serviciului auxiliar sau ale componentelor hardware.

Vezi [arhitectura profilurilor](/ro/reference/profiles/architecture/).
