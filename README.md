# Japoński N5

Krótkie lekcje japońskiego: archiwum, zadania praktyczne i ćwiczenia z pisma. Można odpowiadać w kanie lub romaji. Postęp jest zapisywany w danej przeglądarce.

## GitHub Pages

W ustawieniach repozytorium wybierz **Pages → Deploy from a branch → main → /docs → Save**. Pliki w `docs/` nie wymagają kompilacji.

## Dodawanie lekcji

`docs/lessons.js` zawiera lekcje startowe. Nowe lekcje trafiają do tablicy `lessons` w `docs/published-lessons.json`. Każdej dacie przypada jeden wpis, ze stabilnym identyfikatorem `lekcja-RRRR-MM-DD`. Wyświetlanie używa dat w kolejności od najnowszej. Nie zmieniaj identyfikatorów wcześniejszych lekcji, bo przeglądarka używa ich do zapisania odpowiedzi.

Każda lekcja ma tytuł, datę, temat, krótki wstęp i maksymalnie dwa ćwiczenia praktyczne oraz jedno łączące katakanę z odczytem kanji. Poprawne odpowiedzi w pliku zapisujemy kaną, żeby można było porównać je z romaji. Nie dodawaj danych prywatnych ani poświadczeń: repozytorium i strona są publiczne. Rozwiązania są pakowane razem z ćwiczeniami i interfejs pokazuje je po sprawdzeniu odpowiedzi.
