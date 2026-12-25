---
title: Sonoff NSPanel Pro
description: Date hardware despre modelele originale Sonoff NSPanel Pro 86P și 120P, panouri cu Rockchip PX30 și modul radio Zigbee integrat.
vendor: Sonoff
panelIndex: true
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
sidebar:
  label: Prezentare generală
  order: 0
---

[Activează adb](#gaining-adb-and-root-access) din aplicația eWeLink de pe telefon, apoi [instalează aplicația panoului](/ro/install/installing-ha-paneld/).

Această pagină descrie modelele **[86P](/ro/hardware/panels/sonoff/nspanel-pro-86p/)** și **[120P](/ro/hardware/panels/sonoff/nspanel-pro-120p/)**, nu modelul cu două relee **[NSPanel Pro Gen2 86](/ro/hardware/panels/sonoff/nspanel-pro-gen2-86/)**.

<a id="gaining-adb-and-root-access"></a>

## Obținerea accesului adb și root

:::caution
**Pe un 120P, alimentarea panoului prin portul USB a declanșat o actualizare din fabrică ce a șters aplicațiile și setările panoului.** Pe un 120P, încearcă mai întâi metoda prin eWeLink. Folosește USB numai dacă ești pregătit să configurezi din nou panoul.
:::

Cu adb, poți instala aplicații pe panou de pe un computer sau din Home Assistant. **Nu există parolă pentru adb**. Înainte de orice pas care implică o comandă `adb`, [instalează adb pe computer](/ro/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

<a id="1-turn-on-adb"></a>

### 1. Activează adb

**Pentru firmware 1.3.2 sau mai recent ori dacă nu știi ce versiune ai:**

1. Asociază panoul cu contul tău eWeLink.
2. În **aplicația eWeLink** de pe telefon, nu de pe panou, deschide _Setările dispozitivului_ pentru panou.
3. Apasă de opt ori pe **ID-ul dispozitivului** sau până apare _Modul dezvoltator_.
4. Activează adb acolo.

Pe unele versiuni de firmware, această procedură activează și adb prin rețea, așa că poți lăsa carcasa închisă.

Pentru verificare, rulează `adb connect <panel-ip>:5555` pe computer. Găsești adresa panoului în lista dispozitivelor conectate la router.

Dacă se stabilește conexiunea, sari peste comenzile de la pasul 2. În caz contrar, urmează pașii pentru conectarea prin USB pe firmware mai vechi. Pe un 120P, acești pași pot șterge aplicațiile și setările panoului.

**Firmware mai vechi:** folosește portul USB din interiorul carcasei.

1. Întrerupe alimentarea de la rețea folosind siguranța din tabloul electric. Las-o oprită cât timp panoul este conectat la computer.
2. Pe 86P, scoate șuruburile din spate și deconectează conectorul panoului tactil. Portul se află în spatele capacului posterior și al plăcii de circuite.
3. Conectează computerul prin USB. Pe un 120P, această operațiune poate șterge aplicațiile și setările panoului.

Portul modelului 120P se află tot în interiorul carcasei, dar pasul 2 descrie doar modelul 86P.

**Numai dacă aplicația eWeLink nu oferă modul dezvoltator** (situație raportată pe unele versiuni de firmware începând cu 1.4), forțează pornirea în modul de recuperare. **Această operațiune șterge aplicațiile și setările panoului.** De asemenea, restabilește firmware-ul din partiția de recuperare, adesea versiunea mai veche cu care a fost livrat panoul.

1. Descarcă [Ultra Small Launcher](https://blakadder.com/nspanel-pro-sideload/#install-a-launcher) pe computer.
2. Întrerupe alimentarea de la rețea folosind siguranța din tabloul electric, apoi deschide carcasa și conectează un computer prin USB. Lasă alimentarea de la rețea oprită cât timp computerul este conectat.
3. Întrerupe și restabilește alimentarea panoului **de cinci ori** în timpul animației de pornire Sonoff. Nu folosi niciodată siguranța din tabloul electric pentru această operațiune cât timp carcasa este deschisă.
4. În timpul pornirii în modul de recuperare, rulează `adb install ultra-small-launcher.apk`.
5. După repornire, setează acel lansator (aplicația ecranului de pornire) ca implicit.
6. Accesează _Setări, Sistem, Despre tabletă, Numărul versiunii_ și apasă de șapte ori pe ultima opțiune, apoi activează depanarea prin USB.

<a id="2-switch-to-network-adb"></a>

### 2. Treci la adb prin rețea

Rulează aceste comenzi pe computer cât timp adb funcționează prin USB:

```bash
adb tcpip 5555
adb shell ip -o a            # find the panel IP
adb connect <panel-ip>:5555
adb shell su 0 setprop persist.adb.tcp.port 5555   # keep network adb on after a restart
```

Pentru a instala o aplicație proprie, rulează `adb -s <panel-ip>:5555 install your-app.apk`.

<a id="3-root"></a>

### 3. Acces root

Accesul root este opțional. Aplicația panoului [se instalează și funcționează fără el](/ro/hardware/guides/root-access/#what-root-is-for). Pe acest panou, accesul root permite aplicației să stingă complet iluminarea de fundal.

Accesul root este permanent, chiar și după revenirea la setările din fabrică. Panourile cu acces root înregistrate în eWeLink [pierd definitiv și unele funcții cloud](/ro/hardware/guides/firmware-backup-and-restore/#per-panel-notes).

Pentru acces root, aplicația panoului are nevoie de o instalare permanentă a programului `su`, care oferă aplicațiilor acces root. Versiunea testată este **SuperSU `su` 2.76**:

```bash
adb root
adb disable-verity          # only if remount is refused; this reboots the panel
adb remount                 # or: adb shell mount -o remount,rw /system
adb push su /system/xbin/su
adb shell chmod 06755 /system/xbin/su
```

Nu dezactiva aplicațiile eWeLink (`com.eWeLinkNSPro.dev`, `com.eWeLinkControlPanel`) până când atât adb, cât și `su` funcționează fiabil. Ai nevoie și de altă cale de a ajunge la ecranul de pornire și de a reveni, de exemplu acțiunile de navigare ale aplicației panoului. Pe firmware 4.x, dezactivarea aplicației `com.eWeLinkControlPanel` poate lăsa gateway-ul Zigbee oprit dacă [comutatorul routerului Zigbee](#zigbee-gateway) nu este activat.

Surse: ghidurile lui blakadder despre [instalarea manuală](https://blakadder.com/nspanel-pro-sideload/) și [opțiunile ascunse](https://blakadder.com/nspanel-pro-secrets/).

<a id="webview-update-this-first"></a>

## Actualizează mai întâi WebView

WebView de sistem afișează tabloul de bord. Instalarea și actualizările aplicației panoului, pornite din Home Assistant, pot instala un WebView compatibil și verificat.

Dacă actualizarea nu se finalizează, alege **Încearcă din nou** în secțiunea Reparații, la actualizarea panoului. [Metoda manuală](/ro/hardware/guides/update-the-webview/#manual-fallback) presupune actualizarea prin adb.

Un 86P cu firmware 3.5.1 a venit cu Chromium 107 (`107.0.5304.105`), prea vechi pentru un tablou de bord Home Assistant actual. După actualizarea prin adb, rulează Chromium 138. Verifică mai întâi versiunea instalată.

<a id="variants-86p-and-120p"></a>

## Variantele 86P și 120P

|                              | 86P                                                                 | 120P                                                                                    |
| ---------------------------- | ------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| Ecran                        | **480×480**, pătrat, circa 4 inchi, 160 dpi, doar orientare portret | **750×1334** în portret, 240 dpi (setare suprascrisă la 250), permite orientarea peisaj |
| Cip                          | Rockchip **PX30**                                                   | Rockchip **RK3326-S**, din aceeași familie                                              |
| `ro.product.version`         | `NSPanel86P_x.y.z` sau `s6_android_x.y.z`                           | `NSPanel120P_x.y.z`                                                                     |
| Imagini complete de firmware | Până la **3.0.0** inclusiv și **4.0.12**                            | Doar **4.0.12**                                                                         |

Ambele au:

- Android 8.1 (API 27), arm64-v8a, 2 GB de RAM și circa 3,5 GB de spațiu de stocare pentru `/data`
- Zigbee 3.0, Wi-Fi și Bluetooth, dar fără NFC, IR, Ethernet sau rețea mobilă
- un microfon și un difuzor care funcționează cu [asistentul vocal](/ro/manage/voice-assistant/)

Ambele raportează modelul `px30_evb`. Le poți deosebi după dimensiunea ecranului sau rulând `adb shell getprop ro.product.version`.

<a id="firmware-quirks-by-version"></a>

### Particularități după versiunea de firmware

Pentru ambele modele, alegerea prudentă este să rămâi la **4.0.12**. Testează mai întâi orice versiune mai nouă pe un singur panou. Rescrierea firmware-ului a fost testată pe hardware doar până la **4.4.0** inclusiv.

Tabelul folosește numerele versiunilor din aplicația eWeLink, nu `ro.product.version`.

| Firmware                         | Ce se schimbă                                                                                                                                                                                                                             | Ce trebuie să faci                                                                                                                       |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| **1.4 și versiunile ulterioare** | S-a raportat eliminarea modului dezvoltator, dar proprietarii spun că funcționează pe 1.7.0 și 3.4.0. Versiunile de firmware 4.x analizate încă îl includ                                                                                 | [Încearcă mai întâi aplicația eWeLink](#gaining-adb-and-root-access). Metoda alternativă **șterge aplicațiile și setările panoului**.    |
| **4.0.0**                        | Include magazinul de aplicații F-Droid                                                                                                                                                                                                    | Verifică dacă atât **APP**, cât și **OS** afișează versiunea 4.0.0 sau una ulterioară.                                                   |
| **4.5.1 și 4.5.2**               | Numeroși proprietari au raportat reporniri repetate pe ambele modele, la intervale de circa 10–60 de minute. Nu am reprodus problema aici                                                                                                 | Folosește 4.0.12 sau testează o versiune ulterioară pe un singur panou.                                                                  |
| **4.5.3**                        | Descoperire automată Matter. Actualizează firmware-ul de sistem pe 120P, dar numai aplicațiile pe 86P                                                                                                                                     | Nu există dovezi de reporniri repetate specifice acestei versiuni.                                                                       |
| **4.6.0**                        | Portal web local la `nspanelpro.local`. Acesta include exportul prin MQTT Discovery către Home Assistant și Matter Bridge, ambele [introduse în 4.1.0](/ro/hardware/firmware/nspanel-pro/)                                                | 4.6.2 actualizează doar aplicația.                                                                                                       |
| **4.7.0**                        | Controlul de pe ecran al întrerupătorului BASIC-1GS. [Proprietarii raportează](https://forum.ewelink.cc/t/nspanel-pro-v4-7-0-feeback/208789) probleme de conectare a dispozitivelor secundare, încă neverificate                          | O repornire a rezolvat problema pentru unii proprietari, dar nu pentru toți.                                                             |
| **4.8.0**                        | Rotirea ecranului, mai multe dispozitive Zigbee și controlul Smart Security din Home Assistant. Echipa eWeLink [a descris o opțiune de actualizare automată](https://forum.ewelink.cc/t/nspanel-pro-roadmap-and-co-created-future/206240) | Stabilitatea este necunoscută. Verifică setarea de actualizare automată, altfel panoul se poate actualiza singur.                        |
| **4.9.x**                        | `com.eWeLinkControlPanel` adaugă un gateway Bluetooth BTHome                                                                                                                                                                              | Dacă pe panou rulează un proxy Bluetooth, dezactivează această aplicație. Citește mai întâi [când poți face asta în siguranță](#3-root). |

Consultă [istoricul modificărilor Sonoff](https://sonoff.tech/en-us/blogs/news/sonoff-nspanel-pro-version-update-information-and-faq) pentru notele de lansare și [Firmware NSPanel Pro](/ro/hardware/firmware/nspanel-pro/) pentru descărcare și rescriere. Înainte de a schimba firmware-ul, citește [Copierea de rezervă și restaurarea firmware-ului](/ro/hardware/guides/firmware-backup-and-restore/#per-panel-notes). Nu folosi `rkdeveloptool` pe acest panou.

Folosește firmware destinat exact modelului tău. Tuya S6E și T6E au hardware diferit, iar compatibilitatea cu ele rămâne neverificată. Seaky avertizează că o actualizare Sonoff [poate împiedica pornirea unei alte variante T6E](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643). Relatările proprietarilor: [S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614475852) și [S6](https://github.com/seaky/nspanel_pro_roottool_apk/issues/3#issuecomment-2141513944).

<a id="zigbee-gateway"></a>

## Gateway Zigbee

Cu aplicația panoului instalată, panoul poate funcționa ca **router** Zigbee, extinzând rețeaua ZHA sau Zigbee2MQTT existentă. Ai nevoie de firmware **2.2.0 sau mai recent**, care include software-ul propriu Sonoff pentru gateway-ul Zigbee. Fără acesta, comutatorul de mai jos nu apare.

1. Permite alăturarea în ZHA sau Zigbee2MQTT.
2. Activează `switch.<panel>_zigbee_router`.
3. Pe firmware 4.x, selectează și **Solicită alăturarea** în fila Configurare a aplicației panoului. Pe aceste versiuni, simpla activare a comutatorului nu declanșează căutarea unei rețele.

Panoul apare apoi ca router în ZHA sau Zigbee2MQTT. Dacă după 15 minute încă nu s-a alăturat rețelei, încearcă din nou sau dezactivează comutatorul. Încercările repetate de alăturare pot consuma mult timp de procesor.

Pe firmware 3.x și versiunile anterioare, aplicația panoului poate dezactiva comutatorul dacă gateway-ul funcționează defectuos. Senzorul `sensor.<panel>_zigbee_gateway_health` afișează starea gateway-ului. Pentru o configurație 4.x nerecunoscută, afișează `unknown`.

Aplicația panoului acceptă configurația gateway-ului din 4.0.12. O versiune 4.x ulterioară poate necesita actualizarea aplicației. Surse din comunitate: problemele [241](https://github.com/seaky/nspanel_pro_tools_apk/issues/241), [244](https://github.com/seaky/nspanel_pro_tools_apk/issues/244) și [255](https://github.com/seaky/nspanel_pro_tools_apk/issues/255) din proiectul de instrumente al lui seaky.

Nu este documentat niciun Thread Border Router pentru acest panou.

**Utilizare ridicată a procesorului pe firmware-ul 3.8.0 din fabrică:** un proprietar [a confirmat un defect al watchdog-ului Zigbee al producătorului](https://github.com/panel-assistant/android/issues/34) pe un 120P. Acesta poate ocupa un nucleu întreg al procesorului și poate împiedica restabilirea funcționării Zigbee. Repornirea ajută doar temporar.

Verificările comunității nu au identificat defectul în 4.0.12 sau 4.6.0. Aplicația panoului te poate avertiza când detectează acest defect. Consultă [Reglarea performanței](/ro/manage/performance/) înainte de a încerca o remediere.

**Dacă treci de la NSPanelTools:** elimină aplicația înainte de a activa comenzile ecranului și ale senzorilor din Panel Assistant. Gateway-ul instalat de NSPanelTools în `/vendor` se păstrează, iar Panel Assistant îl poate folosi.

Dacă vrei să rulezi pe panou un coordonator Zigbee2MQTT sau ZHA complet, vezi [seaky/nspanel_pro_zigbee](https://github.com/seaky/nspanel_pro_zigbee). Acesta înlocuiește gateway-ul producătorului.

<a id="sensors-light-and-proximity-are-app-direct"></a>

## Aplicația citește direct senzorii de lumină și proximitate

Aplicația panoului citește valorile senzorilor de lumină și proximitate fără acces root. Panoul are și un accelerometru, dar nu are senzor de temperatură sau umiditate.

Urmează pașii de configurare asistată a senzorului de proximitate, deoarece citirile diferă între exemplare, modele și versiuni de firmware. O valoare mare în repaus este normală.

- **Firmware mai vechi:** citiri pe o plajă de valori.
- **Începând aproximativ cu o versiune între 3.0.0 și 3.4 (relatările diferă), până la 4.0.12:** în general, doar aproape sau departe. Un proprietar de 86P avea încă citiri pe o plajă de valori pe 3.7.0.
- **4.0.12:** pe 86P revin citirile pe o plajă de valori. Pe 120P rămân doar valorile aproape sau departe.

Surse: problemele [142](https://github.com/seaky/nspanel_pro_tools_apk/issues/142), [144](https://github.com/seaky/nspanel_pro_tools_apk/issues/144), [171](https://github.com/seaky/nspanel_pro_tools_apk/issues/171) și [262](https://github.com/seaky/nspanel_pro_tools_apk/issues/262) din proiectul de instrumente al lui seaky.

## LED

Nu a fost găsit niciun LED RGB controlabil.

<a id="performance-expectations"></a>

## La ce performanță să te aștepți

Dintre panourile cu suport complet, acesta oferă [performanțe de bază](/ro/hardware/#performance-comparison). Tablourile de bord mari, cu multe carduri, imagini mari sau grafice cu date pe perioade lungi, pot funcționa sacadat și se pot reîncărca. Începe cu filtrarea automată a entităților tabloului de bord, descrisă în [Reglarea performanței](/ro/manage/performance/).

<a id="also-sold-as"></a>

## Alte denumiri comerciale

NSPanel Pro 86, NSPanel Pro 120, NSPanel Pro Gen1, SN_3326S, SN-RKPX30-NSP-01, nspanel-pro-ver120.
