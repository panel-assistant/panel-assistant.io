---
title: 'Ricerca e interoperabilità'
description: 'Panel Assistant nasce per mantenere in uso in modo sicuro hardware ancora valido e offrire ai produttori un’alternativa allo sviluppo di un proprio supporto per Home Assistant.'
sourceCommit: cc85f9d0a3bdc5a3eda1ab6e10a6fd72766afdb6
---

Panel Assistant nasce per mantenere in uso in modo sicuro hardware ancora valido e offrire ai produttori un’alternativa allo sviluppo di un proprio supporto per Home Assistant.

Molti pannelli a parete sono venduti per funzionare con il servizio di un solo produttore e restano inutilizzati quando il servizio viene dismesso o il prodotto viene abbandonato. L'hardware funziona ancora. Senza un modo per riutilizzarlo, finisce in discarica. Panel Assistant permette a chi possiede uno di questi dispositivi di usarvi la propria plancia di Home Assistant.

L'obiettivo a lungo termine è offrire una soluzione universale con un'unica integrazione aperta che qualsiasi produttore possa adottare per far funzionare il proprio pannello con Home Assistant senza dover scrivere o mantenere codice proprio. Il progetto usa semplici profili di testo per descrivere il dispositivo e offrire a chi lo possiede un accesso ragionevole all'hardware per cui ha pagato. Il codice è aperto, i profili sono leggibili e chi possiede il pannello può vedere che cosa è in grado di fare.

**I nostri principi**

- **Hardware di proprietà.** Il lavoro riguarda i dispositivi che l'operatore possiede o che è esplicitamente autorizzato a modificare. L'accesso a dispositivi o account di altre persone è escluso.
- **Rispetto delle scelte del produttore entro i limiti delle aspettative dell'acquirente.** Seguiamo le decisioni del produttore in materia di sicurezza con una sola eccezione. Se una politica elimina una funzionalità per cui l'utente finale ha pagato in buona fede e che poteva ragionevolmente aspettarsi di usare, il proprietario dovrebbe poterla recuperare su hardware di sua proprietà. Il caso più evidente è quello di un prodotto abbandonato dal produttore.
- **La sicurezza viene prima.** La sicurezza guida il progetto e ha la priorità sulle funzionalità. Un dispositivo riutilizzato dovrebbe essere più sicuro di prima. Vogliamo offrire una protezione superiore a quella del firmware precedente mantenendo il progetto aggiornato e aperto laddove quel firmware non viene più aggiornato. Manteniamo l'app e l'integrazione e applichiamo le patch. Limitiamo l'accesso a ogni sensore in grado di trasmettere informazioni personali o sensibili fuori dal dispositivo, così che un profilo conceda solo l'accesso necessario alla plancia. Diamo la precedenza ai microfoni, che rappresentano il rischio di esposizione più immediato su un dispositivo a parete, seguiti dalle fotocamere. Applichiamo le stesse restrizioni a qualunque sensore in grado di inviare all'esterno dati identificabili o privati. A ogni rilascio ci imponiamo di superare il livello di protezione di partenza.
- **Documentazione aperta.** Pubblichiamo metodi, profili, risultati e limiti. Rendiamo pubbliche tutte le tecniche che usiamo. Questa trasparenza permette ai proprietari di fare scelte informate e ai produttori e alla comunità di esaminare il nostro lavoro.
- **Solo per usi costruttivi.** Il progetto è destinato a scopi leciti di interoperabilità, riparazione, conservazione e formazione. Sono esclusi l'accesso non autorizzato, l'elusione delle protezioni su hardware che non si possiede e la distribuzione di chiavi o credenziali dei produttori.

Panel Assistant è un progetto open source con licenza Apache 2.0. Accogliamo volentieri i contributi.
