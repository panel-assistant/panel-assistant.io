---
title: Profiluri de panou ale comunității
description: Profiluri oferite de comunitate pentru panouri ale căror profiluri nu sunt incluse în aplicație, cum imporți un profil în siguranță și cum activezi o cameră pe care profilul nu o declară.
sidebar:
  label: Prezentare generală
  order: 0
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

Acesta este un catalog de profiluri furnizate de comunitate și neincluse în ha-paneld. Faptul că un profil apare aici nu înseamnă că ha-paneld funcționează pe hardware-ul comercial indicat, în starea în care este vândut. Profilul poate descrie o anumită rescriere de sistem, o modificare de firmware sau o singură instalare raportată, fără a se aplica software-ului original al producătorului.

Profilurile comunității nu intră în potrivirea automată a profilurilor incluse în aplicație. Descarcă separat fișierul YAML și verifică sursa, firmware-ul testat și limitările. Urmează pașii pentru versiunea ta.

Înainte de a salva, verifică dacă rezultatul verificării sau previzualizării arată că fiecare condiție dintr-un grup complet de potrivire corespunde datelor imuabile ale panoului. Un nume identic nu este suficient. Activarea nativă verifică strict identitatea și refuză preluările exclusive nesigure ale ecranului tactil, dar nu testează în prealabil toate căile de acces privilegiat. După repornirea controlată, driverele fiecărei funcții verifică interfețele și privilegiile la inițializare sau la utilizare. Funcțiile indisponibile rămân indisponibile, iar verificarea stării la pornire stabilește dacă revizia propusă rămâne activă sau dacă panoul revine la revizia anterioară. O verificare, un import sau o activare reușită nu dovedește că toate funcțiile declarate funcționează.

<a id="trying-a-community-profile-safely"></a>

## Încercarea în siguranță a unui profil al comunității

**Versiunea publicată 1.0 a aplicației panoului**

1. Deschide pagina dispozitivului în Home Assistant, selectează **Vizitează**, apoi deschide <span lang="en">**Profile**</span> (Profil). Exportă revizia activă și fă o copie de rezervă completă și actuală a panoului. Dacă te conectezi direct, folosește portul HTTP raportat de panou (`http://<panel-ip>:8888/profiles` pentru portul implicit).
2. Descarcă și verifică fișierul YAML. Confirmă că firmware-ul exact și modificările pe care le presupune descriu panoul din fața ta.
3. Folosește <span lang="en">**Import**</span> (Importă) și <span lang="en">**Validate YAML**</span> (Validează YAML) pe pagina <span lang="en">**Profile**</span>. Oprește-te dacă identitatea se potrivește doar parțial, lipsește un driver compilat necesar sau este raportată o configurare nesigură a intrărilor. Validarea nu dovedește că vei avea acces la hardware în timpul funcționării.
4. Folosește <span lang="en">**Save revision**</span> (Salvează revizia) pentru a stoca o revizie locală inactivă. Salvarea nu schimbă profilul în execuție.
5. Testează și folosește <span lang="en">**Activate**</span> (Activează) numai când cineva poate vedea și atinge panoul, urmând [lista de verificări pentru testarea profilurilor](/ro/reference/profiles/testing/). Activarea este legată de ID-ul, revizia și amprenta hash exacte ale profilului.
6. După repornire, verifică rezultatele probelor în timpul funcționării și confirmă revizia activă, comenzile așteptate și entitățile Home Assistant. O cale indisponibilă trebuie să rămână raportată ca indisponibilă. Testează <span lang="en">**Rollback**</span> (Revino la revizia anterioară) înainte de a te baza pe profil fără supraveghere. Dacă verificarea stării la pornire eșuează, panoul poate reveni automat la ultima revizie cunoscută ca funcțională.

În fluxul separat din 1.0, <span lang="en">**Use automatic**</span> (Folosește selecția automată) readuce panoul la potrivirea cu un profil inclus sau la Generic.

**Versiunile de dezvoltare Panel Assistant 1.1 cu o aplicație de panou compatibilă**

1. Fă o copie de rezervă completă și actuală a panoului și păstrează conținutul YAML exact al reviziei active și al celei propuse. În Home Assistant, deschide **Toate panourile** → **Profiluri**. Alege panoul țintă la **Verifică pe**, lipește conținutul YAML verificat în editor și selectează **Verifică**. Înainte de salvare, aplică aceleași verificări privind identitatea, compatibilitatea și intrările.
2. Selectează **Salvează profilul** pentru a stoca un profil independent în bibliotecă. Dacă editezi în schimb un profil partajat, salvarea poate actualiza panourile cărora le este atribuit.
3. Cu cineva prezent lângă panou, folosește butonul **Încearcă pe** urmat de numele panoului de test. Confirmă revizia care rulează, funcțiile și entitățile după revenirea aplicației.
4. Alege panoul la **Instrumente pentru panou**, apoi deschide **Recuperare**. O atribuire centrală sau politica de selectare a profilului implicit poate avea prioritate ori poate împiedica recuperarea. Cât timp cineva se află încă lângă panou, verifică dacă există o cale de recuperare și testeaz-o înainte de a te baza pe profil fără supraveghere.

<a id="enabling-the-camera-on-a-panel-whose-profile-does-not-declare-one"></a>

## Activarea camerei pe un panou al cărui profil nu o declară

