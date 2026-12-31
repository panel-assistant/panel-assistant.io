---
title: Ghid de referință pentru control și Home Assistant
description: Entitățile și serviciile Home Assistant pentru automatizarea unui panou, paginile proprii ale panoului și renunțarea treptată la API-ul REST.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Automatizează și monitorizează panoul folosind entitățile și serviciile sale din Home Assistant. [API-ul REST nu mai este recomandat](#the-rest-api-is-deprecated).

<a id="automating-a-panel-from-home-assistant"></a>

## Automatizarea panoului din Home Assistant

- **Redă sunet sau fă un anunț.** Apelează `media_player.play_media` pe entitatea Player multimedia, cu o adresă URL sau o sursă multimedia. Setează `announce: true` pentru a suprapune anunțul peste sunetul în curs.
- **Controlează redarea.** Folosește `media_player.media_pause`, `media_player.media_play`, `media_player.media_stop` și `media_player.volume_mute`.
- **Reglează volumul.** Pe un panou cu difuzor, folosește `media_player.volume_set`. Pe un panou fără difuzor, folosește `number.set_value` pe entitatea numerică Volum.
- **Controlează ecranul și tabloul de bord.** Folosește entitatea de tip lumină Ecran, entitățile text Navigare și Tablou de bord principal și butonul Reîncarcă tabloul de bord. Pentru a deschide un tablou de bord, apelează `text.set_value` pe entitatea Navigare cu calea tabloului de bord, de exemplu `/lovelace/cameras`.
- **Monitorizează panoul.** Urmărește senzorul Stare și [senzorii de diagnostic](#diagnostic-sensors) în loc să interoghezi repetat panoul dintr-un script.

```yaml
action: media_player.play_media
target:
  entity_id: media_player.wall_panel_media_player
data:
  media_content_type: music
  media_content_id: https://example.com/doorbell.mp3
  announce: true
```

Pentru a reda sunet pe mai multe panouri, enumeră fiecare entitate Player multimedia sub `entity_id`.

O adresă HTTPS pentru sunet necesită un certificat care să corespundă adresei și în care sistemul Android de pe panou să aibă încredere. Un certificat autosemnat este respins dacă autoritatea sa de certificare (CA) nu este instalată pe panou. HTTP necriptat funcționează pentru surse de încredere din propria rețea.

Cu Panel Assistant 1.1 și aplicația panoului 1.1, panoul are încredere și în certificatul propriei instanțe Home Assistant.

<a id="home-assistant-entities"></a>

## Entități Home Assistant

Panoul nu are entități pentru componentele hardware pe care profilul dispozitivului le declară absente.

Majoritatea entităților de configurare sunt dezactivate la creare. Activează-le pe cele dorite pe pagina dispozitivului din Home Assistant. Pe pagina Configurare a panoului poți partaja sau ascunde valorile multor senzori.

ID-urile de mai jos sunt cele din Home Assistant în limba engleză, iar `<panel>` este numele panoului din Home Assistant. Dacă panoul se află într-o zonă, numele zonei apare primul. Entitățile adăugate anterior își păstrează ID-urile, așa că verifică fiecare ID înainte de a-l folosi.

| Entitate                                                           | Comportament                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `light.<panel>_screen`                                             | Aprinderea și stingerea ecranului și reglarea luminozității (de la `0` la `255`), prin schema JSON Home Assistant pentru lumini. În funcție de profil, stingerea oprește iluminarea de fundal, pune Android în repaus (ca pe Meta Portal) sau reduce luminozitatea ecranului. Un panou protejat cu PIN, model de deblocare sau parolă poate necesita deblocare la ieșirea din repaus. Un profil care folosește calea `keyevent` reduce în schimb luminozitatea unui astfel de panou. |
| `light.<panel>_led`                                                | LED-ul panoului, cu RGB sau doar cu luminozitate reglabilă. Pe unele panouri sunt disponibile și efecte.                                                                                                                                                                                                                                                                                                                                                                             |
| `light.<panel>_button_backlight`                                   | Iluminarea de fundal a butoanelor cu luminozitate reglabilă, dacă profilul o declară.                                                                                                                                                                                                                                                                                                                                                                                                |
| `light.<panel>_button_led_1` până la `button_led_4`                | LED-urile butoanelor, dacă profilul le declară.                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `switch.<panel>_relay_1` până la `relay_4`                         | Releele, dacă profilul le declară.                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `text.<panel>_navigate`                                            | Trimite calea unui tablou de bord către motorul de randare activ, fie cel integrat, fie o aplicație separată pentru tablouri de bord, care primește calea ca link direct către destinație.                                                                                                                                                                                                                                                                                           |
| `text.<panel>_home_dashboard`                                      | Calea folosită de acțiunile de revenire la tabloul de bord.                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `number.<panel>_volume`                                            | Volumul anunțurilor, între `0` și `100` la sută, pe canalul audio Android pentru muzică, numai pe panourile fără difuzor.                                                                                                                                                                                                                                                                                                                                                            |
| `event.<panel>_button`                                             | Evenimentele butoanelor hardware, dacă este activă capturarea prin serviciul de accesibilitate Android sau dacă profilul declară o cale verificată pentru butoane.                                                                                                                                                                                                                                                                                                                   |
| `sensor.<panel>_illuminance`                                       | Iluminarea ambientală în lux, măsurată de un senzor de lumină Android standard.                                                                                                                                                                                                                                                                                                                                                                                                      |
| `sensor.<panel>_temperature` / `sensor.<panel>_humidity`           | Temperatura și umiditatea măsurate de un senzor pus la dispoziție de Android.                                                                                                                                                                                                                                                                                                                                                                                                        |
| `sensor.<panel>_room_temperature` / `sensor.<panel>_room_humidity` | Înlocuiesc cele două entități de mai sus dacă profilul declară un senzor integrat de temperatură și umiditate.                                                                                                                                                                                                                                                                                                                                                                       |
| `binary_sensor.<panel>_proximity`                                  | Starea de prezență calibrată, aproape sau departe. Rămâne necunoscută până când calibrarea panoului oferă rezultate fiabile.                                                                                                                                                                                                                                                                                                                                                         |
| `sensor.<panel>_proximity_level`                                   | Proximitatea, de la `0` (referința calibrată la distanță) la `100` (referința calibrată de aproape).                                                                                                                                                                                                                                                                                                                                                                                 |
| `sensor.<panel>_zigbee_gateway_health`                             | Starea gateway-ului și atribute de diagnostic fără date sensibile, pe panourile compatibile cu Zigbee.                                                                                                                                                                                                                                                                                                                                                                               |
| `sensor.<panel>_storage_health`                                    | Starea stocării și a SQLite, cu atribute pentru spațiul liber, creșterea bazei de date și integritate.                                                                                                                                                                                                                                                                                                                                                                               |
| `camera.<panel>_camera`                                            | Imagine în timp real și cadre statice prin RTSP. Camera este oprită implicit. Pornirea din Home Assistant necesită aprobare pe panou. Oprirea nu o cere. Sunt necesare permisiunea Android pentru cameră și un indicator funcțional de utilizare a camerei.                                                                                                                                                                                                                          |
| `button.<panel>_reload_dashboard`                                  | Reîncarcă motorul de randare integrat sau repornește aplicația selectată pentru tablourile de bord.                                                                                                                                                                                                                                                                                                                                                                                  |
| `button.<panel>_reboot`                                            | Repornește panoul dacă aplicația dispune de o cale privilegiată. Refuză repornirea pe un panou protejat cu PIN, model de deblocare sau parolă, deoarece aplicația nu ar putea reporni până când cineva nu deblochează panoul.                                                                                                                                                                                                                                                        |
| `media_player.<panel>_media_player`                                | Difuzorul panoului permite redarea, anunțurile, pauza, reluarea, oprirea, reglarea volumului și dezactivarea sunetului.                                                                                                                                                                                                                                                                                                                                                              |
| `sensor.<panel>_status`                                            | Starea, cu valorile enumerate mai jos. Atributele sunt `reachable`, `connected`, `build`, `config_hash` și `home_assistant_state`.                                                                                                                                                                                                                                                                                                                                                   |
| `assist_satellite.<panel>`                                         | [Asistentul vocal](/ro/manage/voice-assistant/), pe un panou cu microfon. Entitatea este dezactivată cât timp asistentul vocal este oprit. Dacă o activezi cât timp panoul este conectat, pornește asistentul vocal. Dacă o dezactivezi manual, rămâne dezactivată până când o activezi din nou.                                                                                                                                                                                     |

<a id="status-values"></a>

### Valorile stării

- `online`
- `connected`: sesiunea este activă, dar adresa stocată a panoului nu răspunde.
- `restarting_update`, `restarting_settings`, `restarting_recovery`, `restarting_reboot`
- `another_home_assistant`: panoul este autentificat la altă instanță Home Assistant.
- `cannot_reach_home_assistant`
- `not_signed_in`
- `certificate_untrusted`: începând cu Panel Assistant 1.1, panoul nu are încredere în certificatul Home Assistant.

<a id="diagnostic-sensors"></a>

### Senzori de diagnostic

Acești senzori sunt dezactivați la creare. Activează senzorul dorit pe pagina dispozitivului din Home Assistant. Apoi selectează pictograma de lângă el pe pagina Configurare a panoului pentru a-i partaja valorile.

Printre aceștia se numără:

- Ora ultimei porniri
- Utilizarea procesorului (CPU), utilizarea memoriei și temperatura SoC
- Adresa IP, rețeaua Wi-Fi, intensitatea semnalului Wi-Fi și întreruperile conexiunii Wi-Fi (24 h)

Panel Assistant 1.1, împreună cu versiunea 1.1 a aplicației panoului, adaugă încă două. Pictogramele lor apar în secțiunea **Diagnosticare** de pe pagina Configurare când sunt afișate setările avansate.

- **Ora pornirii aplicației** se schimbă la fiecare pornire a aplicației panoului. Dacă **Data și ora ultimei porniri** rămân neschimbate, Android a continuat să ruleze.
- **Motivul ultimei închideri a aplicației** necesită Android 11 sau o versiune ulterioară. Poate afișa **Eroare fatală**, **Memorie insuficientă** sau **Nu răspunde**, iar pe Android 14 sau o versiune ulterioară și **Actualizare a aplicației**. **Necunoscut** înseamnă că înregistrarea lipsește, este ambiguă sau nu corespunde niciunui motiv cunoscut.

<a id="added-in-panel-assistant-11"></a>

### Entități adăugate în Panel Assistant 1.1

Aceste entități necesită și aplicația panoului 1.1.

| Entitate                                                                              | Comportament                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Dezactivarea microfonului**                                                         | Comutator publicat implicit pe panourile cu microfon. Vezi [Asistent vocal](/ro/manage/voice-assistant/#settings).                                                                                                                                                                                                                                                                                                                            |
| **Nivelul de zgomot din cameră**                                                      | Senzor publicat implicit. Raportează valori numai cât timp este activată opțiunea **Senzor de zgomot din cameră**.                                                                                                                                                                                                                                                                                                                            |
| **Senzor de zgomot din cameră**, **Volum adaptiv pentru voce**                        | Comutatoare dezactivate la creare.                                                                                                                                                                                                                                                                                                                                                                                                            |
| **Volum adaptiv într-o cameră liniștită**                                             | Entitate numerică dezactivată la creare.                                                                                                                                                                                                                                                                                                                                                                                                      |
| **Nivel baterie**, **Stare baterie**, **Temperatură baterie**, **Sănătatea bateriei** | Senzori disponibili numai pe panourile cu baterie reală.                                                                                                                                                                                                                                                                                                                                                                                      |
| **Alimentare externă conectată**                                                      | Senzor binar disponibil numai pe panourile cu baterie reală.                                                                                                                                                                                                                                                                                                                                                                                  |
| **Spațiu liber pe panou**                                                             | Senzor de diagnostic care indică spațiul liber pentru stocarea datelor. Atributele arată ce ocupă spațiul.                                                                                                                                                                                                                                                                                                                                    |
| **Scris în spațiul de stocare pe zi**                                                 | Senzor de diagnosticare care indică volumul de date scrise de panou în memoria de stocare în ultimele 24 de ore, în MiB. Apare după o zi, numai pe panourile care pot raporta această valoare. Vezi [Scrieri în memoria de stocare a panoului](/ro/home-assistant/repairs/#panel-storage-writes).                                                                                                                                             |
| **Identifică**                                                                        | Buton care afișează pentru scurt timp numele panoului pe tot ecranul și face LED-ul să clipească. O atingere oprește semnalizarea.                                                                                                                                                                                                                                                                                                            |
| **Gest**                                                                              | Entitate de tip eveniment pentru gesturile ale căror acțiuni se execută în Home Assistant. Vezi [motorul de randare integrat](/ro/manage/built-in-renderer/).                                                                                                                                                                                                                                                                                 |
| **Proxy Bluetooth**                                                                   | Comutator dezactivat la creare și oprit implicit, disponibil și pe pagina Configurare. Transmite pachetele de anunțuri Bluetooth recepționate de panou către integrarea Bluetooth din Home Assistant. Începând cu versiunea 1.1.0-rc2, Home Assistant se poate conecta și la dispozitivele din apropierea panoului, cu excepția celor care necesită asociere prealabilă. Dacă oprești comutatorul sau elimini panoul, scanerul este eliminat. |
| **Ascunde barele de sistem Android**                                                  | Comutator de configurare dezactivat la creare.                                                                                                                                                                                                                                                                                                                                                                                                |
| **Interval de inactivitate tactilă**                                                  | Entitate numerică de configurare, în secunde, dezactivată la creare.                                                                                                                                                                                                                                                                                                                                                                          |
| **Captură de ecran**, **Pagina curentă**                                              | Începând cu versiunea 1.1.0-rc2, o cameră care afișează imaginea ecranului panoului și un senzor care indică pagina deschisă a tabloului de bord. Ambele sunt dezactivate la creare. Oricine poate vedea entitatea Captură de ecran poate vedea ecranul panoului.                                                                                                                                                                             |
| **Nivel de zoom al tabloului de bord**, **Luminozitate maximă în modul automat**      | Începând cu versiunea 1.1.0-rc2, două entități numerice de configurare cu valori procentuale, dezactivate la creare. Cea pentru luminozitate necesită un senzor de lumină pe baza căruia să funcționeze opțiunea Luminozitate automată.                                                                                                                                                                                                       |
| **Repornește aplicația tabloului de bord**                                            | Începând cu versiunea 1.1.0-rc2, un buton dezactivat la creare. Consultă [cerințele pentru utilizare](/ro/home-assistant/custom-integration/#reload-the-dashboard-or-restart-the-app).                                                                                                                                                                                                                                                        |

<a id="the-panels-own-pages-and-endpoints"></a>

## Paginile și rutele proprii ale panoului

Selectează **Vizitează** pe pagina dispozitivului din Home Assistant pentru a deschide panoul în bara laterală. Dacă Home Assistant nu poate accesa panoul, **Vizitează** trimite la adresa proprie a panoului.

Poți introduce adresa panoului și într-un browser, de exemplu `http://<panel>:8888/`. Portul implicit este `8888`.

| Cale                          | Scop                                                                                                                                                                                                                                                                                          |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                           | Stare, funcții, diagnostic și previzualizarea tabloului de bord. Câmpul `configuration_url` al dispozitivului indică această pagină numai cât timp Home Assistant nu poate accesa panoul.                                                                                                     |
| `/setup`                      | Pașii de configurare la prima pornire sau după resetare, pentru identitate, conexiune, motorul de randare, tabloul de bord principal și filtrul de entități.                                                                                                                                  |
| `/configure`                  | Setări pentru motorul de randare și comportamentul panoului.                                                                                                                                                                                                                                  |
| `/profiles`                   | În aplicația panoului 1.0, permite selectarea și inspectarea profilurilor de dispozitiv și redactarea lor în YAML. În aplicația panoului 1.1, o cerere directă care ajunge la pagină primește `404`. În Panel Assistant 1.1, folosește **Toate panourile** → **Profiluri** în Home Assistant. |
| `/entities`                   | Învățarea entităților, regulile și opțiunile de suprascriere ale motorului de randare integrat. Returnează `410` când Panel Assistant 1.1 gestionează filtrul. Folosește **Toate panourile** → **Filtru de entități** în Home Assistant.                                                      |
| `/install`                    | Acțiuni pentru software, copii de rezervă, restaurare și întreținere.                                                                                                                                                                                                                         |
| `/logs`                       | În aplicația panoului 1.0, jurnalele aplicației în timp real, fără date sensibile. În Panel Assistant 1.1, folosește **Toate panourile** → **Jurnale** în Home Assistant.                                                                                                                     |
| `/health` și `/api/v1/health` | [Raportul de stare](#the-health-line) pe o singură linie.                                                                                                                                                                                                                                     |
| `/diag` și `/api/v1/diag`     | Raportul de diagnostic în text simplu. Verifică-l înainte de a-l distribui.                                                                                                                                                                                                                   |
| `/ui`                         | Socketul folosit de paginile proprii ale panoului. Nu este o interfață pentru scripturi și se poate schimba între versiuni.                                                                                                                                                                   |

Păstrează serviciul HTTP al panoului într-o rețea de încredere și nu-l expune direct la internet. Vezi [referința de securitate](/ro/reference/security/).

Deschide linkul de autentificare de pe pagina Configurare într-o fereastră privată a browserului ca să nu introduci datele de autentificare Home Assistant pe panou. Autentificarea trebuie să te redirecționeze la aceeași adresă a panoului în cel mult zece minute.

<a id="the-health-line"></a>

### Linia de stare

| Câmp                                 | Semnificație                                                                                                                                                                                                                                                          |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ha=<state>`                         | `normal`, `shutting_down`, `starting`, `back_online` sau `connection_lost`. `connection_lost` înseamnă că s-a pierdut conexiunea fără o notificare de oprire.                                                                                                         |
| `ha_reason=<reason>`                 | Se trimite întotdeauna împreună cu `ha` și are valoarea `restart`, `host_reboot`, `core_update` sau `unknown`.                                                                                                                                                        |
| `ha_net=<verdict>`                   | Evaluarea conexiunii la Home Assistant pe baza măsurătorilor, cu nivelurile normal, avertizare sau sever. În primele trei minute după pornirea aplicației, se raportează numai `ha_net=settling`.                                                                     |
| `ha_resp=<healthy\|warning\|severe>` | Cât de repede răspunde Home Assistant. Nivelul de avertizare apare când peste 5% dintre răspunsuri, dar cel puțin două, depășesc 250 ms. Pentru nivelul sever se aplică aceeași regulă la 1.000 ms. Această evaluare nu declanșează niciodată avertismentul panoului. |
| `ha_net_p95=<ms>`                    | Percentila 95 a timpilor dus-întors ai probelor WebSocket sau `-1` dacă nicio probă nu a primit răspuns.                                                                                                                                                              |
| `ha_net_n=<count>`                   | Numărul de probe din interval.                                                                                                                                                                                                                                        |
| `ha_net_miss=<count>`                | Numărul de probe fără răspuns.                                                                                                                                                                                                                                        |
| `ha_net_age=<ms>`                    | Timpul scurs de la ultimul răspuns la o probă sau `-1` dacă nu a existat niciun răspuns.                                                                                                                                                                              |

Câmpurile `ha_net` și `ha_resp` apar după ce panoul s-a autentificat în Home Assistant și rămân vizibile în timpul reconectării. Lipsesc când nimic de pe panou nu mai are nevoie de conexiune sau când panoul a renunțat să se conecteze.

`ha_net` folosește ultimele șase serii de probe ICMP echo (ping), inclusiv latența și pierderile de pachete. Dacă ping nu este acceptat sau nu a primit niciodată răspuns, folosește în schimb probele WebSocket dintr-un interval de cinci minute:

- **Avertizare:** peste 5% dintre probe au rămas fără răspuns, cu cel puțin două probe fără răspuns.
- **Sever:** două probe consecutive fără răspuns.

Problemele cauzate de Home Assistant, cum ar fi repornirea sau un server ocupat, nu sunt considerate pierderi.

<a id="network-lines-in-the-diagnostics-report"></a>

### Liniile despre rețea din raportul de diagnostic

| Linie                                          | Semnificație                                                                                                                                                                                                               |
| ---------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `[ha-network]`                                 | Evaluările `ha_net` și `ha_resp`, fără adresa Home Assistant, numele rețelei sau măsurători individuale.                                                                                                                   |
| `[ha-path-probe]`                              | Rezultatul probelor ping. `state=unsupported` înseamnă că Android nu permite aplicației să trimită cereri ping. `state=unproven` înseamnă că nicio cerere ping nu a primit încă răspuns, ceea ce nu se consideră pierdere. |
| `family=ipv4`, `family=ipv6` sau `family=none` | Parte din `[ha-path-probe]` care indică familia de adrese a conexiunii la Home Assistant. `none` înseamnă că familia este necunoscută.                                                                                     |

<a id="the-rest-api-is-deprecated"></a>

## API-ul REST nu mai este recomandat

Utilizarea API-ului REST de la `/api/v1` nu mai este recomandată. Dacă un script apelează panoul la aceste adrese, folosește în schimb [entitățile și serviciile sale din Home Assistant](#automating-a-panel-from-home-assistant).

| Răspuns | `error` în JSON | Când apare                        |
| ------- | --------------- | --------------------------------- |
| `410`   | `gone`          | Calea a fost retrasă.             |
| `403`   | `rest_api_off`  | Setarea **API REST** este oprită. |

Cu aplicația panoului 1.1, **API REST** este oprit implicit după ce Panel Assistant 1.1 preia administrarea panoului. Starea și diagnosticul rămân disponibile, sub rezerva propriilor verificări. Rămân disponibile și cererile de pe panoul propriu-zis și operațiile de citire permise pentru Panel Assistant.

Cât timp **API REST** este oprit, paginile integrate pot fi doar citite de pe alt dispozitiv. Fă modificările direct pe panou sau în bara laterală Panel Assistant.

Dacă restaurarea unei copii de rezervă nu se finalizează, se activează opțiunea **API REST**. Dacă se finalizează, setarea rămâne neschimbată. Vezi [Dacă restaurarea nu se finalizează](/ro/manage/updates-and-recovery/#if-a-restore-does-not-complete).

<a id="pairing-and-discovery"></a>

## Asociere și detectare

Panoul anunță `_ha-paneld._tcp.local.` în rețeaua ta, împreună cu versiunea, funcțiile, ruta și numele afișat. Raportul de diagnostic afișează un avertisment dacă anunțul dispare și încercările repetate eșuează.
