---
title: Formatul profilurilor și compatibilitatea
description: Prezentarea comentată a profilurilor de panou cu schema 2 și a regulilor de validare, potrivire și compatibilitate aplicate de aplicația panoului.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

Profilurile de panou încărcate în timpul funcționării sunt documente YAML cu schemă închisă și versionată. Această pagină prezintă formatul și explică regulile lui. Aplicația în execuție furnizează descriptorul de editare în format prelucrabil automat și catalogul de drivere. În versiunea publicată 1.0, folosește pagina separată <span lang="en">**Profile**</span> (Profil). Cu versiunile de dezvoltare Panel Assistant 1.1 compatibile, alege un panou la **Verifică pe**, în **Toate panourile** → **Profiluri**. Editorul folosește schema acelui panou, iar **Verifică** validează profilul pe el.

<a id="document-model"></a>

## Modelul documentului

Fiecare profil cuprinde următoarele secțiuni conceptuale:

| Secțiune           | Scop                                                                                                                     |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| Schemă             | Alege limbajul documentului pe care îl înțelege ha-paneld.                                                               |
| Identitate         | ID stabil al profilului și conținut cu versiune proprie.                                                                 |
| Metadate           | Nume pentru afișare, autor, sursă, linkuri doar informative, licență, maturitate, firmware testat și limitări cunoscute. |
| Cerințe            | Versiunea minimă compatibilă a nucleului ha-paneld și driverele compilate sau funcțiile necesare documentului.           |
| Potrivire          | Reguli limitate care se aplică amprentei panoului.                                                                       |
| Funcții și drivere | Date hardware, drivere compilate selectate și parametri tipizați.                                                        |
| Strategii denumite | Reguli opționale, definite de nucleu pentru puținele valori acceptate care depind de firmware sau de model.              |
| Configurare dorită | Recomandări pentru software și ecran, starea dorită a pachetelor și rețete definite de nucleu. Nu acordă permisiuni.     |

Câmpurile de la rădăcină includ `schema`, `id`, `version`, `display_name`, `soc_class`, `soc`, `metadata`, `requires`, `match`, `platform`, `hardware`, `sensors`, `identity`, `input`, `cpu`, `display` și `provisioning`. Numele câmpurilor folosesc litere mici și formatul `snake_case`. La valori se face diferența între literele mari și mici, cu excepția cazurilor în care descrierea câmpului prevede altfel. Consultă [exemplul minimal pentru comunitate](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml).

Schema și catalogul de drivere oferite de versiunea în execuție definesc exact valorile de enumerare și identificatorii acceptați pentru drivere și pachete. Validează folosind aceeași versiune care va activa profilul.

<a id="closed-schema"></a>

## Schemă închisă

Câmpurile necunoscute sunt erori. Astfel sunt detectate greșelile de scriere care altfel ar elimina fără avertisment o proprietate de siguranță sau ar lăsa o funcție neconfigurată. Schema 2 nu are o zonă liberă pentru extensii. Pune autorul, sursa HTTPS, licența în stil SPDX, maturitatea `draft`/`experimental`/`verified`, firmware-ul testat și limitările în `metadata`. Aceste valori nu pot defini potrivirea, driverele, accesul sau comportamentul în execuție.

Cheile YAML duplicate, aliasurile și cheile recursive sunt erori. Este permis exact un document YAML. Etichetele YAML nu pot crea obiecte din aplicație sau obiecte Java, iar profilurile nu pot conține condiții bazate pe expresii regulate. Încărcătorul acceptă cel mult 20 de niveluri de imbricare, 20.000 de evenimente de analiză, 512 intrări într-o singură mapare sau listă și 16.384 de caractere într-un singur șir. Păstrează documentele simple și explicite chiar dacă editorul YAML permite o sintaxă mai complexă.

Fiecare revizie YAML este limitată la 128 KiB. Catalogul importat pe fiecare panou, separat de biblioteca Home Assistant, este limitat la 128 de revizii în total, 16 revizii pentru un ID de profil și 4 MiB de YAML. Exportă și șterge reviziile locale inactive depășite înainte de a salva altele. Reviziile active, în așteptare și ultimele cunoscute ca funcționale rămân protejate. Limitele împiedică epuizarea spațiului pe panou sau analizarea unui catalog nelimitat la pornire.

Câmpurile obligatorii nu pot avea valoarea null. Pentru câmpurile opționale, cititorul actual tratează în general null ca absență. Autorii ar trebui să omită valorile necunoscute pentru a păstra intenția clară. Șirurile goale, listele sau mapările goale, zero și false sunt valori propriu-zise și pot avea alt efect decât omiterea sau valoarea implicită documentată.

<a id="identity-and-versions"></a>

## Identitate și versiuni

Folosește un ID de profil stabil, ușor de deosebit, cu 1–128 de caractere. Sunt permise cifrele și literele mici ASCII, plus puncte și cratime doar în interior. Punctele consecutive nu sunt permise. Folosește de preferință un prefix de autor sau organizație când un nume generic de model poate coincide cu altul, de exemplu `org.example.wallpanel-x1`. Nu include numărul firmware-ului în ID dacă un singur profil și strategiile lui denumite pot acoperi familia hardware.

Autorul stabilește versiunea conținutului profilului. Aceasta se schimbă când se modifică informațiile sau comportamentul profilului. Folosește versionarea semantică dacă vei distribui profilul:

- patch pentru clarificări sau metadate care nu schimbă potrivirea ori comportamentul în execuție;
- minoră pentru informații suplimentare despre funcții, o variantă de firmware compatibilă nouă sau o recomandare mai sigură;
- majoră pentru schimbarea identității folosite la potrivire, a driverelor, a privilegiilor necesare sau pentru altă modificare care cere o migrare deliberată.

