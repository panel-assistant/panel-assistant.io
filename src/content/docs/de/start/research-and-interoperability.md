---
title: 'Forschung und Interoperabilität'
description: 'Panel Assistant soll dafür sorgen, dass leistungsfähige Hardware sicher weitergenutzt werden kann. Zugleich bietet das Projekt Herstellern eine Möglichkeit, Home Assistant zu unterstützen, ohne dafür selbst eine Lösung entwickeln zu müssen.'
sourceCommit: cc85f9d0a3bdc5a3eda1ab6e10a6fd72766afdb6
---

Panel Assistant soll dafür sorgen, dass leistungsfähige Hardware sicher weitergenutzt werden kann. Zugleich bietet das Projekt Herstellern eine Möglichkeit, Home Assistant zu unterstützen, ohne dafür selbst eine Lösung entwickeln zu müssen.

Viele Wandpanels werden für den Dienst eines einzigen Herstellers verkauft. Stellt der Hersteller diesen Dienst ein oder gibt er das Produkt auf, bleiben die Panels ohne Einsatzzweck zurück. Die Hardware funktioniert weiterhin. Ohne neue Verwendung landet sie auf der Deponie. Mit Panel Assistant können Besitzer stattdessen ihr eigenes Home Assistant-Dashboard darauf betreiben.

Langfristig wollen wir eine Lösung für alle Hersteller schaffen. Jeder Hersteller soll dieselbe offene Integration übernehmen können, damit seine Panels mit Home Assistant funktionieren, ohne dass er eigenen Code schreiben oder pflegen muss. Das Projekt nutzt einfache Textprofile, um Geräte zu beschreiben und ihren Besitzern angemessenen Zugriff auf die Hardware zu geben, für die sie bezahlt haben. Der Code ist offen, die Profile sind lesbar, und die Besitzer können nachvollziehen, was ihr Panel kann.

**Unsere Grundsätze**

- **Eigene Hardware.** Wir arbeiten mit Geräten, die der Person gehören, die sie betreibt, oder die diese Person ausdrücklich verändern darf. Das Projekt dient nicht dazu, auf fremde Geräte oder Konten zuzugreifen.
- **Herstellerentscheidungen im Rahmen berechtigter Käufererwartungen respektieren.** Wir respektieren die Sicherheitsentscheidungen der Hersteller. Wenn eine Vorgabe jedoch eine Funktion entzieht, für die ein Endnutzer in gutem Glauben bezahlt hat und deren Nutzung er vernünftigerweise erwarten durfte, sollte der Eigentümer diese Funktion auf seiner eigenen Hardware wiederherstellen können. Am deutlichsten zeigt sich das bei einem Produkt, das der Hersteller aufgegeben hat.
- **Sicherheit zuerst.** Sicherheit hat für das Projekt Vorrang vor zusätzlichen Funktionen. Ein Gerät soll nach der Umnutzung besser geschützt sein als zuvor. Wir wollen einen besseren Schutz bieten als ältere Firmware, die keine Aktualisierungen mehr erhält. Deshalb halten wir das Projekt aktuell und offen. Wir pflegen die App und die Integration und beheben Sicherheitslücken. Der Zugriff auf jeden Sensor, über den personenbezogene oder sensible Informationen nach außen gelangen könnten, ist beschränkt. Ein Profil gibt nur das frei, was das Dashboard benötigt. Bei Wandpanels bergen Mikrofone das unmittelbarste Risiko. Deshalb gilt diese Sorgfalt zuerst ihnen, dann den Kameras. Genauso zurückhaltend gehen wir mit jedem Sensor um, über den Daten mit Personenbezug oder private Daten unbefugt vom Gerät abfließen könnten. Unser Maßstab für jede Veröffentlichung ist ein besserer Schutz als im bisherigen Zustand.
- **Öffentlich dokumentiert.** Wir veröffentlichen unsere Methoden, Profile, Erkenntnisse und Einschränkungen. Wir halten keine Techniken geheim. So können Besitzer eine fundierte Entscheidung treffen und Hersteller sowie die Community unsere Arbeit prüfen.
- **Nur für konstruktive Zwecke.** Das Projekt dient der rechtmäßigen Interoperabilität, der Reparatur, dem Erhalt von Geräten und der Bildung. Es dient weder dazu, sich unbefugt Zugang zu verschaffen oder Schutzmechanismen auf fremder Hardware zu umgehen, noch dazu, Schlüssel oder Zugangsdaten von Herstellern weiterzugeben.

Panel Assistant ist Open Source und steht unter der Lizenz Apache 2.0. Beiträge sind willkommen.
