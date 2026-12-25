---
title: Cuvinte de activare personalizate
description: Importă un model microWakeWord pe panouri, testează-l, ajustează-l sau antrenează-ți propriul model.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Ai nevoie de două fișiere. Unul este manifestul, un mic fișier `.json` care descrie modelul. Celălalt este modelul [microWakeWord](https://github.com/kahrendt/microWakeWord) corespunzător, cuantizat și cu procesare în flux, într-un fișier `.tflite`.

Descarcă o pereche de fișiere corespunzătoare dintr-o sursă de încredere, de exemplu din `models/v2/` din [depozitul ESPHome cu modele pentru cuvinte de activare](https://github.com/esphome/micro-wake-word-models). Sau [antrenează-ți propriul model](#training-a-model).

<a id="importing-the-model"></a>

## Importul modelului

Pe un panou cu microfon, deschide **Configurare**. Dacă pe cardul **Voce** apare **Modifică în Toate panourile**, fă importul pentru toate panourile. În caz contrar, fă importul pe un singur panou.

<a id="on-all-panels-panel-assistant-11"></a>

### Pe toate panourile (Panel Assistant 1.1)

1. În bara laterală Panel Assistant, deschide **Toate panourile → Setări**.
2. Extinde setările avansate ale cardului **Asistent vocal**. În **Adaugă un cuvânt de activare**, alege **Importă un cuvânt de activare antrenat…** și apasă **Adaugă**.
3. Selectează împreună fișierele `.json` și `.tflite`.
4. Verifică dacă noul cuvânt este bifat în **Cuvinte de activare**, apoi alege-i [fluxul](/ro/manage/voice-assistant/#wake-words-and-pipelines) în **Pornește** pe același card.

Panel Assistant trimite modelul panourilor compatibile cu microfon care folosesc setările vocale partajate, pe măsură ce se conectează.

ID-ul cuvântului de activare provine din numele fișierului `.json`. Dacă există deja alte fișiere cu acel ID, urmează pașii din [Înlocuirea unui cuvânt de activare partajat](#replacing-a-shared-wake-word).

<a id="on-one-panel"></a>

### Pe un singur panou

Dacă faci importul din bara laterală Panel Assistant, modelul este partajat și cu alte panouri compatibile cu microfon. Importul poate înlocui un model partajat cu același ID. Pentru a importa modelul doar pe acest panou, deschide panoul direct la `http://<panel>:8888`.

1. Pe pagina **Configurare** a panoului, caută **Importă un cuvânt de activare antrenat** în setările avansate ale cardului **Voce**.
2. Selectează împreună fișierele `.json` și `.tflite`, apoi apasă **Importă**. Dacă ai deschis direct de pe alt dispozitiv un panou în modul Hardened, aprobă importul pe panoul respectiv.
3. Bifează cuvântul de activare în **Cuvinte de activare** și alege-i fluxul în **Fluxuri pentru cuvintele de activare**. În versiunea 1.0, fă acest lucru pe fiecare panou care trebuie să folosească acel cuvânt.

Aici, ID-ul provine din numele fișierului `.tflite`. Trebuie să înceapă cu o literă și nu poate fi identic cu ID-ul unui cuvânt de activare inclus. Dacă imporți din nou un model cu același ID, acesta înlocuiește copia anterioară, cu excepția cazului în care panoul nu poate rula noul model.

Manifestul poate avea cel mult 16 KiB, iar modelul cel mult 2 MiB.

<a id="if-a-panel-does-not-take-the-model"></a>

### Dacă un panou nu acceptă modelul

În secțiunea Remedieri din Home Assistant, caută [Cuvânt de activare păstrat](/ro/home-assistant/repairs/#wake-word-kept) sau [Cuvânt de activare refuzat](/ro/home-assistant/repairs/#wake-word-refused). Pentru un panou care nu este conectat, este posibil să nu apară nicio remediere.

<a id="replacing-a-shared-wake-word"></a>

### Înlocuirea unui cuvânt de activare partajat

În Panel Assistant 1.1:

1. Redenumește fișierul `.json`. Nu este suficient să redenumești doar fișierul `.tflite`.
2. Deschide **Toate panourile → Setări**, apoi importă ambele fișiere în setările avansate ale cardului **Asistent vocal**.
3. În **Pornește**, alege pentru noul cuvânt aceeași opțiune ca pentru cel vechi, apoi debifează cuvântul vechi. Dacă ambele apar cu același nume, cel vechi este deasupra celui nou.
4. După ce noul cuvânt funcționează pe panouri, selectează **Elimină** pentru cel vechi. Acesta va fi eliminat de pe toate panourile. Dacă noul cuvânt nu funcționează, bifează din nou cuvântul vechi și alege-i din nou opțiunea din **Pornește**.

<a id="testing-and-tuning"></a>

## Testare și ajustare

1. În Panel Assistant 1.1, deschide **Toate panourile → Jurnale** și filtrează după jurnalul **Aplicație** al panoului. În versiunea 1.0, deschide `http://<panel>:8888/logs`.
2. Afișează mesajele de nivel **Informare**, apoi rostește cuvântul de activare în timp ce asistentul vocal ascultă.
3. Caută o detecție aproape reușită, adică un scor sub prag. Un exemplu este `wake word my_wake_word heard at 0.86, short of its cutoff`.

**Scorurile rămân adesea puțin sub prag:** mărește valoarea setării **Sensibilitate la activare** pe cardul **Voce**. Sau redu puțin valoarea `probability_cutoff` din manifest.

**Asistentul se activează din greșeală:** redu valoarea setării **Sensibilitate la activare** sau mărește valoarea `probability_cutoff`. În Panel Assistant 1.1, ascultă [înregistrările de activare](/ro/manage/voice-assistant/#wake-clips) ca să auzi ce a declanșat activarea.

**Nu apare nicio detecție aproape reușită:** verifică dacă microfonul funcționează și dacă ai selectat cuvântul de activare. Scorurile foarte mici nu apar în jurnal.

**Recunoașterea este în continuare slabă:** antrenează din nou modelul cu exemple mai variate.

După ce modifici manifestul sau modelul, importă din nou ambele fișiere. Pentru un cuvânt de activare partajat în versiunea 1.1, urmează pașii din [Înlocuirea unui cuvânt de activare partajat](#replacing-a-shared-wake-word).

<a id="training-a-model"></a>

## Antrenarea unui model

Urmează instrucțiunile din [notebookul de antrenare microWakeWord](https://github.com/kahrendt/microWakeWord/blob/main/notebooks/basic_training_notebook.ipynb) creat de Kevin Ahrendt. Tu alegi expresia, iar notebookul generează exemple de rostire, antrenează modelul și exportă un fișier `.tflite`. Apoi [scrie manifestul modelului](#writing-the-manifest).

Potrivit notebookului, modelele antrenate cu seturile de date oferite ca exemplu sunt potrivite pentru uz personal, necomercial.

<a id="writing-the-manifest"></a>

## Scrierea manifestului

Adaptează acest exemplu, manifestul inclus pentru Hey Jarvis, la modelul tău:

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

| Câmp                  | Valoare                                                                                                                                                                                       |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `type`                | `micro`                                                                                                                                                                                       |
| `model`               | Numele fișierului `.tflite`, fără calea directorului                                                                                                                                          |
| `probability_cutoff`  | Între 0 și 1. O valoare mai mare înseamnă mai puține activări false, dar mai multe activări ratate. Modelele incluse folosesc valori între `0.9` și `0.97`.                                   |
| `feature_step_size`   | Număr întreg de milisecunde, între 1 și 30 în versiunea 1.1. Modelele incluse folosesc 10.                                                                                                    |
| `sliding_window_size` | Numărul de scoruri pentru care se calculează media, între 1 și 1.000 în versiunea 1.1. O valoare mai mică permite o reacție mai rapidă, iar una mai mare filtrează mai bine zgomotele scurte. |
| `wake_word`           | Opțional. Numele afișat în setări. Implicit, se afișează ID-ul.                                                                                                                               |
| `tensor_arena_size`   | Opțional, cel mult 1 MiB                                                                                                                                                                      |

Câmpurile `author`, `website`, `trained_languages` și `version` sunt și ele opționale. Câmpul `minimum_esphome_version` conține metadate ESPHome. Pornește de la valorile pentru prag și dimensiunea ferestrei recomandate în documentația modelului sau la rularea notebookului.
