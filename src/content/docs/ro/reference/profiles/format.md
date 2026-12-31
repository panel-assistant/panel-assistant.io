---
title: Formatul profilurilor și compatibilitatea
description: Prezentare generală a câmpurilor, valorilor și limitelor profilurilor de panou cu schema 2 și a regulilor de potrivire și compatibilitate aplicate de aplicația panoului.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Pornește de la [exemplul minimal pentru comunitate](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml) și editează câmpurile de mai jos. Apoi verifică fișierul pe panoul care îl va folosi:

- **Panel Assistant 1.1 cu aplicația de panou 1.1:** deschide **Toate panourile** → **Profiluri**. Alege panoul la **Verifică pe**, apoi selectează **Verifică**.
- **Aplicația de panou 1.0:** deschide pagina **Profil** a panoului și selectează **Validează YAML**.

Verifică fișierul cu versiunea aplicației care va activa profilul. Această pagină oferă o prezentare generală. Schema și catalogul de drivere ale versiunii respective definesc fiecare câmp și valorile permise. Pentru toți pașii, vezi [Profiluri de panou încărcate în timpul funcționării](/ro/reference/profiles/).

Dacă verificarea eșuează, mergi la calea câmpului și la linia indicate în mesajul de eroare. Vezi [Fișierul YAML nu se importă](/ro/reference/profiles/testing/#the-yaml-will-not-import).

<a id="writing-rules"></a>

## Reguli de scriere

- Numele câmpurilor folosesc litere mici și formatul `snake_case`. La valori se face diferența între literele mari și mici, cu excepția cazurilor în care descrierea câmpului prevede altfel.
- Câmpurile necunoscute aplicației de panou, cheile duplicate, aliasurile și cheile recursive sunt erori.
- Etichetele YAML nu pot crea obiecte. Expresiile regulate nu sunt acceptate.
- Câmpurile obligatorii nu pot avea valoarea null. Omite câmpurile opționale ale căror valori nu le cunoști.
- Șirurile, listele sau mapările goale, zero și `false` pot avea alt efect decât omiterea câmpului.

<a id="syntax-and-storage-quotas"></a>

### Limite de sintaxă și stocare

| Domeniu                                         | Limită                                                         |
| ----------------------------------------------- | -------------------------------------------------------------- |
| O revizie YAML brută                            | 128 KiB în codificarea UTF-8.                                  |
| Număr de documente YAML                         | Exact unul. Intrarea goală nu este validă.                     |
| Aliasuri YAML                                   | Zero.                                                          |
| Imbricare                                       | Cel mult 20 de niveluri de colecții.                           |
| Analiză sintactică                              | Cel mult 20.000 de evenimente ale analizorului.                |
| O mapare sau o listă                            | Cel mult 512 intrări. Unele câmpuri permit mai puține.         |
| Un șir                                          | Cel mult 16.384 de caractere. Unele câmpuri permit mai puține. |
| Profiluri importate pe un panou                 | Cel mult 128 de revizii.                                       |
| Un ID de profil importat pe un panou            | Cel mult 16 revizii.                                           |
| Spațiu de stocare pentru YAML importat pe panou | Cel mult 4 MiB în total.                                       |

Ultimele trei limite nu se aplică bibliotecii Home Assistant. Pentru a elibera spațiu pe un panou, vezi [Catalogul local de profiluri este plin](/ro/reference/profiles/testing/#the-local-profile-catalogue-is-full).

<a id="identity-and-versions"></a>

## Identitate și versiuni

Alege un `id` care nu se va schimba. Dacă numele modelului ar putea coincide cu altul, adaugă un prefix, de exemplu `org.example.wallpanel-x1`.

Mărește `version` când modifici profilul. Păstrează `schema` la `2`. Dacă distribui profilul, folosește versionarea semantică:

- corecție pentru modificări care nu schimbă potrivirea sau comportamentul;
- versiune minoră pentru funcții suplimentare, o variantă nouă de firmware compatibilă sau o recomandare mai sigură;
- versiune majoră pentru schimbarea identității folosite la potrivire, a driverelor, a privilegiilor necesare sau pentru orice altă modificare care necesită migrare.

<a id="fields"></a>

## Câmpuri

Cheile marcate „Obligatoriu” trebuie să fie prezente, iar pentru un câmp `[]`, în fiecare element. „Opțional” fără alte precizări înseamnă că nu există o valoare implicită. Pentru majoritatea câmpurilor opționale, null are același efect ca omiterea cheii.

„Text simplu” înseamnă un șir cu cel puțin un caracter care nu este spațiu alb și fără caractere de control C0 sau DEL.

Următoarele câmpuri opționale nu pot avea valoarea null:

- `metadata.maturity`;
- `field` și `op` dintr-un predicat;
- `desired_state` și `importance` ale unui pachet.

Numerele întregi trebuie să încapă într-un întreg cu semn pe 32 de biți. Celelalte numere trebuie să fie finite și reprezentabile în virgulă mobilă pe 32 de biți dacă acesta este tipul folosit de câmp.

<a id="root-fields"></a>

### Câmpuri de la rădăcină

| Câmp           | Prezență                | Tip și validare                                                                                                                                                                                                                                                         |
| -------------- | ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `schema`       | Obligatoriu             | Întreg, exact `2`.                                                                                                                                                                                                                                                      |
| `id`           | Obligatoriu             | Șir de 1–128 de caractere, cu litere mici ASCII sau cifre. `.` și `-` sunt permise doar în interior. `..` este interzis.                                                                                                                                                |
| `version`      | Obligatoriu             | Exact trei componente separate prin puncte, fiecare fiind `0` sau 1–9 cifre fără zero inițial. Identificatorii opționali ai versiunii preliminare sunt separați prin puncte și conțin litere ASCII, cifre și `-`. Nu este permis un sufix cu metadate despre compilare. |
| `display_name` | Obligatoriu             | Șir de 1–100 de caractere, cu cel puțin un caracter care nu este spațiu alb.                                                                                                                                                                                            |
| `soc_class`    | Obligatoriu             | Etichetă generală a familiei de cipuri. Șir de 1–100 de caractere, cu cel puțin un caracter care nu este spațiu alb.                                                                                                                                                    |
| `soc`          | Opțional                | Mapare.                                                                                                                                                                                                                                                                 |
| `metadata`     | Obligatoriu             | Mapare.                                                                                                                                                                                                                                                                 |
| `requires`     | Obligatoriu             | Mapare.                                                                                                                                                                                                                                                                 |
| `match`        | Obligatoriu             | Mapare.                                                                                                                                                                                                                                                                 |
| `platform`     | Obligatoriu             | Mapare.                                                                                                                                                                                                                                                                 |
| `hardware`     | Obligatoriu             | Mapare.                                                                                                                                                                                                                                                                 |
| `sensors`      | Opțional, implicit `{}` | Mapare.                                                                                                                                                                                                                                                                 |
| `identity`     | Opțional, implicit `{}` | Mapare.                                                                                                                                                                                                                                                                 |
| `input`        | Opțional, implicit `{}` | Mapare.                                                                                                                                                                                                                                                                 |
| `cpu`          | Opțional, implicit `{}` | Mapare.                                                                                                                                                                                                                                                                 |
| `display`      | Opțional, implicit `{}` | Mapare.                                                                                                                                                                                                                                                                 |
| `provisioning` | Obligatoriu             | Mapare.                                                                                                                                                                                                                                                                 |

<a id="metadata-and-requires"></a>

### `metadata` și `requires`

| Câmp                        | Prezență                   | Tip și validare                                                                                                                                                                                                                                                                                                                                                     |
| --------------------------- | -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `metadata.author`           | Obligatoriu                | Șir de 1–100 de caractere, cu cel puțin un caracter care nu este spațiu alb.                                                                                                                                                                                                                                                                                        |
| `metadata.source`           | Opțional                   | Adresă URL HTTPS absolută de cel mult 500 de caractere, cu gazdă nevidă și fără componentă cu informații de utilizator.                                                                                                                                                                                                                                             |
| `metadata.links`            | Opțional, implicit `[]`    | Listă de cel mult opt linkuri, doar pentru afișare. Adresele URL și etichetele trebuie să fie unice. Niciun link nu poate repeta `metadata.source`.                                                                                                                                                                                                                 |
| `metadata.links[].label`    | Obligatoriu                | Șir de 1–48 de caractere, cu cel puțin un caracter care nu este spațiu alb și fără caractere de control sau de formatare Unicode.                                                                                                                                                                                                                                   |
| `metadata.links[].url`      | Obligatoriu                | Aceleași reguli ca pentru `metadata.source`.                                                                                                                                                                                                                                                                                                                        |
| `metadata.license`          | Obligatoriu                | Unul sau mai mulți identificatori în stil SPDX, de 1–64 de caractere, care corespund expresiei `[A-Za-z0-9][A-Za-z0-9.+-]*`, separați numai prin `AND` sau `OR`. Parantezele, `WITH` și textul liber nu sunt acceptate.                                                                                                                                             |
| `metadata.maturity`         | Opțional, implicit `draft` | `draft`, `experimental` sau `verified`.                                                                                                                                                                                                                                                                                                                             |
| `metadata.tested_firmware`  | Opțional, implicit `[]`    | Listă de cel mult 32 de șiruri, fiecare de cel mult 120 de caractere și cu cel puțin un caracter care nu este spațiu alb.                                                                                                                                                                                                                                           |
| `metadata.limitations`      | Opțional, implicit `[]`    | Listă de cel mult 32 de șiruri, fiecare de cel mult 500 de caractere și cu cel puțin un caracter care nu este spațiu alb.                                                                                                                                                                                                                                           |
| `requires.min_core_version` | Opțional                   | Versiune de lansare de cel mult 64 de caractere, cu 1–4 componente numerice de 1–6 cifre fiecare, separate prin puncte. Sufixul opțional de versiune preliminară are componente separate prin puncte, cu caractere alfanumerice ASCII sau `-`. Aplicația de panou trebuie să aibă o versiune egală sau mai nouă, ținând cont și de ordinea versiunilor preliminare. |
| `requires.drivers`          | Obligatoriu                | Listă cu ID-urile driverelor de bază. ID-urile necunoscute sunt erori. Un driver nefolosit produce un avertisment. Vezi [tabelul driverelor](#conditional-driver-requirements).                                                                                                                                                                                     |

Metadatele nu pot influența potrivirea, driverele, accesul sau comportamentul.

### `soc`

Adaugă numai date susținute de o sursă publică sau de dovezi hardware.

| Câmp                           | Prezență                      | Tip și validare                                                                                                                    |
| ------------------------------ | ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `soc.model`                    | Obligatoriu când există `soc` | Text simplu, 1–100 de caractere.                                                                                                   |
| `soc.introduced_year`          | Opțional                      | Întreg între 1970 și 2100. Indică anul lansării SoC-ului, nu al panoului.                                                          |
| `soc.cpu_cores`                | Opțional, implicit `[]`       | Cel mult opt grupuri de arhitectură și 256 de nuclee în total. O listă goală înseamnă că structura procesorului nu este cunoscută. |
| `soc.cpu_cores[].architecture` | Obligatoriu                   | Text simplu, 1–64 de caractere. Valoarea trebuie să fie unică, fără a diferenția literele mari și mici.                            |
| `soc.cpu_cores[].count`        | Obligatoriu                   | Întreg între 1 și 128.                                                                                                             |

### `match`

Un profil se potrivește dacă se potrivește cel puțin un grup din `match.any`. Toate predicatele (teste ale câte unui câmp) din lista `all` a unui grup trebuie să fie îndeplinite. Pentru un predicat este suficientă oricare dintre valorile din `values`.

Scrie valorile cu litere mici, deoarece aplicația de panou transformă mai întâi în litere mici datele de compilare ale panoului.

Pe un panou cu versiunea 1.0 care folosește Generic, [Generează o schiță pentru dispozitiv](/ro/reference/profiles/#starting-from-generic) înregistrează valorile proprii ale panoului. În Panel Assistant 1.1, deschide **Toate panourile** → **Profiluri** și alege panoul la **Instrumente pentru panou**. Aici apar versiunea produsului, modelul și dispozitivul.

| Câmp                       | Prezență                    | Tip și validare                                                                                                                                                                                                                                                                                                                        |
| -------------------------- | --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `match.priority`           | Obligatoriu                 | Întreg între 0 și 1000. Departajează profilurile dacă grupurile care se potrivesc au aceeași prioritate.                                                                                                                                                                                                                               |
| `match.fallback`           | Obligatoriu                 | Valoare booleană. `true` este valid numai pentru profilul inclus `generic`.                                                                                                                                                                                                                                                            |
| `match.any`                | Obligatoriu                 | Listă de cel mult 64 de obiecte de grup. Numai profilul Generic inclus poate folosi o listă goală.                                                                                                                                                                                                                                     |
| `match.any[].priority`     | Obligatoriu                 | Întreg între 0 și 1000. Se compară înaintea priorității profilului.                                                                                                                                                                                                                                                                    |
| `match.any[].all`          | Obligatoriu                 | Listă cu 1–8 obiecte de tip predicat.                                                                                                                                                                                                                                                                                                  |
| `match.any[].all[].field`  | Opțional, implicit `model`  | `model`, `device`, `product_version` sau `build_display`. Aplicația de panou 1.0.10 și versiunile ulterioare acceptă și `smatek_show_navigationbar`. Aplicația de panou 1.1 acceptă și `lineage_device`, `system_device`, `oem_product_brand`, `px30_evb_variant`, `oem_product_name`, `build_type`, `hardware`, `board` și `product`. |
| `match.any[].all[].op`     | Opțional, implicit `equals` | `equals`, `starts_with` sau `contains`. Aplicația de panou 1.1 acceptă și `not_equals`. În 1.1, un grup are nevoie de cel puțin un predicat care nu folosește `not_equals`.                                                                                                                                                            |
| `match.any[].all[].values` | Obligatoriu                 | Listă cu 1–32 de valori în text simplu, cu litere mici, fiecare de cel mult 100 de caractere.                                                                                                                                                                                                                                          |

Acordă grupului care identifică exact produsul o prioritate mai mare decât alternativei generale de rezervă. Un nume comun mai multor produse, precum `px30`, `rk3326`, `rk3566` sau `rk3576`, nu este suficient pentru a justifica folosirea comenzilor specifice hardware-ului.

<a id="platform-and-hardware"></a>

### `platform` și `hardware`

Multe dintre opțiunile de aici, inclusiv stingerea ecranului și releele, necesită și o intrare în `requires.drivers`. Vezi [tabelul driverelor](#conditional-driver-requirements).

| Câmp                                     | Prezență                      | Tip și validare                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ---------------------------------------- | ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `platform.su_form`                       | Obligatoriu                   | `none`, `android` sau `toolbox`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `platform.app_can_su`                    | Obligatoriu                   | Valoare booleană. Trebuie să fie `false` când `su_form` este `none`. Poate fi `false` și cu `android` sau `toolbox`.                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `platform.has_recents`                   | Opțional, implicit `true`     | Valoare booleană.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `platform.has_native_navbar`             | Opțional                      | Valoare booleană care înlocuiește rezultatul verificării făcute de aplicația de panou. Omite câmpul pentru a păstra verificarea.                                                                                                                                                                                                                                                                                                                                                                                                            |
| `platform.launcher.vendor_home_packages` | Opțional, implicit gol        | Listă de cel mult 8 nume de pachete Android, fără duplicate. Enumeră aplicațiile producătorului care servesc drept ecran principal, dar nu sunt sertare de aplicații. Butonul Lansator din bara de navigare le omite și, dacă nu există altă opțiune eligibilă, deschide lansatorul panoului.                                                                                                                                                                                                                                               |
| `hardware.led`                           | Obligatoriu                   | Mapare.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `hardware.led.mechanism`                 | Obligatoriu                   | `none`, `autodetect`, `rk3576-ioctl`, `rk3576-ioctl-daemon` sau `sysfs-daemon`. Începând cu versiunea 1.1.0-rc2, este disponibil și `sysfs`, cu căile LED-urilor în `hardware.led.sysfs`. Mecanismele disponibile doar prin serviciul auxiliar sunt respinse când `platform.app_can_su` este `true`.                                                                                                                                                                                                                                        |
| `hardware.led.transfer`                  | Opțional, implicit `identity` | Curbă de transfer, de exemplu `identity`, `rk3576-four-bit`, `perceptual`, `gamma` sau puncte măsurate `points`. Schema furnizată enumeră parametrii.                                                                                                                                                                                                                                                                                                                                                                                       |
| `hardware.screen_off`                    | Obligatoriu                   | Driver de stingere a ecranului, de exemplu `brightness-zero`, `su-blpower`, `daemon-blpower`, `keyevent`, `screen-timeout`, `device-admin`, `vendor-rpc` sau `accessibility-lock` (1.0.9 și versiunile ulterioare). `vendor-rpc` necesită și `platform.launcher.vendor_service`, o mapare care conține `activity` pentru aplicația producătorului (de exemplu `com.example.app/.MainActivity`) și portul TCP local `port`. Cerințele de acces și de trezire diferă în funcție de driver. Consultă schema furnizată și testează pe hardware. |
| `hardware.has_button_backlight`          | Opțional, implicit `false`    | Valoare booleană. `true` activează iluminarea butoanelor prin serviciul auxiliar.                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `hardware.local_wake`                    | Opțional                      | Valori unice dintre `touch`, `proximity` (un gest cu mâna, după calibrare) și `button` (buton fizic). Indică ce poate trezi panoul când ecranul este complet stins. Omite câmpul dacă nu știi. O listă goală sau null înseamnă că doar Home Assistant poate trezi panoul.                                                                                                                                                                                                                                                                   |
| `hardware.zigbee_gateway_dir`            | Opțional                      | Doar `/vendor/bin/siliconlabs_host`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `hardware.relay_base`                    | Opțional                      | Una dintre căile `/sys/class/relay`, `/sys/class/st_relay` sau `/sys/class/strelay`. Aplicația de panou 1.0.7 și versiunile ulterioare acceptă și `/sys/devices/platform/leds`.                                                                                                                                                                                                                                                                                                                                                             |
| `hardware.relay_base_fallbacks`          | Opțional, implicit `[]`       | Listă de cel mult trei căi unice din același set, fără a repeta `relay_base`.                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `hardware.relay_polarity`                | Opțional, implicit `normal`   | Aplicația de panou 1.1 și versiunile ulterioare. `normal` (1 înseamnă pornit) sau `inverted` (0 înseamnă pornit). O valoare greșită inversează funcționarea tuturor releelor.                                                                                                                                                                                                                                                                                                                                                               |
| `hardware.button_led_gpio_base`          | Opțional                      | Întreg între 0 și 4092, reprezentând primul GPIO dintr-un bloc de patru.                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `hardware.camera`                        | Opțional                      | Valoare booleană. Omite câmpul pentru a folosi camerele enumerate de Android. `true` propune o cameră chiar dacă Android nu enumeră niciuna, iar `false` o ascunde. Captura necesită întotdeauna un indicator pe ecran. Cu ecranul stins, este necesar și un LED aprins, altfel captura se oprește.                                                                                                                                                                                                                                         |
| `hardware.microphone`                    | Opțional                      | `true` declară un microfon verificat, iar `false` îl ascunde. Omite câmpul pentru a folosi microfonul enumerat de Android, după verificarea capturii.                                                                                                                                                                                                                                                                                                                                                                                       |
| `hardware.camera_lens_offset_px`         | Opțional                      | Întreg. Distanța în pixeli de la marginea superioară a zonei active a ecranului până la centrul obiectivului, măsurată în sus. Valoarea poziționează indicatorul de utilizare a camerei. Omite câmpul dacă nu ai măsurat distanța, iar indicatorul va folosi valoarea implicită.                                                                                                                                                                                                                                                            |
| `hardware.touch_click_gain`              | Opțional, implicit `0.2`      | Număr între 0,05 și 1,0, inclusiv. Reglează volumul sunetului de confirmare la atingere.                                                                                                                                                                                                                                                                                                                                                                                                                                                    |

<a id="sensors-and-identity"></a>

### `sensors` și `identity`

| Câmp                            | Prezență                          | Tip și validare                                                                                                        |
| ------------------------------- | --------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `sensors.proximity_technology`  | Opțional                          | Text simplu, 1–100 de caractere. Declară un senzor de proximitate Android.                                             |
| `sensors.proximity_gpio`        | Opțional                          | Întreg între 0 și 4095. Necesită acces root.                                                                           |
| `sensors.light_technology`      | Opțional                          | Text simplu, 1–100 de caractere. Declară un senzor de lumină Android.                                                  |
| `sensors.vi530x`                | Opțional, implicit `false`        | Valoare booleană. Senzor VI530x de măsurare a distanței prin timpul de zbor. Necesită serviciul auxiliar autentificat. |
| `sensors.cht8305`               | Opțional, implicit `false`        | Valoare booleană. Senzor pentru climatul camerei, compatibil cu CHT8305. Necesită serviciul auxiliar autentificat.     |
| `sensors.room_temp_offset_c`    | Opțional, implicit `0.0`          | Număr finit de la −30 la 30 °C, inclusiv.                                                                              |
| `identity.manufacturer`         | Opțional                          | Text simplu, 1–100 de caractere. Valoarea este detectată dacă omiți câmpul.                                            |
| `identity.model`                | Opțional                          | Text simplu, 1–100 de caractere. Valoarea este detectată dacă omiți câmpul.                                            |
| `identity.model_label_strategy` | Opțional, implicit `display-name` | `display-name` sau `nspanel-product-version`.                                                                          |

`nspanel-product-version` citește varianta NSPanel și eticheta firmware-ului din versiunea produsului indicată de panou.

`sensors.proximity_calibration` poate furniza valori implicite de calibrare obținute prin măsurători pentru sursele active eligibile.

Patru chei retrase sunt încă acceptate, dar ignorate: `proximity_near_below`, `proximity_near_raw`, `proximity_far_raw` și `proximity_graded_strategy`.

<a id="input-cpu-and-display"></a>

### `input`, `cpu` și `display`

| Câmp                                | Prezență                                     | Tip și validare                                                                                                                                                                                                                      |
| ----------------------------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `input.evdev_buttons`               | Opțional, implicit `[]`                      | Listă cu până la 32 de obiecte de mapare evdev. Perechile duplicate `(sw, code)` sunt respinse chiar dacă nodurile diferă. Mapările cu valori `device_name` diferite pot folosi aceeași pereche.                                     |
| `input.evdev_buttons[].node`        | Obligatoriu dacă `device_name` nu este setat | Șir de forma `/dev/input/eventN`, unde `N` cuprinde de la 1 la 3 cifre.                                                                                                                                                              |
| `input.evdev_buttons[].device_name` | Obligatoriu dacă `node` nu este setat        | Numele exact al dispozitivului de intrare Android, de cel mult 128 de caractere. Tastele sunt primite prin `AccessibilityService` din Android, fără serviciul auxiliar. Nu poate fi combinat cu `node`, `grab: true` sau `sw: true`. |
| `input.evdev_buttons[].code`        | Obligatoriu                                  | Cod Linux de intrare sau de comutator, exprimat ca număr întreg între 1 și 767.                                                                                                                                                      |
| `input.evdev_buttons[].grab`        | Obligatoriu                                  | Valoare booleană. Valoarea true solicită acces exclusiv prin `EVIOCGRAB`.                                                                                                                                                            |
| `input.evdev_buttons[].event_type`  | Obligatoriu                                  | Șir de cel mult 64 de caractere care corespunde expresiei `KEYCODE_[A-Z0-9_]+`.                                                                                                                                                      |
| `input.evdev_buttons[].sw`          | Opțional, implicit `false`                   | Valoare booleană. Valoarea false selectează `EV_KEY`, iar true selectează `EV_SW`.                                                                                                                                                   |
| `input.evdev_buttons[].release`     | Opțional, implicit `false`                   | Valoare booleană. Dacă valoarea este true, se raportează și eliberarea tastei, folosind `event_type` urmat de `_RELEASED`.                                                                                                           |
| `cpu.governors`                     | Opțional                                     | Mapare care permite doar cheile `Performance`, `Efficiency` și `Auto`. Fiecare valoare este numele unui regulator CPU, de la 1 la 32 de caractere, corespunzător expresiei `[a-z][a-z0-9_-]*`.                                       |
| `display.physical_ppi`              | Opțional                                     | Întreg de la 50 la 1000.                                                                                                                                                                                                             |

### `provisioning`

| Câmp                                          | Prezență                                                  | Tip și validare                                                                                                                                                                               |
| --------------------------------------------- | --------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `provisioning.access.shizuku`                 | Retras                                                    | Acceptat și ignorat.                                                                                                                                                                          |
| `provisioning.software`                       | Opțional, implicit `{}`                                   | Mapare.                                                                                                                                                                                       |
| `provisioning.software.webview.artifact`      | Obligatoriu când există `provisioning.software.webview`   | Un ID din tabelul de mai jos.                                                                                                                                                                 |
| `provisioning.software.companion.max_version` | Obligatoriu când există `provisioning.software.companion` | Aceeași sintaxă și lungime ca pentru `requires.min_core_version`.                                                                                                                             |
| `provisioning.display.density`                | Opțional                                                  | Întreg de la 80 la 640 dpi sau `nspanel-variant`.                                                                                                                                             |
| `provisioning.display.font_scale`             | Opțional                                                  | Număr finit de la 0,5 la 1,5, inclusiv.                                                                                                                                                       |
| `provisioning.packages`                       | Opțional, implicit `[]`                                   | Listă de cel mult 128 de obiecte care descriu pachete.                                                                                                                                        |
| `provisioning.packages[].package`             | Obligatoriu                                               | Nume unic de pachet Android care corespunde expresiei `[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z0-9_]+)+`.                                                                                              |
| `provisioning.packages[].desired_state`       | Opțional, implicit `disabled`                             | `disabled`. Descrie starea dorită și nu constituie acordul pentru aplicarea ei.                                                                                                               |
| `provisioning.packages[].importance`          | Opțional, implicit `optional`                             | `recommended` sau `optional`. Importanța influențează doar afișarea și nu implică niciodată aplicarea implicită.                                                                              |
| `provisioning.packages[].tags`                | Opțional, implicit `[]`                                   | Listă de cel mult opt etichete. Fiecare are de la 1 la 24 de caractere, începe cu o literă și conține numai litere mici ASCII, cifre sau `-`.                                                 |
| `provisioning.packages[].note`                | Opțional, implicit șirul gol                              | Șir de cel mult 500 de caractere.                                                                                                                                                             |
| `provisioning.recipes`                        | Opțional, implicit `[]`                                   | Listă de cel mult 32 de rețete.                                                                                                                                                               |
| `provisioning.recipes[].id`                   | Obligatoriu                                               | ID unic înregistrat. Schema 2 recunoaște `nspanel-pro.watchdog-e2big-repair` și `tpa10.vendor-stack-minimize`. Nu sunt permise argumente, comenzi, URL-uri sau definiții de fluxuri de lucru. |

`nspanel-variant` selectează densitatea documentată pentru 86P sau 120P în funcție de versiunea produsului indicată de panou.

`provisioning.software.webview.artifact` acceptă următoarele ID-uri:

| ID artefact           | Versiune                                                                                                    |
| --------------------- | ----------------------------------------------------------------------------------------------------------- |
| `lineageos-138-arm`   | LineageOS System WebView `138.0.7204.63`, ABI-uri ARM `armeabi-v7a` și `arm64-v8a`, Android 8–9.            |
| `lineageos-150-arm`   | LineageOS System WebView `150.0.7871.63`, ABI ARM `armeabi-v7a`, Android 10 sau mai nou.                    |
| `lineageos-150-arm64` | LineageOS System WebView `150.0.7871.63`, ABI-uri ARM `armeabi-v7a` și `arm64-v8a`, Android 10 sau mai nou. |
| `lineageos-156-arm`   | LineageOS System WebView `156.0.8078.47`, ABI ARM `armeabi-v7a`, Android 10 sau mai nou.                    |

Importul sau activarea unui profil nu pornește o actualizare. Vezi [Actualizarea WebView](/ro/hardware/guides/update-the-webview/).

<a id="conditional-driver-requirements"></a>

### Cerințe condiționale pentru drivere

Driverele sunt integrate în aplicația de panou. Enumeră în `requires.drivers` fiecare driver selectat prin câmpurile completate. Mai multe drivere funcționează fără acces root.

| Condiție în profil                                                         | Driver necesar              |
| -------------------------------------------------------------------------- | --------------------------- |
| `platform.su_form: android` și `platform.app_can_su: true`                 | `access.android-su`         |
| `platform.su_form: toolbox` și `platform.app_can_su: true`                 | `access.toolbox-su`         |
| `hardware.led.mechanism: autodetect`                                       | `led.autodetect`            |
| `hardware.led.mechanism: rk3576-ioctl`                                     | `led.rk3576-ioctl`          |
| `hardware.led.mechanism: rk3576-ioctl-daemon`                              | `led.rk3576-ioctl-daemon`   |
| `hardware.led.mechanism: sysfs-daemon`                                     | `led.sysfs-daemon`          |
| `hardware.led.mechanism: sysfs` (1.1.0-rc2 și versiunile ulterioare)       | `led.sysfs`                 |
| `hardware.screen_off: brightness-zero`                                     | `screen.brightness-zero`    |
| `hardware.screen_off: su-blpower`                                          | `screen.su-blpower`         |
| `hardware.screen_off: daemon-blpower`                                      | `screen.daemon-blpower`     |
| `hardware.screen_off: keyevent`                                            | `screen.keyevent`           |
| `hardware.screen_off: screen-timeout`                                      | `screen.screen-timeout`     |
| `hardware.screen_off: device-admin`                                        | `screen.device-admin`       |
| `hardware.screen_off: vendor-rpc`                                          | `screen.vendor-rpc`         |
| `hardware.screen_off: accessibility-lock` (1.0.9 și versiunile ulterioare) | `screen.accessibility-lock` |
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

<a id="capabilities-and-compiled-drivers"></a>

## Funcții și drivere compilate

Un profil nu poate furniza:

- comenzi shell sau liste de argumente;
- nume de comenzi ale serviciului auxiliar;
- operații arbitrare de citire sau scriere în sistemul de fișiere;
- biblioteci native, numere ioctl sau date binare în octeți;
- URL-uri de APK-uri, amprente de semnatar sau artefacte noi de actualizare;
- expresii executabile cu acces la rețea, la sistemul de fișiere, la procese, la reflecție sau la ceas;
- date de autentificare, tokenuri Home Assistant sau configurații MQTT.

Declararea unei funcții nu dovedește că aceasta funcționează.

<a id="match-rules"></a>

## Reguli de potrivire

Panoul alege prima opțiune aplicabilă din lista următoare:

1. un profil valid ales de tine, fixat la o revizie exactă;
2. un profil inclus (integrat în aplicație) care se potrivește exact cu produsul;
3. un profil de rezervă inclus pentru compatibilitate;
4. Generic.

Dintre profilurile incluse care se potrivesc, este ales cel al cărui grup potrivit are prioritatea cea mai mare. `match.priority` departajează profilurile rămase la egalitate. În caz de egalitate completă, se folosește Generic.

Panoul nu alege niciodată automat un profil importat, indiferent de prioritatea acestuia. Trebuie să îl alegi tu, iar regulile lui trebuie să se potrivească panoului.

În aplicația de panou 1.0, salvează profilul, apoi selectează **Activează** pe pagina **Profil**. Cineva trebuie să fie lângă panou. Vezi [Aplicația de panou 1.0](/ro/reference/profiles/#panel-app-10).

În Panel Assistant 1.1, deschide **Toate panourile** → **Profiluri** pentru a alege un profil pentru un panou sau un tip de panou. Când salvezi acolo o modificare a unui profil partajat, panourile care îl folosesc se actualizează automat.

<a id="compatibility-behaviour"></a>

## Comportamentul la incompatibilitate

Un profil incompatibil nu împiedică pornirea aplicației de panou.

- Reviziile cu schema 1 pot fi listate, exportate și șterse, dar nu pot fi activate.
- Dacă aplicația nu recunoaște un driver obligatoriu sau o transformare obligatorie, activarea este blocată.
- Panoul verifică din nou reviziile locale după actualizarea aplicației.
- Dacă revizia selectată este incompatibilă, panoul revine la ultima revizie cunoscută ca funcțională, la un profil inclus care se potrivește sau la Generic.
- Dacă activarea eșuează, se revine la ultima revizie cunoscută ca funcțională.
- Dacă niciun profil specific panoului nu poate rula, panoul folosește profilul inclus `generic.yaml`.
- Dacă acel fișier lipsește sau este corupt, paginile locale de administrare rămân disponibile fără nicio funcție hardware.

<a id="compatibility-checklist-for-authors"></a>

## Listă de verificare a compatibilității pentru autori

Înainte de a distribui o revizie nouă, verifică următoarele:

- Fiecare câmp și fiecare driver obligatoriu funcționează pe cea mai veche versiune a aplicației de panou declarată ca fiind compatibilă în fișier.
- Există un test de potrivire exactă pentru fiecare model și familie de firmware declarate.
- Fișierul nu se potrivește cu un alt produs care folosește același SoC.
- Fiecare strategie denumită, precum `nspanel-variant`, este testată imediat sub pragul de tranziție, la prag și imediat deasupra lui.
- Fiecare grup de potrivire exactă are o prioritate mai mare decât alternativa sa generală de rezervă, iar suprapunerile cu alte profiluri sunt testate.
- Lipsa componentelor hardware opționale sau a accesului opțional nu blochează pornirea.
- Poți reveni în continuare la revizia anterioară.
