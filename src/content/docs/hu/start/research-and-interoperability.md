---
title: Kutatás és együttműködés más rendszerekkel
description: A Panel Assistant célja, hogy a jól használható hardverek biztonságosan üzemben maradhassanak, és a gyártóknak ne kelljen saját Home Assistant-támogatást fejleszteniük.
---

A Panel Assistant célja, hogy a jól használható hardverek biztonságosan üzemben maradhassanak, és a gyártóknak ne kelljen saját Home Assistant-támogatást fejleszteniük.

Sok falipanel egyetlen gyártó szolgáltatásához készül. Ha a gyártó megszünteti a szolgáltatást vagy felhagy a termék támogatásával, a panel használhatatlanná válhat. A hardver továbbra is működik, de ha nem lehet más célra használni, hulladékká válik. A Panel Assistant segítségével az eszköz tulajdonosa a saját Home Assistant-irányítópultját futtathatja rajta.

Hosszabb távon egységes megoldást szeretnénk. Egyetlen nyílt integrációt, amelyet bármely gyártó átvehet, hogy a panelje saját kód fejlesztése és karbantartása nélkül működjön a Home Assistanttal. A projekt egyszerű szöveges profilokkal írja le az eszközt, hogy a tulajdonos ésszerű hozzáférést kapjon a megvásárolt hardverhez. A kód nyílt, a profilok olvashatók, és a tulajdonos láthatja, mire képes a panelje.

**A munkánkat vezérlő alapelvek**

- **A tulajdonos saját hardvere.** Olyan eszközökkel foglalkozunk, amelyek az üzemeltető tulajdonában vannak, vagy amelyek módosítására kifejezett engedélyt kapott. A projekt nem szolgál mások eszközeinek vagy fiókjainak elérésére.
- **A gyártó döntéseinek tiszteletben tartása a vásárló jogos elvárásai mellett.** Tiszteletben tartjuk a gyártó biztonsági döntéseit. Ha egy gyártói szabály megszüntet egy képességet, amelyért a végfelhasználó jóhiszeműen fizetett, és amelynek használatára joggal számíthatott, a tulajdonosnak lehetőséget kell kapnia arra, hogy a saját hardverén visszaállítsa ezt a képességet. Ennek legegyértelműbb esete, amikor a gyártó felhagyott a termék támogatásával.
- **A biztonság az első.** A fejlesztést a biztonság vezérli. A más célra használatba vett eszköz legyen biztonságosabb, mint korábban. Célunk, hogy a már nem frissülő régi firmware-nél erősebb védelmet nyújtsunk azzal, hogy az alkalmazást és az integrációt nyíltan fejlesztjük, karbantartjuk és javítjuk. Minden olyan érzékelő használatát korlátozzuk, amely személyes vagy érzékeny információt továbbíthat az eszközről, így egy profil csak az irányítópulthoz szükséges hozzáférést adja. Először a mikrofonokkal foglalkozunk, mert egy falra szerelt eszköznél ezek jelentik a legközvetlenebb kitettséget, majd a kamerákkal. Ugyanez az elv érvényes minden olyan érzékelőre, amely azonosításra alkalmas vagy magánjellegű adatot továbbíthat az eszközről. Minden kiadástól azt várjuk, hogy az addigi helyzethez képest jobb védelmet nyújtson.
- **Nyilvános dokumentáció.** Közzétesszük a módszereket, a profilokat, a megállapításokat és a korlátokat. Egyetlen módszert sem tartunk titokban. A nyíltság segít a tulajdonosoknak tájékozottan dönteni, a gyártóknak és a közösségnek pedig ellenőrizni a munkánkat.
- **Kizárólag építő célú felhasználás.** A projekt a rendszerek jogszerű együttműködését, a javítást, a megőrzést és az oktatást szolgálja. Nem használható jogosulatlan hozzáférés megszerzésére, mások hardverén lévő védelmek megkerülésére vagy gyártói kulcsok és hitelesítő adatok terjesztésére.

A Panel Assistant nyílt forrású, Apache 2.0 licenc alatt érhető el. Szívesen fogadunk hozzájárulásokat.
