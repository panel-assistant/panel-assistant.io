---
title: Cum funcționează
description: Ce instalează Panel Assistant pe panou și ce rămâne în Home Assistant.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

Panel Assistant are două componente: o integrare în Home Assistant și o aplicație pe fiecare panou. Integrarea instalează aplicația pentru tine. Începe cu ghidul [Primii pași](/ro/start/getting-started/).

<a id="in-home-assistant-the-integration"></a>

## Integrarea în Home Assistant

În Home Assistant 2026.11 sau o versiune mai nouă, instalează integrarea din Marketplace. Pentru versiunile de la 2026.8.3 până la 2026.10 inclusiv, [folosește HACS](/ro/home-assistant/custom-integration/).

Indică adresa de rețea a unui panou nou sau conectează panoul la laptop. Integrarea verifică panoul, instalează și pornește aplicația, apoi creează dispozitivul.

Dacă aplicația rulează deja pe un panou, integrarea adaugă panoul fără să reinstaleze aplicația.

Fiecare panou apare ca dispozitiv, cu starea și datele sale de diagnosticare. Administratorii pot deschide și interfața web proprie a unui panou din bara laterală Panel Assistant.

<a id="on-the-panel-the-app"></a>

## Aplicația de pe panou

- **Afișează tabloul de bord Home Assistant pe care îl folosești deja.** Cu filtrarea entităților, o opțiune care poate fi disponibilă la configurare, aplicația solicită doar entitățile folosite de tabloul de bord. Pe un panou ieftin, de această filtrare depinde în mare măsură dacă interfața răspunde cu întârziere sau fără.
- **Controlează componentele panoului.** Ecranul, LED-urile, butoanele, releele și senzorii cu care este echipat modelul tău apar în Home Assistant ca entități. Dacă o funcție lipsește, aplicația o omite sau o afișează ca indisponibilă și explică de ce.
- **Gestionează ecranul de pornire.** Aplicația înlocuiește ecranul de pornire al producătorului, pe care procedura de [dezinstalare](/ro/manage/removal-risks/#what-removal-does) încearcă să îl restabilească. Adaugă comenzi de navigare pe ecran dacă panoul nu are butoane și pune la dispoziție o pagină de stare în rețeaua ta.
- **Își revine singură** când ceva nu funcționează corect.

Unele modele au propriul [profil hardware](/ro/reference/profiles/), un fișier în format text simplu pe care îl poți edita în browser.

Un [panou compatibil](/ro/install/supported-panels/#what-a-panel-needs) fără profil propriu pornește cu profilul Generic. Acesta acoperă tabloul de bord, luminozitatea, sunetul, navigarea și senzorii Android standard, cum ar fi cei de lumină și de proximitate. Pentru LED-uri, butoane și relee ai nevoie de un profil pentru modelul tău, pe care îl poți [solicita sau scrie](/ro/install/supported-panels/#every-other-android-panel).

Pe unele pagini ale acestui site, aplicația apare sub numele ha-paneld. Este aceeași aplicație, așa că nu trebuie să instalezi nimic în plus.

<a id="where-the-pieces-live"></a>

## Unde găsești componentele

[Integrarea](https://github.com/panel-assistant/ha-integration) și [aplicația](https://github.com/panel-assistant/android) sunt gratuite, au codul sursă deschis și nu includ cod de la producători.

<a id="what-it-is-not"></a>

## Ce nu este Panel Assistant

Panel Assistant este conceput pentru panouri de perete dedicate, alimentate de la rețeaua electrică. Poate rula și pe tablete și telefoane, dar nu este conceput pentru ele. Folosește tablourile de bord pe care le ai deja și nu creează altele noi.

Panel Assistant nu este încă finalizat, iar suportul hardware variază în funcție de model. Verifică-ți modelul în [Este compatibil panoul meu?](/ro/install/supported-panels/)
