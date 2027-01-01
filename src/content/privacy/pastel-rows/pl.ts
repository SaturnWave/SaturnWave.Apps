import type { PrivacyPolicy } from "../../policy";

export const pl: PrivacyPolicy = {
  title: "Polityka prywatności",
  updated: "31 grudnia 2026 r.",
  intro:
    "Ta polityka wyjaśnia, co gra Pastel Rows, stworzona przez SaturnWave, robi z twoimi danymi. Dotyczy gry na Androidzie. Zakupy i reklamy pojawiają się w wersji 1.3; wcześniejsze wersje nie mają ani jednego, ani drugiego.",
  sections: [
    {
      heading: "W skrócie",
      paragraphs: [
        "W Klasykę i Przygodę grasz na telefonie bez konta. Gdy po raz pierwszy otwierasz Zagadkę dnia lub Ligę, odbierasz nagrodę przechowywaną na serwerze albo coś kupujesz, gra zakłada anonimowe konto gracza na serwerach Unity Gaming Services, aby można było sprawdzać wyniki i zakupy. Gra nigdy nie pyta o imię i nazwisko, adres e-mail ani hasło. Zakupy odbywają się przez Google Play. Reklamy pochodzą od Google, które otrzymuje w tym celu identyfikator wyświetlania reklam z twojego telefonu; to ty decydujesz, czy mogą być spersonalizowane. Nie prowadzimy żadnej własnej analityki.",
      ],
    },
    {
      heading: "Kto odpowiada za dane",
      paragraphs: [
        "Za opisane tu dane odpowiada SaturnWave (Arcan Caglayan), Edmonton, Alberta, Kanada. Możesz do nas napisać na adres saturnwave.apps@gmail.com.",
      ],
    },
    {
      heading: "Co zostaje na twoim telefonie",
      paragraphs: [
        "Gra przechowuje na telefonie twoje postępy, rekordy, portfel (złoto, życia i wzmacniacze), ustawienia, twój wybór dotyczący reklam oraz niedokończone podejścia do Zagadki dnia i Ligi.",
        "Pyta też Google Play, do jakiego kraju należy twoje konto Google Play, ponieważ zasady codziennej skrzyni i reklam różnią się w zależności od kraju. Odpowiedź zostaje na telefonie.",
        "Przypomnienia, które możesz włączyć (życia odnowione, nowa Zagadka dnia), są planowane na samym telefonie; nic nie jest w tym celu wysyłane.",
      ],
    },
    {
      heading: "Twoje konto gracza",
      paragraphs: [
        "Konto ma losowy identyfikator gracza i wyświetlaną nazwę, którą gra tworzy z dwóch słów i liczby, na przykład „Bursztynowy Lis 4821”. Nie możesz wpisać nazwy i żaden napisany przez ciebie tekst nie jest wysyłany.",
        "Konto zawiera stan twojego złota, odebrane nagrody, zakupy oraz podejścia do Zagadki dnia, Turnieju i Ligi: wykonane ruchy i wynik. Nasz kod serwera w Unity odtwarza każde podejście, aby sprawdzić wynik, więc zmodyfikowana gra nie może wysłać fałszywego. Konto jest przechowywane, dopóki go nie usuniesz.",
      ],
    },
    {
      heading: "Co widzą inni gracze",
      paragraphs: [
        "Twoja wyświetlana nazwa i wyniki pojawiają się w rankingach Zagadki dnia i Turnieju oraz w twojej grupie Ligi. W grupach Ligi mogą występować gracze komputerowi; zawsze są oznaczeni jako boty. Rankingi są usuwane po 35 dniach, a grupy Ligi po 5 tygodniach.",
      ],
    },
    {
      heading: "Zakupy",
      paragraphs: [
        "Zakupy obsługuje Google Play; dane twojej karty i płatności nigdy nie trafiają do gry ani do nas. Przy każdym zakupie gra przekazuje Google Play znacznik twojego konta gracza, czyli kod, który nie ujawnia identyfikatora gracza, aby nikt inny nie mógł wykorzystać zakupu.",
        "Aby sprawdzić, czy zakup jest prawdziwy, gra wysyła produkt i potwierdzenie zakupu z Google Play do naszego kodu serwera w Unity. Serwer pyta o nie Google Play i zapisuje wynik na twoim koncie: produkt, datę, numer transakcji oraz informację, czy zakup zwrócono. Złoto ze zwróconego zakupu jest odbierane. Google Play pokazuje nam też listę zamówień (na przykład numer zamówienia, produkt, cenę i kraj) na potrzeby księgowości. O zwrot pieniędzy należy wystąpić do Google Play.",
      ],
    },
    {
      heading: "Reklamy",
      paragraphs: [
        "Gra wyświetla reklamy Google AdMob: od czasu do czasu między dwiema grami oraz wtedy, gdy zdecydujesz się obejrzeć reklamę, aby kontynuować grę. Podczas Zagadki dnia, turnieju i Ligi reklam nie ma. Zakup „Bez reklam” wyłącza reklamy między grami.",
        "Reklamy wybiera Google, nie my. Biblioteka reklamowa Google w grze zbiera identyfikator wyświetlania reklam i identyfikator zestawu aplikacji (app set ID) z twojego telefonu, adres IP połączenia (który pokazuje w przybliżeniu, gdzie jesteś), sposób korzystania z gry i jej reklam (na przykład uruchomienia, dotknięcia i obejrzane filmy) oraz dane techniczne o działaniu gry, w tym raporty o błędach z modelem i wersją systemu telefonu. Google używa tych danych, aby wyświetlać i mierzyć reklamy, ograniczać częstotliwość pokazywania tej samej reklamy, do analiz i przeciw oszustwom. Na potrzeby reklam nie przekazujemy Google twojego identyfikatora gracza, wyników ani zakupów, a Google pokazuje nam tylko sumy.",
        "Google samo odpowiada za to, co robi z tymi danymi. Wyjaśnia to tutaj: https://policies.google.com/technologies/partner-sites?hl=pl",
      ],
    },
    {
      heading: "Spersonalizowane reklamy: twój wybór",
      paragraphs: [
        "Spersonalizowane reklamy są dobierane według zainteresowań, które Google dostrzega w tym, jak korzystasz z aplikacji i stron internetowych. Gra działa tak samo, niezależnie od tego, czy są włączone.",
        "W Europejskim Obszarze Gospodarczym, Wielkiej Brytanii i Szwajcarii formularz Google pyta o twój wybór, zanim zostanie załadowana pierwsza reklama. W Stanach Zjednoczonych formularz Google pozwala zrezygnować tam, gdzie prawo twojego stanu daje ci takie prawo. Wybór możesz zmienić w każdej chwili w Ustawienia > Zarządzaj reklamami.",
        "W Turcji oraz dopóki gra nie zna twojego kraju, spersonalizowane reklamy są wyłączone. Są używane tylko wtedy, gdy samodzielnie włączysz Ustawienia > Spersonalizowane reklamy; możesz je w każdej chwili ponownie wyłączyć.",
        "We wszystkich pozostałych krajach spersonalizowane reklamy są na początku włączone i możesz je w każdej chwili wyłączyć w Ustawienia > Spersonalizowane reklamy.",
        "Reklamy niespersonalizowane również mogą używać identyfikatora wyświetlania reklam, aby ograniczać częstotliwość pokazywania reklamy, mierzyć reklamy i przeciwdziałać oszustwom. Identyfikator możesz zresetować lub usunąć w ustawieniach telefonu, w zależności od modelu w Google > Reklamy albo Prywatność > Reklamy.",
      ],
    },
    {
      heading: "Co otrzymuje Unity",
      paragraphs: [
        "Unity Technologies prowadzi dla nas konto gracza, jego pamięć, nasz kod serwera i rankingi (Unity Gaming Services). Gdy gra się łączy, biblioteki Unity wysyłają do Unity także dane techniczne potrzebne tym usługom, takie jak identyfikator nadany przez Unity tej instalacji, model i wersja systemu telefonu, wersja gry i adres IP połączenia. Unity nie otrzymuje twojego identyfikatora wyświetlania reklam. Unity przechowuje dzienniki naszego kodu serwera przez 7 dni; nigdy nie zawierają one identyfikatora gracza. Do tego, co Unity robi z tymi danymi, stosuje się polityka prywatności Unity: https://unity.com/legal/privacy-policy",
      ],
    },
    {
      heading: "Kopie zapasowe, ponowna instalacja i nowy telefon",
      paragraphs: [
        "Gra wyłącza automatyczną kopię zapasową Androida. Jeśli przenosisz się na nowy telefon za pomocą transferu z telefonu na telefon w Androidzie, mogą zostać przeniesione pliki gry i jej logowanie, a wraz z nimi twoje konto.",
        "Jeśli odinstalujesz grę lub zmienisz telefon bez takiego transferu, gra zacznie od nowa z nowym kontem. Stare konto pozostaje na serwerze, dopóki nie poprosisz nas o jego usunięcie.",
      ],
    },
    {
      heading: "Usuwanie danych",
      paragraphs: [
        "W grze: Ustawienia > Konto > Usuń konto usuwa z serwera twoje konto wraz ze złotem, nagrodami, zakupami, podejściami i wynikami; to ty decydujesz, czy usunąć też zapis na telefonie. Odinstalowanie gry usuwa z telefonu wszystkie jej dane.",
        "Jeśli nie masz już gry, napisz na adres saturnwave.apps@gmail.com, podając kod gracza (widoczny w Ustawienia > Konto), a usuniemy konto w ciągu kilku dni.",
        "Po usunięciu konta wyniki policzone już w grupie Ligi pozostają w niej bez twojej nazwy i identyfikatora do czasu usunięcia grupy (najwyżej 5 tygodni), kontrola przeciw oszustwom zachowuje anonimowy znacznik przez 3 dni, a dzienniki serwera znikają w ciągu 7 dni. Prośbę przysłaną e-mailem wraz z kodem gracza przechowujemy przez 30 dni jako potwierdzenie naszej odpowiedzi. Aby zapobiegać oszustwom, zapis każdego zakupu (sklep, produkt, data, numer transakcji i informacja o zwrocie) przechowujemy przez 36 miesięcy, bez identyfikatora gracza i nazwy. Nic więcej u nas nie zostaje.",
        "To, co Google zebrało na potrzeby reklam, znajduje się w Google; nie można tego usunąć z poziomu gry. Usunięcie identyfikatora wyświetlania reklam w ustawieniach telefonu kończy jego używanie wobec ciebie.",
      ],
    },
    {
      heading: "Usługi, z których korzystamy",
      paragraphs: [
        "Unity Technologies (Unity Gaming Services: konto gracza, jego pamięć, nasz kod serwera i rankingi) oraz Google (Google Play, które instaluje i aktualizuje grę oraz obsługuje zakupy; Google AdMob i formularz zgody Google dla reklam). Unity i Google mogą przetwarzać dane poza twoim krajem, także w Stanach Zjednoczonych. Nie sprzedajemy twoich danych za pieniądze i nie udostępniamy ich nikomu innemu. Niektóre przepisy uznają spersonalizowane reklamy za sprzedaż lub udostępnianie danych; możesz z tego zrezygnować w Ustawienia > Zarządzaj reklamami.",
      ],
    },
    {
      heading: "Podstawa prawna i twoje prawa",
      paragraphs: [
        "Tam, gdzie obowiązuje RODO lub podobne prawo: konto gracza i jego dane są potrzebne, aby udostępnić Zagadkę dnia, Turniej i Ligę, które otwierasz; sprawdzanie zakupów jest potrzebne, aby dostarczyć to, co kupujesz; kontrola przeciw oszustwom oraz zapisy zakupów przechowywane po usunięciu konta służą uczciwej grze i zapobieganiu oszustwom; reklamy finansują darmową grę. Tam, gdzie prawo wymaga zgody na spersonalizowane reklamy lub na użycie identyfikatora wyświetlania reklam, dzieje się to wyłącznie za twoją zgodą, którą możesz w każdej chwili wycofać.",
        "Możesz zapytać nas, czy i jak używamy twoich danych oraz kto je otrzymał, poprosić o kopię, o ich poprawienie lub usunięcie albo sprzeciwić się ich używaniu, pisząc na adres saturnwave.apps@gmail.com. Możesz też złożyć skargę do organu ochrony danych w swoim kraju.",
      ],
    },
    {
      heading: "Dzieci",
      paragraphs: [
        "Gra nie jest skierowana do dzieci poniżej 13 lat i nie zbieramy świadomie ich danych osobowych. Jeśli uważasz, że dziecko poniżej 13 lat przekazało nam dane, napisz do nas, a je usuniemy. Gra prosi Google wyłącznie o reklamy przeznaczone dla ogółu odbiorców lub PG (pod opieką rodziców).",
      ],
    },
    {
      heading: "Zmiany",
      paragraphs: [
        "Jeśli do gry zostaną dodane inne usługi, ta polityka zostanie zaktualizowana przed ich wprowadzeniem, a gra poprosi o potrzebną zgodę. Data u góry wskazuje ostatnią zmianę.",
      ],
    },
  ],
};
