---
title: Securitatea contului și a rețelei panoului
description: Alege contul Home Assistant pe care îl folosește panoul și stabilește ce acces la rețea îi trebuie.
---

<a id="which-home-assistant-account-does-the-panel-use"></a>

## Ce cont Home Assistant folosește panoul?

Când adaugi un panou nou din Panel Assistant, autentificarea în browser pornește de obicei de la contul Home Assistant cu care ești deja autentificat pe computer. Contul poate încărca tablouri de bord și comunica cu Home Assistant în limitele drepturilor sale.

La o instalare nouă prin rețea, cu Panel Assistant 1.1 și o aplicație de panou compatibilă, panoul poate trece la contul Panel Assistant comun, cu acces doar local, dacă faci configurarea ca administrator Home Assistant și panoul se conectează la Home Assistant prin HTTPS cu un certificat de încredere. Panel Assistant creează la nevoie acest utilizator fără drepturi de administrator. Panourile instalate prin USB sau conectate prin HTTP păstrează autentificarea de la configurare. Panourile existente păstrează autentificarea curentă până când alegi să o schimbi. Poți folosi un alt utilizator existent, fără drepturi de administrator, dacă vrei acces la tablourile de bord fără acces la setările Home Assistant.

Home Assistant salvează tabloul de bord implicit și tema fiecărui utilizator. Utilizatorul panoului poate avea un tablou de bord și un aspect pentru panoul de perete fără să îți schimbe preferințele de pe telefon sau computer. Motorul de randare integrat folosește tabloul de bord implicit când **Home dashboard** (Tablou de bord principal) este setat la **Auto** (Automat). Un tablou de bord ales în setările panoului are prioritate. În **Dashboard theme** (Tema tabloului de bord), poți alege **Follow Home Assistant** (Urmează Home Assistant), **Light** (Luminoasă) sau **Dark** (Întunecată) pentru acest panou, fără să schimbi modul luminos sau întunecat salvat în profilul Home Assistant. O temă Home Assistant cu nume și cu un singur mod își folosește în continuare propriul mod.

În **Home Assistant → Profilul utilizatorului → General**, poți alege pentru utilizatorul panoului ce elemente apar în bara laterală și în ce ordine, precum și limba, fusul orar și formatele pentru numere, dată și oră. Preferințele pentru bara laterală contează când aceasta este vizibilă. La prima pornire, motorul de randare integrat ascunde bara laterală fixată. Ascunderea unui element din bara laterală nu restricționează accesul la acel element. Consultă [ghidul Home Assistant pentru profilul utilizatorului](https://www.home-assistant.io/docs/configuration/user-configuration/) pentru detalii despre aceste setări.

<a id="change-the-panels-sign-in"></a>

### Schimbă contul cu care se autentifică panoul

În Home Assistant, deschide **Panel Assistant**, selectează panoul și deschide fila **Configure** (Configurare). În secțiunea **Browser sign-in** (Autentificare în browser), alege **Reconnect** (Reconectează), apoi **Copy link** (Copiază linkul). Deschide linkul într-o fereastră de navigare privată, autentifică-te în Home Assistant cu utilizatorul existent pe care vrei să îl folosească panoul și lasă browserul să revină la panou. O fereastră privată este utilă dacă în browserul obișnuit ești deja autentificat ca administrator. Poți deschide fila **Configure** (Configurare) și direct pe panou, ca să pornești de acolo autentificarea în browser. Dacă Home Assistant semnalează apoi în **Configurare → Sistem → Remedieri** (în Home Assistant 2026.8.3, **Reparații**) că utilizatorul panoului nu corespunde, confirmă că noul utilizator indicat este cel pe care l-ai ales.

Pentru a finaliza autentificarea, browserul trebuie să poată accesa atât Home Assistant, cât și adresa locală a panoului. Panoul trebuie să poată accesa și el Home Assistant. Dacă ai deschis de la distanță fila **Configure** (Configurare) prin Home Assistant, dar browserul nu poate accesa adresa locală a panoului, finalizează autentificarea după ce te conectezi la rețeaua panoului sau direct pe panou.

<a id="put-the-panel-on-a-separate-network"></a>

## Conectează panoul la o rețea separată

Panoul poate folosi un VLAN fără acces la internet dacă firewallul permite în continuare comunicarea în ambele sensuri între panou și Home Assistant, iar un browser din rețeaua ta poate accesa panoul când cineva trebuie să se autentifice. Panoul folosește adresa locală a Home Assistant pentru autentificare și pentru tabloul de bord. Home Assistant trebuie să poată accesa panoul și pentru administrare și actualizări.

Panel Assistant poate descărca o actualizare verificată a aplicației panoului pe sistemul pe care rulează Home Assistant și o poate trimite panoului prin rețeaua locală. Home Assistant are în continuare nevoie de acces la sursa actualizării. Pe panourile compatibile, Panel Assistant poate descărca și o actualizare WebView verificată și o poate trimite prin conexiunea autentificată a panoului, inclusiv în timpul actualizării aplicației. Această metodă funcționează și dacă panoul nu are acces la internet. Dacă Home Assistant nu poate furniza fișierul WebView, panoul încearcă să-l descarce direct. La prima instalare prin rețea, etapa gestionată pentru WebView descarcă fișierul tot direct pe panou. Aceste descărcări directe necesită acces la internet de pe panou. Ia în calcul și [metoda de actualizare WebView](/ro/hardware/guides/update-the-webview/) pe care o acceptă panoul tău.

Separarea rețelelor limitează dispozitivele care pot accesa interfața web și API-ul panoului. Drepturile unui cont Home Assistant deja autentificat pe panou rămân aceleași. Dacă panoul folosește un cont de administrator, acesta își păstrează drepturile de administrator chiar și într-un VLAN izolat. Alege contul și regulile firewallului în funcție de nivelul de încredere pe care îl acorzi panoului de pe perete și dispozitivelor din rețeaua locală.

Interfața web a panoului și comenzile de zi cu zi presupun o rețea locală de încredere. Consultă [referința de securitate](/ro/reference/security/) pentru detalii despre accesul la rețea și modelul de încredere al panoului.
