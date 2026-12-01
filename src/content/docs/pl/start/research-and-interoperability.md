---
title: 'Badania i interoperacyjność'
description: 'Panel Assistant powstał, aby nadal można było bezpiecznie korzystać ze sprawnego sprzętu, a producenci mogli zapewniać obsługę Home Assistant bez opracowywania własnego rozwiązania.'
sourceCommit: cc85f9d0a3bdc5a3eda1ab6e10a6fd72766afdb6
---

Panel Assistant powstał, aby nadal można było bezpiecznie korzystać ze sprawnego sprzętu, a producenci mogli zapewniać obsługę Home Assistant bez opracowywania własnego rozwiązania.

Wiele paneli ściennych sprzedaje się z myślą o usłudze tylko jednego producenta. Gdy świadczenie usługi dobiega końca lub producent porzuca produkt, panele tracą zastosowanie. Sprzęt wciąż działa, ale bez możliwości wykorzystania go w inny sposób trafia na wysypisko. Panel Assistant pozwala właścicielowi takiego urządzenia uruchomić na nim własny pulpit Home Assistant.

W dłuższej perspektywie dążymy do uniwersalnego rozwiązania opartego na jednej otwartej integracji. Każdy producent mógłby ją wdrożyć, aby jego panel działał z Home Assistant bez konieczności pisania i utrzymywania własnego kodu. Projekt wykorzystuje proste profile tekstowe, które opisują urządzenie i zapewniają właścicielowi rozsądny dostęp do sprzętu, za który zapłacił. Kod jest otwarty, profile są czytelne, a właściciel może zobaczyć, jakie możliwości ma jego panel.

**Zasady, którymi się kierujemy**

- **Własny sprzęt.** Prace dotyczą urządzeń należących do osoby, która je modyfikuje, lub takich, na których modyfikację ta osoba otrzymała wyraźną zgodę. Projekt nie służy do uzyskiwania dostępu do cudzych urządzeń ani kont.
- **Szanujemy decyzje producenta w granicach oczekiwań kupującego.** Przestrzegamy decyzji producenta dotyczących bezpieczeństwa. Jeśli przyjęte przez niego zasady odbierają użytkownikowi końcowemu funkcję, za którą zapłacił w dobrej wierze, i jeśli użytkownik ten mógł zasadnie oczekiwać, że będzie z niej korzystać, właściciel powinien móc ją przywrócić na własnym sprzęcie. Najbardziej oczywistym przypadkiem jest produkt porzucony przez producenta.
- **Bezpieczeństwo przede wszystkim.** W projekcie stawiamy bezpieczeństwo przed rozbudową funkcji. Urządzenie przystosowane do nowego zastosowania powinno być bezpieczniejsze niż wcześniej. Utrzymując nasze oprogramowanie otwarte i aktualne, chcemy zapewnić lepszą ochronę niż starsze oprogramowanie układowe, którego rozwój się zatrzymał. Aplikacja i integracja są utrzymywane i otrzymują poprawki. Dostęp do każdego czujnika, który mógłby przesyłać dane osobowe lub informacje wrażliwe poza urządzenie, jest kontrolowany, aby profil przyznawał tylko uprawnienia potrzebne pulpitowi. Najpierw obejmujemy tą ochroną mikrofony, bo w urządzeniach montowanych na ścianie stwarzają najbardziej bezpośrednie ryzyko, a następnie kamery. Taką samą ostrożność stosujemy wobec każdego czujnika, który może posłużyć do wyprowadzenia z urządzenia danych umożliwiających identyfikację osób lub danych prywatnych. Przy każdym wydaniu wymagamy od siebie poprawy względem aktualnego stanu rzeczy.
- **Dokumentujemy publicznie.** Publikujemy metody, profile, wyniki i ograniczenia. Nie zachowujemy żadnych technik w tajemnicy. Ta otwartość pozwala właścicielom podjąć świadomą decyzję, a producentom i społeczności ocenić naszą pracę.
- **Tylko konstruktywne zastosowania.** Projekt służy zgodnej z prawem interoperacyjności, naprawie, zachowaniu sprzętu i edukacji. Nie służy do uzyskiwania nieuprawnionego dostępu, obchodzenia zabezpieczeń cudzego sprzętu ani rozpowszechniania kluczy lub danych uwierzytelniających producentów.

Panel Assistant jest projektem o otwartym kodzie źródłowym na licencji Apache 2.0. Zachęcamy do współtworzenia projektu.
