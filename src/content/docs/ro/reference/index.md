---
title: Referințe
description: Documentație tehnică pentru aplicația de pe panou, cu entitățile Home Assistant, profilurile de dispozitiv, măsurile de securitate și instrucțiunile de compilare.
sidebar:
  label: Prezentare generală
  order: 0
---

Aceste pagini descriu funcționarea internă a aplicației de pe panou, interfețele pe care le oferă, formatul profilurilor pentru fiecare model și deciziile de securitate care stau la baza lor. Puteți instala și folosi Panel Assistant fără această documentație.

<a id="interfaces"></a>

## Interfețe

- [Referință pentru comenzi și Home Assistant](/ro/reference/api/) prezintă entitățile și serviciile pentru automatizarea unui panou, precum și paginile și punctele de acces HTTP ale panoului (portul implicit 8888).
- [Măsuri de securitate](/ro/reference/security/) descrie modelul de încredere, suprafața de atac și deciziile luate.

<a id="device-profiles"></a>

## Profiluri de dispozitiv

- [Profiluri de panou utilizate în timpul rulării](/ro/reference/profiles/) explică ce este un profil și cum îl scrieți, îl testați și îl activați.
- [Formatul și compatibilitatea profilurilor](/ro/reference/profiles/format/) documentează toate câmpurile din schema 2.
- [Testarea și depanarea profilurilor](/ro/reference/profiles/testing/) prezintă testele pe hardware, în ordine, și pașii de recuperare.
- [Distribuirea și trimiterea profilurilor](/ro/reference/profiles/sharing/) descrie proveniența, schimbul în siguranță și cerințele pentru includerea în aplicație.
- [Arhitectura profilurilor de dispozitiv](/ro/reference/profiles/architecture/) arată cum găsește aplicația profilurile, cum le asociază cu dispozitivele și cum le activează.
- [Profiluri de panou din comunitate](/ro/reference/profiles/community/) sunt disponibile pentru panourile ale căror profiluri nu sunt incluse în aplicație.
  - [Echo Show 5 Gen 2 (LineageOS)](/ro/reference/profiles/community/echo-show-5-gen2/)
  - [JBL Link View (opal)](/ro/reference/profiles/community/jbl-link-view/)
  - [Lenovo Smart Clock 2 (CD-24502F)](/ro/reference/profiles/community/lenovo-smart-clock-2/)
  - [Lenovo Smart Display 7, 8 și 10](/ro/reference/profiles/community/lenovo-smart-display/)
  - [Lenovo ThinkSmart View (LineageOS)](/ro/reference/profiles/community/lenovo-thinksmart-view/)
  - [Sunworld YC-SM55P](/ro/reference/profiles/community/sunworld-yc-sm55p/)

<a id="the-code"></a>

## Codul

- [Mediul de dezvoltare](/ro/reference/development-environment/) descrie instrumentele, scripturile de compilare și regulile de semnare pentru un fork.
- [Turul codului pe DeepWiki](https://deepwiki.com/panel-assistant/android) prezintă structura codului sursă ha-paneld.
