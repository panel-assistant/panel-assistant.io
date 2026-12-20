---
title: Cum citești un raport pentru asistență
description: Află ce arată raportul despre o instalare sau o actualizare Panel Assistant eșuată și cum îl trimiți când ceri ajutor.
---

Când eșuează o instalare prin rețea sau o actualizare a aplicației de pe panou, deschide elementul corespunzător din **Configurare → Sistem → Remedieri** (<span lang="en">**Settings → System → Repairs**</span>, în Home Assistant 2026.8.3 **Reparații**) în Home Assistant și alege **Raport pentru asistență** (<span lang="en">**Support report**</span>). Raportul este un bloc de text pe care îl poți copia, cu numele și valorile exacte ale câmpurilor. Începe cu `panel_assistant.version` și `panel_assistant.build`, urmate de `home_assistant.version` și de ID-ul remedierii din `repair.issue_id`. Evenimentele salvate apar sub `events[N]`, unde `N` începe de la 0. În Panel Assistant 1.0.7, integrarea și aplicația de pe panou afișează denumirile în engleză, indicate între paranteze. Denumirile în română apar în versiunea preliminară 1.1 când este selectată limba română.

Începând cu Panel Assistant 1.0.7, raportul apare într-o casetă de text. Dă clic în casetă, alege Selectează tot, apoi Copiază. Textul copiat arată ultimul eveniment în detaliu și le rezumă pe cele anterioare, indicând ora, tipul și motivul atunci când aceste date sunt disponibile. Un rezumat poate include și versiunea țintă, precum și ultima linie a excepției dacă aceasta diferă de cea a celui mai recent eveniment. Valorile comune pot apărea o singură dată sub `events[*]`, iar `events.count` indică numărul de evenimente. Dacă textul rămâne prea lung pentru a încăpea într-o singură sesizare pe GitHub, pot fi eliminate cele mai vechi linii din jurnalul panoului asociate cu ultimul eveniment. Dacă e nevoie, poate fi scurtat și începutul traseului excepției. O linie `note:` arată cât text a fost eliminat.

<a id="send-it-to-the-developer"></a>

## Trimite raportul dezvoltatorului

