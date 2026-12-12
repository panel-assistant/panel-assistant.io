---
title: Asistent vocal
description: Folosește microfonul panoului ca satelit Assist pentru Home Assistant. Cuvinte de activare, fluxuri, anunțuri și depanare.
---

Un panou cu microfon poate funcționa ca [satelit Assist](https://www.home-assistant.io/voice_control/) pentru Home Assistant. Ascultă după un cuvânt de activare, transmite comanda către Home Assistant și redă răspunsul prin difuzorul panoului. Satelitul este o entitate `assist_satellite.<panel>` pe dispozitivul deja înregistrat în Home Assistant, așa că nu trebuie să adaugi un dispozitiv separat. Sunetul trece prin conexiunea pe care panoul o folosește deja.

:::note
Cardul **Voce** este disponibil când profilul dispozitivului declară un microfon sau când profilul nu specifică nimic, dar Android raportează un microfon încorporat. Un microfon neverificat trebuie să treacă testul de captură al panoului înainte de a începe ascultarea. Dacă profilul declară explicit că nu există microfon, cardul **Voce** nu apare.
:::

<a id="turn-it-on"></a>

## Activează asistentul vocal

La o instalare nouă, asistentul vocal pornește implicit dacă profilul panoului declară un microfon. Setările salvate anterior se păstrează. Pe celelalte panouri care afișează cardul **Voce**, activează **Asistent vocal** pentru a-l folosi. Dezactivează-l dacă nu vrei ca panoul să asculte după un cuvânt de activare. Aplicația panoului 1.0.7 afișează denumirile în engleză din paranteze. Denumirile în română sunt cele din versiunea preliminară 1.1.

1. Apasă **Vizitează** pe pagina dispozitivului în Home Assistant, apoi deschide **Configurare** (**Configure**) (de exemplu, la `http://<panel>:8888/` dacă folosești portul implicit).
2. În cardul **Voce** (**Voice**), activează **Asistent vocal** (**Voice assistant**).
3. La **Cuvinte de activare** (**Wake words**), bifează fiecare cuvânt la care vrei să răspundă panoul.
4. La **Fluxuri pentru activarea vocală** (**Wake word pipelines**), alege fluxul Assist pentru fiecare cuvânt bifat.

Când asistentul vocal este oprit, acesta eliberează accesul rezervat la microfon. Când un panou compatibil și conectat raportează că asistentul vocal este oprit, integrarea Panel Assistant dezactivează în Home Assistant entitatea satelit Assist a panoului. O altă funcție activă poate folosi în continuare microfonul, de exemplu sunetul ambiental al camerei video.

<a id="wake-words-and-pipelines"></a>

## Cuvinte de activare și fluxuri Assist

Panoul include patru cuvinte de activare: **Okay Nabu**, **Hey Jarvis**, **Hey Mycroft** și **Alexa**. Poți activa mai multe simultan și poți asocia fiecăruia un flux Assist diferit. Astfel, asistentul poate răspunde într-o altă limbă sau poate apela alt agent conversațional, în funcție de cuvântul rostit. Dacă păstrezi setarea implicită pentru un cuvânt, se folosește fluxul preferat în acel moment în Home Assistant. Dacă ștergi ulterior un flux asociat, cuvântul respectiv revine la fluxul preferat.

Poți modifica lista de cuvinte active și din Home Assistant. Setările satelitului, din **Configurare → Asistenți vocali** sau de pe pagina dispozitivului, afișează aceeași listă și trimit modificările către panou. Fluxul fiecărui cuvânt se alege din pagina **Configurare** a panoului.

Panoul detectează el însuși cuvintele de activare, fără să trimită sunetul în cloud sau la serverul Home Assistant pentru detectare. Panoul începe să transmită sunet către Home Assistant doar după ce aude un cuvânt de activare și doar cât timp serviciul de transcriere primește comanda. Transmisia se oprește imediat ce Home Assistant semnalează că s-a încheiat comanda.

Vrei un cuvânt care nu apare în listă? Consultă ghidul despre [cuvinte de activare personalizate](/ro/manage/custom-wake-words/).

<a id="what-the-panel-shows"></a>

## Ce afișează panoul

Un semnal sonor scurt și o undă pe ecran marchează detectarea unui cuvânt de activare. Cât timp asistentul ascultă, procesează sau răspunde, marginile ecranului se colorează discret și pulsează lent. Culoarea indică fluxul care răspunde. Panel Assistant atribuie o culoare fiecărui flux la prima utilizare de către un panou și o păstrează, astfel încât fluxul să aibă aceeași culoare pe toate panourile din casă. Nu ai nimic de configurat aici.

Dacă agentul conversațional al fluxului pune o întrebare suplimentară, panoul reia singur ascultarea, fără să mai fie nevoie să repeți cuvântul de activare.

<a id="announcements-and-starting-a-conversation"></a>

## Anunțuri și inițierea unei conversații

După activarea asistentului vocal, `assist_satellite.announce` redă un mesaj pe panou din orice automatizare sau script, opțional după un semnal sonor scurt. Acțiunea `assist_satellite.start_conversation` redă o solicitare și apoi ascultă răspunsul. Home Assistant permite această acțiune doar cu un agent conversațional care poate iniția singur conversații, funcție pe care agentul integrat nu o oferă. Ambele acțiuni presupun ca asistentul vocal să fie pornit. Pentru panouri fără microfon, consultă [Sinteză vocală](/ro/manage/text-to-speech/#play-an-announcement-with-the-voice-assistant-on) pentru alternativa REST mai simplă.

<a id="several-assistants-in-one-room"></a>

## Mai mulți asistenți în aceeași cameră

Dacă doi sateliți ai aceleiași instanțe Home Assistant aud același cuvânt de activare la cel mult două secunde distanță, Home Assistant suprimă dublura și răspunde un singur satelit. Regula se aplică tuturor sateliților din instanță, indiferent de zona Home Assistant, inclusiv unui panou și unui satelit pe care îl folosești deja. Atribuie-le cuvinte de activare diferite dacă vrei să alegi dispozitivul care răspunde într-o cameră comună.

<a id="the-dashboards-own-assist-button"></a>

## Butonul Assist al tabloului de bord

Începând cu versiunea 1.1.0 a aplicației, butonul Assist din Home Assistant poate porni asistentul vocal al panoului prin HTTP sau HTTPS dacă **Asistent vocal** este activat și microfonul este utilizabil. Dacă panoul nu oferă Assist nativ, Home Assistant deschide propria fereastră Assist.

Pentru înregistrarea din browser, Home Assistant trebuie încărcat prin HTTPS. Doar paginile cu aceeași origine ca Home Assistant pot folosi microfonul. Site-urile de la alte origini nu pot înregistra, nici dacă sunt încorporate în tabloul de bord. Detectarea cuvintelor de activare se suspendă cât timp o pagină înregistrează și se reia la final.

Pentru a opri înregistrarea din browser, dezactivează **Microfonul tabloului de bord** în **Configurare → Tablou de bord**. Setarea controlează doar înregistrarea din browser.

<a id="settings"></a>

## Setări

Pe lângă lista de cuvinte de activare, cardul **Voce** include câteva opțiuni de reglare.

- **Sensibilitate la activare** (**Wake sensitivity**) poate fi **Scăzută** (**Low**), **Normală** (**Normal**) sau **Ridicată** (**High**). **Ridicată** reduce pragul modelului de detectare. Panoul se activează mai ușor, dar crește și probabilitatea unei activări din greșeală. **Scăzută** cere o potrivire mai clară.
- **Câștig microfon (dB)** (**Microphone gain (dB)**) amplifică doar sunetul transmis către Home Assistant pentru transcriere. Sunetul analizat pentru detectarea cuvântului de activare rămâne la nivelul inițial. Mărește câștigul dacă activarea funcționează constant, dar comenzile rostite de la celălalt capăt al camerei sunt omise sau înțelese greșit.
- **Sursă audio** (**Audio source**) este sursa Android folosită pentru captura microfonului. Păstrează valoarea implicită (`voice_recognition`) dacă nu ai primit alte instrucțiuni.

<a id="troubleshooting"></a>

## Depanare

**Panoul nu se activează.** Verifică dacă **Asistent vocal** este activat și dacă termenul rostit este bifat la **Cuvinte de activare**. Încearcă nivelul **Ridicată** la **Sensibilitate la activare** și vorbește din locul din care folosești de obicei panoul, nu chiar lângă microfon.

**Panoul se activează, dar nu înțelege comanda.** Mărește puțin **Câștig microfon (dB)** și încearcă din nou. Câștigul afectează doar sunetul trimis pentru transcriere. Dacă antrenezi propriul cuvânt de activare, jurnalul panoului înregistrează și încercările care s-au apropiat de prag, cu scorul obținut. Așa poți vedea cât de aproape a fost detectarea unei rostiri nerecunoscute. Consultă ghidul despre [cuvinte de activare personalizate](/ro/manage/custom-wake-words/#testing-and-tuning).

**Entitatea satelit este indisponibilă sau dezactivată.** Verifică dacă panoul este conectat la Home Assistant și dacă **Asistent vocal** este activat. Dacă atât aplicația panoului, cât și integrarea au versiunea 1.0.0 sau mai recentă, reactivarea entității satelit Assist din Home Assistant poate porni asistentul vocal pe un panou conectat și compatibil. Această cale funcționează dacă integrarea a dezactivat entitatea pentru că asistentul vocal era oprit. Poți activa **Asistent vocal** și din pagina **Configurare** a panoului, dacă opțiunea apare acolo.
