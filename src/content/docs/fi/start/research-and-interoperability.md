---
title: Tutkimus ja yhteentoimivuus
description: Panel Assistant auttaa pitämään käyttökelpoiset laitteet turvallisesti käytössä ja tarjoaa valmistajille vaihtoehdon oman Home Assistant -tuen rakentamiselle.
sourceCommit: f48cae37b1569e09b02fb20336a54a662dfcbac6
---

Panel Assistant auttaa pitämään käyttökelpoiset laitteet turvallisesti käytössä ja tarjoaa valmistajille vaihtoehdon oman Home Assistant -tuen rakentamiselle.

Monet seinäpaneelit on myyty käytettäviksi vain yhden valmistajan palvelussa. Ne jäävät vaille käyttötarkoitusta, kun palvelu lopetetaan tai tuote hylätään. Laitteisto toimii edelleen, mutta ilman uutta käyttötarkoitusta se päätyy jätteeksi. Panel Assistantin avulla laitteen omistaja voi käyttää siinä omaa Home Assistant -kojelautaansa.

Pidemmän aikavälin tavoitteena on yleiskäyttöinen ratkaisu: yksi avoin integraatio, jonka kuka tahansa valmistaja voi ottaa käyttöön. Silloin paneeli toimii Home Assistantin kanssa ilman, että valmistajan täytyy kirjoittaa tai ylläpitää omaa koodia. Projekti kuvaa laitteet yksinkertaisilla tekstimuotoisilla profiileilla, jotta omistaja voi käyttää ostamaansa laitteistoa kohtuullisessa laajuudessa. Koodi on avointa, profiilit ovat luettavissa ja omistaja näkee, mihin paneeli pystyy.

**Toimintaperiaatteemme**

- **Omistajan oma laitteisto.** Työ koskee laitteita, jotka käyttäjä omistaa tai joita hänellä on nimenomainen lupa muokata. Sen avulla ei saa päästä käsiksi toisen laitteeseen tai tiliin.
- **Valmistajan valinnat ja ostajan perustellut odotukset.** Noudatamme valmistajan tietoturvaratkaisuja. Jos käytäntö kuitenkin poistaa toiminnon, josta käyttäjä on vilpittömin mielin maksanut ja jonka käyttöä hän voi kohtuudella odottaa, omistajan pitäisi voida palauttaa toiminto omistamassaan laitteessa. Selkein tapaus on tuote, jonka valmistaja on hylännyt.
- **Tietoturva ensin.** Projektissa tietoturva ohjaa toimintojen kehittämistä. Uuteen käyttöön otetun laitteen pitäisi olla aiempaa turvallisempi. Tavoitteena on suojata laite paremmin kuin vanha laiteohjelmisto, jonka kehitys on pysähtynyt. Pidämme sovelluksen ja integraation ajan tasalla, avoimina ja korjattuina. Jokaisen anturin käyttöä rajataan, jos anturi voisi välittää henkilökohtaisia tai arkaluonteisia tietoja laitteen ulkopuolelle. Profiili sallii vain kojelaudan tarvitseman käytön. Kiinnitämme ensin huomiota mikrofoneihin, joihin liittyy seinälaitteessa välittömin tietosuojariski, ja sitten kameroihin. Sama pidättyvyys koskee kaikkia antureita, jotka voivat välittää henkilön tunnistamisen mahdollistavia tai yksityisiä tietoja laitteen ulkopuolelle. Pyrimme parantamaan suojausta jokaisessa julkaisussa.
- **Avoin dokumentaatio.** Menetelmät, profiilit, havainnot ja rajoitukset julkaistaan. Menetelmiä ei pidetä salassa. Avoimuus auttaa omistajia tekemään tietoon perustuvan valinnan ja antaa valmistajille ja yhteisölle mahdollisuuden arvioida työtämme.
- **Vain rakentavaan käyttöön.** Projekti on tarkoitettu lailliseen yhteentoimivuuteen, korjaamiseen, säilyttämiseen ja oppimiseen. Se ei ole tarkoitettu luvattomaan käyttöön, suojauksen ohittamiseen muiden laitteissa eikä valmistajan avainten tai tunnistetietojen jakamiseen.

Panel Assistant on avointa lähdekoodia Apache 2.0 -lisenssillä. Osallistuminen on tervetullutta.