Versiunea schemei este stabilită de ha-paneld. Nu o mări pentru a schimba versiunea propriului profil.

<a id="annotated-schema-2-field-overview"></a>

## Câmpurile schemei 2, cu explicații

„Obligatoriu” înseamnă că trebuie să existe cheia cu tipul indicat. „Opțional, implicit …” înseamnă că omiterea cheii sau null pentru un câmp opțional produce acea valoare. `metadata.maturity`, `field` și `op` dintr-un predicat și `desired_state` și `importance` ale unui pachet pot fi omise, dar nu pot fi null. Cheile necunoscute sunt erori la orice nivel. Toți întregii trebuie să încapă într-un întreg cu semn pe 32 de biți înainte de verificarea intervalului mai restrâns al câmpului. Pentru câmpurile numerice, toate numerele trebuie să rămână finite după conversia la numere în virgulă mobilă pe 32 de biți.

<a id="root-fields"></a>

### Câmpuri de la rădăcină

| Câmp           | Prezență                  | Tip și validare                                                                                                                                                                                                                                                                               |
| -------------- | ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `schema`       | Obligatoriu               | Întreg, exact `2`. Schema 1 nu este acceptată.                                                                                                                                                                                                                                                |
| `id`           | Obligatoriu               | Șir de 1–128 de caractere, cu litere mici ASCII sau cifre. `.` și `-` sunt permise doar în interior. `..` este interzis.                                                                                                                                                                      |
| `version`      | Obligatoriu               | Versiunea conținutului profilului. Exact trei componente separate prin puncte, fiecare fiind `0` sau 1–9 cifre fără zero inițial. Identificatorii preliminari opționali sunt separați prin puncte și conțin litere ASCII, cifre și `-`. Nu este permis un sufix cu metadate despre compilare. |
| `display_name` | Obligatoriu               | Șir nevid, de 1–100 de caractere, cu cel puțin un caracter care nu este spațiu alb.                                                                                                                                                                                                           |
| `soc_class`    | Obligatoriu               | Șir nevid, de 1–100 de caractere, cu cel puțin un caracter care nu este spațiu alb.                                                                                                                                                                                                           |
| `soc`          | Opțional, implicit absent | Date SoC structurate, susținute de dovezile profilului. Câmpurile sunt descrise mai jos.                                                                                                                                                                                                      |
| `metadata`     | Obligatoriu               | Mapare. Câmpurile sunt descrise mai jos.                                                                                                                                                                                                                                                      |
| `requires`     | Obligatoriu               | Mapare. Câmpurile sunt descrise mai jos.                                                                                                                                                                                                                                                      |
| `match`        | Obligatoriu               | Mapare. Câmpurile sunt descrise mai jos.                                                                                                                                                                                                                                                      |
| `platform`     | Obligatoriu               | Mapare. Câmpurile sunt descrise mai jos.                                                                                                                                                                                                                                                      |
| `hardware`     | Obligatoriu               | Mapare. Câmpurile sunt descrise mai jos.                                                                                                                                                                                                                                                      |
| `sensors`      | Opțional, implicit `{}`   | Mapare. Câmpurile sunt descrise mai jos.                                                                                                                                                                                                                                                      |
| `identity`     | Opțional, implicit `{}`   | Mapare. Câmpurile sunt descrise mai jos.                                                                                                                                                                                                                                                      |
| `input`        | Opțional, implicit `{}`   | Mapare. Câmpurile sunt descrise mai jos.                                                                                                                                                                                                                                                      |
| `cpu`          | Opțional, implicit `{}`   | Mapare. Câmpurile sunt descrise mai jos.                                                                                                                                                                                                                                                      |
| `display`      | Opțional, implicit `{}`   | Caracteristici fizice ale afișajului. Câmpurile sunt descrise mai jos.                                                                                                                                                                                                                        |
| `provisioning` | Obligatoriu               | Maparea configurației dorite. Câmpurile sunt descrise mai jos.                                                                                                                                                                                                                                |

<a id="metadata-and-requires"></a>

### `metadata` și `requires`

| Câmp                        | Prezență                           | Tip și validare                                                                                                                                                                                                                                                                                                                                           |
| --------------------------- | ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `metadata.author`           | Obligatoriu                        | Șir de 1–100 de caractere, cu cel puțin un caracter care nu este spațiu alb.                                                                                                                                                                                                                                                                              |
| `metadata.source`           | Opțional, implicit absent          | Adresă URL HTTPS absolută de cel mult 500 de caractere, cu gazdă nevidă și fără componentă cu informații de utilizator.                                                                                                                                                                                                                                   |
| `metadata.links`            | Opțional, implicit `[]`            | Listă de cel mult opt linkuri externe doar pentru afișare. ha-paneld nu le accesează, nu le preîncarcă și nu le folosește pentru configurare. Adresele și etichetele trebuie să fie unice. Niciun link nu poate repeta `metadata.source`.                                                                                                                 |
| `metadata.links[].label`    | Obligatoriu pentru fiecare element | Etichetă de afișare de 1–48 de caractere, cu cel puțin un caracter care nu este spațiu alb și fără caractere de control sau de formatare Unicode. Interfața Profiluri afișează și numele gazdei de destinație într-un segment de text izolat.                                                                                                             |
| `metadata.links[].url`      | Obligatoriu pentru fiecare element | Adresă URL HTTPS absolută, cu aceleași reguli de 500 de caractere, gazdă nevidă și lipsă a informațiilor de utilizator ca la `metadata.source`.                                                                                                                                                                                                           |
| `metadata.license`          | Obligatoriu                        | Șir în stil SPDX, cu unul sau mai mulți identificatori de 1–64 de caractere care corespund expresiei `[A-Za-z0-9][A-Za-z0-9.+-]*`, separați numai prin `AND` sau `OR`. Parantezele, `WITH` și textul liber nu sunt acceptate.                                                                                                                             |
| `metadata.maturity`         | Opțional, implicit `draft`         | `draft`, `experimental` sau `verified`.                                                                                                                                                                                                                                                                                                                   |
| `metadata.tested_firmware`  | Opțional, implicit `[]`            | Listă de cel mult 32 de șiruri, fiecare de cel mult 120 de caractere și cu cel puțin un caracter care nu este spațiu alb.                                                                                                                                                                                                                                 |
| `metadata.limitations`      | Opțional, implicit `[]`            | Listă de cel mult 32 de șiruri, fiecare de cel mult 500 de caractere și cu cel puțin un caracter care nu este spațiu alb.                                                                                                                                                                                                                                 |
| `requires.min_core_version` | Opțional, implicit absent          | Versiune de lansare cu puncte, de cel mult 64 de caractere, cu 1–4 componente numerice de 1–6 cifre fiecare. Sufixul opțional de versiune preliminară are componente separate prin puncte, cu caractere alfanumerice ASCII sau `-`. Nucleul în execuție trebuie să aibă o versiune egală sau mai nouă, ținând cont și de ordinea versiunilor preliminare. |
| `requires.drivers`          | Obligatoriu                        | Listă cu ID-urile driverelor din nucleu. ID-urile necunoscute sunt erori. Enumeră orice driver necesar unei funcții completate. Un driver fără altă utilizare produce un avertisment.                                                                                                                                                                     |

