---
title: Timpul adăugat la pornire
description: Cât timp adaugă Panel Assistant la pornirea Home Assistant și cum poți vedea acest timp pe sistemul tău.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

În testele în care toate panourile au răspuns, Panel Assistant 1.1 a adăugat între 0,3 și 0,4 s la pornirea Home Assistant. Un panou blocat poate întârzia configurarea cu aproximativ 2,6 s sau cu 11,7 s în versiunea 1.0. Panourile suplimentare aproape că nu măresc durata.

<a id="see-your-own-setup-time"></a>

## Vezi cât durează configurarea pe sistemul tău

Ai nevoie de Panel Assistant 1.1. Adaugă următoarele în `configuration.yaml`:

```yaml
logger:
  logs:
    custom_components.panel_assistant: info
```

Repornește Home Assistant. Deschide **Setări → Sistem → Jurnale** și alege **Afișează jurnalele brute** din meniu. Linia care conține `Panel Assistant set up in` arată:

- timpul de configurare al integrării Panel Assistant
- numărul de panouri
- timpul de configurare al celui mai lent panou
- câte panouri nu au răspuns la timp

<a id="what-it-costs"></a>

## Cât durează

| Panouri | Toate panourile răspund | Panourile sunt pornite, dar aplicația lor nu rulează | Panourile s-au blocat |
| ------- | ----------------------- | ---------------------------------------------------- | --------------------- |
| 1       | 0,3 s                   | 0,1 s                                                | 2,6 s                 |
| 10      | 0,3 s                   | 0,1 s                                                | 2,6 s                 |
| 30      | 0,4 s                   | 0,2 s                                                | 2,6 s                 |

Aceste valori au fost măsurate cu Panel Assistant 1.1 și panouri simulate. Fiecare valoare este mediana timpilor măsurați la trei porniri ale unei instalări noi de Home Assistant.

Nu s-au făcut măsurători cu panouri oprite. Poți avea de așteptat până la 2,5 s, ca în cazul unui panou blocat.

O instalare Home Assistant de mari dimensiuni, cu aproximativ 200 de integrări și zece panouri, a raportat 8,3 s în timp ce unul dintre panouri se repornea. Era o versiune de dezvoltare a Panel Assistant 1.1, anterioară modificărilor care au redus timpul de configurare.

<a id="when-a-panel-does-not-answer"></a>

## Când un panou nu răspunde

Panel Assistant 1.1 așteaptă cel mult 2,5 s primul răspuns al unui panou, apoi continuă fără el. Entitățile panoului se actualizează imediat ce acesta răspunde.
