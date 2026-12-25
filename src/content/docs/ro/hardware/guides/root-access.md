---
title: Obținerea accesului adb și root
description: Cum obții acces adb și root pe fiecare panou de perete documentat și la ce folosește aplicația panoului accesul root.
sidebar:
  label: Acces adb și root
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Aplicația panoului se instalează și rulează fără acces root, adică fără controlul deplin asupra sistemului Android pe care aplicațiile obișnuite nu îl au. Pentru [funcțiile suplimentare care necesită acces root](#what-root-is-for), parcurge verificările de mai jos, apoi urmează instrucțiunile de pe [pagina panoului tău](#routes-by-panel).

<a id="before-you-change-anything"></a>

## Înainte de a face modificări

:::caution
Asigură-te că adb funcționează stabil înainte de a dezactiva ecranul de pornire (launcher), setările sau orice altă aplicație a producătorului. Altfel, poți pierde accesul la panou.
:::

- **Autorizează cheia adb a computerului tău**, de preferință folosind adb prin rețea.
- **Păstrează o modalitate de navigare.** Dacă panoul nu are butoane, folosește acțiunile de navigare Înapoi și Aplicații recente din aplicația panoului.
- **Fă o copie de siguranță înainte de a modifica firmware-ul.** După ce obții acces root pe un Tuya TPA10 sau Electron WF1589T, [fă o copie de siguranță a firmware-ului](/ro/hardware/guides/firmware-backup-and-restore/). Pentru NSPanel Pro, Smatek S9E sau Shelly, consultă în schimb [notele specifice fiecărui panou](/ro/hardware/guides/firmware-backup-and-restore/#per-panel-notes).
- **Află cum poți reveni la starea anterioară.** Dacă panoul se blochează, urmează instrucțiunile din [Recuperarea unui panou blocat](/ro/hardware/guides/rescue-a-stuck-panel/).
- **Stai lângă panou dacă are un cod PIN.** Unele metode necesită `adb disable-verity`, care repornește panoul. Aplicațiile nu pot porni până când cineva nu introduce codul PIN.
- **Verifică [actualizările producătorului](/ro/hardware/firmware/#firmware-updates-and-capabilities) înainte de a le instala sau de a le [suspenda](/ro/hardware/guides/firmware-backup-and-restore/#stop-unwanted-updates).** Acestea pot anula modificările de acces, dar pot și remedia vulnerabilități de securitate.

<a id="routes-by-panel"></a>

## Metode pentru fiecare panou

- **[Sonoff NSPanel Pro](/ro/hardware/panels/sonoff/#gaining-adb-and-root-access)**: adb nu necesită parolă. Versiunea `userdebug` permite `adb root`. Accesul la modul pentru dezvoltatori depinde de firmware-ul eWeLink.
- **[Tuya TPA10](/ro/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access)**: adb este protejat prin parolă. Pe versiunea testată `2.6.8-beta.33`, folosește aplicația de diagnosticare a panoului prin USB. Accesul root (`su`) este deja disponibil. Proprietarii raportează că `su` lipsește din versiunile `2.9.604` și `3.0.605`.
- **[Electron WF1589T](/ro/hardware/panels/electron/wf1589t/#gaining-adb-and-root-access)**: Versiunea `userdebug` permite `adb root`. Aplicația controlează LED-ul fără acces root.
- **[Electron WF2489T (ZHICAI SMT1019)](/ro/hardware/panels/electron/wf2489t/#root-access-by-firmware-build)**: Versiunea de producție comercializată nu oferă acces root. Versiunea `userdebug` a furnizorului îl oferă.
- **[SMT156](/ro/hardware/panels/electron/smt156/)**: În instalarea raportată, aplicațiile nu au la dispoziție `su`. Nu s-au testat `adb root` prin USB, modul de inginerie al producătorului și deblocarea persistentă.
- **[Smatek S9E](/ro/hardware/panels/smatek/s9e/)**: Unele exemplare sunt livrate cu modul pentru dezvoltatori deblocat. S-a raportat că aplicațiile pot folosi `su` pe firmware-ul 1.1.0, dar accesul diferă în funcție de exemplar și de firmware.
- **[Shelly Wall Display X2i](/ro/hardware/panels/shelly/wall-display-x2i/)**: Pe firmware-ul din fabrică 2.5.4 testat, depanarea USB se deblochează din aplicația Setări. Accesul root nu este disponibil. Oprirea completă a ecranului și controlul releelor nu necesită acces root.
- **[Alte panouri Shelly Wall Display](/ro/hardware/panels/shelly/)**: Netestate. Dacă te poți conecta prin adb, `adb root` ar putea funcționa pe firmware-ul vechi, conceput pentru o versiune de bază `userdebug`.

<a id="what-root-is-for"></a>

## La ce folosește accesul root

Panoul de control, senzorii standard, reglarea luminozității și funcțiile de navigare acceptate funcționează fără acces root. În funcție de panou, accesul root poate permite și:

- **Controlul LED-ului și al iluminării de fundal a butoanelor, precum și accesul la senzorii de climă**, acolo unde Android nu permite aplicațiilor obișnuite să le acceseze.
- **Oprirea completă a iluminării de fundal.** Fără acces root, unele panouri permit doar reducerea luminozității la zero.
- **Repornirea panoului din aplicație și schimbarea politicii de reglare a frecvenței procesorului.** Niciuna dintre aceste funcții nu este disponibilă fără acces root.
- **Blocarea sistemului Android pe panoul de control**, o opțiune din Configurare.
- **Controlul releelor și al liniilor GPIO**, acolo unde panoul permite accesul la acestea doar cu drepturi root.

Fără acces root, unele dintre aceste comenzi pot apărea în continuare, dar pot să nu funcționeze.

<a id="potential-routes-on-other-firmware"></a>

## Metode posibile pe alte versiuni de firmware

[CVE-2026-43499](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/43xxx/CVE-2026-43499.json) este o vulnerabilitate a nucleului Linux și reprezintă doar o posibilă direcție de cercetare. Panel Assistant nu o folosește.

Versiunea nucleului nu este suficientă pentru a stabili dacă metoda funcționează pe firmware-ul tău. [Cercetările privind Meta Portal](/ro/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) prezintă versiunile raportate și limitările acestora. Nu s-a demonstrat că vulnerabilitatea poate fi exploatată pe panourile Shelly sau pe versiunile de firmware corectate de producător.