<a id="soc"></a>

### Date despre `soc`

`soc_class` rămâne eticheta generală obligatorie a familiei. Blocul structurat opțional consemnează date pe care Android nu le poate identifica de obicei în mod fiabil, cum ar fi dacă un panou prezentat ca având patru nuclee folosește nuclee Cortex-A35 sau Cortex-A55. Pagina **Tablou de bord** a panoului (<span lang="en">**Dashboard**</span> în 1.0) și pagina <span lang="en">**Profile**</span> din versiunea publicată 1.0 pot afișa aceste valori. Raportul public sumar `/diag` le omite. Adaugă numai date susținute de o sursă publică sau de dovezi hardware. Omite câmpurile necunoscute.

| Câmp                           | Prezență                           | Tip și validare                                                                                                                                                                                         |
| ------------------------------ | ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `soc.model`                    | Obligatoriu când există `soc`      | Nume de model de 1–100 de caractere, cu cel puțin un caracter care nu este spațiu alb și fără caractere de control C0 sau DEL.                                                                          |
| `soc.introduced_year`          | Opțional, implicit absent          | Întreg între 1970 și 2100. Folosește anul prezentării publice a SoC-ului, nu anul lansării panoului.                                                                                                    |
| `soc.cpu_cores`                | Opțional, implicit `[]`            | Cel mult opt grupuri de arhitectură și 256 de nuclee în total. O listă goală înseamnă că modelul este cunoscut, dar nu sunt suficiente dovezi despre topologia CPU.                                     |
| `soc.cpu_cores[].architecture` | Obligatoriu pentru fiecare element | Arhitectura nucleului, de 1–64 de caractere, cu cel puțin un caracter care nu este spațiu alb și fără caractere de control. Arhitecturile trebuie să fie unice fără a diferenția literele mari și mici. |
| `soc.cpu_cores[].count`        | Obligatoriu pentru fiecare element | Întreg între 1 și 128.                                                                                                                                                                                  |

<a id="match"></a>

### Reguli din `match`

`match.any` combină grupurile prin SAU. Lista `all` a unui grup combină condițiile prin ȘI. Lista `values` a unei condiții combină valorile prin SAU. Comparațiile disting literele mari de cele mici, față de datele din compilare pe care ha-paneld le-a transformat deja în litere mici.

| Câmp                       | Prezență                    | Tip și validare                                                                                                                                                                                                                                                         |
| -------------------------- | --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `match.priority`           | Obligatoriu                 | Întreg între 0 și 1000. Departajează profilurile după prioritatea grupului potrivit.                                                                                                                                                                                    |
| `match.fallback`           | Obligatoriu                 | Boolean. Valoarea `true` este validă numai pentru profilul inclus cu ID-ul `generic`. Profilurile importate sau ale comunității nu pot fi profiluri de rezervă.                                                                                                         |
| `match.any`                | Obligatoriu                 | Listă de cel mult 64 de obiecte de grup. Un profil care nu este de rezervă necesită cel puțin un grup. Generic inclus poate folosi o listă goală.                                                                                                                       |
| `match.any[].priority`     | Obligatoriu                 | Întreg între 0 și 1000. Specificitatea ramurii se evaluează înaintea priorității profilului.                                                                                                                                                                            |
| `match.any[].all`          | Obligatoriu                 | Listă cu 1–8 obiecte de condiție.                                                                                                                                                                                                                                       |
| `match.any[].all[].field`  | Opțional, implicit `model`  | `model`, `device`, `product_version` sau `build_display`. Aplicația de panou 1.1 acceptă și: `lineage_device`, `system_device`, `smatek_show_navigationbar`, `oem_product_brand`, `px30_evb_variant`, `oem_product_name`, `build_type`, `hardware`, `board`, `product`. |
| `match.any[].all[].op`     | Opțional, implicit `equals` | `equals`, `starts_with` sau `contains`. Aplicația de panou 1.1 acceptă și: `not_equals`. În 1.1, un grup are nevoie de cel puțin un predicat care nu folosește `not_equals`.                                                                                            |
| `match.any[].all[].values` | Obligatoriu                 | Listă cu 1–32 de șiruri cu litere mici, fiecare de cel mult 100 de caractere, cu cel puțin un caracter care nu este spațiu alb și fără caractere de control C0 sau DEL.                                                                                                 |

