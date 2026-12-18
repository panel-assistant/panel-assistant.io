---
title: Firmware
description: Gennemse indekserede firmwarebuilds til Sonoff, Shelly og Meta Portal efter model og version med registreret tilgængelighed og arkivlinks.
sidebar:
  label: Oversigt
  order: 0
sourceCommit: d065bdd77558dea8c6c28cb09dddd98e83118cf7
---

Producenter af vægpaneler offentliggør næsten intet om deres firmware. Downloadadresser er ikke offentligt oplistet, ændres uden varsel og forsvinder, når en nyere udgave kommer, og udgivelsesnoter mangler ofte. Firmwareindekset registrerer det, der er fundet, så et kendt build stadig kan findes, verificeres og, hvor det er arkiveret, gendannes, efter at producenten har fjernet det.

Vil du hjælpe med at tilføje understøttelse af et panel, der endnu ikke er dækket, kan du følge [guiden til at indsende et firmwaredump](/da/hardware/firmware/submit/) og indsamle og dele et ADB-dump i skrivebeskyttet tilstand med personlige identifikatorer fjernet som beskrevet i guiden.

<a id="what-the-index-records"></a>

## Hvad indekset registrerer

Indekset registrerer hvert firmwareobjekts model, version, downloadadresse og størrelse med tilgængelighedskontroller og Wayback-kopier, hvor de er registreret. [Gennemse alle indekserede builds efter model og version](/da/hardware/firmware/builds/). [Kildedatafilerne](https://github.com/panel-assistant/panel-assistant.io/tree/main/tools/firmware-index) kombinerer Sonoffs og Shellys katalogdata med manuelt kontrollerede pakkemetadata for Meta Portal. Den daglige URL-overvågning leverer tilgængelighedshistorik for Sonoff og Shelly.

:::note
Indekset viser kun builds, der er fundet. En manglende post fastslår ikke, om producenten har udgivet det pågældende build.
:::

<a id="firmware-by-vendor"></a>

## Firmware efter producent

:::danger[Shelly Wall Display – behold firmware 2.8.5 eller ældre]
**Opgrader ikke nyere Shelly Wall Display-modeller (X2i, XL, X1i, U1 eller D1) til firmware 2.8.6 eller 2.8.7, før kompatibiliteten er verificeret.** På WallDisplayV2-modeller fjerner firmware 2.8.6 den kontrol, der kunne undtage enkelte modeller fra enhedsejerens låsning af startappen, og tilføjer overvågning af `ACTION_PREFERRED_ACTIVITY_CHANGED`. Hver gang Stargates hovedaktivitet kører, eller HOME-appen skifter, sætter overvågningen ubetinget Shellys Stargate tilbage som vedvarende foretrukken HOME-app (Gen 1 `WallDisplay` kompilerer en no-op `DeviceAdminBridge`-stub og udelader `ShellyDeviceAdminReceiver` og `PreferredActivityReceiver`, så den håndhæver ikke denne HOME-låsning). Firmware 2.8.6 fjerner også **Uninstall all updates**. Firmware 2.8.7 beholder den samme låsning. Se [firmwareadvarslen for Shelly Wall Display](/da/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

- [Sonoff NSPanel Pro](/da/hardware/firmware/nspanel-pro/): CoolKit-CDN'ets URL-mønster, verificering af en adresse, opdateringsforløbet og den hardwareverificerede flashprocedure. Dets [86P- og 120P-builds](/da/hardware/firmware/builds/) er opført hver for sig.
- Shelly Wall Display: OTA-spor, opdateringsendepunkter og filformat er beskrevet på [siden om Shelly Wall Display-familien](/da/hardware/panels/shelly/#firmware-ota-mechanism). [Buildindekset](/da/hardware/firmware/builds/) knytter fælles OTA-spor til hver dokumenteret model.
- [Meta Portal](/da/hardware/panels/meta/): [Buildindekset](/da/hardware/firmware/builds/) viser manuelt kontrollerede pakkemetadata og links til arkiverede downloads fra producenten.
- Smatek S9E: de to analyserede fabriksbilleder og deres forskelle er beskrevet på siden [Smatek S9E](/da/hardware/panels/smatek/s9e/#firmware-versions).

Læs [Sikkerhedskopiering og gendannelse af firmware](/da/hardware/guides/firmware-backup-and-restore/), før du ændrer firmware på et panel.

<a id="firmware-updates-and-capabilities"></a>

## Firmwareopdateringer og funktioner

Panel Assistants vurderinger af nye panelfamilier og producenternes firmwareudgivelser tager hensyn til både sikkerhedsrettelser og nyttig ejeradgang, herunder mulige [metoder via CVE-2026-43499](/da/hardware/guides/root-access/#potential-routes-on-other-firmware). En indekseret download er ikke bevis for, at et build er blevet vurderet.

Når en opdatering er bekræftet at lukke adgang, som giver nyttige Panel Assistant-funktioner, bør modellens vejledning angive de præcise fungerende og berørte builds, den mistede funktion, sikkerhedskonsekvensen af at beholde det ældre build og den tilgængelige gendannelsesmetode. Det kan så anbefales at udskyde netop denne opdatering, hvor funktionens fordel opvejer sikkerhedsafvejningen i den pågældende opsætning. Det er ikke en anbefaling om at beholde enhver sårbar firmware eller nedgradere et panel.

Kontroller din præcise model og dit build i forhold til vejledningen, før du beslutter dig. En rettelse i den oprindelige Linux-kode beviser ikke, at en producent har leveret den; en uændret kerneversion beviser ikke, at den mangler. Uden verificeret evidens for det konkrete build skal både bevarelse af funktioner og sårbarhedsstatus betragtes som ukendte.
