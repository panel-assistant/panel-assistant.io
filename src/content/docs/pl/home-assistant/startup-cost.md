---
title: Wpływ na czas uruchamiania
description: O ile Panel Assistant wydłuża uruchamianie Home Assistant i jak to sprawdzić we własnym systemie.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

W testach, w których wszystkie panele odpowiadały, inicjalizacja Panel Assistant 1.1 podczas uruchamiania Home Assistant trwała od 0,3 do 0,4 s. Zawieszony panel może wstrzymać inicjalizację na około 2,6 s, a w wersji 1.0 na 11,7 s. Dodawanie kolejnych paneli prawie nie wydłuża tego czasu.

<a id="see-your-own-setup-time"></a>

## Jak sprawdzić czas inicjalizacji u siebie

Potrzebujesz Panel Assistant 1.1. Dodaj do pliku `configuration.yaml`:

```yaml
logger:
  logs:
    custom_components.panel_assistant: info
```

Uruchom ponownie Home Assistant. Otwórz **Ustawienia → System → Dzienniki** i wybierz w menu **Pokaż surowe dzienniki**. Wiersz zawierający `Panel Assistant set up in` pokazuje:

- czas inicjalizacji samego Panel Assistant
- liczbę paneli
- czas inicjalizacji najwolniejszego panelu
- liczbę paneli, które nie odpowiedziały na czas

<a id="what-it-costs"></a>

## Ile czasu to zajmuje

| Panele | Wszystkie panele odpowiadają | Panele są włączone, ale aplikacja nie jest uruchomiona | Panele się zawiesiły |
| ------ | ---------------------------- | ------------------------------------------------------ | -------------------- |
| 1      | 0,3 s                        | 0,1 s                                                  | 2,6 s                |
| 10     | 0,3 s                        | 0,1 s                                                  | 2,6 s                |
| 30     | 0,4 s                        | 0,2 s                                                  | 2,6 s                |

Wyniki dotyczą Panel Assistant 1.1 z symulowanymi panelami. Każda wartość to mediana z trzech uruchomień nowej instalacji Home Assistant.

Nie przeprowadzono pomiarów dla wyłączonych paneli. Czas oczekiwania może wynieść do 2,5 s, podobnie jak w przypadku zawieszonego panelu.

W jednej dużej instalacji Home Assistant z około 200 integracjami i dziesięcioma panelami odnotowano czas 8,3 s, gdy jeden z paneli uruchamiał się ponownie. Była to kompilacja deweloperska wersji 1.1 sprzed prac nad skróceniem czasu inicjalizacji.

<a id="when-a-panel-does-not-answer"></a>

## Gdy panel nie odpowiada

Panel Assistant 1.1 czeka najwyżej 2,5 s na pierwszą odpowiedź panelu, a następnie kontynuuje inicjalizację bez niej. Encje panelu aktualizują się, gdy tylko panel odpowie.