<a id="platform-and-hardware"></a>

### `platform` și `hardware`

| Câmp                                     | Prezență                      | Tip și validare                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ---------------------------------------- | ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `platform.su_form`                       | Obligatoriu                   | `none`, `android` sau `toolbox`.                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `platform.app_can_su`                    | Obligatoriu                   | Boolean. Trebuie să fie `false` când `su_form` este `none`. Forma `android` sau `toolbox` poate fi declarată și cu `false` dacă aplicația este restricționată de mediul ei izolat.                                                                                                                                                                                                                                                                                                            |
| `platform.has_recents`                   | Opțional, implicit `true`     | Boolean.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `platform.has_native_navbar`             | Opțional, implicit absent     | Omite câmpul pentru a verifica vizibilitatea barei de navigare din firmware. `true` sau `false` explicit înlocuiește rezultatul probei.                                                                                                                                                                                                                                                                                                                                                       |
| `platform.launcher.vendor_home_packages` | Opțional, implicit gol        | Listă de cel mult 8 nume de pachete Android, fără duplicate. Sunt aplicații ale producătorului înregistrate ca ecran principal Android, care nu deschid o listă de aplicații, de exemplu aplicația de control a producătorului. Butonul Lansator din bara de navigare le omite și, dacă nu există altă opțiune eligibilă, deschide lansatorul panoului, unde rămân listate ca aplicații.                                                                                                      |
| `hardware.led`                           | Obligatoriu                   | Mapare cu câmpurile LED de mai jos.                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `hardware.led.mechanism`                 | Obligatoriu                   | `none`, `autodetect`, `rk3576-ioctl`, `rk3576-ioctl-daemon` sau `sysfs-daemon`. Mecanismele disponibile doar prin serviciul auxiliar sunt respinse când `platform.app_can_su` este `true`.                                                                                                                                                                                                                                                                                                    |
| `hardware.led.transfer`                  | Opțional, implicit `identity` | Selectează o curbă de răspuns compilată. Exemplele includ `identity`, `rk3576-four-bit`, `perceptual`, `gamma` și puncte măsurate `points`. Consultă schema furnizată pentru parametri.                                                                                                                                                                                                                                                                                                       |
| `hardware.screen_off`                    | Obligatoriu                   | Selectează un driver compilat de stingere a ecranului, de exemplu `brightness-zero`, `su-blpower`, `daemon-blpower`, `keyevent`, `screen-timeout`, `device-admin` sau `vendor-rpc`. Privilegiile și cerințele de trezire locală depind de calea aleasă. Consultă schema furnizată și verifică ruta pe hardware.                                                                                                                                                                               |
| `hardware.has_button_backlight`          | Opțional, implicit `false`    | Boolean. Când este adevărat, selectează funcția limitată de iluminare a butoanelor prin serviciul auxiliar.                                                                                                                                                                                                                                                                                                                                                                                   |
| `hardware.local_wake`                    | Opțional, implicit absent     | Listă cu valori unice dintre `touch`, `proximity` și `button`, căile prin care un panou al cărui ecran este complet stins poate fi trezit chiar de la panou. `touch` înseamnă că orice atingere îl trezește, `proximity` că îl trezește un gest cu mâna după calibrarea proximității și `button` că îl trezește un buton fizic. Omite câmpul dacă nu știi. O listă goală declară că doar Home Assistant poate trezi panoul. Home Assistant îl poate trezi întotdeauna, așa că nu este listat. |
| `hardware.zigbee_gateway_dir`            | Opțional, implicit absent     | Calea exactă permisă `/vendor/bin/siliconlabs_host`. Nu se acceptă altă cale.                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `hardware.relay_base`                    | Opțional, implicit absent     | O cale exactă din lista permisă: `/sys/class/relay`, `/sys/class/st_relay` sau `/sys/class/strelay`. Aplicația de panou 1.1 acceptă și: `/sys/devices/platform/leds`.                                                                                                                                                                                                                                                                                                                         |
| `hardware.relay_base_fallbacks`          | Opțional, implicit `[]`       | Listă cu cel mult trei căi din aceeași listă permisă pentru relee. Intrările trebuie să fie unice și să nu repete `relay_base`.                                                                                                                                                                                                                                                                                                                                                               |
| `hardware.button_led_gpio_base`          | Opțional, implicit absent     | Întreg între 0 și 4092, reprezentând primul GPIO dintr-un bloc de patru.                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `hardware.camera`                        | Opțional, implicit absent     | Boolean cu trei stări. Omiterea permite enumerarea Android. `true` declară o cameră candidată chiar dacă enumerarea eșuează. `false` dezactivează disponibilitatea camerei. Captura necesită întotdeauna un indicator atașat pe ecran. Cu ecranul stins, necesită și un indicator LED funcțional. Fără semnalizare cu afișajul stins, captura se oprește la stingerea ecranului.                                                                                                              |
| `hardware.microphone`                    | Opțional, implicit absent     | `true` declară un microfon verificat, `false` îl exclude, iar omiterea lasă Android să enumere microfoanele integrate, urmată de verificarea capturii înainte de ascultare. Funcționează independent de prezența unei camere.                                                                                                                                                                                                                                                                 |
| `hardware.camera_lens_offset_px`         | Opțional                      | Întreg. Distanța în pixeli de ecran de la marginea de sus a zonei active a afișajului până la centrul obiectivului camerei. Valoarea poziționează indicatorul de utilizare a camerei, desenat ca arc centrat pe obiectiv. Măsurătoarea se face pe rama ecranului și diferă între plăci. Omite câmpul dacă nu ai măsurat distanța, iar indicatorul va folosi valoarea implicită.                                                                                                               |
| `hardware.touch_click_gain`              | Opțional, implicit `0.2`      | Număr între 0,05 și 1,0. Reglează volumul sunetului de confirmare la atingere dacă o placă scoate un sunet prea tare sau prea încet la valoarea implicită a sistemului.                                                                                                                                                                                                                                                                                                                       |

