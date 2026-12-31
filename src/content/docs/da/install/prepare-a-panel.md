---
title: Klargør panelet
description: Slå fejlretning til, før du tilføjer et panel, og kontrollér, at panelets WebView kan vise dit betjeningspanel.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Se først [hardwaresiden](/da/hardware/) for dit panel. Fremgangsmåden afhænger af model og firmware.

<a id="1-developer-options-and-debugging-are-on"></a>

## 1. Slå udviklerindstillinger og fejlretning til

1. På de fleste paneler åbner du **Indstillinger** og derefter **Om**. Tryk syv gange på **Buildnummer**, indtil panelet siger, at du er udvikler.
2. Åbn **Udviklerindstillinger** i Indstillinger.
3. Slå **USB-fejlretning** til, hvis du vil installere med et kabel ([via USB](/da/install/install-over-usb/)). Slå **ADB via netværk på TCP-port 5555** til, hvis du vil installere via netværket.
4. Hvis panelet beder dig om at godkende forbindelsen på sin egen skærm, skal du sætte flueben ved **Tillad altid fra denne computer** og derefter trykke på **Tillad**. Så kan Home Assistant installere og opdatere appen på panelet.

Nogle producenter skjuler eller omdøber disse indstillinger. Med visse firmwareversioner til Sonoff NSPanel Pro skal du først bruge [eWeLink-appen på telefonen eller en computer med adb](/da/hardware/panels/sonoff/#gaining-adb-and-root-access).

På hardwaresiden for din model kan du se, om panelet har en kontakt til at slå ADB via netværk til og fra. Hvis der ikke er adgang via netværket, skal du bruge USB. Hvis der står på siden, at adgang via USB heller ikke er bekræftet, skal du bede leverandøren om instruktioner, før du installerer.

På en Sonoff NSPanel Pro 120P kan brug af USB slette panelets apps og indstillinger, så [prøv først via netværket](/da/hardware/panels/sonoff/#gaining-adb-and-root-access).

Funktionen Trådløs fejlretning i Android bruger parring. Det er en anden forbindelsesmetode, som dette installationsprogram ikke understøtter.

Du behøver hverken root-adgang til installationen eller en fast adresse. Panel Assistant finder panelet igen, hvis adressen ændres.

<a id="withdraw-the-approval"></a>

### Tilbagekald godkendelsen

Panelet husker godkendelsen, også hvis du fjerner appen. Nyere Android-versioner kan fjerne godkendelsen efter syv dage uden brug. Hvis Home Assistant får brug for godkendelsen igen, spørger det dig.

På de fleste paneler kan du tilbagekalde godkendelsen ved at åbne **Udviklerindstillinger** og vælge **Tilbagekald godkendelser til USB-fejlretning**. Det tilbagekalder godkendelsen for alle computere.

<a id="2-the-system-webview-is-current"></a>

## 2. Systemets WebView er opdateret

Systemets WebView viser dit betjeningspanel. Med en gammel WebView kan betjeningspanelet være tomt eller kun vises delvist. Opsætningsguiden advarer dig, hvis systemets WebView er for gammel.

Installationsprogrammerne til både netværk og USB kan anmode om en verificeret, kompatibel opdatering på understøttede paneler. Hvis opdateringen ikke fuldføres, kan du gøre panelets guide færdig. Home Assistant venter derefter, indtil panelet kan vise dit betjeningspanel. Hvis du vil prøve igen, skal du åbne reparationen for panelets opdatering under **Indstillinger**, **System**, **Reparationer** i Home Assistant og vælge **Prøv igen**.

Hvis opdateringen ikke kan installeres, skal du følge vejledningen [Opdatér systemets WebView](/da/hardware/guides/update-the-webview/).

<a id="before-you-root-or-reflash-a-panel"></a>

## Før du rooter et panel eller flasher det igen

Panel Assistant rooter ikke paneler eller flasher dem igen. Hvis du selv gør det, kan nogle ændringer ikke fortrydes. Læs først om [sikkerhedskopiering og gendannelse af firmware](/da/hardware/guides/firmware-backup-and-restore/) og [hvad du kan sikkerhedskopiere](/da/manage/updates-and-recovery/).
