---
title: Pachetele producătorului
description: Cum împiedici o aplicație intruzivă a producătorului să pornească odată cu panoul și să se suprapună peste tabloul de bord, cu posibilitatea de a reveni la setările inițiale și numai pentru pachetele alese de tine.
---

O actualizare de firmware poate lăsa pe panou o aplicație a producătorului care pornește automat și afișează un widget plutitor peste tabloul de bord. De exemplu, după o actualizare de firmware pe Sonoff NSPanel Pro 120, `com.eWeLinkControlPanel` pornea odată cu panoul și afișa un widget de control peste ce era deja pe ecran. Aplicația panoului poate limita astfel de pachete, dar numai pe cele pe care le alegi.

<a id="what-it-does"></a>

## Ce face funcția

Aplicația panoului execută în fundal trei acțiuni privilegiate. Așteaptă finalizarea configurării inițiale înainte să aplice selecțiile. La pornire, dacă are acces root sau dispune de componenta auxiliară root, reaplică selecțiile salvate pentru pachetele eligibile.

| Pas                            | Mecanism                                    | Efect                                                                                                        |
| ------------------------------ | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Oprire forțată                 | `am force-stop <pkg>`                       | Oprește aplicația și elimină orice widget plutitor afișat de aceasta.                                        |
| Dezactivarea pornirii automate | `pm disable-user --user 0 <pkg>`            | Împiedică aplicația să pornească din nou la următoarea pornire a panoului. Poți reveni cu `pm enable <pkg>`. |
| Blocarea suprapunerilor        | `appops set <pkg> SYSTEM_ALERT_WINDOW deny` | Retrage permisiunea aplicației de a afișa o fereastră plutitoare peste tabloul de bord.                      |

Toate cele trei acțiuni necesită privilegii, așa că funcția are nevoie de **acces root sau de [componenta auxiliară root](https://github.com/panel-assistant/android/blob/main/helper/README.md)**. Pe panouri precum [Tuya TPA10](/ro/hardware/panels/tuya/tpa10/) (în engleză), unde aplicația nu are acces direct la root, o componentă auxiliară funcțională execută comenzile `STOP`, `DISABLE` și `OVERLAY`.

<a id="using-it"></a>

## Cum folosești funcția

Gestionează pachetele producătorului în fila **Instalare** din interfața web proprie a panoului. Poți avea nevoie de această funcție când configurezi panoul sau după o actualizare de firmware.

Deschide direct adresa panoului, de exemplu `http://<panel-ip>:8888/install` cu portul implicit. Butonul **Vizitează** de pe pagina dispozitivului din Home Assistant poate deschide interfața web a panoului sau pagina lui din bara laterală Panel Assistant. În interfața web a panoului, deschide **Instalare** și caută cardul **Pachetele producătorului**.

Apasă **Caută un pachet…** ca să deschizi lista aplicațiilor de pe panou pe care le poți gestiona. Sunt grupate pentru a fi mai ușor de ales:

- **Recomandate pentru acest panou**: aplicații din firmware semnalate de profilul hardware. Profilul NSPanel Pro include `com.eWeLinkControlPanel`, care apare când este instalat și eligibil. Fiecare intrare are **etichete** (de exemplu `vendor` pentru aplicațiile producătorului panoului, `chipset` pentru aplicațiile de fabrică și de test ale producătorului cipului, `overlay` sau `boot`) și o scurtă **notă** din profil care explică de ce apare în listă.
- **Alte aplicații**: aplicații de pe panou care nu fac parte din sistemul Android de bază. Dacă panoul nu are un profil cunoscut, caută aici aplicațiile adăugate de producător care apar în lansator sau au permisiune de suprapunere. Dacă un pachet nu apare în listă, poți introduce direct numele lui.
- **Cu cel mai mare consum de CPU**: pachetele care folosesc în acel moment cel mai mult procesorul. Pachetele protejate apar doar pentru context, fără buton de acțiune. Limitează doar pachetele pe care le recunoști.

Alege **Limitează** pentru un pachet eligibil sau tastează numele pachetului, dacă îl știi. Dacă apare **Limitează toate pachetele recomandate**, comanda selectează pachetele recomandate eligibile instalate pe panoul tău. Nu există o salvare separată. Cardul listează pachetele selectate, fiecare cu un buton **Reactivează**. Lista de selecție oferă și **Reactivează** pentru pachetele eligibile care erau deja dezactivate.

La o configurare nouă nu este selectat niciun pachet. Fără acces root sau componenta auxiliară, cardul rămâne vizibil, dar blocat, și arată ce tip de acces lipsește. În versiunea 1.0.7 a aplicației panoului, comenzile apar în engleză. Deschide fila **Install**, caută cardul **Vendor packages** și apasă **Find a package…**. Dacă modul **Hardened** este activ și deschizi adresa web a panoului de pe alt dispozitiv, aprobă **Tame**, **Tame all recommended** sau **Re-enable** chiar pe panou.

<a id="safety"></a>

## Siguranță

- **Modificarea este reversibilă.** Folosește **Reactivează** ca să revii la starea anterioară. Limitarea păstrează pachetul instalat și nu îi modifică datele aplicației. Actualizările aplicației sau ale firmware-ului pot schimba lista pachetelor prezente. Când aplicația panoului își păstrează setările, păstrează și selecțiile tale.
- **Pachetele critice sunt protejate.** Aplicația protejează interfața sistemului, setările, telefonia, infrastructura Android și Panel Assistant. Componenta auxiliară root refuză și ea să oprească sau să dezactiveze aceste pachete.
- **La reactivare se păstrează permisiunea salvată.** Când reactivezi un pachet limitat de aplicația panoului, aceasta încearcă să restabilească permisiunea de suprapunere pe care a înregistrat-o înainte de limitare. Dacă restabilirea eșuează, păstrează permisiunea salvată pentru a putea încerca din nou. Dacă pachetul a fost dezactivat în afara aplicației panoului și nu are o permisiune de suprapunere salvată, **Reactivează** încearcă doar să activeze pachetul.

:::caution
Alegi ce pachete să dezactivezi, așa că limitează-te la aplicațiile producătorului pe care le recunoști. Dacă dezactivezi lansatorul producătorului pe care îl folosești, navigarea de pe ecranul panoului poate deveni dificilă. Dacă mai poți accesa interfața web a panoului, folosește **Reactivează** din cardul **Pachetele producătorului**. Dacă nu ești sigur, lasă pachetul așa cum este.
:::