<a id="sensors-and-identity"></a>

### `sensors` și `identity`

| Câmp                            | Prezență                          | Tip și validare                                                                                                                                                                                      |
| ------------------------------- | --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `sensors.proximity_technology`  | Opțional, absent implicit         | Șir cu conținut, de la 1 la 100 de caractere, fără caractere de control C0 sau DEL. Prezența lui declară utilizarea unui senzor de proximitate Android.                                              |
| `sensors.proximity_gpio`        | Opțional, absent implicit         | Întreg de la 0 la 4095 pentru mecanismul GPIO binar acceptat, care necesită root.                                                                                                                    |
| `sensors.light_technology`      | Opțional, absent implicit         | Șir cu conținut, de la 1 la 100 de caractere, fără caractere de control C0 sau DEL. Prezența lui declară utilizarea unui senzor Android de lumină ambientală.                                        |
| `sensors.vi530x`                | Opțional, implicit `false`        | Valoare booleană. Expune o sursă VI530x de măsurare a distanței prin timpul de zbor, pornită de serviciul auxiliar prin ioctl și apoi interogată periodic. Necesită serviciul auxiliar autentificat. |
| `sensors.cht8305`               | Opțional, implicit `false`        | Valoare booleană. Activează o intrare pentru climatul camerei, compatibilă cu CHT8305 și acceptată explicit de nucleu, prin serviciul auxiliar autentificat.                                         |
| `sensors.room_temp_offset_c`    | Opțional, implicit `0.0`          | Număr finit de la −30 la 30 °C, inclusiv.                                                                                                                                                            |
| `identity.manufacturer`         | Opțional, absent implicit         | Șir cu conținut, de la 1 la 100 de caractere, fără caractere de control C0 sau DEL. Dacă lipsește, valoarea se deduce la rulare.                                                                     |
| `identity.model`                | Opțional, absent implicit         | Șir cu conținut, de la 1 la 100 de caractere, fără caractere de control C0 sau DEL. Dacă lipsește, valoarea se deduce la rulare.                                                                     |
| `identity.model_label_strategy` | Opțional, implicit `display-name` | `display-name` sau `nspanel-product-version`.                                                                                                                                                        |

O revizie stocată conform schemei 2 poate conține cheile `proximity_near_below`, `proximity_near_raw`, `proximity_far_raw` sau `proximity_graded_strategy`. Încărcătorul acceptă aceste chei retrase numai pentru compatibilitate: le ignoră la încărcare și le omite la serializarea documentului de profil. Exportul unei revizii stocate imuabile păstrează octeții originali. Câmpul separat `sensors.proximity_calibration` poate furniza valori implicite măsurate de calibrare pentru sursele active eligibile. La rulare, sursa este verificată înainte de raportarea valorilor normalizate și se poate folosi calibrarea salvată prin configurarea ghidată.

<a id="input-cpu-and-display"></a>

### `input`, `cpu` și `display`

| Câmp                                | Prezență                                     | Tip și validare                                                                                                                                                                                                                      |
| ----------------------------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `input.evdev_buttons`               | Opțional, implicit `[]`                      | Listă cu până la 32 de obiecte de mapare evdev. Perechile duplicate `(sw, code)` sunt respinse chiar dacă nodurile diferă. Mapările cu valori `device_name` diferite pot folosi aceeași pereche.                                     |
| `input.evdev_buttons[].node`        | Obligatoriu dacă `device_name` nu este setat | Șir de forma `/dev/input/eventN`, unde `N` cuprinde de la 1 la 3 cifre zecimale. Orice altă cale de dispozitiv este respinsă.                                                                                                        |
| `input.evdev_buttons[].device_name` | Obligatoriu dacă `node` nu este setat        | Numele exact al dispozitivului de intrare Android, de cel mult 128 de caractere. Tastele sunt primite prin `AccessibilityService` din Android, fără serviciul auxiliar. Nu poate fi combinat cu `node`, `grab: true` sau `sw: true`. |
| `input.evdev_buttons[].code`        | Obligatoriu pentru fiecare element           | Cod Linux întreg de intrare sau comutator, de la 1 la 767.                                                                                                                                                                           |
| `input.evdev_buttons[].grab`        | Obligatoriu pentru fiecare element           | Valoare booleană. Valoarea adevărată solicită acces exclusiv prin `EVIOCGRAB`.                                                                                                                                                       |
| `input.evdev_buttons[].event_type`  | Obligatoriu pentru fiecare element           | Șir de cel mult 64 de caractere care corespunde expresiei `KEYCODE_[A-Z0-9_]+`.                                                                                                                                                      |
| `input.evdev_buttons[].sw`          | Opțional, implicit `false`                   | Valoare booleană. Valoarea falsă selectează `EV_KEY`, iar cea adevărată selectează `EV_SW`.                                                                                                                                          |
| `input.evdev_buttons[].release`     | Opțional, implicit `false`                   | Valoare booleană. Valoarea adevărată raportează și eliberarea tastei, ca valoarea `event_type` urmată de `_RELEASED`.                                                                                                                |
| `cpu.governors`                     | Opțional, absent implicit                    | Mapare cu cheile permise `Performance`, `Efficiency` și `Auto`. Fiecare valoare este numele unui regulator CPU, de la 1 la 32 de caractere, corespunzător expresiei `[a-z][a-z0-9_-]*`.                                              |
| `display.physical_ppi`              | Opțional, absent implicit                    | Întreg de la 50 la 1000.                                                                                                                                                                                                             |

