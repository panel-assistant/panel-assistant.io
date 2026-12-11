---
title: Firmware back-uppen en herstellen
description: Maak via het netwerk een back-up van elke partitie op een Rockchip-wandpaneel met roottoegang en herstel een partitie in de Loader-modus met rkdeveloptool.
sidebar:
  label: Firmware back-uppen en herstellen
  order: 3
---

De Tuya TPA10 en Electron WF1589T hebben niet de gebruikelijke Android-toetscombinatie voor herstel met de volume- en aan-uitknop. Instructies die beginnen met ‘houd Volume omlaag en de aan-uitknop ingedrukt’ zijn hier daarom niet bruikbaar. Deze panelen gebruiken het Loader-protocol van Rockchip.

Een partitieback-up leest alleen gegevens en kan groot zijn. Je maakt de back-up via het netwerk zonder van modus te wisselen. Daarvoor heb je roottoegang nodig. Elk image komt tijdelijk op de gedeelde opslag van het paneel te staan. Zie [Nu een back-up maken](#back-up-now). Controleer vooraf of er op het paneel genoeg vrije ruimte is voor de grootste partitie. Herstellen vraagt meer stappen en vereist een USB-kabel en een laptop. Het blijft experimenteel totdat een volledig herstel op een reservepaneel is aangetoond.

De gebruikelijke procedure in de Loader-modus gebruikt het opensourceprogramma `rkdeveloptool`. Anders dan de oudere grafische programma’s van de fabrikant (`RKDevTool` en `AndroidTool`), die alleen op Windows werken, draait `rkdeveloptool` op Linux, macOS en op Windows via WSL2. De Sonoff NSPanel Pro gebruikt eigen, modelspecifieke hulpprogramma’s. Zie [Opmerkingen per paneel](#per-panel-notes).

:::note
De onderstaande opdrachten gelden alleen voor de partitie-indelingen van de TPA10 en WF1589T met roottoegang, zoals beschreven onder [Opmerkingen per paneel](#per-panel-notes). Gebruik ze niet op een ZHICAI SMT1019 of ZX-SMT156 zonder roottoegang, een Shelly Wall Display of een paneel met een nog niet onderzocht Generic-profiel. De herstelstappen zijn nog niet getest op een reservepaneel dat niet meer opstart. Herstel via Maskrom wordt hier niet beschreven, omdat er geen geverifieerd modelspecifiek loaderbestand beschikbaar is.
:::

<a id="back-up-now"></a>

## Nu een back-up maken

Lees elke partitie rechtstreeks van het draaiende paneel via het netwerk. Deze stappen schrijven niets naar partities en veranderen de opstartmodus niet. Controleer vooraf of je roottoegang hebt via de gedocumenteerde route met `su 0` en of je met [adb](https://developer.android.com/tools/adb) verbinding kunt maken met het adres van het paneel op TCP-poort 5555. De firmware of de paneelinstelling **ADB uitgeschakeld houden** (**Keep ADB off**) kan netwerk-ADB uitschakelen. Als aan deze voorwaarden is voldaan, heb je voor de back-up geen USB nodig. Stel voor de ADB-opdrachten verderop `IP` in met het adres van je paneel. Vervang daarvoor `192.0.2.10` in `IP='192.0.2.10'` door dat adres. Gebruik daarna dezelfde shell.

Lees de lijst met benoemde partities op het paneel uit. Lees daarna telkens één partitie naar een tijdelijk bestand op de gedeelde opslag. Kopieer dat bestand naar de computer en vergelijk de bestandsgrootte met `blockdev --getsize64` voor de bronpartitie. Verwijder de tijdelijke kopie op het paneel pas nadat je de bestandsgrootte hebt gecontroleerd. Stop na elke mislukte lees- of kopieerstap. Bewaar de gecontroleerde bestanden op een veilige plek.

Je kunt daarnaast de eerste 8 MiB van het eMMC-geheugen uitlezen voor informatie over de opstartindeling. Op de TPA10 is het bronapparaat `/dev/block/mmcblk2`, op de WF1589T `/dev/block/mmcblk1`. Het ruwe bestand `idb_head.img` kan geen Rockchip MiniLoader vervangen. Geef het niet door aan `rkdeveloptool db`.

:::note
**Wat je hebt opgeslagen.** Elke partitie op naam waarvan het kopiëren is gelukt, waaronder de bootloader (`uboot`, `trust`, `security`), het systeem (`boot`, `recovery`, `super` en de overige partities) en je gegevens (`userdata`, dat erg groot kan zijn). Vergelijk de grootte van elk opgehaald bestand met de grootte die `blockdev --getsize64` voor de bronpartitie aangeeft voordat je de back-up als volledig beschouwt. Deze stappen vereisen de geverifieerde route met `su 0` op de TPA10 of WF1589T. De SoC-familie op zich zegt niets over roottoegang. De NSPanel Pro gebruikt [modelspecifieke hulpprogramma’s](#per-panel-notes).
:::

<a id="stop-unwanted-updates"></a>

## Ongewenste updates tegenhouden

Lees de [richtlijnen over firmwarebeveiliging en mogelijkheden](/nl/hardware/firmware/#firmware-updates-and-capabilities) om te beslissen of je een update van de fabrikant wilt uitstellen. Een back-up alleen is geen bewijs dat je naar een oudere versie kunt teruggaan of de toegang kunt herstellen. Als je automatische updates op een **WF1589T** wilt onderbreken, schakel je de updater als volgt uit. Met `pm enable` schakel je hem weer in.

```bash
adb -s $IP:5555 shell 'pm disable-user --user 0 com.elclcd.otaupdater'   # WF1589T
```

:::note
De updater verschilt per paneel. De **WF1589T** gebruikt `com.elclcd.otaupdater`. De **TPA10** heeft geen aparte updater, dus let op updates die Tuya uitrolt. Zie [Opmerkingen per paneel](#per-panel-notes).
:::

<a id="if-you-ever-need-to-restore"></a>

## Als je ooit moet herstellen

Bij herstel schrijf je naar het paneel. Daarvoor heb je een **USB-kabel naar een computer** en het programma `rkdeveloptool` nodig. Breng een laptop naar het paneel. Soms moet je het paneel van de muur halen om bij de USB-poort te komen. Onder [rkdeveloptool installeren](#setting-up-rkdeveloptool) staat hoe je het programma eenmalig instelt. Controleer het paneelmodel, de back-up en of Android nog opstart en netwerk-ADB werkt.

1. **Welk paneel heb je?** Gebruik voor een NSPanel Pro 86P of 120P de [modelspecifieke hulpprogramma’s](#per-panel-notes). `rkdeveloptool` is voor die modellen niet de juiste route. Ga verder voor een TPA10 of WF1589T.
2. **Heb je een geverifieerde back-up?** De grootte van elk bestand moet zijn vergeleken met `blockdev --getsize64`. Zo niet, stop dan. Kun je Android nog starten en het paneel via ADB bereiken, maak dan eerst een back-up met de bovenstaande stappen.
3. **Start Android nog op?** Als Android opstart en je via netwerk-ADB verbinding kunt maken, gebruik je de hieronder beschreven Loader-procedure. Voer `adb reboot loader` uit, bevestig de modus `Loader` met `rkdeveloptool ld`, herstel op partitienaam met `wlx` en start opnieuw op met `rd`.
4. **Start Android niet op?** Stop met de herstelprocedure. Als het paneel in de modelspecifieke Maskrom-modus komt, kun je met `rkdeveloptool ld` controleren of de computer het ziet. Voor de TPA10 en WF1589T is nog niet bevestigd hoe je die modus via de hardware opent. Voor schrijven is een geverifieerde MiniLoader voor het exacte model en geheugentype nodig. Gebruik hier geen `db`, `wl`, `wlx`, `gpt`, `ul` of `ef`.

**Android start op en je kunt verbinding maken via netwerk-ADB.** Schakel via die verbinding over naar de Loader-modus en schrijf de partitie dan terug via USB.

```bash
adb -s $IP:5555 reboot loader       # software entry — no buttons
rkdeveloptool ld                     # expect: <id>  Loader
```

Controleer dat `rkdeveloptool ld` het juiste paneel in de modus `Loader` toont. Stop als het paneel ontbreekt, een andere modus toont of als je niet zeker bent welk paneel in de lijst staat. Controleer de partitienaam en de bijbehorende back-up voordat je schrijft. Dit voorbeeld herstelt de partitie `boot`.

```bash
rkdeveloptool wlx boot boot.img      # restore a partition by name
rkdeveloptool rd                     # reboot
```

**Het paneel start niet op.** Stop hier. Als het paneel daadwerkelijk in Maskrom staat, kun je met `rkdeveloptool ld` controleren of het via USB zichtbaar is. Schrijven vereist eerst een geldige MiniLoader voor het exacte model en geheugen. Voor deze panelen is zo’n bestand nog niet gevonden en getest bij herstel.

```bash
# after entering the model-specific hardware mode, observation only:
rkdeveloptool ld                     # expect: <id>  Maskrom
# Do not run `db`, `wl`, `wlx`, `gpt`, `ul` or `ef` without a verified MiniLoader and recovery plan.
```

:::danger
Het ruwe bestand `idb_head.img` uit de back-up kan geen Rockchip MiniLoader vervangen. Hernoem het niet naar `loader.bin` en geef het niet door aan `rkdeveloptool db`. Zolang er geen loader is uitgelezen of verkregen, op echtheid gecontroleerd en bewezen op een reservepaneel, beschrijft deze handleiding alleen herstel via de Loader-modus die je softwarematig opent.
:::

<a id="reference"></a>

## Naslag

Hieronder vind je achtergrondinformatie en naslag. Je hebt dit niet nodig om een back-up te maken.

<a id="setting-up-rkdeveloptool"></a>

### rkdeveloptool installeren

Dit programma heb je alleen nodig voor [herstel](#if-you-ever-need-to-restore). `rkdeveloptool` is het opensourcealternatief voor de oude Rockchip-programma’s die alleen op Windows werken. Het communiceert via [libusb](https://libusb.info) over USB met het paneel. Je kunt daarvoor je bestaande laptop gebruiken.

| Je computer        | Ondersteuning                                                 | Werkwijze                                                                                                                                                                            |
| ------------------ | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| macOS              | Ja                                                            | Voer `brew install automake autoconf libusb` uit en bouw het programma met de opdrachten hieronder.                                                                                  |
| Windows            | Ja, via [WSL2](https://learn.microsoft.com/windows/wsl/about) | Installeer [`usbipd-win`](https://github.com/dorssel/usbipd-win). Geef het USB-apparaat door aan Linux met `usbipd bind` en `usbipd attach --wsl` en bouw het programma binnen WSL2. |
| Linux              | Ja, rechtstreeks                                              | Bouw het programma met de opdrachten hieronder. De udev-regel `99-rk-rockusb.rules` geeft toegang tot USB.                                                                           |
| Windows zonder WSL | Alleen met verouderde software                                | Het oude grafische programma `RKDevTool.exe` heeft een speciaal stuurprogramma nodig. Gebruik bij voorkeur WSL2.                                                                     |

Bouw het programma op elk platform met dezelfde opdrachten.

```bash
git clone https://github.com/rockchip-linux/rkdeveloptool && cd rkdeveloptool
autoreconf -i && ./configure && make
sudo cp rkdeveloptool /usr/local/bin/
sudo cp 99-rk-rockusb.rules /etc/udev/rules.d/ && sudo udevadm control --reload   # Linux/WSL2 only
```

<a id="docker-on-a-linux-host"></a>

#### Docker op een Linux-host

Op een Linux-host kun je het programma ook in een container uitvoeren zonder het lokaal te bouwen.

```dockerfile
# Dockerfile
FROM debian:stable-slim
RUN apt-get update && apt-get install -y --no-install-recommends \
      build-essential autoconf automake pkg-config libusb-1.0-0-dev git ca-certificates \
 && git clone https://github.com/rockchip-linux/rkdeveloptool /src \
 && cd /src && autoreconf -i && ./configure && make && cp rkdeveloptool /usr/local/bin/ \
 && apt-get purge -y build-essential git && apt-get autoremove -y && rm -rf /var/lib/apt/lists/* /src
ENTRYPOINT ["rkdeveloptool"]
```

```bash
docker build -t rkdeveloptool .
docker run --rm -it --privileged -v /dev/bus/usb:/dev/bus/usb rkdeveloptool ld
```

Docker Desktop op macOS en Windows kan niet bij USB omdat het in een virtuele machine draait. Gebruik deze containerroute daarom alleen op Linux.

:::note
Met een werkende netwerkverbinding via ADB op TCP-poort 5555 kun je een paneel met roottoegang back-uppen en overschakelen naar de Loader-modus zonder USB. Voor de stappen met `rkdeveloptool` heb je bij het paneel een USB-kabel en een laptop nodig.
:::

<a id="rkdeveloptool-commands"></a>

### Opdrachten voor rkdeveloptool

De ingebouwde help beschrijft de volgende opdrachten. Voer `rkdeveloptool -h` uit om je eigen versie te controleren.

| Opdracht                           | Doel                                                                                                                               |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `ld`                               | Toon aangesloten apparaten en per apparaat of het in de modus `Loader` of `Maskrom` staat.                                         |
| `rfi` / `rid` / `rcb`              | Lees de informatie, identificatie en capaciteit van het flashgeheugen.                                                             |
| `ppt`                              | Toon de partitietabel met de namen, het beginadres in [LBA](https://en.wikipedia.org/wiki/Logical_block_addressing) en de grootte. |
| `rl <BeginSec> <SectorLen> <File>` | **Lees** een LBA-bereik uit naar een bestand op de computer voor een back-up.                                                      |
| `wl <BeginSec> <File>`             | Schrijf een bestand op een onbewerkt LBA-adres. Dit is voor gevorderd gebruik.                                                     |
| `wlx <PartitionName> <File>`       | **Schrijf** een bestand naar een partitie op naam. Dit is de veiligere herstelmethode.                                             |
| `db <Loader>`                      | Laad een loader op een apparaat in de **Maskrom**-modus.                                                                           |
| `ul <Loader>`                      | Werk de loader in het flashgeheugen bij.                                                                                           |
| `gpt <table>`                      | Schrijf een [GPT](https://en.wikipedia.org/wiki/GUID_Partition_Table)-partitietabel.                                               |
| `ef`                               | Wis het flashgeheugen.                                                                                                             |
| `rd [subcode]`                     | Reset het apparaat om het opnieuw op te starten.                                                                                   |

<a id="why-these-panels-need-special-steps"></a>

### Waarom deze panelen aparte stappen nodig hebben

De TPA10 en WF1589T gebruiken [Rockchip](https://en.wikipedia.org/wiki/Rockchip)-SoC’s (rk3566 en rk3576) en starten op vanaf [eMMC](https://en.wikipedia.org/wiki/MultiMediaCard#eMMC). Dat geldt niet voor elk ondersteund paneel. De gebruikelijke Android-instructies voor herstel werken op deze twee modellen niet.

- **Ze hebben geen knoppen.** Instructies waarbij je Volume omlaag en de aan-uitknop ingedrukt moet houden voor [fastboot](https://en.wikipedia.org/wiki/Fastboot) of de herstelmodus, zijn daardoor niet toepasbaar.
- **Rockchip gebruikt een eigen USB-protocol**, _rockusb_, met twee [flashmodi](https://wiki.radxa.com/Rock5/install/rockchip-flash-tools):
  - **Loader** open je softwarematig met `adb reboot loader`, zonder knoppen. Voor normaal herstel gebruik je deze modus.
  - **Maskrom** is een noodmodus in het ROM van de chip die zelfs met een gewiste bootloader werkt. Bij het starten is het RAM nog niet ingesteld. Voor toegang tot de partities is daarom een geldige modelspecifieke MiniLoader vereist. De ruwe eerste bytes van het eMMC-geheugen zijn daarvoor ongeschikt. Deze handleiding geeft geen procedure om vanuit Maskrom te schrijven.

De modi in de praktijk:

- **Android draait.** Met roottoegang en werkende netwerk-ADB maak je alleen-lezen back-ups van partities zonder van modus te wisselen. Via dezelfde verbinding schakel je met `adb reboot loader` over naar de Loader-modus.
- **Loader-modus.** `rkdeveloptool ld` meldt `Loader`. Met `wlx` herstel je één partitie op naam en met `rkdeveloptool rd` keer je terug naar Android.
- **Maskrom-modus.** Deze modus open je alleen via de hardware. Het gaatje van de TPA10 is slechts een mogelijke ingang en het testpunt van de WF1589T is nog niet gevonden. `ld` meldt alleen de modus en schrijft niets. Voor schrijftoegang moet eerst een geverifieerde modelspecifieke MiniLoader zijn geladen. Gebruik hier geen `db`, `wl`, `wlx`, `gpt`, `ul` of `ef`.

**Herstellen volgens deze handleiding kan alleen via Loader.** Voor de beschreven softwarematige toegang moet Android kunnen opstarten en moet netwerk-ADB werken. Maak een back-up terwijl het paneel nog draait en je er toegang toe hebt. Voor herstel via Maskrom ontbreekt nog een geverifieerd loaderbestand.

<a id="per-panel-notes"></a>

### Opmerkingen per paneel

De partitietabellen zijn uit draaiende exemplaren uitgelezen.

**Tuya TPA10** (rk3566, Android 11, 7,28 GB eMMC `mmcblk2`). Roottoegang via `su 0`. Het gaatje naast de USB-C-poort is mogelijk de ingang voor Maskrom. Controleer eerst of het gaatje dient voor resetten of voor Maskrom voordat je erop vertrouwt. USB-C-poort. Partities: `security uboot trust misc dtbo vbmeta boot recovery backup cache metadata logo frp upgrade super userdata`.

**Electron WF1589T** (rk3576, Android 14, 58,24 GB eMMC `mmcblk1`). Roottoegang via `su 0`. Updater `com.elclcd.otaupdater`. Het testpunt voor Maskrom is nog niet gevonden. Partities: `security uboot trust misc dtbo vbmeta boot recovery backup cache metadata frp baseparameter updatekey super userdata`.

**Sonoff NSPanel Pro 86P** (PX30) en **120P** (rk3326-S). Gebruik voor deze modellen seaky’s bestaande hulpprogramma’s [nspanel_pro_roottool_apk](https://github.com/seaky/nspanel_pro_roottool_apk) en [nspanel_pro_tools_apk](https://github.com/seaky/nspanel_pro_tools_apk) in plaats van `rkdeveloptool`. Het tweede programma kan ook firmware herstellen. Hieronder staan de belangrijkste punten uit seaky’s issuethreads. Deze informatie is afkomstig van anderen en is hier niet op hardware geverifieerd.

- **Blijf van de Rockchip-fabrikantsopslag af** (`/dev/vendor_storage`). Slot **7** bevat de licentietekenreeks (items 4 en 5 zijn de twee MAC-adressen) en slot **8** de product-ID (`SN-RKPX30-NSP-01`). Als je die opslag wist, start het paneel op met een Chinees fabrieksscherm met een QR-code. ([roottool-issue 1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1))
- **Herstellen vanaf het QR-scherm zonder opnieuw te flashen.** Installeer via adb een launcher, verbind het paneel met wifi, open de eWeLink-paneelapp opnieuw en tik een paar keer op **Activate**. De licentie wordt online opnieuw toegekend en het paneel herstelt. ([roottool-issue 9](https://github.com/seaky/nspanel_pro_roottool_apk/issues/9))
- **Vijf keer uit- en aanzetten** (telkens uitschakelen bij het Sonoff-opstartlogo) zet het paneel terug naar de fabrieksinstellingen met de firmware op de _herstelpartitie_. Vaak is dat de versie waarmee het paneel is geleverd. Een paneel met bijvoorbeeld 2.3 keert terug naar 1.7, omdat OTA-updates niet naar de herstelpartitie worden geschreven. ([roottool-issues 1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1) en [8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8))
- **Teruggaan naar een oudere versie kan niet** door een beperking van Android-OTA. **Ontwikkelaarsmodus en roottoegang zijn permanent** en blijven behouden na een fabrieksreset. Panelen met roottoegang die bij eWeLink zijn geregistreerd, verliezen ook blijvend enkele cloudfuncties. ([roottool-issue 1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1))
- **Tekenen van een defect eMMC-geheugen.** Het paneel blijft opnieuw opstarten met een achtergrondverlichting die aan- en uitgaat, terwijl de herstelmodus niet reageert. Een andere aanwijzing is een verificatiefout bij het flashen van een bestand waarvan bekend is dat het goed is. Beide kunnen op een defect eMMC-geheugen wijzen, of op een verwijderd systeemcertificaat. Herstel lukt meestal niet. ([roottool-issues 8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8) en [12](https://github.com/seaky/nspanel_pro_roottool_apk/issues/12))
- Bij rechtstreeks opnieuw flashen worden **RKDumper en Rockchip AndroidTool** via USB in Maskrom-modus gebruikt. De PX30 heeft een aanpassing aan het USB-stuurprogramma nodig. In de herstelmodus herkent adb het paneel als `product/model/device = px30_evb`, weergegeven als `rockchipplatform … recovery`. ([roottool-issue 2](https://github.com/seaky/nspanel_pro_roottool_apk/issues/2), [tools-issue 87](https://github.com/seaky/nspanel_pro_tools_apk/issues/87))
- **Herstellus op een NSPanel Pro 86 PW.** Een eigenaar meldde dat het paneel na vermoedelijk een automatische update in een lus bleef hangen. Toen het paneel via USB in `adb devices -l` verscheen als `recovery`, kwam het volgens de eigenaar uit de lus na `adb reboot sideload` gevolgd door `adb sideload nspanel-pro-tools-2.1.0-release.apk`. Het is onduidelijk of de herstelmodus de APK heeft geïnstalleerd. ([Herstelverslag van de eigenaar](https://github.com/seaky/nspanel_pro_tools_apk/issues/87#issuecomment-2049107356))
- **Gebruik firmware voor het exacte model.** Een eigenaar meldde dat een update voor de 120P door de verificatie kwam op een NSPanel Pro die vermoedelijk een 86P was. De herstelmodus draaide de update tijdens de installatie terug. Seaky waarschuwt ook dat een Sonoff-update op een andere T6E-variant kan mislukken of die variant onopstartbaar kan maken. ([Terugdraaien van een 120P-update](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-3049855048), [Discussie over T6E-firmware](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643))

<a id="safety-notes"></a>

### Veiligheidsaanwijzingen

- Herstel op **partitienaam** (`wlx`) om fouten bij het handmatig berekenen van sectorposities te voorkomen. Controleer de exacte partitienaam, het image en het paneelmodel voordat je schrijft.
- Vermijd het rechtstreeks schrijven van de hele schijf (`wl` op sector 0). Daarbij speelt een afwijking van `0x2000` sectoren in rockusb. Gebruik `wlx` en `rl` per partitie.
- Schrijf `uboot`, `trust`, een loader of een partitietabel alleen met een geverifieerde back-up, een op echtheid gecontroleerde modelspecifieke MiniLoader en een herstelplan dat al op een reservepaneel is bewezen.
- Oefen het herstel zo mogelijk op een reservepaneel voordat je het uitvoert op een paneel dat aan de muur hangt.

<a id="open-gaps"></a>

### Wat nog moet worden uitgezocht

Hierbij is hulp welkom:

- De **toegang tot Maskrom** per paneel bevestigen. Ga na of het gaatje bij de TPA10 voor resetten of Maskrom is en waar het testpunt van de WF1589T zit.
- Documenteren hoe je het **loaderbestand** per paneel verkrijgt of uitleest. Dat is vereist voor herstel via Maskrom.
- De herstelstappen valideren met één volledige **test op een reservepaneel dat niet meer opstart** dat daarna wordt hersteld.