Aceeași remediere oferă și opțiunea **Trimite dezvoltatorului**. Aceasta trimite raportul complet, cu toate evenimentele și toate câmpurile lor, către dezvoltatorul Panel Assistant, printr-un canal privat pe care doar el îl poate citi. Apoi afișează un cod de referință, de exemplu `PA-482913`. Când deschizi o [sesizare nouă](https://panel-assistant.io/go/report-issue) sau scrii pe Discord, indică doar codul de referință și descrie ce făceai și ce s-a întâmplat pe panou. Trimiterea este opțională, iar codul devine util abia când îl comunici dezvoltatorului.

Începând cu Panel Assistant 1.0.7, unele remedieri pentru alte erori decât cele de instalare și actualizare oferă și opțiunea **Trimite dezvoltatorului** (<span lang="en">**Send to the developer**</span>). Dacă remedierea nu are această opțiune sau dacă nicio remediere nu descrie problema, deschide Panel Assistant din **Configurare → Dispozitive și servicii** în Home Assistant. În dreptul panoului, alege **Configurare**, apoi **Trimite un raport despre acest panou** (<span lang="en">**Send a report about this panel**</span>). Când confirmi trimiterea, Panel Assistant include datele de diagnosticare ale panoului și mesajele recente din jurnal dacă le poate colecta.

În Panel Assistant 1.0.7 poți trimite un astfel de raport și de pe pagina de stare a panoului. Apasă pe **Vizitează** (<span lang="en">**Visit**</span>) pe pagina dispozitivului din Home Assistant. Pe cardul **Capabilități** (<span lang="en">**Capabilities**</span>), apasă pe **Trimite dezvoltatorului** (<span lang="en">**Send to the developer**</span>), apoi pe **Trimite** (<span lang="en">**Send**</span>). Dacă panoul poate preda raportul către Panel Assistant, integrarea îl trimite, iar panoul nu are nevoie de acces propriu la internet. În caz contrar, panoul încearcă să trimită raportul direct și are nevoie de acces la internet. Dacă trimiterea nu reușește, descarcă datele de diagnosticare de pe același card și atașează-le unei sesizări.

În Panel Assistant 1.1, dacă alegi **Submit** (Trimite) într-o remediere și pagina rămâne deschisă cu un mesaj de eroare, poți alege pe aceeași pagină **Încearcă din nou**, **Trimite dezvoltatorului** sau **Raport pentru asistență**.

Dacă a eșuat o [instalare prin USB](/ro/install/install-over-usb/), deschide detaliile pentru asistență din programul de instalare.

Citește raportul copiat înainte să-l publici. Poate conține adresa panoului, identificatori ai dispozitivului, detalii despre versiune și traseul unei excepții. Elimină orice informație pe care nu vrei s-o publici într-o sesizare. Dacă poți, păstrează motivul eșecului și detaliile din jurul lui. Ajută la înțelegerea problemei.

Dacă preferi să nu trimiți raportul prin canalul privat, [deschide o sesizare pentru integrarea Home Assistant](https://panel-assistant.io/go/report-issue) și lipește raportul copiat în descriere. Adaugă ce făceai, la ce rezultat te așteptai și ce s-a întâmplat pe panou. Dacă panoul este accesibil, [fișierul de diagnosticare](/ro/manage/troubleshooting/) poate oferi mai mult context.

<a id="how-to-read-the-fields"></a>

## Cum citești câmpurile

- `events[N]` enumeră în ordine evenimentele salvate, începând cu `events[0]`. Un eveniment ulterior poate descrie blocarea unei reîncercări, în loc de eșecul inițial.
- `kind` arată dacă evenimentul provine dintr-o încercare de instalare (`install`), de actualizare (`update`) sau din blocarea unei reîncercări (`retry_hold`). `at`, dacă apare, indică ora înregistrată.
- `panel` indică numele afișat al panoului sau adresa acestuia. `address` este adresa de rețea folosită de Home Assistant. `entry_id` identifică intrarea integrării în Home Assistant, iar `job_id` identifică o încercare de instalare.
- `reason` este rezultatul salvat sau mesajul de eroare. Pentru o instalare, `receipt.result_code` indică rezultatul general, iar `receipt.failure_stage` arată care etapă era în curs când a apărut problema. Dacă există, `receipt.result_subcode` restrânge diagnosticul. Valoarea acestuia se poate schimba de la o versiune la alta.
- `target_version` și `artifact.*` descriu versiunea aleasă pentru actualizare. `receipt.*` cuprinde datele consemnate la instalare, inclusiv detalii despre destinație și etape. `exception` este traseul tehnic al excepției. Ultimele sale linii indică adesea cauza imediată a eșecului.

La o instalare, rezultatul `authorization_failed` înseamnă că Home Assistant nu a putut obține permisiunea de a opera pe panou. `preflight_rejected` înseamnă că panoul nu a trecut verificările dinaintea instalării. `artifact_rejected` înseamnă că fișierul aplicației alese a fost respins. `transport_failed` înseamnă că a eșuat comunicarea cu panoul. `install_failed` și `launch_failed` indică etapa de instalare, respectiv de pornire a aplicației. `health_check_failed` înseamnă că aplicația nu a trecut verificarea de după instalare. `ambiguous_mutation` sau `verification_required` înseamnă că Home Assistant nu a putut confirma starea panoului. Verifică panoul înainte de o nouă încercare. O actualizare sau o reîncercare poate afișa în `reason` un mesaj care descrie eroarea.

<a id="ask-an-ai-assistant-to-help-read-it"></a>

## Cere ajutorul unui asistent AI pentru a citi raportul

Copiază textul de mai jos, apoi lipește după el raportul pe care l-ai verificat. Un asistent îți poate explica datele și sugera verificări, dar numai din raport nu poate afla starea actuală a panoului.

```text
Am nevoie de ajutor pentru a înțelege un raport pentru asistență al Panel Assistant din secțiunea Remedieri a Home Assistant. Panel Assistant este o integrare pentru Home Assistant care instalează sau actualizează o aplicație pe un panou de perete cu Android. Raportul este un bloc de text cu numele exacte ale câmpurilor, separate prin puncte, și valorile lor. Începe cu panel_assistant.version și panel_assistant.build, urmate de home_assistant.version și ID-ul remedierii din repair.issue_id. Evenimentele salvate de instalare, actualizare sau blocare a unei reîncercări apar sub events[N], începând cu events[0]. Într-o copie compactă, events.count indică numărul de evenimente, iar evenimentul cel mai recent este afișat în detaliu. Evenimentele anterioare sunt rezumate și pot include versiunea țintă și ultima linie a excepției, dacă diferă de cea a evenimentului cel mai recent. Valorile comune pot apărea o singură dată sub events[*]. Dacă textul copiat era prea lung, jurnalul sau traseul excepției pentru evenimentul cel mai recent pot fi scurtate.

Explică pe înțelesul tuturor ce s-a întâmplat, în ordine cronologică. Identifică motivul eșecului, etapa instalării dacă apare receipt.failure_stage și cele mai concludente date din raport. Folosește receipt.result_subcode ca detaliu de diagnosticare, fără a presupune că este un cod de eroare public garantat. Distinge faptele observate de presupuneri. Sugerează verificări sigure pe care le pot face în Home Assistant sau pe panou. Dacă nu este clar ce e instalat pe panou, nu sugera reinstalarea, ștergerea datelor sau o nouă încercare înainte de verificarea stării panoului. Spune-mi ce informații lipsesc și ce ar trebui să includ într-o sesizare pe GitHub. Nu repeta adrese sau identificatori privați în răspuns.

Raport pentru asistență:
```