<a id="provisioning"></a>

### Configurare prin `provisioning`

| Câmp                                          | Prezență                                                  | Tip și validare                                                                                                                                                                                                      |
| --------------------------------------------- | --------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `provisioning.access.shizuku`                 | Câmp retras, păstrat pentru compatibilitate               | Valorile vechi sunt acceptate și ignorate. Acestea nu oferă o cale de acces la rulare.                                                                                                                               |
| `provisioning.software`                       | Opțional, implicit `{}`                                   | Mapare cu politica software definită de nucleu.                                                                                                                                                                      |
| `provisioning.software.webview.artifact`      | Opțional, absent implicit                                 | Un ID definit de nucleu, din tabelul de mai jos. Profilul nu poate furniza URL-ul, versiunea sau amprenta semnatarului.                                                                                              |
| `provisioning.software.companion.max_version` | Obligatoriu când există `provisioning.software.companion` | Versiune publicată cu componente separate prin puncte, cu aceeași sintaxă și limită de 64 de caractere ca `requires.min_core_version`.                                                                               |
| `provisioning.display.density`                | Opțional, absent implicit                                 | Întreg de la 80 la 640 dpi sau strategia denumită `nspanel-variant`.                                                                                                                                                 |
| `provisioning.display.font_scale`             | Opțional, absent implicit                                 | Număr finit de la 0,5 la 1,5, inclusiv.                                                                                                                                                                              |
| `provisioning.packages`                       | Opțional, implicit `[]`                                   | Listă de la 0 la 128 de obiecte care descriu starea dorită a pachetelor.                                                                                                                                             |
| `provisioning.packages[].package`             | Obligatoriu pentru fiecare element                        | Nume unic de pachet Android care corespunde expresiei `[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z0-9_]+)+`.                                                                                                                     |
| `provisioning.packages[].desired_state`       | Opțional, implicit `disabled`                             | `disabled`. Descrie starea dorită și nu constituie acordul pentru executarea modificării.                                                                                                                            |
| `provisioning.packages[].importance`          | Opțional, implicit `optional`                             | `recommended` sau `optional`. Importanța influențează doar afișarea și nu implică niciodată aplicarea implicită.                                                                                                     |
| `provisioning.packages[].tags`                | Opțional, implicit `[]`                                   | Listă de cel mult opt etichete. Fiecare are de la 1 la 24 de caractere, începe cu o literă ASCII mică și apoi conține numai litere mici, cifre sau `-`.                                                              |
| `provisioning.packages[].note`                | Opțional, implicit șirul gol                              | Șir de cel mult 500 de caractere. Notele oferă explicații suplimentare și nu descriu proceduri.                                                                                                                      |
| `provisioning.recipes`                        | Opțional, implicit `[]`                                   | Listă de cel mult 32 de selecții de rețete definite de nucleu.                                                                                                                                                       |
| `provisioning.recipes[].id`                   | Obligatoriu pentru fiecare element                        | ID unic înregistrat. Schema 2 recunoaște `nspanel-pro.watchdog-e2big-repair` și `tpa10.vendor-stack-minimize`. Intrările pentru rețete nu pot conține argumente, comenzi, URL-uri sau definiții de fluxuri de lucru. |

ID-urile WebView de mai jos corespund următoarelor versiuni și date de compatibilitate definite de nucleu:

| ID artefact           | Versiune inclusă în nucleu                                                                                  |
| --------------------- | ----------------------------------------------------------------------------------------------------------- |
| `lineageos-138-arm`   | LineageOS System WebView `138.0.7204.63`, ABI-uri ARM `armeabi-v7a` și `arm64-v8a`, Android 8–9.            |
| `lineageos-150-arm`   | LineageOS System WebView `150.0.7871.63`, ABI ARM `armeabi-v7a`, Android 10 sau mai nou.                    |
| `lineageos-150-arm64` | LineageOS System WebView `150.0.7871.63`, ABI-uri ARM `armeabi-v7a` și `arm64-v8a`, Android 10 sau mai nou. |
| `lineageos-156-arm`   | LineageOS System WebView `156.0.8078.47`, ABI ARM `armeabi-v7a`, Android 10 sau mai nou.                    |

Câmpul de artefact WebView selectează o versiune ale cărei date de descărcare, sumă de control, pachet, versiune și semnatar sunt încorporate în nucleu la compilare. O actualizare a aplicației de panou pornită din Home Assistant poate instala și un WebView compatibil. Dacă actualizarea rămâne neterminată, folosește remedierea pentru actualizare ca să încerci din nou. Importul sau activarea unui profil nu pornește o actualizare. Vezi [Actualizarea WebView](/ro/hardware/guides/update-the-webview/).

<a id="conditional-driver-requirements"></a>

### Cerințe condiționale pentru drivere

Fiecare driver selectat prin câmpurile completate trebuie să apară în `requires.drivers`. Catalogul de drivere pus la dispoziție de aplicație precizează permisiunile cerute de fiecare driver. Mai multe mecanisme Android și servicii ale producătorului funcționează fără root.

