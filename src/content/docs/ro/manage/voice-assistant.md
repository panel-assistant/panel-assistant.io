---
title: Asistent vocal
description: Activează asistentul vocal al panoului pentru Assist din Home Assistant, alege cuvintele de activare și fluxurile și rezolvă problemele frecvente.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Un panou cu microfon poate primi comenzi vocale pentru [Assist](https://www.home-assistant.io/voice_control/) din Home Assistant și poate reda vocal răspunsurile.

<a id="turn-it-on"></a>

## Activează asistentul vocal

Ai nevoie de un flux Assist care să includă atât transcriere vocală, cât și sinteză vocală. Home Assistant numește fluxul „asistent”, iar cel pe care îl creează pentru tine poate să nu includă niciuna dintre aceste funcții. Pentru a le adăuga, urmează [documentația Assist din Home Assistant](https://www.home-assistant.io/voice_control/).

1. Apasă **Vizitează** pe pagina dispozitivului corespunzător panoului din Home Assistant, apoi deschide **Configurare**.
2. Pe cardul **Voce**, activează **Asistent vocal**. Este posibil să fie deja activat după o instalare nouă.
3. Alege cuvintele de activare:
   - **Dacă pe cardul Voce apare Modifică în Toate panourile**, deschide **Toate panourile → Setări** din bara laterală Panel Assistant. Bifează cuvintele de activare pe cardul **Asistent vocal**.
   - **În caz contrar**, bifează-le la **Cuvinte de activare** pe cardul **Voce** al panoului.
4. Pentru a atribui unui cuvânt de activare un flux propriu, de exemplu pentru altă limbă, extinde setările avansate ale cardului respectiv. Pe cardul **Voce** al panoului, folosește **Fluxuri pentru cuvintele de activare**.

Dacă nu apare comutatorul **Asistent vocal**, panoul nu raportează prezența unui microfon. Pe [pagina hardware](/ro/hardware/) a panoului poți găsi informații despre microfon și difuzor.

Dezactivează **Asistent vocal** pentru ca panoul să nu mai aștepte un cuvânt de activare. O altă funcție, de exemplu captarea sunetului ambiental de către camera video, poate folosi în continuare microfonul.

Pentru a opri orice ascultare, folosește [**Dezactivarea microfonului**](#settings) (Panel Assistant 1.1 cu aplicația de panou 1.1). Cu aplicația de panou 1.0, dezactivează **Asistent vocal** și, dacă apare, **Cameră** pe pagina **Configurare**.

<a id="wake-words-and-pipelines"></a>

## Cuvinte de activare și fluxuri Assist

Panoul include cuvintele de activare **Okay Nabu**, **Hey Jarvis**, **Hey Mycroft** și **Alexa**. Poți folosi mai multe simultan sau poți adăuga și [regla](/ro/manage/custom-wake-words/#testing-and-tuning) [cuvinte de activare personalizate](/ro/manage/custom-wake-words/). Fiecare cuvânt de activare folosește fluxul preferat din Home Assistant dacă nu alegi altul.

- **Panel Assistant 1.1 cu aplicația de panou 1.1:** panourile cu microfon folosesc o listă comună de cuvinte de activare și fluxuri. Inițial, lista include cuvintele pe care le folosesc deja aceste panouri, așa că un panou poate începe să detecteze un cuvânt nou. Odată creată lista, nu mai poți modifica cuvintele de activare din setările entității Assist.
- **Aplicația de panou 1.0:** fiecare panou își păstrează propriile cuvinte de activare și fluxuri pe pagina Configurare.
- **Panel Assistant 1.0:** poți modifica și din **Setări > Asistenți vocali** cuvintele de activare, dar nu și fluxurile lor.

Panoul detectează singur cuvintele de activare. Cât timp asistentul vocal așteaptă un astfel de cuvânt, panoul nu trimite sunet către Home Assistant.

După activare, panoul trimite sunet până când termini de rostit comanda. Dacă este activată opțiunea [**Păstrează înregistrările dinaintea activării**](#wake-clips), panoul trimite și cele 3 secunde de sunet dinaintea activării.

Începând cu versiunea 1.1.0-rc2, și opțiunea **Voce de nouă generație** din Home Assistant Labs determină panoul să trimită acele 3 secunde. În acest caz, rostește cuvântul de activare și comanda fără pauză, deoarece panoul nu redă niciun sunet de activare.

Întrebările suplimentare, conversațiile inițiate de o automatizare și butonul Assist din tabloul de bord nu necesită un cuvânt de activare. Înregistrarea din tabloul de bord și captarea sunetului ambiental de către camera video pot folosi și ele microfonul.

<a id="during-a-conversation"></a>

## În timpul unei conversații

Când aude un cuvânt de activare, panoul emite un semnal sonor și afișează o undă pe ecran. Marginile ecranului pulsează într-o culoare care identifică fluxul. Dacă agentul pune o întrebare suplimentară, panoul reia ascultarea fără să fie nevoie să repeți cuvântul de activare. O lumină portocalie constantă pe marginile ecranului înseamnă că se redă un anunț sau că panoul sună pentru un apel de intrare.

În Panel Assistant 1.1, volumul playerelor media care redau conținut în zona panoului este redus sau oprit, apoi restabilit. Pentru a opri acest comportament, deschide pasul **Voce** din opțiunile panoului în Home Assistant. Dezactivează **Redu volumul celorlalte playere din această zonă cât timp panoul ascultă**.

Dacă două dispozitive raportează același cuvânt de activare la cel mult două secunde distanță, doar unul răspunde, chiar dacă dispozitivele se află în zone diferite. Dintre panourile din aceeași zonă cu versiunea 1.1.0-rc2 a aplicației panoului, răspunde cel care a auzit cel mai bine cuvântul.

Pentru a alege care răspunde, atribuie-le cuvinte de activare diferite. Dacă folosesc lista comună **Toate panourile**, dezactivează **Asistent vocal** pe cel care nu trebuie să răspundă.

<a id="announcements-and-starting-a-conversation"></a>

## Anunțuri și inițierea unei conversații

Aceste acțiuni necesită ca **Asistent vocal** să fie activat:

- **`assist_satellite.announce`** redă vocal un mesaj, opțional după un semnal sonor.
- **`assist_satellite.start_conversation`** redă vocal o solicitare, apoi ascultă răspunsul. Agentul conversațional trebuie să accepte această funcție, iar cel integrat în Home Assistant nu o acceptă.

Dacă panoul nu are microfon sau asistentul vocal este oprit, folosește [sinteza vocală](/ro/manage/text-to-speech/#use-a-text-to-speech-voice).

Începând cu versiunea 1.1.0-rc2, cardul **Panel Assistant Anunț** poate transmite anunțuri către panourile tale sau le poate apela. Pentru aceasta, pe telefon sau computer trebuie să deschizi Home Assistant prin HTTPS, chiar și acasă. Tabloul de bord al panoului nu necesită HTTPS.

<a id="the-dashboards-own-assist-button"></a>

## Butonul Assist al tabloului de bord

Începând cu versiunea 1.1 a aplicației de panou, butonul Assist din Home Assistant poate porni asistentul vocal al panoului prin HTTP sau HTTPS. **Asistent vocal** trebuie să fie activat, iar microfonul trebuie să poată fi folosit. În caz contrar, Home Assistant deschide propria fereastră Assist. Dacă microfonul este dezactivat, panoul spune că nu poate asculta.

Începând cu versiunea 1.1 a aplicației de panou, o pagină din tabloul de bord poate înregistra dacă Home Assistant este încărcat prin HTTPS. Detectarea cuvintelor de activare se suspendă cât timp o pagină înregistrează. Pentru a opri înregistrarea din tabloul de bord, dezactivează **Microfonul tabloului de bord** în Configurare → Tablou de bord.

<a id="settings"></a>

## Setări

Extinde setările avansate ale cardului **Voce** pentru a vedea aceste opțiuni:

- **Sensibilitate la activare:** Scăzută, Normală sau Ridicată. Cu sensibilitatea ridicată, panoul se activează mai ușor, dar și mai des din greșeală.
- **Câștig microfon (dB):** mărește-l dacă panoul se activează, dar înțelege greșit comenzile rostite de la celălalt capăt al camerei.
- **Sursă audio:** păstrează valoarea **Recunoaștere vocală** dacă nu ai primit alte instrucțiuni.

Panel Assistant 1.1 și aplicația de panou 1.1 adaugă următoarele setări pe cardul Voce:

- **Dezactivarea microfonului:** oprește orice ascultare pe panou, inclusiv detectarea cuvântului de activare, Assist, captarea sunetului ambiental de către camera video și înregistrarea din paginile tabloului de bord. Comutatorul apare și pe dispozitivul panoului în Home Assistant.
- **Senzor de zgomot din cameră** (oprit implicit): pune la dispoziție senzorul „Nivelul de zgomot din cameră”, care indică în decibeli cu cât depășește zgomotul nivelul de referință măsurat de panou în liniște. Nu se înregistrează și nu se trimite sunet. Senzorul folosește microfonul chiar și când asistentul vocal este oprit.
- **Volum adaptiv pentru voce** (oprit implicit): redă răspunsurile și anunțurile mai încet într-o cameră liniștită. Senzorul de zgomot din cameră trebuie să fie pornit. **Volum adaptiv în liniște (%)** stabilește nivelul de redare, implicit 70% din volumul panoului.

<a id="wake-clips"></a>

## Înregistrări dinaintea activării

**Păstrează înregistrările dinaintea activării** îți permite să auzi ce a declanșat activarea panoului. Opțiunea trimite către Home Assistant cele 3 secunde de sunet dinaintea fiecărei activări care inițiază o conversație.

Sunt necesare Panel Assistant 1.1 și aplicația de panou 1.1. Opțiunea apare numai când panoul este conectat la Panel Assistant.

1. Direct pe panou sau pe pagina sa Configurare din Panel Assistant, extinde setările avansate ale cardului **Voce**.
2. Alege să păstrezi înregistrări timp de 1 oră, 1 zi sau 7 zile. Colectarea se oprește apoi automat.
3. Pe pagina Configurare din Panel Assistant, poți reda, descărca sau șterge înregistrările.

Home Assistant șterge fiecare înregistrare la aproximativ 30 de zile după ce o primește. Copiile de rezervă Home Assistant nu includ înregistrările.

<a id="troubleshooting"></a>

## Depanare

**Panoul nu se activează niciodată.** Verifică dacă **Asistent vocal** este activat și dacă ai bifat cuvântul de activare. Apoi setează [**Sensibilitate la activare**](#settings) la Ridicată.

**Panoul se activează, dar nu înțelege comanda sau afișează „Nu am înțeles”.** Verifică dacă fluxul cuvântului de activare include atât transcriere vocală, cât și sinteză vocală. Apoi mărește puțin [**Câștig microfon (dB)**](#settings).

**Entitatea Assist este indisponibilă sau dezactivată.** Verifică dacă panoul este conectat la Home Assistant și dacă **Asistent vocal** este activat. Panel Assistant dezactivează entitatea când un panou conectat și compatibil raportează că asistentul vocal este oprit.