Opțiunea pentru cameră este oferită pe orice panou cu o cameră declarată în profil prin `hardware.camera` sau detectată de Android dacă profilul nu declară nimic. De obicei, o placă cu o cameră funcțională nu necesită nicio intrare în profil. Grupul <span lang="en">**Camera**</span> apare în <span lang="en">**Configure**</span> (în versiunea de dezvoltare 1.1, **Configurare → Cameră**), fără modificări YAML.

În trei situații, opțiunea poate totuși lipsi. Cardul Cameră din Configurare rămâne vizibil și indică situația aplicabilă:

- **Profilul o exclude.** `hardware.camera: false` este o a treia stare deliberată, distinctă de omiterea cheii. Indică faptul că dispozitivul detectat nu este o cameră utilizabilă pentru supravegherea încăperii, de exemplu dacă este o intrare de captură HDMI. Șterge linia sau seteaz-o la `true` pentru a oferi opțiunea.
- **Android nu a enumerat nicio cameră.** Dacă panoul are una, declară `hardware.camera: true` în profil. Declarația are prioritate față de o listă de dispozitive goală. Astfel poți remedia și cazul în care serviciul camerei există, dar enumerarea nu este fiabilă.
- **Enumerarea nu a răspuns încă.** Aceasta nu spune nimic despre hardware. Așteaptă câteva secunde și reîncarcă pagina Configurare. Nu este nevoie de modificări.

Declararea unei camere pe care placa nu o expune nu afectează panoul. O probă ușoară citește lista identificatorilor Android pentru a raporta disponibilitatea funcției. O cameră declarată este oferită în continuare, dar o placă fără cameră refuză deschiderea cu eroarea clasificată `no_camera_id`, a cărei acțiune indică un profil greșit. Panoul rămâne stabil.

Camera poate fi folosită numai dacă panoul poate semnaliza vizibil persoanelor din încăpere că aceasta este deschisă. Când ecranul este stins, semnalizarea trebuie să poată funcționa fără afișaj. Pentru captură cu ecranul stins, oferă o cale funcțională de semnalizare prin LED. Când ecranul este aprins, indicatorul de pe ecran poate îndeplini cerința fără LED. Setează `hardware.camera_lens_offset_px` astfel încât indicatorul să apară sub obiectiv.

Declararea camerei în profil nu schimbă celelalte reguli de utilizare. Aceasta rămâne oprită până la activare, comutatorul nu este recomandat niciodată ca implicit, iar activarea din entitatea cameră Home Assistant cere aprobarea pe ecranul panoului. Setarea Cameră din Configurare este o cale separată pentru proprietar.

<a id="catalogue"></a>

## Catalog

- [`community-cronos-lineageos18.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) (și `community-amazon-echo-show-lineageos18.yaml` pe 1.1.0+ pentru `checkers`, `cronos`, `crown` și `rook`): profiluri provizorii pentru LineageOS 18.1 instalat de proprietar pe dispozitive Echo Show 5 / 8 și Echo Spot cu MT8163. Fire OS din fabrică nu este acceptat. Profilul `cronos` pentru 1.0 indicat prin link folosește stingerea `brightness-zero` și precedă condițiile LineageOS din 1.1.0; pe 1.1.0+, ambele profiluri necesită `ro.product.system.device` plus o identitate de compilare LineageOS (astfel că Fire OS din fabrică nu se potrivește niciodată), trec stingerea la `KEYCODE_SLEEP` deoarece iluminarea de fundal din clasa LED MediaTek nu are `bl_power` și păstrează comutatorul obturatorului de confidențialitate al camerei numai pentru citire. Deblocarea, rescrierea firmware-ului și întreținerea ROM-urilor sunt în afara domeniului proiectului. Consultați [dovezile pentru acest profil](/ro/reference/profiles/community/echo-show-5-gen2/).
- [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml): profil provizoriu pentru LineageOS 15.1 (Android 8.1) instalat de proprietar pe Lenovo ThinkSmart View. Profilul `0.3.0` indicat prin link verifică `lenovo starview` / `starfire` și selectează repausul Android `KEYCODE_SLEEP` deoarece ecranul rămâne vizibil iluminat la luminozitate zero; revizia de profil `0.4.0` (pentru aplicația panoului 1.1.0+) adaugă condiția `ro.lineage.device=starfire`, astfel că firmware-ul Lenovo din fabrică nu se potrivește niciodată. Consemnează că atingerea nu trezește panoul, dar un buton de volum îl trezește, și confirmarea contributorului că Home Assistant poate reduce luminozitatea, stinge complet ecranul și trezi din nou panoul. Consultați [dovezile pentru acest profil](/ro/reference/profiles/community/lenovo-thinksmart-view/).
- [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml) este o schiță pentru panoul Sunworld YC-SM55P de 5,5 inchi al unui contributor, cu placa Portworld P76S01. Profilul consemnează identitatea RK3576S susținută de firmware și căi de control Android conservatoare. Senzorii opționali și camera rămân dezactivate până la testarea fizică. Identitatea generică din compilarea Rockchip nu este suficient de sigură pentru selecția automată. Consultă [dovezile pentru acest profil](/ro/reference/profiles/community/sunworld-yc-sm55p/) (în engleză).

Pentru formatul profilului, limitele de încredere și cerințele pentru contribuții, vezi [ghidul profilurilor de panou](/ro/reference/profiles/), [referința formatului](/ro/reference/profiles/format/), [lista de verificări pentru testare](/ro/reference/profiles/testing/) și [ghidul de distribuire](/ro/reference/profiles/sharing/).