| Condiție în profil                                                         | Driver necesar              |
| -------------------------------------------------------------------------- | --------------------------- |
| `platform.su_form: android` și `platform.app_can_su: true`                 | `access.android-su`         |
| `platform.su_form: toolbox` și `platform.app_can_su: true`                 | `access.toolbox-su`         |
| `hardware.led.mechanism: autodetect`                                       | `led.autodetect`            |
| `hardware.led.mechanism: rk3576-ioctl`                                     | `led.rk3576-ioctl`          |
| `hardware.led.mechanism: rk3576-ioctl-daemon`                              | `led.rk3576-ioctl-daemon`   |
| `hardware.led.mechanism: sysfs-daemon`                                     | `led.sysfs-daemon`          |
| `hardware.screen_off: brightness-zero`                                     | `screen.brightness-zero`    |
| `hardware.screen_off: su-blpower`                                          | `screen.su-blpower`         |
| `hardware.screen_off: daemon-blpower`                                      | `screen.daemon-blpower`     |
| `hardware.screen_off: keyevent`                                            | `screen.keyevent`           |
| `hardware.screen_off: screen-timeout`                                      | `screen.screen-timeout`     |
| `hardware.screen_off: device-admin`                                        | `screen.device-admin`       |
| `hardware.screen_off: vendor-rpc`                                          | `screen.vendor-rpc`         |
| `hardware.screen_off: accessibility-lock` (1.1)                            | `screen.accessibility-lock` |
| `hardware.zigbee_gateway_dir` este prezent                                 | `radio.siliconlabs-host`    |
| `hardware.relay_base` este prezent sau `relay_base_fallbacks` nu este gol  | `relay.sysfs`               |
| `hardware.button_led_gpio_base` este prezent                               | `relay.gpio-button-led`     |
| `hardware.has_button_backlight: true`                                      | `input.button-backlight`    |
| `sensors.proximity_technology` sau `sensors.light_technology` este prezent | `sensor.android`            |
| `sensors.proximity_gpio` este prezent                                      | `sensor.gpio-proximity`     |
| `sensors.cht8305: true`                                                    | `sensor.cht8305-daemon`     |
| `sensors.vi530x: true`                                                     | `sensor.vi530x-daemon`      |
| `input.evdev_buttons[].node` este prezent                                  | `input.evdev`               |
| `input.evdev_buttons[].device_name` este prezent                           | `input.android-keys`        |
| `provisioning.software.webview` este prezent                               | `update.webview`            |

<a id="syntax-and-storage-quotas"></a>

### Limite de sintaxă și stocare

| Domeniu                                         | Limită                                                                            |
| ----------------------------------------------- | --------------------------------------------------------------------------------- |
| O revizie YAML brută                            | 128 KiB de octeți UTF-8.                                                          |
| Număr de documente YAML                         | Exact unul. Intrarea goală nu este validă.                                        |
| Aliasuri YAML                                   | Zero.                                                                             |
| Imbricare                                       | Cel mult 20 de niveluri de colecții.                                              |
| Analiză sintactică                              | Cel mult 20.000 de evenimente ale analizorului.                                   |
| O mapare sau o listă                            | Cel mult 512 intrări, înainte de aplicarea limitelor mai stricte pe câmp.         |
| Un șir                                          | Cel mult 16.384 de caractere, înainte de aplicarea limitelor mai stricte pe câmp. |
| Catalogul importat pe panou                     | Cel mult 128 de revizii acceptate.                                                |
| Un ID de profil importat pe panou               | Cel mult 16 revizii acceptate.                                                    |
| Spațiu de stocare pentru YAML importat pe panou | Cel mult 4 MiB în total.                                                          |

<a id="requirements"></a>

## Cerințe

Un profil declară comportamentul minim al nucleului și driverele compilate de care are nevoie. Validarea respinge profilul dacă o cerință nu este disponibilă. O cerință indisponibilă indică faptul că această versiune ha-paneld nu cunoaște mecanismul cerut. Dacă o verificare efectuată pe dispozitiv eșuează, mecanismul există în nucleu, dar nu a putut fi accesat pe acest panou.

Declară doar cerințele de care profilul are nevoie. Un driver privilegiat nefolosit îngreunează rularea și examinarea profilului fără a adăuga vreo funcție.

<a id="match-rules"></a>

## Reguli de potrivire

Regulile de potrivire folosesc exclusiv valorile imuabile `match.any[].all[].field` expuse de ha-paneld. O listă `match.any` reprezintă un SAU logic, iar predicatele din lista `all` a unui grup reprezintă un ȘI logic. Predicatele acceptă `equals`, `not_equals` (1.1), `starts_with` și `contains` pentru valori așteptate cu litere mici. Expresiile regulate nu sunt acceptate.

Fiecare grup are o valoare `priority` de la 0 la 1000 pentru acea ramură. Dintre profilurile incluse care se potrivesc, este ales cel cu grupul de potrivire cu prioritatea cea mai mare. Valoarea `match.priority` la nivel de profil departajează o egalitate rămasă, iar în caz de egalitate completă se revine la Generic. Folosește priorități de grup mai mari pentru identitățile exacte ale produselor și mai mici pentru alternativele largi de compatibilitate. O regulă care identifică doar `px30`, `rk3326`, `rk3566`, `rk3576` sau un alt nume de referință refolosit în mod similar nu reprezintă o dovadă suficientă pentru comenzi specifice hardware-ului.

Potrivirea alege un profil candidat. Driverele verifică în continuare disponibilitatea direct pe panou. Atunci când rezultatul verificării contrazice declarația, se aplică rezultatul mai prudent.

<a id="named-model-strategies"></a>

## Strategii denumite pentru modele

Schema nu are un limbaj generic de expresii și nici o secțiune pentru modificări condiționale arbitrare. Strategiile denumite sunt limitate intenționat și definite de nucleu:

- `identity.model_label_strategy: nspanel-product-version` interpretează varianta NSPanel și eticheta firmware-ului.
- `provisioning.display.density: nspanel-variant` selectează densitatea documentată pentru 86P/120P.
- Valoarea implicită `display-name` și valorile întregi fixe evită aceste transformări.

