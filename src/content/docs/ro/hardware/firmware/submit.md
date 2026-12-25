---
title: Trimite o copie a firmware-ului
description: Copiază firmware-ul Android prin ADB fără să modifici nimic pe panou și încarcă-l în mod privat ca să ajuți la adăugarea suportului pentru un nou panou de perete.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Trimite-ne firmware-ul panoului tău cu Android dacă Panel Assistant nu este compatibil cu acesta. Fă același lucru dacă lipsesc senzorii, releele, butoanele, LED-urile sau comenzile de luminozitate.

Scriptul doar citește date de pe panou și nu modifică nimic pe acesta. Omite fișierele personale, parolele și conturile tale și elimină numerele de serie și adresele de rețea pe care le recunoaște. Unele numere și adrese pot trece neobservate, iar rapoartele scriptului pot menționa numele aplicației deschise pe panou.

Pentru siguranță, [verifică mai întâi fișierul](#check-the-file-before-you-upload).

Doar dezvoltatorul Panel Assistant poate deschide fișierul încărcat. Serviciul de stocare îl șterge după 60 de zile, dar dezvoltatorul poate păstra o copie privată.

<a id="1-get-a-submission-key"></a>

## 1. Obține o cheie de trimitere

Trimite-i dezvoltatorului Panel Assistant un mesaj privat pe [Discord](https://panel-assistant.io/go/discord) cu marca și modelul panoului. În mod implicit, cheia primită este valabilă **7 zile** și permite **5 încercări de încărcare**.

<a id="2-connect-your-panel-over-adb"></a>

## 2. Conectează panoul prin ADB

[Activează depanarea ADB](/ro/install/prepare-a-panel/), apoi [conectează panoul prin USB sau prin rețea](/ro/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

**Înainte să deschizi panoul sau să conectezi un cablu USB, oprește alimentarea de la siguranța electrică a panoului.** Nu conecta niciodată panoul simultan la rețeaua electrică și la portul USB al calculatorului. Pentru un Sonoff NSPanel Pro 120P, folosește conexiunea prin rețea, deoarece conexiunea USB poate șterge aplicațiile și setările panoului.

Pe macOS sau Linux, [instalează mai întâi `adb`](/ro/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

Pe Windows, rulează mai întâi aceste comenzi în PowerShell:

```powershell
winget install Git.Git
winget install Google.PlatformTools
```

Apoi deschide **Git Bash** din meniul Start și rulează acolo toate comenzile de mai jos, nu în PowerShell sau în Linia de comandă. Scriptul de la pasul 3 funcționează și în Subsistemul Windows pentru Linux (WSL).

Verifică dacă panoul apare în listă:

```bash
adb devices
```

<a id="3-run-the-script"></a>

## 3. Rulează scriptul

Înlocuiește `<KEY>` cu cheia ta. Scriptul salvează un fișier `.tar` în folderul din care îl rulezi, afișează calea completă a fișierului, apoi îl încarcă:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --upload-key "<KEY>"
```

Fișierul poate ocupa între 500 MiB și 2 GiB. Dacă ai o conexiune lentă, trimite un set mai mic de date, de aproximativ 100–250 MiB:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --lite --upload-key "<KEY>"
```

Dacă încărcarea eșuează, [încarcă din nou fișierul salvat](#upload-a-saved-file).

<a id="check-the-file-before-you-upload"></a>

## Verifică fișierul înainte de încărcare

Finalizează mai întâi pasul 2. Comanda de mai jos salvează un singur fișier `.tar` pe calculator și nu încarcă nimic:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --split-mb 0
```

Dezarhivează-l folosind numele fișierului tău:

```bash
mkdir inspect && tar -xf "./fw-example-panel-full.tar" -C inspect
ls -la inspect/*/probe/
```

Citește fișierele `.txt` din `probe`, care conțin informațiile citite de pe panou. Arhivele din `probe` și `fs` conțin descrierea componentelor hardware și fișierele de sistem ale panoului. Apoi [încarcă fișierul salvat](#upload-a-saved-file).

Dacă panoul are deja acces root, [scriptul](https://github.com/panel-assistant/android/blob/main/tools/dump-android-firmware.sh) copiază și partițiile de pornire.

<a id="upload-a-saved-file"></a>

## Încarcă un fișier salvat

Folosește numele fișierului tău și cheia ta:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --retry-upload "./fw-example-panel-full.tar" --upload-key "<KEY>"
```

Comanda repornește încărcarea fără să copieze din nou datele de pe panou. Poți folosi aceeași cheie, iar fiecare reluare a încărcării consumă una dintre încercările disponibile.
