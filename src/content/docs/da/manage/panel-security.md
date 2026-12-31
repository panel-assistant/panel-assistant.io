---
title: Panelets konto og netværkssikkerhed
description: Vælg den Home Assistant-konto, panelet bruger, og planlæg dets netværksadgang.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Hvis panelet skal have adgang til kontrolpaneler uden adgang til Home Assistants indstillinger, skal du logge ind på panelet som en bruger uden administratorrettigheder. [Opret først brugeren](https://www.home-assistant.io/docs/configuration/user-configuration/), hvis det er nødvendigt. Hvis du skjuler et punkt i sidebjælken, begrænser det ikke adgangen til punktet.

<a id="change-the-panels-sign-in"></a>

## Skift den konto, panelet logger ind med

1. Åbn **Panel Assistant** i Home Assistant, vælg panelet, og åbn fanen **Konfigurér**.
2. Under **Forbindelse til Home Assistant** vælger du **Tilslut igen** og derefter **Kopiér link**.
3. Åbn linket i et privat browservindue.
4. Log ind som den eksisterende Home Assistant-bruger, panelet skal bruge. Lad browseren vende tilbage til panelet.
5. Hvis **Indstillinger → System → Reparationer** viser **Bekræft Home Assistant-brugeren for &lt;panel&gt;**, skal du vælge **Gennemgå og bekræft**. Indsend kun, hvis den viste bruger er den, du valgte.

Hvis din browser ikke kan nå panelet, skal du oprette forbindelse til panelets netværk. Hvis panelet ikke er forbundet til Home Assistant, skal du logge ind på panelets egen skærm. Åbn **Konfigurér** og derefter **Forbindelse til Home Assistant**.

<a id="which-account-a-new-panel-uses"></a>

## Hvilken konto bruger et nyt panel?

Et nyt panel starter normalt med den Home Assistant-konto, du er logget ind med på din computer, og har samme rettigheder som den konto. Paneler, der er installeret via USB eller bruger HTTP, forbliver logget ind med den konto, der blev brugt under opsætningen. Eksisterende paneler beholder deres nuværende konto, indtil du ændrer den.

Et nyt panel kan skifte til den fælles Panel Assistant-konto uden administratorrettigheder, som kun kan bruges lokalt, hvis alle disse betingelser er opfyldt:

- Du installerer over netværket med Panel Assistant 1.1 og en kompatibel panelapp.
- Du foretager opsætningen som administrator i Home Assistant.
- Panelet opretter forbindelse til Home Assistant via en HTTPS-forbindelse, som panelet stoler på.

<a id="give-the-panel-its-own-dashboard"></a>

## Giv panelet sit eget kontrolpanel

Home Assistant gemmer et standardkontrolpanel og et tema for hver bruger. Hvis panelet har sin egen bruger, kan du ændre begge dele uden at påvirke din telefon.

Med den [indbyggede visningsmotor](/da/manage/built-in-renderer/) kan du også vælge begge dele for dette panel på fanen **Konfigurér**:

- **Startkontrolpanel**: Vælg et kontrolpanel, eller vælg **Automatisk** for at bruge panelbrugerens standardkontrolpanel.
- **Kontrolpanelets tema**: Vælg **Lyst**, **Mørkt** eller **Følg Home Assistant**. Et tema med kun én tilstand [beholder den tilstand](/da/manage/built-in-renderer/#theming).

<a id="put-the-panel-on-a-separate-network"></a>

## Sæt panelet på et separat netværk

Panelet kan bruge et VLAN uden internetadgang, hvis din firewall stadig tillader, at:

- panelet og Home Assistant kan nå hinanden;
- en browser på dit netværk kan nå panelet ved login;
- Home Assistant kan nå opdateringskilden.

Sikkerhedsreferencen viser, [hvilke porte panelet kan åbne](/da/reference/security/#what-the-panel-opens).

Med denne adgang kan Panel Assistant sende opdateringer til panelappen og på understøttede paneler også opdateringer til WebView.

Panelet skal have internetadgang for at hente WebView ved den første installation over netværket, eller når Home Assistant [ikke kan levere WebView](/da/hardware/guides/update-the-webview/).

Et separat netværk begrænser ikke rettighederne for panelets konto. Panelets webgrænseflade og de almindelige betjeningsfunktioner forudsætter et [lokalt netværk, du stoler på](/da/reference/security/).
