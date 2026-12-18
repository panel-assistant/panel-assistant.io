---
title: Cuvinte de activare personalizate
description: Cum antrenezi un model microWakeWord, îl imporți pe panou sau prin Panel Assistant și îi ajustezi parametrii.
---

Cele patru cuvinte de activare incluse folosesc modele [microWakeWord](https://github.com/kahrendt/microWakeWord). [Asistentul vocal](/ro/manage/voice-assistant/) al panoului poate folosi și modele microWakeWord compatibile, cuantizate și cu procesare în flux. Aici găsești pașii pentru antrenare, pregătirea manifestului, import și testare.

<a id="training-a-model"></a>

## Antrenarea unui model

microWakeWord este un proiect open-source independent, creat de Kevin Ahrendt și distribuit sub licența Apache-2.0. [Notebookul de antrenare](https://github.com/kahrendt/microWakeWord/blob/main/notebooks/basic_training_notebook.ipynb) este referința oficială și explică întregul proces. Pe scurt:

1. **Alege o expresie și generează exemple sintetice.** Specifici expresia țintă, iar notebookul folosește [piper-sample-generator](https://github.com/rhasspy/piper-sample-generator) pentru a sintetiza până la 1.000 de rostiri cu voci diferite.
2. **Diversifică exemplele.** Notebookul aplică egalizare, distorsiune, modificări de înălțime a vocii și convoluție cu răspunsul la impuls al unei încăperi. Adaugă și zgomot de fond și muzică din seturile audio de exemplu, astfel încât modelul să nu învețe doar să recunoască o singură înregistrare curată.
3. **Antrenează modelul.** Modelul se antrenează pentru un număr configurabil de pași. Apoi este convertit din forma fără procesare în flux în cea pe care o rulează panoul. Conform notebookului, antrenarea în Google Colab este posibilă, dar vizibil mai lentă decât pe un GPU local.
4. **Exportă modelul.** Modelul antrenat se exportă ca fișier TensorFlow Lite cuantizat, cu procesare în flux. Acesta este fișierul `.tflite` pe care îl vei importa.

Dacă există deja un model pentru expresia ta, descarcă manifestul JSON și modelul corespunzător dintr-o sursă de încredere. [Depozitul ESPHome cu modele pentru cuvinte de activare](https://github.com/esphome/micro-wake-word-models), sub licența Apache-2.0, publică perechi în `models/v2/`. Panoul verifică în continuare dacă motorul său poate rula modelul. Notebookul descrie modelele antrenate cu seturile de date de exemplu ca fiind potrivite pentru uz personal, necomercial.

<a id="writing-the-manifest"></a>

## Scrierea manifestului

Fiecare cuvânt de activare are nevoie de un mic manifest JSON lângă fișierul `.tflite`. Pornește de la formatul ESPHome microWakeWord versiunea 2. Manifestul trebuie să respecte și limitele panoului.

- `"type"` are valoarea `"micro"`.
- `"model"` este numele fișierului `.tflite`, fără cale de director.
- `"micro"` conține `probability_cutoff` (între 0 și 1), `feature_step_size` (număr întreg pozitiv, în milisecunde) și `sliding_window_size` (număr întreg pozitiv). Aplicația de panou și integrarea 1.1 impun limite de 1–30 ms, respectiv 1–1.000 de scoruri. Modelele incluse folosesc un pas de 10 ms pentru extragerea caracteristicilor.

Printre câmpurile opționale se numără `wake_word` (eticheta din interfață, implicit ID-ul cuvântului de activare), `author`, `website`, `trained_languages`, `version` și `micro.tensor_arena_size` (cel mult 1 MiB). Câmpul `minimum_esphome_version` din exemplu conține metadate ESPHome.

Iată manifestul inclus pentru Hey Jarvis, ca exemplu de structură:

```json
{
  "type": "micro",
  "wake_word": "Hey Jarvis",
  "author": "Kevin Ahrendt",
  "website": "https://www.kevinahrendt.com/",
  "model": "hey_jarvis.tflite",
  "trained_languages": ["en"],
  "version": 2,
  "micro": {
    "probability_cutoff": 0.97,
    "feature_step_size": 10,
    "sliding_window_size": 5,
    "tensor_arena_size": 22860,
    "minimum_esphome_version": "2024.7.0"
  }
}
```

<a id="choosing-probability_cutoff-and-sliding_window_size"></a>

### Alegerea valorilor pentru `probability_cutoff` și `sliding_window_size`

Ambele valori influențează compromisurile dintre activările false și cele ratate. Nu există o valoare potrivită pentru toate modelele.

- **`probability_cutoff`** este pragul de încredere pe care modelul trebuie să-l depășească pentru a semnala o detecție. Dacă îl ridici, panoul reacționează mai rar la sunete asemănătoare expresiei, dar poate rata o rostire reală, mai slabă sau mai puțin articulată. Dacă îl cobori, efectul este invers. Modelele incluse folosesc valori în jur de `0.97`. Notebookul recomandă să ajustezi pragul după ce observi cum se comportă modelul antrenat.
- **`sliding_window_size`** stabilește câte scoruri consecutive ale modelului intră în medie înainte ca panoul să confirme activarea. O fereastră mai mică reacționează mai repede, dar este mai sensibilă la un vârf izolat de zgomot. O fereastră mai mare netezește vârfurile, cu prețul unei activări puțin mai lente.

Pornește de la valorile recomandate în documentația modelului sau de cele obținute la rularea notebookului. După import, ajustează-le folosind jurnalul panoului pentru detecțiile aproape reușite, descris la [Testare și ajustare](#testing-and-tuning).

<a id="importing-the-model"></a>

## Importul modelului

<a id="from-the-panels-configure-page"></a>

### Din pagina Configurare a panoului

Folosește această metodă pe un panou cu microfon ale cărui cuvinte de activare le gestionezi local. În **Configurare**, caută **Importă un cuvânt de activare antrenat** pe cardul **Voce**. Extinde setările avansate dacă sunt restrânse. Dacă în **Configurare** apare **Editare Toate panourile (All panels)**, fă importul din **Toate panourile → Setări**. Selectează împreună manifestul `.json` și fișierul `.tflite`, apoi apasă **Importă**. În aplicația de panou 1.0.7, un import la distanță deschis direct pe un panou în modul **Hardened** necesită aprobarea pe panoul respectiv. Panoul validează modelul cu propriul motor. Dacă validarea eșuează, copia importată anterior cu același ID rămâne în vigoare. Limitele sunt de 16 KiB pentru manifest și 2 MiB pentru model.

Această metodă stabilește ID-ul după numele fișierului `.tflite`. Transformă numele fără extensie în litere mici, înlocuiește grupurile de caractere din afara intervalelor a–z și 0–9 cu liniuțe de subliniere, elimină liniuțele de subliniere de la capete și păstrează cel mult 64 de caractere. ID-ul trebuie să înceapă cu o literă. Un import nu poate folosi ID-ul unui model inclus. Dacă importul reușește și folosește același ID, înlocuiește copia importată anterior pe acel panou.

În aplicația 1.0.7, dacă interfața este în engleză, caută **Configure → Voice → Import trained wake word**, apasă **Import** și folosește **Wake words** și **Wake word pipelines** pentru selecție.

După importul local, poți selecta cuvântul de activare. Bifează-l în **Cuvinte de activare** și alege-i fluxul în **Fluxuri pentru activarea vocală**. Când Home Assistant primește configurația vocală actualizată a panoului, modelul apare și în lista de cuvinte de activare a entității Assist a panoului.

<a id="on-several-panels"></a>

### Pe mai multe panouri

**Cu integrarea 1.1 și aplicații de panou compatibile.** În bara laterală Panel Assistant, deschide **Toate panourile → Setări** și caută cardul **Asistent vocal**. Extinde-i setările avansate. În **Adaugă un cuvânt de activare**, selectează **Importă un cuvânt de activare antrenat…**, apasă **Adaugă**, apoi selectează fișierele `.json` și `.tflite` împreună. Această metodă stabilește ID-ul după numele fișierului `.json`. Dacă folosești și importul local, dă-le ambelor fișiere același nume înainte de extensie.

Panel Assistant verifică fișierele încărcate și păstrează copia partajată în Home Assistant. Trimite modelul, la conectare, panourilor compatibile cu microfon care urmează setările vocale partajate. Fiecare panou verifică modelul cu propriul motor. Panel Assistant selectează cuvântul și la nivel central, dacă mai este loc în lista de cuvinte selectate. Verifică selecția în **Cuvinte de activare** și alege fluxul în același card. Dacă Panel Assistant păstrează deja alte fișiere cu acel ID, elimină mai întâi cuvântul partajat sau importă o pereche cu un ID nou.

**Cu aplicația de panou și integrarea la versiunea 1.0.7.** Un import făcut direct pe panou rămâne pe acel panou. Pentru a partaja modelul, selectează un panou din bara laterală Panel Assistant și deschide **Configure** de acolo. După ce panoul validează modelul, Panel Assistant păstrează o copie partajată și o trimite altor panouri compatibile cu microfon. Un import mai nou din bara laterală, cu același ID, poate înlocui copia partajată anterior. Pentru a folosi cuvântul de activare, selectează-l pe fiecare panou și alege fluxul pe fiecare în parte.

Dacă Panel Assistant găsește un model diferit cu ID-ul partajat și nu îl recunoaște drept o copie partajată anterior, păstrează acel model și semnalează remedierea [Cuvânt de activare păstrat](/ro/home-assistant/repairs/#wake-word-kept). Dacă panoul respinge modelul la instalare, caută [Cuvânt de activare refuzat](/ro/home-assistant/repairs/#wake-word-refused) și citește motivul. Lipsa conexiunii sau o comandă de instalare neacceptată poate produce doar un avertisment.

<a id="testing-and-tuning"></a>

## Testare și ajustare

În Home Assistant, alege **Vizitează** pe pagina dispozitivului panoului și deschide **Jurnale** (**Logs** în interfața în engleză). Dacă poți accesa direct panoul pe portul implicit, folosește `http://<panel>:8888/logs`. În Panel Assistant 1.1 poți deschide și **Toate panourile → Jurnale** și filtra după jurnalul **Aplicație** al panoului. Asigură-te că jurnalul afișează mesajele informative. În jurnalul local în engleză, filtrul este **Info+**. În bara laterală 1.1, nivelul este **Informare**. Rostește un cuvânt de activare selectat în timp ce asistentul vocal ascultă. Aplicația poate înregistra o detecție aproape reușită, de exemplu `wake word my_wake_word heard at 0.86, short of its cutoff`. Mesajul arată cel mai mare scor mediu din acea încercare. Dacă scorurile rămân în repetate rânduri puțin sub prag, încearcă o valoare `probability_cutoff` ceva mai mică în manifest sau mărește **Sensibilitate la activare** pe cardul **Voce** al panoului (**Wake sensitivity** pe cardul **Voice** în interfața în engleză). Dacă nu apare nicio detecție aproape reușită, verifică dacă microfonul funcționează și dacă ai selectat cuvântul de activare. Pentru scoruri sub pragul de diagnosticare, aplicația nu scrie o astfel de linie în jurnal. Dacă recunoașterea tot nu funcționează bine, folosește exemple de antrenare mai variate. În Panel Assistant 1.1, [înregistrările dinaintea activării](/ro/manage/voice-assistant/#înregistrări-dinaintea-activării) păstrează sunetul dinaintea activărilor care inițiază o conversație. Poți auzi ce a declanșat panoul și poți descărca înregistrările ca fișiere WAV împreună cu cuvintele de activare și scorurile lor.
