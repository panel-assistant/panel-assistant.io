---
title: Få åtkomst till adb och root
description: Så får du adb- och rootåtkomst på varje dokumenterad väggpanel och så använder panelappen root.
sidebar:
  label: Åtkomst till adb och root
  order: 1
sourceCommit: 66b4ebf9ce957be3eed6b683657d90175f0bbaff
---

Panelappen kan installeras och köras utan root. Root ger full kontroll över Android, något som vanliga appar saknar. Om du vill använda [extrafunktioner som kräver root](#what-root-is-for) går du igenom checklistan nedan och följer sedan anvisningarna på [sidan för din panel](#routes-by-panel).

<a id="before-you-change-anything"></a>

## Innan du ändrar något

:::caution
Se till att adb fungerar tillförlitligt innan du inaktiverar tillverkarens startskärm (launcher), inställningsapp eller någon annan app. Annars kan du bli utelåst.
:::

- **Godkänn datorns adb-nyckel**, helst med adb över nätverket.
- **Se till att du kan fortsätta navigera.** Om panelen saknar knappar använder du panelappens navigeringsåtgärder för Tillbaka och Senaste appar.
- **Säkerhetskopiera innan du ändrar den fasta programvaran.** [Säkerhetskopiera den fasta programvaran](/sv/hardware/guides/firmware-backup-and-restore/) när du har fått rootåtkomst på en Tuya TPA10 eller Electron WF1589T. För NSPanel Pro, Smatek S9E eller Shelly läser du i stället [informationen för respektive panel](/sv/hardware/guides/firmware-backup-and-restore/#per-panel-notes).
- **Ta reda på hur du återställer panelen.** Om panelen låser sig följer du anvisningarna i [Rädda en panel som har låst sig](/sv/hardware/guides/rescue-a-stuck-panel/).
- **Var på plats vid panelen om den har en PIN-kod.** Vissa metoder kräver `adb disable-verity`, som startar om panelen. Apparna kan inte starta förrän någon anger PIN-koden.
- **Kontrollera [tillverkarens uppdateringar](/sv/hardware/firmware/#firmware-updates-and-capabilities) innan du installerar eller [pausar dem](/sv/hardware/guides/firmware-backup-and-restore/#stop-unwanted-updates).** De kan upphäva ändringar av åtkomsten men också åtgärda säkerhetsbrister.

<a id="routes-by-panel"></a>

## Metoder per panel

- **[Sonoff NSPanel Pro](/sv/hardware/panels/sonoff/#gaining-adb-and-root-access)**: adb kräver inget lösenord. `userdebug`-versionen tillåter `adb root`. Åtkomsten till utvecklarläget varierar beroende på versionen av eWeLinks fasta programvara.
- **[Tuya TPA10](/sv/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access)**: adb är lösenordsskyddat. På den testade versionen `2.6.8-beta.33` använder du panelens egen diagnostikapp via USB. Root (`su`) finns redan. Ägare rapporterar att `su` saknas på `2.9.604`, `3.0.605` och `3.6.023`.
- **[Electron WF1589T](/sv/hardware/panels/electron/wf1589t/#gaining-adb-and-root-access)**: `userdebug`-versionen tillåter `adb root`. Appen styr lysdioden utan root.
- **[Electron WF2489T (ZHICAI SMT1019)](/sv/hardware/panels/electron/wf2489t/#root-access-by-firmware-build)**: Produktionsversionen som säljs i handeln saknar root. Leverantörens `userdebug`-version har root.
- **[SMT156](/sv/hardware/panels/electron/smt156/)**: Den rapporterade installationen saknar `su` som appar kan använda. `adb root` via USB, tillverkarens teknikläge och permanent upplåsning har inte testats.
- **[Smatek S9E](/sv/hardware/panels/smatek/s9e/)**: Vissa enheter levereras med utvecklarläget upplåst. Enligt rapporter kan appar använda `su` med version 1.1.0 av den fasta programvaran, men åtkomsten varierar mellan enheter och versioner av den fasta programvaran.
- **[Shelly Wall Display X2i](/sv/hardware/panels/shelly/wall-display-x2i/)**: I den testade fabriksversionen 2.5.4 av den fasta programvaran kan du låsa upp USB-felsökning i appen Inställningar. Root saknas. Du kan stänga av skärmen helt och styra reläerna utan root.
- **[Övriga Shelly Wall Display-modeller](/sv/hardware/panels/shelly/)**: Har inte testats. Om du kan ansluta via adb kan `adb root` fungera med den äldre fasta programvaran, som är avsedd för en basversion av typen `userdebug`.

<a id="what-root-is-for"></a>

## Vad root används till

Kontrollpanelen, standardsensorerna, ljusstyrkan och de navigeringsfunktioner som stöds fungerar utan root. Beroende på panelen kan root ge tillgång till följande:

- **Lysdiod, knappbelysning och klimatsensorer** när Android hindrar vanliga appar från att komma åt dem.
- **Stänga av bakgrundsbelysningen helt.** Utan root kan vissa paneler bara sänka ljusstyrkan till noll.
- **Starta om panelen från appen och byta algoritm för processorns frekvensreglering.** Inget av detta fungerar utan root.
- **Lås Android till kontrollpanelen**, en inställning under Konfigurera.
- **Reläer och GPIO-ledningar** när panelen bara ger åtkomst till dem med root.

Utan root kan vissa av de här reglagen fortfarande visas men sakna funktion.

<a id="potential-routes-on-other-firmware"></a>

## Möjliga metoder för annan fast programvara

[CVE-2026-43499](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/43xxx/CVE-2026-43499.json) är en säkerhetsbrist i Linux-kärnan och än så länge bara en möjlighet att undersöka. Panel Assistant använder den inte.

Enbart kärnversionen visar inte om metoden fungerar med din fasta programvara. [Studien av Meta Portal](/sv/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) listar rapporterade versioner och begränsningar. Det är inte bekräftat att säkerhetsbristen går att utnyttja på Shelly-paneler eller i versioner som tillverkaren har säkerhetsuppdaterat.