`hardware.relay_base_fallbacks` conține date cu limite definite pentru redenumiri cunoscute și acceptate ale claselor releelor. Câmpul nu permite expresii sau căutări pe căi arbitrare.

Strategiile denumite în schemă sunt transformări compilate, cu limite definite. Nu execută scripturi din profil și nu pot efectua operații de intrare/ieșire sau apela drivere. Schema pusă la dispoziție de aplicație descrie strategiile acceptate și datele lor de intrare.

Creează profiluri separate dacă nicio strategie denumită nu acoperă diferența sau dacă produsele necesită alte drivere compilate, alte niveluri de acces, alte condiții de recuperare ori dovezi întreținute separat.

<a id="capabilities-and-compiled-drivers"></a>

## Funcții și drivere compilate

O declarație de funcție conține date despre hardware și, unde este nevoie, un ID de driver cu parametri tipizați. ID-urile driverelor identifică implementări compilate în ha-paneld. Driverul validează căile, intervalele, codurile de evenimente, numele pachetelor și celelalte intrări sensibile pentru securitate. Căile privilegiate sunt alese din listele permise din nucleu. Metadatele păstrate în `provisioning.software.webview.artifact` identifică un URL, o versiune, suma de control a artefactului și amprenta semnatarului, încorporate la compilare și auditate odată cu nucleul. Un profil nu poate redefini această rădăcină de încredere. O actualizare pornită de proprietar verifică furnizorul instalat și compatibilitatea sa înainte de a folosi artefactul. Profilul nu poate indica o altă descărcare sau o altă rădăcină de încredere.

Profilurile nu pot furniza:

- comenzi shell sau liste de argumente;
- nume de comenzi ale serviciului auxiliar;
- operații arbitrare de citire sau scriere în sistemul de fișiere;
- biblioteci native, numere ioctl sau date binare arbitrare;
- URL-uri de APK-uri, amprente de semnatar sau artefacte noi de actualizare;
- expresii executabile cu acces la rețea, la sistemul de fișiere, la procese, la reflecție sau la ceas;
- date de autentificare, tokenuri Home Assistant sau configurații MQTT.

O funcție declarată rămâne candidată până când driverul o confirmă. Interfața și diagnosticul trebuie să distingă stările **declarată**, **disponibilă**, **indisponibilă** și **acces lipsă**. Declarația YAML singură nu dovedește disponibilitatea.

<a id="compatibility-behaviour"></a>

## Comportamentul la incompatibilitate

În ha-paneld, o incompatibilitate împiedică folosirea profilului. Panoul poate porni în continuare:

- Schema `2` este singurul format de document acceptat. Reviziile stocate în schema 1 pot fi în continuare listate, exportate și șterse, dar nu pot fi activate. Dacă revizia selectată este incompatibilă, se revine la o ultimă revizie funcțională compatibilă în schema 2, la un profil inclus care se potrivește sau la profilul inclus `generic.yaml`.
- Un driver sau o transformare obligatorie necunoscută împiedică activarea.
- Reviziile locale instalate sunt validate din nou după actualizarea aplicației.
- Documentul YAML original și amprenta conținutului său rămân identificabile după validare și normalizare.
- Dacă activarea eșuează, se revine la ultima revizie funcțională.
- Dacă niciun profil specific panoului nu poate rula, ha-paneld pornește cu comportamentul prudent al profilului inclus `generic.yaml`. Dacă profilul de rezervă inclus lipsește sau este corupt, o configurație de urgență fără funcții declarate menține disponibilă interfața locală de administrare, fără a atribui funcții hardware panoului.

Amprentele conținutului și semnăturile publicate separat au roluri diferite. În tranzacția de activare nativă a panoului, amprenta reviziei identifică exact documentul YAML salvat și selectat. O semnătură externă poate ajuta la identificarea celui care a publicat profilul, însă încărcătorul profilului nu o interpretează ca dovadă de autoritate. Nici amprenta, nici semnătura nu acordă acces root sau permisiunea de a ocoli validarea ori confirmarea.

<a id="matching-precedence"></a>

## Ordinea de prioritate la potrivire

Ordinea de selecție împiedică activarea implicită a fișierelor comunității pe produse cunoscute:

1. O selecție explicită și validă a administratorului, fixată la o revizie exactă inclusă sau locală.
2. Potrivirea automată exactă cu un profil inclus.
3. Alternativele automate de compatibilitate din profilurile incluse.
4. Generic.

Regulile de potrivire din profilurile locale sau comunitare se evaluează numai pentru previzualizare și comparație. Ele nu intră în selecția automată, astfel că importarea sau salvarea unui fișier nu poate suprascrie detectarea pe baza profilurilor incluse. Activarea necesită întotdeauna o selecție explicită, fixată la o revizie.

<a id="compatibility-checklist-for-authors"></a>

## Listă de verificare a compatibilității pentru autori

Înainte de a distribui o revizie nouă, verifică următoarele:

- Schema `2` și fiecare câmp trec validarea pe cea mai veche versiune de nucleu declarată în fișier.
- Toate driverele obligatorii sunt disponibile în versiunea respectivă.
- Datele de test pentru amprente exacte acoperă fiecare model și familie de firmware declarate.
- Un caz de test aproape identic nu identifică alt produs care folosește același SoC.
- Unde se aplică, fiecare limită a unei strategii denumite a fost testată imediat sub prag, la prag și imediat deasupra lui.
- Fiecare grup de potrivire exactă are o prioritate de ramură mai mare decât alternativa sa largă de compatibilitate. Cazurile de suprapunere între profiluri sunt verificate cu date de test dedicate.
- Profilul funcționează cu componente hardware opționale indisponibile și cu permisiuni lipsă, fără să blocheze pornirea.
- Revizia activă anterior poate fi folosită în continuare pentru revenire.
