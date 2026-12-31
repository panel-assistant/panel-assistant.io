---
title: Securitatea contului și a rețelei panoului
description: Alege contul Home Assistant pe care îl folosește panoul și stabilește ce acces la rețea îi trebuie.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Pentru ca panoul să aibă acces la tablourile de bord fără a avea acces la setările Home Assistant, autentifică-l cu un cont fără drepturi de administrator. [Creează mai întâi acest utilizator](https://www.home-assistant.io/docs/configuration/user-configuration/) dacă este nevoie. Ascunderea unui element din bara laterală nu restricționează accesul la acel element.

<a id="change-the-panels-sign-in"></a>

## Schimbă contul cu care se autentifică panoul

1. În Home Assistant, deschide **Panel Assistant**, selectează panoul, apoi fila **Configurare**.
2. În secțiunea **Conexiune Home Assistant**, alege **Reconectează**, apoi **Copiază linkul**.
3. Deschide linkul într-o fereastră de navigare privată.
4. Autentifică-te cu contul Home Assistant existent pe care vrei să îl folosească panoul. Lasă browserul să revină la panou.
5. Dacă în **Setări → Sistem → Reparații** apare **Confirmă utilizatorul Home Assistant pentru &lt;panou&gt;**, alege **Verifică și confirmă**. Trimite confirmarea numai dacă apare numele utilizatorului pe care l-ai ales.

Dacă browserul nu poate accesa panoul, conectează-te la rețeaua panoului. Dacă panoul nu este conectat la Home Assistant, autentifică-te direct pe ecranul panoului. Deschide **Configurare**, apoi **Conexiune Home Assistant**.

<a id="which-account-a-new-panel-uses"></a>

## Ce cont folosește un panou nou

Un panou nou folosește de obicei la prima pornire contul Home Assistant cu care ești autentificat pe computer și are drepturile acelui cont. Panourile instalate prin USB și cele conectate prin HTTP rămân autentificate cu contul folosit la configurare. Panourile existente își păstrează contul până când îl schimbi.

Un panou nou poate trece la contul comun Panel Assistant, cu acces doar local și fără drepturi de administrator, dacă sunt îndeplinite toate condițiile următoare:

- faci instalarea prin rețea cu Panel Assistant 1.1 și o aplicație de panou compatibilă;
- configurezi panoul ca administrator Home Assistant;
- panoul se conectează la Home Assistant prin HTTPS cu un certificat de încredere.

<a id="give-the-panel-its-own-dashboard"></a>

## Atribuie panoului propriul tablou de bord

Home Assistant salvează tabloul de bord implicit și tema fiecărui utilizator. Dacă panoul are propriul utilizator, le poți schimba fără să afectezi setările de pe telefon.

Cu [motorul de randare integrat](/ro/manage/built-in-renderer/), le poți seta și pentru acest panou în fila **Configurare**:

- **Tablou de bord principal**: alege un tablou de bord sau selectează **Automat** pentru a folosi tabloul de bord implicit al utilizatorului panoului.
- **Tema tabloului de bord**: alege **Luminoasă**, **Întunecată** sau **Urmează Home Assistant**. O temă cu un singur mod [păstrează acel mod](/ro/manage/built-in-renderer/#theming).

<a id="put-the-panel-on-a-separate-network"></a>

## Conectează panoul la o rețea separată

Panoul poate folosi un VLAN fără acces la internet dacă firewallul permite în continuare:

- comunicarea în ambele sensuri între panou și Home Assistant;
- accesul la panou dintr-un browser din rețeaua ta pentru autentificare;
- accesul Home Assistant la sursa actualizărilor.

Referința de securitate enumeră [porturile pe care le poate deschide panoul](/ro/reference/security/#what-the-panel-opens).

Cu acest acces, Panel Assistant poate trimite actualizări ale aplicației panoului și, pe panourile compatibile, actualizări WebView.

Panoul are nevoie de acces la internet pentru a descărca WebView la prima instalare prin rețea sau când Home Assistant [nu îl poate furniza](/ro/hardware/guides/update-the-webview/).

O rețea separată nu reduce drepturile contului panoului. Interfața web a panoului și comenzile de zi cu zi presupun o [rețea locală de încredere](/ro/reference/security/).
