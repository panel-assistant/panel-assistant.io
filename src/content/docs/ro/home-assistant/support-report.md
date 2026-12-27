---
title: 'Întreabă dezvoltatorul'
description: 'Întreabă dezvoltatorul despre o problemă sau o idee și află ce conține raportul.'
sourceCommit: 936ea5dd73bafb6f8a623b48137a73478c1e73a4
---

Începând cu versiunea 1.1.0-rc2, opțiunea **Întreabă dezvoltatorul** îți permite să semnalezi o problemă, să propui o idee sau să trimiți un mesaj de mulțumire direct persoanei care dezvoltă Panel Assistant. O găsești în bara laterală Panel Assistant, în Reparații, în meniul **Configurează** al unui panou și pe pagina panoului.

<a id="ask-from-the-sidebar"></a>

## Trimite o întrebare din bara laterală

1. Deschide **Panel Assistant** din bara laterală Home Assistant și alege panoul despre care vrei să întrebi. Pentru orice alt subiect, rămâi la **Toate panourile**.
2. Selectează **Întreabă dezvoltatorul**. Pe telefon, opțiunea se află în meniul **⋮**.
3. Scrie mesajul, lasă selectată opțiunea **Automat** și selectează **Trimite**.
4. Notează codul de referință, de exemplu `PA-482913`. Dacă vrei un răspuns, menționează-l pe [GitHub](https://panel-assistant.io/go/report-issue) sau pe [Discord](https://panel-assistant.io/go/discord). Rapoartele sunt anonime, așa că dezvoltatorul folosește codul de referință pentru a găsi raportul tău.

Doar bara laterală are un câmp pentru mesaj. Trebuie să fii administrator Home Assistant. Ceilalți utilizatori văd în schimb un link către GitHub.

<a id="what-is-in-the-report"></a>

## Ce conține raportul

| De unde ai trimis întrebarea | Conținutul raportului                                                                                                                                         |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Un panou care se deschide    | Datele de diagnosticare ale panoului: componentele hardware, versiunile software, starea actuală și, dacă sunt disponibile, înregistrările recente din jurnal |
| Un panou care nu se deschide | Ultimele informații pe care le avea Home Assistant despre conexiunea panoului                                                                                 |
| **Toate panourile**          | Versiunile Panel Assistant și Home Assistant                                                                                                                  |
| O notificare de reparare     | Istoricul complet al erorii respective, inclusiv toate evenimentele salvate                                                                                   |

<a id="ask-about-a-failed-installation-or-update"></a>

## Întreabă despre o instalare sau o actualizare eșuată

1. În Home Assistant, deschide **Setări → Sistem → Reparații** și selectează elementul pentru care a apărut eroarea.
2. Alege **Întreabă dezvoltatorul**, lasă selectată opțiunea **Automat** și selectează **Trimite**. În versiunile anterioare 1.1.0-rc2, alege în schimb **Trimite dezvoltatorului**. Dacă folosești o versiune mai veche decât 1.0.7, [copiază raportul](#copy-the-report-instead).
3. Menționează referința într-o [sesizare nouă](https://panel-assistant.io/go/report-issue) sau pe [Discord](https://panel-assistant.io/go/discord). Spune ce făceai și ce s-a întâmplat pe panou.

Dacă [instalarea prin USB](/ro/install/install-over-usb/) a eșuat, deschide în schimb detaliile pentru asistență din programul de instalare.

<a id="ask-from-configure-or-the-panels-page"></a>

## Cere ajutor din Configurare sau de pe pagina panoului

În Home Assistant, deschide **Setări → Dispozitive și servicii**, selectează Panel Assistant, alege **Configurare** în dreptul panoului, apoi **Întreabă dezvoltatorul**. În versiunile anterioare 1.1.0-rc2, alege în schimb **Trimite un raport despre acest panou**.

Pe pagina panoului, găsești **Întreabă dezvoltatorul** pe cardul **Capabilități**. În versiunile anterioare 1.1.0-rc2, apasă **Trimite dezvoltatorului**, apoi **Trimite**. Dacă trimiterea eșuează, selectează **Manual** pentru a copia datele de diagnosticare ale panoului într-o sesizare.

<a id="copy-the-report-instead"></a>

## Copiază raportul în loc să-l trimiți

1. Alege **Întreabă dezvoltatorul**, selectează **Manual**, apoi **Trimite**. În versiunile anterioare 1.1.0-rc2, deschide în schimb problema din secțiunea Reparații și alege **Raport pentru asistență**.
2. Copiază textul. Începând cu Panel Assistant 1.0.7, fă clic în caseta de text, folosește Selectează tot, apoi Copiază.
3. [Deschide o sesizare](https://panel-assistant.io/go/report-issue) și lipește raportul. Adaugă ce făceai și ce s-a întâmplat.

<a id="how-to-read-the-fields"></a>

## Cum interpretezi câmpurile

| Câmp                                                                         | Semnificație                                                                                                             |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `panel_assistant.version`, `panel_assistant.build`, `home_assistant.version` | Versiuni software                                                                                                        |
| `repair.issue_id`                                                            | ID-ul reparației                                                                                                         |
| `events[N]`                                                                  | Evenimentele salvate, în ordine cronologică. Un eveniment ulterior poate indica o reîncercare suspendată, nu primul eșec |
| `events[*]`                                                                  | Valori comune mai multor evenimente                                                                                      |
| `events.count`                                                               | Numărul de evenimente                                                                                                    |
| `kind`                                                                       | `install`, `update` sau `retry_hold`                                                                                     |
| `at`                                                                         | Ora înregistrată, dacă este disponibilă                                                                                  |
| `panel`                                                                      | Numele sau adresa panoului                                                                                               |
| `address`                                                                    | Adresa folosită de Home Assistant pentru panou                                                                           |
| `entry_id`                                                                   | Înregistrarea integrării                                                                                                 |
| `job_id`                                                                     | Încercarea de instalare                                                                                                  |
| `reason`                                                                     | Rezultatul sau mesajul de eroare salvat                                                                                  |
| `target_version`, `artifact.*`                                               | Versiunea selectată pentru actualizare                                                                                   |
| `receipt.*`                                                                  | Ținta instalării și detalii despre etape                                                                                 |
| `receipt.result_code`                                                        | Rezultatul general                                                                                                       |
| `receipt.failure_stage`                                                      | Etapa în curs în momentul eșecului                                                                                       |
| `receipt.result_subcode`                                                     | Diagnostic mai precis. Valorile pot varia de la o versiune la alta                                                       |
| `exception`                                                                  | Detalii tehnice despre eroare. Ultimele rânduri arată adesea ce a eșuat în acel moment                                   |
| `note:`                                                                      | Cât text a fost eliminat pentru ca raportul să încapă într-o singură sesizare pe GitHub                                  |

<a id="installation-results"></a>

### Rezultatele instalării

Caută mai jos valoarea câmpului `receipt.result_code` din raport. În cazul unei actualizări sau al unei reîncercări, poate apărea în schimb un mesaj în `reason`.

| Rezultat                                      | Semnificație                                                       |
| --------------------------------------------- | ------------------------------------------------------------------ |
| `authorization_failed`                        | Home Assistant nu a primit permisiunea de a interacționa cu panoul |
| `preflight_rejected`                          | Verificările dinaintea instalării au eșuat                         |
| `artifact_rejected`                           | Fișierul aplicației nu a fost acceptat                             |
| `transport_failed`                            | Comunicarea cu panoul a eșuat                                      |
| `install_failed`                              | Etapa de instalare a eșuat                                         |
| `launch_failed`                               | Etapa de pornire a aplicației a eșuat                              |
| `health_check_failed`                         | Verificarea de după instalare a eșuat                              |
| `ambiguous_mutation`, `verification_required` | Home Assistant nu a putut confirma starea panoului                 |

După `ambiguous_mutation` sau `verification_required`, [verifică panoul](/ro/manage/troubleshooting/#the-install-may-have-changed-the-panel) înainte de o nouă încercare. Pentru celelalte rezultate, secțiunea [Reparații](/ro/home-assistant/repairs/#installer-failure) îți arată ce să remediezi și când să încerci din nou.

<a id="ask-an-ai-assistant-to-help-read-it"></a>

## Cere ajutorul unui asistent AI pentru a interpreta raportul

Copiază instrucțiunile de mai jos, apoi lipește după ele raportul pe care l-ai verificat. Raportul nu arată starea actuală a panoului.

```text
Am nevoie de ajutor pentru a înțelege un raport pentru asistență al integrării Panel Assistant din secțiunea Reparații din Home Assistant. Panel Assistant este o integrare Home Assistant care instalează sau actualizează o aplicație pe un panou de perete cu Android. Raportul este un bloc de text care conține numele exacte ale câmpurilor, cu segmente separate prin puncte, și valorile acestora. Evenimentele salvate privind instalarea, actualizarea sau suspendarea unei reîncercări apar sub events[N], începând cu events[0]. Într-o copie compactă, doar cel mai recent eveniment este prezentat în detaliu, evenimentele anterioare sunt rezumate, iar valorile comune pot apărea o singură dată sub events[*]. Jurnalul sau traseul excepției pentru cel mai recent eveniment poate fi scurtat.

Explică pe înțelesul meu ce s-a întâmplat, în ordine cronologică. Identifică motivul eșecului, etapa instalării dacă apare câmpul receipt.failure_stage și cele mai concludente dovezi din raport. Tratează receipt.result_subcode ca pe un detaliu de diagnosticare, fără a presupune că este garantat ca un cod de eroare public. Separă faptele observate de presupuneri. Sugerează verificări pe care le pot face în siguranță în Home Assistant sau pe panou. Dacă starea instalării pe panou este incertă, nu sugera reinstalarea, ștergerea datelor sau o nouă încercare până când nu se verifică această stare. Spune-mi ce informații lipsesc și ce să includ într-o sesizare pe GitHub. Nu repeta în răspuns adrese sau identificatori privați.

Raport pentru asistență:
```
