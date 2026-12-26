import type { RulesLang } from "@/data/rules";

export type AppLocale = RulesLang;

export type NavKey =
  | "account"
  | "news"
  | "venue"
  | "bar"
  | "lobby"
  | "app"
  | "promoters"
  | "rules";

export const navHrefs: Record<NavKey, string> = {
  account: "/konto",
  news: "/aktualnosci",
  venue: "/wynajem",
  bar: "/bar",
  lobby: "/lobby",
  app: "/app",
  promoters: "/promotorzy",
  rules: "/regulamin",
};

type PromoCopy = { title: string; description: string; badge: string };

export const uiStrings: Record<
  AppLocale,
  {
    nav: Record<NavKey, string>;
    menu: string;
    close: string;
    loading: string;
    yourAccount: string;
    language: string;
    buyTicket: string;
    buyTickets: string;
    validUntil: string;
    hero: { tagline: string; subtitle: string };
    ageGate: {
      ask: string;
      denied: string;
      deniedBody: string;
      askBody: string;
      yes: string;
      no: string;
      undo: string;
    };
    home: {
      nearestEvent: string;
      soonTitle: string;
      calendar: string;
      exploreEyebrow: string;
      exploreTitle: string;
      exploreLobby: string;
      exploreBar: string;
      exploreApp: string;
      exploreClub: string;
      joinEyebrow: string;
      joinTitle: string;
      joinBody: string;
      createAccount: string;
      promoterProgram: string;
      profile: string;
      lobbyTitle: string;
      lobbyLine1: string;
      lobbyLine2: string;
      lobbyCta: string;
      reservations: string;
      tables: string;
      bar: string;
      menu: string;
      discover: string;
      plan: string;
      promoters: string;
      students: string;
      venue: string;
      app: string;
      tabStart: string;
      tabEvents: string;
      tabLobby: string;
      tabAccount: string;
    };
    promos: {
      eyebrow: string;
      title: string;
      intro: string;
      show: string;
      hide: string;
      items: Record<string, PromoCopy>;
    };
    promoters: {
      eyebrow: string;
      title: string;
      intro: (pct: number) => string;
      stepQr: string;
      stepQrBody: string;
      stepSale: string;
      stepSaleBody: string;
      stepFee: string;
      stepFeeBody: (pct: number) => string;
      contest: string;
      leagueTitle: string;
      league1: string;
      league2: string;
      league3: string;
      league4: string;
    };
    events: {
      eyebrow: string;
      title: string;
      intro: string;
      upcoming: string;
      archive: string;
      archiveEmpty: string;
      upcomingEmpty: string;
      showMonth: string;
      dayFilter: string;
      noEventsMonth: string;
      archiveBadge: string;
      details: string;
      nearest: string;
      upcomingHeading: string;
      calendarHeading: string;
      share: string;
      save: string;
      saved: string;
    };
    eventPage: {
      back: string;
      floorsTitle: string;
      floorOne: string;
      floorMany: string;
      styleTba: string;
      lineup: string;
      tickets: string;
      loungeTitle: string;
      loungeIntro: string;
      promoterHint: string;
      loadingOffer: string;
      paymentOnline: string;
      offer: string;
      quantity: string;
      promoterCode: string;
      promoterPlaceholder: string;
      promoterAssigned: (code: string) => string;
      loginToBuyBefore: string;
      loginLink: string;
      loginToBuyAfter: string;
      buy: string;
      redirecting: string;
      soldOut: string;
      loginRequired: string;
      checkoutError: string;
      noCheckoutUrl: string;
      checkoutConnError: string;
      pieces: string;
      loungeDepositBefore: string;
      loungeDepositAfter: string;
      loungePerkBefore: string;
      loungePerkMid: string;
      loungePerkAfter: string;
      loginToReserveBefore: string;
      loginToReserveAfter: string;
      loadingAvailability: string;
      noLounges: string;
      pickOnMap: string;
      allReserved: string;
      payDeposit: string;
      payDepositAmount: (amount: string) => string;
      redirectPay: string;
      selectedLounge: string;
      selectedTable: string;
      selectedVip: string;
      dueNow: string;
      loungeBalance: string;
      free: string;
      taken: string;
      mapHint: string;
      floorLabel: (n: number) => string;
    };
    news: {
      eyebrow: string;
      title: string;
      tagline: string;
      intro: string;
      videoLabel: string;
    };
    venue: {
      eyebrow: string;
      title: string;
      tagline: string;
      videoLabel: string;
      tourTitle: string;
      tourBody: string;
      mapTitle: string;
      mapHint: string;
      mapScroll: string;
      mapSelected: (name: string) => string;
      hireEyebrow: string;
      hireTitle: string;
      hireBody: string;
    };
    bar: {
      eyebrow: string;
      title: string;
      tagline: string;
      intro: string;
      lounge: string;
      newsletter: string;
      birthday: string;
      videoLabel: string;
      menuAlt: string;
      menuTitle: string;
      drinks: string;
      beer: string;
      shots: string;
      soft: string;
      bottles: string;
      share: string;
      save: string;
      saved: string;
      orderTitle: string;
      orderNeedLogin: string;
      orderNeedAccess: string;
      orderLogin: string;
      orderLobby: string;
      orderReservation: string;
      add: string;
      cart: string;
      emptyCart: string;
      table: string;
      tablePlaceholder: string;
      destination: string;
      pay: string;
      paying: string;
      discount: string;
      total: string;
      orderHint: string;
      orderPublic: string;
      orderPublicCta: string;
    };
    campus: {
      title: string;
      body: string;
      ready: string;
      scan: string;
      scanning: string;
      cameraError: string;
      unknownCode: string;
    };
    lobby: {
      tagline: string;
      filterAll: string;
      filterIntegration: string;
      filterDating: string;
      freeEntry: string;
      paidEntry: string;
      perPersonFull: string;
      join: string;
      joinPay: string;
      leave: string;
      open: string;
      back: string;
      description: string;
      criteria: string;
      fee: string;
      full: string;
      working: string;
      empty: string;
      loadError: string;
      joinError: string;
      leaveError: string;
      joinedOk: string;
      leftOk: string;
      loginHint: string;
      missing: string;
    };
    pwa: {
      appLabel: string;
      homeTitle: string;
      homeBody: string;
      tagline: string;
      videoLabel: string;
      lobbyCard: string;
      eventsCard: string;
      barCard: string;
      accountCard: string;
      seeAll: string;
      installTitle: string;
      installBody: string;
      iosHint: string;
      install: string;
      openApp: string;
      tabs: {
        home: string;
        lobby: string;
        events: string;
        bar: string;
        account: string;
      };
      notify: {
        title: string;
        intro: string;
        open: string;
        stepAccount: string;
        stepAccountBody: string;
        stepNewsletter: string;
        stepNewsletterBody: string;
        stepInstall: string;
        stepInstallBody: string;
        stepEnable: string;
        stepEnableBody: string;
        stepIos: string;
        stepAndroid: string;
        stepDesktop: string;
        enable: string;
        disableHint: string;
        test: string;
        enabled: string;
        denied: string;
        unsupported: string;
        needInstallIos: string;
        testTitle: string;
        testBody: string;
        goAccount: string;
      };
    };
  }
> = {
  pl: {
    nav: {
      account: "Konto",
      news: "Wydarzenia",
      venue: "Klub",
      bar: "Bar",
      lobby: "Lobby",
      app: "Aplikacja",
      promoters: "Promotorzy",
      rules: "Regulamin",
    },
    menu: "Menu",
    close: "Zamknij",
    loading: "Ładowanie",
    yourAccount: "Twoje konto",
    language: "Język",
    buyTicket: "Kup bilet",
    buyTickets: "Kup bilety",
    validUntil: "Ważne do",
    hero: {
      tagline: "Music Club — Gdańsk",
      subtitle: "Nocne brzmienia w kosmicznej scenerii.",
    },
    ageGate: {
      ask: "Czy jesteś osobą pełnoletnią?",
      denied: "Wstęp tylko 18+",
      deniedBody:
        "Ta strona i klub są przeznaczone wyłącznie dla osób, które ukończyły 18 lat.",
      askBody: "Potwierdź, że masz ukończone 18 lat, aby wejść na stronę klubu.",
      yes: "Tak, mam 18 lat",
      no: "Nie",
      undo: "Cofnij wybór",
    },
    home: {
      nearestEvent: "Najbliższa impreza",
      soonTitle: "Nowe eventy już wkrótce",
      calendar: "Kalendarz eventów",
      exploreEyebrow: "W Galaxy",
      exploreTitle: "Lobby, bar i aplikacja",
      exploreLobby: "Dołącz do grupy i podziel koszt butelki.",
      exploreBar: "Menu baru. Zamówienie do stolika w aplikacji.",
      exploreApp: "Powiadomienia i konto podczas imprezy.",
      exploreClub: "Plan klubu i wynajem sali.",
      joinEyebrow: "Dołącz",
      joinTitle: "Konto gościa i program promotorski",
      joinBody:
        "Załóż konto, śledź eventy i — jeśli chcesz — zarabiaj za zaproszonych gości w systemie promotorskim.",
      createAccount: "Załóż konto",
      promoterProgram: "Program promotorski",
      profile: "Profil",
      lobbyTitle: "Galaxy Lobby",
      lobbyLine1: "Poznaj ludzi.",
      lobbyLine2: "Przejmij noc.",
      lobbyCta: "Znajdź swoje lobby",
      reservations: "Rezerwacje",
      tables: "Stoliki",
      bar: "Galaxy Bar",
      menu: "Menu",
      discover: "Odkryj Galaxy",
      plan: "Interaktywny plan",
      promoters: "Promotorzy",
      students: "Studenci",
      venue: "Wynajem klubu",
      app: "Galaxy App",
      tabStart: "Start",
      tabEvents: "Event",
      tabLobby: "Lobby",
      tabAccount: "Konto",
    },
    promos: {
      eyebrow: "Oferta",
      title: "Promocje",
      intro:
        "Aktualne zniżki i specjalne wejścia. Szczegóły na recepcji i przy zakupie biletu.",
      show: "Rozwiń promocje",
      hide: "Zwiń promocje",
      items: {
        "early-bird": {
          title: "Early Bird For Ladies",
          description:
            "Kobiety do godziny 23:00 wchodzą z dodatkową zniżką. Obowiązuje na wybrane eventy — szczegóły na drzwiach i przy zakupie biletu.",
          badge: "Do 23:00",
        },
        "erasmus-friendly": {
          title: "Erasmus Friendly",
          description:
            "Członkowie wymiany studenckiej Erasmus mają przygotowany szereg promocji. W razie pytań napisz na Instagram.",
          badge: "Studenci",
        },
        "online-ticket": {
          title: "Bilet online",
          description:
            "Przy zakupie biletu online — dodatkowo darmowy shot na starcie oraz gwarancja ceny całą noc. Oferta do końca października.",
          badge: "Online",
        },
        newsletter: {
          title: "Newsletter",
          description:
            "Członkowie newslettera mają dodatkowe 10% zniżki na bar. Zapisz się w koncie lub na stronie — zniżka po okazaniu statusu w klubie.",
          badge: "−10% bar",
        },
        birthday: {
          title: "Urodziny w Galaxy",
          description:
            "W dniu urodzin — free entry do 00:00 oraz drink powitalny. Wymagany dokument tożsamości i wcześniejsze zgłoszenie w recepcji.",
          badge: "Dla gości 18+",
        },
        "student-thursday": {
          title: "Student Thursday",
          description:
            "W czwartki legitymacja studencka = zniżka na wejście. Nie łączy się z innymi promocjami bez zgody obsługi.",
          badge: "Czwartki",
        },
        "promoter-bonus": {
          title: "Bonus promotorski",
          description:
            "Wejście z aktywnym kodem promotora może uprawniać do preferencyjnych warunków — szczegóły u promotora i na recepcji.",
          badge: "Program",
        },
      },
    },
    promoters: {
      eyebrow: "Program",
      title: "System promotorski",
      intro: (pct) =>
        `Wygeneruj QR, wydrukuj go i prowadź sprzedaż biletów. Po udanej płatności dostajesz ${pct}% na swoje konto promotora.`,
      stepQr: "1. QR",
      stepQrBody: "Twój unikalny kod i kod QR do druku.",
      stepSale: "2. Sprzedaż",
      stepSaleBody: "Skan → wybór eventu → Stripe Checkout z Twoim ID.",
      stepFee: "3. Prowizja",
      stepFeeBody: (pct) => `${pct}% trafia na portfel po udanej transakcji.`,
      contest: "Konkurs",
      leagueTitle: "Liga promotorska",
      league1:
        "Każde 1 zł wydane przez klienta na wejście z Twojego linku = 1 pkt.",
      league2: "Niektóre oznaczone wydarzenia liczone są ×2.",
      league3: "Zwycięzca każdego miesiąca otrzymuje 250 zł dodatkowo.",
      league4:
        "Promotor z najwyższym wynikiem na koniec roku otrzymuje dodatkowe 1000 zł.",
    },
    events: {
      eyebrow: "Kalendarz",
      title: "Wydarzenia",
      intro: "Nadchodzące noce w Galaxy Music Club.",
      upcoming: "Nadchodzące",
      archive: "Archiwum",
      archiveEmpty: "Brak eventów w archiwum dla wybranego okresu.",
      upcomingEmpty: "Brak nadchodzących eventów w wybranym okresie.",
      showMonth: "pokaż cały miesiąc",
      dayFilter: "Filtr dnia",
      noEventsMonth: "Brak eventów",
      archiveBadge: "Archiwum",
      details: "Szczegóły",
      nearest: "Najbliższe wydarzenie",
      upcomingHeading: "Nadchodzące wydarzenia",
      calendarHeading: "Kalendarz wydarzeń",
      share: "Udostępnij",
      save: "Zapisz",
      saved: "Zapisane",
    },
    eventPage: {
      back: "Wydarzenia",
      floorsTitle: "Piętra i styl muzyczny",
      floorOne: "piętro",
      floorMany: "piętra",
      styleTba: "Styl TBA",
      lineup: "Lineup",
      tickets: "Bilety",
      loungeTitle: "Rezerwacja loży",
      loungeIntro:
        "Wybierz wolną lożę, stolik albo VIP i opłać 20% zaliczki online. Wejście jest w cenie, a cała kwota wraca jako saldo na barze.",
      promoterHint: "Masz kod promotora? Wpisz go przy zakupie →",
      loadingOffer: "Ładowanie oferty…",
      paymentOnline: "Płatność online",
      offer: "Oferta",
      quantity: "Ilość",
      promoterCode: "Kod promotora",
      promoterPlaceholder: "12-znakowy kod",
      promoterAssigned: (code) => `Sprzedaż przypisana do: ${code}`,
      loginToBuyBefore: "Musisz być",
      loginLink: "zalogowany",
      loginToBuyAfter: ", żeby kupić bilet.",
      buy: "Kup bilet",
      redirecting: "Przekierowanie…",
      soldOut: "Wyprzedane",
      loginRequired: "Zaloguj się, aby kupić bilet.",
      checkoutError: "Nie udało się rozpocząć płatności.",
      noCheckoutUrl: "Brak URL płatności.",
      checkoutConnError: "Błąd połączenia z checkout.",
      pieces: "szt.",
      loungeDepositBefore: "Rezerwacja wymaga wpłaty zaliczki",
      loungeDepositAfter: "ceny loży (Stripe).",
      loungePerkBefore: "Loża obejmuje",
      loungePerkMid: "darmowe wejście",
      loungePerkAfter: "dla gości loży. Cała kwota loży to saldo do wykorzystania na barze w trakcie eventu.",
      loginToReserveBefore: "Musisz być",
      loginToReserveAfter: ", żeby dokończyć rezerwację.",
      loadingAvailability: "Ładowanie dostępności…",
      noLounges: "Brak lóż w bazie.",
      pickOnMap: "Wybierz wolną lożę, stolik albo VIP na planie.",
      allReserved: "Wszystkie loże na ten event są już zarezerwowane.",
      payDeposit: "Zapłać zaliczkę i zarezerwuj",
      payDepositAmount: (amount) => `Zapłać zaliczkę ${amount}`,
      redirectPay: "Przekierowuję do płatności…",
      selectedLounge: "Wybrana loża:",
      selectedTable: "Wybrany stolik:",
      selectedVip: "Wybrana strefa VIP:",
      dueNow: "Do zapłaty teraz:",
      loungeBalance: "Cała kwota = saldo na barze + darmowe wejście.",
      free: "Wolna",
      taken: "Zajęta",
      mapHint: "Kliknij lożę, stolik albo VIP na planie. Zajęte miejsce jest wyszarzone i oznaczone kłódką.",
      floorLabel: (n) => `Piętro ${n}`,
    },
    news: {
      eyebrow: "News",
      title: "Wydarzenia",
      tagline: "Nadchodzące noce i nowe promocje.",
      intro: "Nadchodzące wydarzenia i nowe promocje.",
      videoLabel: "Film w nagłówku Wydarzeń",
    },
    venue: {
      eyebrow: "Galaxy · Gdańsk",
      title: "Klub",
      tagline: "Przestrzeń na imprezy i wynajem sali.",
      videoLabel: "Film w nagłówku Klubu",
      tourTitle: "Wirtualny spacer",
      tourBody: "Miejsce na wirtualny spacer po klubie.",
      mapTitle: "Plan klubu",
      mapHint: "Kliknij strefę na planie.",
      mapScroll: "Przesuń plan w bok, żeby zobaczyć cały klub.",
      mapSelected: (name) => `Wybrano: ${name}`,
      hireEyebrow: "Wynajem",
      hireTitle: "Zarezerwuj salę",
      hireBody:
        "Urodziny, firmówka albo prywatna impreza. Napisz, czego potrzebujesz — wrócimy z dostępnością i wyceną.",
    },
    bar: {
      eyebrow: "Galaxy · Gdańsk",
      title: "Bar",
      tagline: "Drinki, shoty i napoje przez całą noc.",
      intro:
        "Bar Galaxy Music Club na Tkackiej 9/10. Drink, shot i napoje przez całą noc.",
      lounge:
        "Kwota rezerwacji loży jest saldem do wykorzystania na barze.",
      newsletter:
        "Osoby zapisane do newslettera mają 10% zniżki na barze — status okazujesz w klubie.",
      birthday:
        "W dniu urodzin — drink powitalny po zgłoszeniu w recepcji i okazaniu dokumentu.",
      videoLabel: "Film z baru Galaxy Music Club",
      menuAlt: "Menu baru Galaxy Music Club",
      menuTitle: "Menu",
      drinks: "Drinki",
      beer: "Piwa",
      shots: "Shoty",
      soft: "Napoje",
      bottles: "Butelki",
      share: "Udostępnij",
      save: "Zapisz",
      saved: "Zapisane",
      orderTitle: "Zamów do stolika",
      orderNeedLogin: "Zaloguj się, żeby zamówić drinki do stolika i zapłacić online.",
      orderNeedAccess: "Zamówienie do stolika jest dostępne, gdy masz aktywne lobby albo rezerwację.",
      orderLogin: "Przejdź do konta",
      orderLobby: "Lobby",
      orderReservation: "Rezerwacja",
      add: "Dodaj",
      cart: "Koszyk",
      emptyCart: "Koszyk jest pusty.",
      table: "Stolik",
      tablePlaceholder: "np. 12",
      destination: "Dostawa do",
      pay: "Zapłać online",
      paying: "Przekierowanie…",
      discount: "Zniżka newsletter −10%",
      total: "Do zapłaty",
      orderHint: "Po płatności kelner przyniesie zamówienie do wskazanego stolika.",
      orderPublic:
        "Zamówienie do stolika złożysz w aplikacji, gdy masz aktywne lobby albo rezerwację.",
      orderPublicCta: "Zamów w aplikacji",
    },
    campus: {
      title: "Zeskanuj plakat",
      body: "Jedyna dostępna opcja to zeskanowanie plakatu z kodem na uczelni.",
      ready: "Plakat z kodem ustaw w kadrze.",
      scan: "Skanuj plakat",
      scanning: "Skanowanie…",
      cameraError: "Nie udało się uruchomić aparatu.",
      unknownCode: "Ten kod nie pochodzi z plakatu Galaxy.",
    },
    lobby: {
      tagline: "Nie masz z kim wyjść? Poznaj swoją ekipę.",
      filterAll: "Wszystkie",
      filterIntegration: "Integracja",
      filterDating: "Randki",
      freeEntry: "Darmowe wejście",
      paidEntry: "Wejście płatne",
      perPersonFull: "na osobę przy pełnej grupie",
      join: "Dołącz do lobby",
      joinPay: "Dołącz i zapłać",
      leave: "Opuść lobby",
      open: "Wejdź do lobby",
      back: "Wróć do listy",
      description: "Opis",
      criteria: "Kryteria",
      fee: "Opłata przy dołączeniu",
      full: "Lobby pełne",
      working: "Chwila…",
      empty: "Brak otwartych lobby w tej kategorii.",
      loadError: "Nie udało się pobrać lobby.",
      joinError: "Nie udało się rozpocząć płatności za lobby.",
      leaveError: "Nie udało się opuścić lobby.",
      joinedOk: "Jesteś w lobby. Widzimy się na miejscu.",
      leftOk: "Opuściłeś lobby.",
      loginHint: "Żeby dołączyć, zaloguj się na konto.",
      missing: "To lobby nie jest dostępne.",
    },
    pwa: {
      appLabel: "Aplikacja",
      homeTitle: "Galaxy w telefonie",
      homeBody: "Lobby, eventy, bar i konto — wszystko w jednej aplikacji.",
      tagline: "Powiadomienia i zarządzanie podczas imprezy.",
      videoLabel: "Film w nagłówku aplikacji Galaxy",
      lobbyCard: "Dołącz do grupy, poznaj ekipę i podziel koszt butelki.",
      eventsCard: "Kalendarz nocy klubu i zakup biletów.",
      barCard: "Menu baru. Przy lobby albo rezerwacji zamówisz drinki do stolika.",
      accountCard: "Bilety, rezerwacje, zamówienia, lobby i profil.",
      seeAll: "Wszystkie",
      installTitle: "Zainstaluj aplikację Galaxy",
      installBody: "Lobby, eventy i konto na ekranie głównym.",
      iosHint: "Na iPhonie: Udostępnij → Do ekranu początkowego.",
      install: "Instaluj",
      openApp: "Otwórz",
      tabs: {
        home: "Start",
        lobby: "Lobby",
        events: "Wydarzenia",
        bar: "Bar",
        account: "Konto",
      },
      notify: {
        title: "Powiadomienia",
        intro: "Zapisz się i włącz alerty o lobby, eventach i wiadomościach z klubu.",
        open: "Jak włączyć",
        stepAccount: "1. Załóż konto albo zaloguj się",
        stepAccountBody: "Wejdź w Konto i zaloguj się e-mailem albo przez Google.",
        stepNewsletter: "2. Zapisz się na powiadomienia e-mail",
        stepNewsletterBody: "W profilu zaznacz newsletter. To zgoda na materiały i informacje z Galaxy.",
        stepInstall: "3. Zainstaluj aplikację",
        stepInstallBody: "Na telefonie dodaj Galaxy do ekranu głównego. Na iPhonie powiadomienia działają dopiero po instalacji.",
        stepEnable: "4. Włącz powiadomienia w aplikacji",
        stepEnableBody: "Kliknij Włącz powiadomienia i w oknie przeglądarki wybierz Zezwól.",
        stepIos: "iPhone: Ustawienia → Powiadomienia → Galaxy → Zezwalaj na powiadomienia.",
        stepAndroid: "Android: przytrzymaj ikonę Galaxy → Informacje o aplikacji → Powiadomienia → włącz.",
        stepDesktop: "Komputer: ikona kłódki przy adresie → Powiadomienia → Zezwalaj.",
        enable: "Włącz powiadomienia",
        disableHint: "Żeby wyłączyć, zablokuj powiadomienia w ustawieniach przeglądarki albo telefonu.",
        test: "Wyślij test",
        enabled: "Powiadomienia są włączone na tym urządzeniu.",
        denied: "Powiadomienia są zablokowane. Odblokuj je w ustawieniach, potem wróć tutaj.",
        unsupported: "Ta przeglądarka nie obsługuje powiadomień.",
        needInstallIos: "Na iPhonie najpierw dodaj aplikację do ekranu początkowego, potem włącz powiadomienia.",
        testTitle: "Galaxy",
        testBody: "Powiadomienia działają. Będziesz dostawać alerty z klubu.",
        goAccount: "Przejdź do konta",
      },
    },
  },
  en: {
    nav: {
      account: "Account",
      news: "Events",
      venue: "Club",
      bar: "Bar",
      lobby: "Lobby",
      app: "App",
      promoters: "Promoters",
      rules: "Rules",
    },
    menu: "Menu",
    close: "Close",
    loading: "Loading",
    yourAccount: "Your account",
    language: "Language",
    buyTicket: "Buy ticket",
    buyTickets: "Buy tickets",
    validUntil: "Valid until",
    hero: {
      tagline: "Music Club — Gdańsk",
      subtitle: "Night sounds in a cosmic setting.",
    },
    ageGate: {
      ask: "Are you 18 or older?",
      denied: "18+ only",
      deniedBody:
        "This website and club are for people aged 18 and over only.",
      askBody: "Confirm that you are 18 or older to enter the club website.",
      yes: "Yes, I am 18+",
      no: "No",
      undo: "Undo choice",
    },
    home: {
      nearestEvent: "Next event",
      soonTitle: "New events coming soon",
      calendar: "Events calendar",
      exploreEyebrow: "At Galaxy",
      exploreTitle: "Lobby, bar and the app",
      exploreLobby: "Join a group and split a bottle.",
      exploreBar: "Bar menu. Table ordering in the app.",
      exploreApp: "Notifications and account during the night.",
      exploreClub: "Club map and venue hire.",
      joinEyebrow: "Join",
      joinTitle: "Guest account & promoter program",
      joinBody:
        "Create an account, follow events, and — if you want — earn from invited guests in the promoter system.",
      createAccount: "Create account",
      promoterProgram: "Promoter program",
      profile: "Profile",
      lobbyTitle: "Galaxy Lobby",
      lobbyLine1: "Meet people.",
      lobbyLine2: "Take the night.",
      lobbyCta: "Find your lobby",
      reservations: "Reservations",
      tables: "Tables",
      bar: "Galaxy Bar",
      menu: "Menu",
      discover: "Discover Galaxy",
      plan: "Interactive map",
      promoters: "Promoters",
      students: "Students",
      venue: "Venue hire",
      app: "Galaxy App",
      tabStart: "Home",
      tabEvents: "Event",
      tabLobby: "Lobby",
      tabAccount: "Account",
    },
    promos: {
      eyebrow: "Offers",
      title: "Promotions",
      intro:
        "Current discounts and special entry deals. Details at reception and when buying a ticket.",
      show: "Show promotions",
      hide: "Hide promotions",
      items: {
        "early-bird": {
          title: "Early Bird For Ladies",
          description:
            "Women get an extra discount until 23:00. Applies to selected events — details at the door and when buying a ticket.",
          badge: "Until 23:00",
        },
        "erasmus-friendly": {
          title: "Erasmus Friendly",
          description:
            "Erasmus exchange students get a range of prepared promotions. Questions? Message us on Instagram.",
          badge: "Students",
        },
        "online-ticket": {
          title: "Online ticket",
          description:
            "Buy online — free shot at the start plus price lock all night. Offer until end of October.",
          badge: "Online",
        },
        newsletter: {
          title: "Newsletter",
          description:
            "Newsletter members get an extra 10% off the bar. Sign up in your account or on the site — show status in the club.",
          badge: "−10% bar",
        },
        birthday: {
          title: "Birthday at Galaxy",
          description:
            "On your birthday — free entry until 00:00 and a welcome drink. ID required; please check in at reception first.",
          badge: "Guests 18+",
        },
        "student-thursday": {
          title: "Student Thursday",
          description:
            "On Thursdays a student ID = entry discount. Cannot be combined with other promos without staff approval.",
          badge: "Thursdays",
        },
        "promoter-bonus": {
          title: "Promoter bonus",
          description:
            "Entry with an active promoter code may unlock preferential terms — details from your promoter and reception.",
          badge: "Program",
        },
      },
    },
    promoters: {
      eyebrow: "Program",
      title: "Promoter system",
      intro: (pct) =>
        `Generate a QR, print it and sell tickets. After a successful payment you get ${pct}% on your promoter wallet.`,
      stepQr: "1. QR",
      stepQrBody: "Your unique code and printable QR.",
      stepSale: "2. Sales",
      stepSaleBody: "Scan → pick event → Stripe Checkout with your ID.",
      stepFee: "3. Commission",
      stepFeeBody: (pct) => `${pct}% goes to your wallet after payment.`,
      contest: "Contest",
      leagueTitle: "Promoter league",
      league1:
        "Every 1 PLN spent by a guest on entry via your link = 1 point.",
      league2: "Some marked events count ×2.",
      league3: "Each month's winner gets an extra 250 PLN.",
      league4:
        "The top promoter at year end gets an extra 1000 PLN.",
    },
    events: {
      eyebrow: "Calendar",
      title: "Events",
      intro: "Upcoming nights at Galaxy Music Club.",
      upcoming: "Upcoming",
      archive: "Archive",
      archiveEmpty: "No archived events for the selected period.",
      upcomingEmpty: "No upcoming events for the selected period.",
      showMonth: "show full month",
      dayFilter: "Day filter",
      noEventsMonth: "No events",
      archiveBadge: "Archive",
      details: "Details",
      nearest: "Next event",
      upcomingHeading: "Upcoming events",
      calendarHeading: "Event calendar",
      share: "Share",
      save: "Save",
      saved: "Saved",
    },
    eventPage: {
      back: "Events",
      floorsTitle: "Floors and music",
      floorOne: "floor",
      floorMany: "floors",
      styleTba: "Style TBA",
      lineup: "Lineup",
      tickets: "Tickets",
      loungeTitle: "Lounge booking",
      loungeIntro:
        "Pick a free lounge, table or VIP and pay a 20% deposit online. Entry is included, and the full amount becomes bar credit.",
      promoterHint: "Have a promoter code? Enter it at checkout →",
      loadingOffer: "Loading tickets…",
      paymentOnline: "Online payment",
      offer: "Offer",
      quantity: "Quantity",
      promoterCode: "Promoter code",
      promoterPlaceholder: "12-character code",
      promoterAssigned: (code) => `Sale assigned to: ${code}`,
      loginToBuyBefore: "You must be",
      loginLink: "signed in",
      loginToBuyAfter: " to buy a ticket.",
      buy: "Buy ticket",
      redirecting: "Redirecting…",
      soldOut: "Sold out",
      loginRequired: "Sign in to buy a ticket.",
      checkoutError: "Could not start payment.",
      noCheckoutUrl: "Missing payment URL.",
      checkoutConnError: "Checkout connection error.",
      pieces: "pcs",
      loungeDepositBefore: "Booking requires a deposit of",
      loungeDepositAfter: "of the lounge price (Stripe).",
      loungePerkBefore: "The lounge includes",
      loungePerkMid: "free entry",
      loungePerkAfter: "for lounge guests. The full lounge amount is bar credit during the event.",
      loginToReserveBefore: "You must be",
      loginToReserveAfter: " to finish the booking.",
      loadingAvailability: "Loading availability…",
      noLounges: "No lounges in the database.",
      pickOnMap: "Pick a free lounge, table or VIP on the map.",
      allReserved: "All lounges for this event are already booked.",
      payDeposit: "Pay deposit and book",
      payDepositAmount: (amount) => `Pay deposit ${amount}`,
      redirectPay: "Redirecting to payment…",
      selectedLounge: "Selected lounge:",
      selectedTable: "Selected table:",
      selectedVip: "Selected VIP area:",
      dueNow: "Due now:",
      loungeBalance: "Full amount = bar credit + free entry.",
      free: "Free",
      taken: "Taken",
      mapHint: "Click a lounge, table or VIP on the map. Taken spots are greyed out and marked with a lock.",
      floorLabel: (n) => `Floor ${n}`,
    },
    news: {
      eyebrow: "News",
      title: "Events",
      tagline: "Upcoming nights and new promotions.",
      intro: "Upcoming events and new promotions.",
      videoLabel: "Events header video",
    },
    venue: {
      eyebrow: "Galaxy · Gdańsk",
      title: "Club",
      tagline: "A space for parties and venue hire.",
      videoLabel: "Club header video",
      tourTitle: "Virtual tour",
      tourBody: "Space reserved for the virtual club tour.",
      mapTitle: "Club map",
      mapHint: "Click a zone on the map.",
      mapScroll: "Swipe the map sideways to see the whole club.",
      mapSelected: (name) => `Selected: ${name}`,
      hireEyebrow: "Hire",
      hireTitle: "Book the venue",
      hireBody:
        "Birthdays, company parties or private nights. Tell us what you need — we will reply with availability and a quote.",
    },
    bar: {
      eyebrow: "Galaxy · Gdańsk",
      title: "Bar",
      tagline: "Drinks, shots and soft drinks all night.",
      intro:
        "The Galaxy Music Club bar at Tkacka 9/10. Drinks, shots and soft drinks all night.",
      lounge: "The lounge reservation amount is credit to spend at the bar.",
      newsletter:
        "Newsletter members get 10% off the bar — show your status in the club.",
      birthday:
        "On your birthday — a welcome drink after checking in at reception with ID.",
      videoLabel: "Galaxy Music Club bar video",
      menuAlt: "Galaxy Music Club bar menu",
      menuTitle: "Menu",
      drinks: "Drinks",
      beer: "Beer",
      shots: "Shots",
      soft: "Soft drinks",
      bottles: "Bottles",
      share: "Share",
      save: "Save",
      saved: "Saved",
      orderTitle: "Order to your table",
      orderNeedLogin: "Sign in to order drinks to your table and pay online.",
      orderNeedAccess: "Table ordering is available when you have an active lobby or reservation.",
      orderLogin: "Go to account",
      orderLobby: "Lobby",
      orderReservation: "Reservation",
      add: "Add",
      cart: "Cart",
      emptyCart: "Your cart is empty.",
      table: "Table",
      tablePlaceholder: "e.g. 12",
      destination: "Deliver to",
      pay: "Pay online",
      paying: "Redirecting…",
      discount: "Newsletter discount −10%",
      total: "To pay",
      orderHint: "After payment a waiter brings the order to the selected table.",
      orderPublic:
        "Order to your table in the app when you have an active lobby or reservation.",
      orderPublicCta: "Order in the app",
    },
    campus: {
      title: "Scan the poster",
      body: "The only option here is scanning the poster with the university code.",
      ready: "Place the poster code in the frame.",
      scan: "Scan poster",
      scanning: "Scanning…",
      cameraError: "Could not start the camera.",
      unknownCode: "This code is not from a Galaxy poster.",
    },
    lobby: {
      tagline: "Nobody to go out with? Meet your crew.",
      filterAll: "All",
      filterIntegration: "Social",
      filterDating: "Dating",
      freeEntry: "Free entry",
      paidEntry: "Paid entry",
      perPersonFull: "per person when the group is full",
      join: "Join lobby",
      joinPay: "Join and pay",
      leave: "Leave lobby",
      open: "Open lobby",
      back: "Back to the list",
      description: "About",
      criteria: "Criteria",
      fee: "Fee to join",
      full: "Lobby full",
      working: "One moment…",
      empty: "No open lobbies in this category.",
      loadError: "Could not load lobbies.",
      joinError: "Could not start the lobby payment.",
      leaveError: "Could not leave the lobby.",
      joinedOk: "You are in the lobby. See you at the club.",
      leftOk: "You left the lobby.",
      loginHint: "Sign in to join a lobby.",
      missing: "This lobby is not available.",
    },
    pwa: {
      appLabel: "App",
      homeTitle: "Galaxy on your phone",
      homeBody: "Lobby, events, bar and account — in one app.",
      tagline: "Notifications and management during the night.",
      videoLabel: "Galaxy app header video",
      lobbyCard: "Join a group, meet your crew and split a bottle.",
      eventsCard: "Club night calendar and ticket purchase.",
      barCard: "Bar menu. With a lobby or reservation you can order drinks to the table.",
      accountCard: "Tickets, reservations, orders, lobby and profile.",
      seeAll: "See all",
      installTitle: "Install the Galaxy app",
      installBody: "Lobby, events and account on your home screen.",
      iosHint: "On iPhone: Share → Add to Home Screen.",
      install: "Install",
      openApp: "Open",
      tabs: {
        home: "Home",
        lobby: "Lobby",
        events: "Events",
        bar: "Bar",
        account: "Account",
      },
      notify: {
        title: "Notifications",
        intro: "Sign up and turn on alerts for lobby, events and club news.",
        open: "How to enable",
        stepAccount: "1. Create an account or sign in",
        stepAccountBody: "Open Account and sign in with email or Google.",
        stepNewsletter: "2. Subscribe to email updates",
        stepNewsletterBody: "In your profile, tick the newsletter. That is consent to Galaxy news.",
        stepInstall: "3. Install the app",
        stepInstallBody: "On a phone, add Galaxy to the home screen. On iPhone, notifications work only after install.",
        stepEnable: "4. Enable notifications in the app",
        stepEnableBody: "Tap Enable notifications and choose Allow in the browser prompt.",
        stepIos: "iPhone: Settings → Notifications → Galaxy → Allow Notifications.",
        stepAndroid: "Android: long-press the Galaxy icon → App info → Notifications → turn on.",
        stepDesktop: "Desktop: lock icon by the address → Notifications → Allow.",
        enable: "Enable notifications",
        disableHint: "To turn them off, block notifications in the browser or phone settings.",
        test: "Send a test",
        enabled: "Notifications are on for this device.",
        denied: "Notifications are blocked. Unblock them in settings, then come back here.",
        unsupported: "This browser does not support notifications.",
        needInstallIos: "On iPhone, first add the app to the Home Screen, then enable notifications.",
        testTitle: "Galaxy",
        testBody: "Notifications work. You will get club alerts here.",
        goAccount: "Go to account",
      },
    },
  },
  es: {
    nav: {
      account: "Cuenta",
      news: "Eventos",
      venue: "Club",
      bar: "Barra",
      lobby: "Lobby",
      app: "App",
      promoters: "Promotores",
      rules: "Reglamento",
    },
    menu: "Menú",
    close: "Cerrar",
    loading: "Cargando",
    yourAccount: "Tu cuenta",
    language: "Idioma",
    buyTicket: "Comprar entrada",
    buyTickets: "Comprar entradas",
    validUntil: "Válido hasta",
    hero: {
      tagline: "Music Club — Gdańsk",
      subtitle: "Sonidos nocturnos en un escenario cósmico.",
    },
    ageGate: {
      ask: "¿Tienes 18 años o más?",
      denied: "Solo 18+",
      deniedBody:
        "Este sitio y el club son solo para personas mayores de 18 años.",
      askBody: "Confirma que tienes 18 años o más para entrar al sitio del club.",
      yes: "Sí, tengo 18+",
      no: "No",
      undo: "Deshacer elección",
    },
    home: {
      nearestEvent: "Próximo evento",
      soonTitle: "Nuevos eventos pronto",
      calendar: "Calendario de eventos",
      exploreEyebrow: "En Galaxy",
      exploreTitle: "Lobby, barra y la app",
      exploreLobby: "Únete a un grupo y comparte una botella.",
      exploreBar: "Carta del bar. Pedido a la mesa en la app.",
      exploreApp: "Avisos y cuenta durante la noche.",
      exploreClub: "Plano del club y alquiler de sala.",
      joinEyebrow: "Únete",
      joinTitle: "Cuenta de invitado y programa de promotores",
      joinBody:
        "Crea una cuenta, sigue los eventos y — si quieres — gana por invitados en el sistema de promotores.",
      createAccount: "Crear cuenta",
      promoterProgram: "Programa de promotores",
      profile: "Perfil",
      lobbyTitle: "Galaxy Lobby",
      lobbyLine1: "Conoce gente.",
      lobbyLine2: "Toma la noche.",
      lobbyCta: "Encuentra tu lobby",
      reservations: "Reservas",
      tables: "Mesas",
      bar: "Galaxy Bar",
      menu: "Carta",
      discover: "Descubre Galaxy",
      plan: "Plano interactivo",
      promoters: "Promotores",
      students: "Estudiantes",
      venue: "Alquiler del club",
      app: "Galaxy App",
      tabStart: "Inicio",
      tabEvents: "Event",
      tabLobby: "Lobby",
      tabAccount: "Cuenta",
    },
    promos: {
      eyebrow: "Ofertas",
      title: "Promociones",
      intro:
        "Descuentos actuales y entradas especiales. Detalles en recepción y al comprar la entrada.",
      show: "Mostrar promociones",
      hide: "Ocultar promociones",
      items: {
        "early-bird": {
          title: "Early Bird For Ladies",
          description:
            "Las mujeres tienen un descuento extra hasta las 23:00. En eventos seleccionados — detalles en la puerta y al comprar.",
          badge: "Hasta 23:00",
        },
        "erasmus-friendly": {
          title: "Erasmus Friendly",
          description:
            "Los estudiantes Erasmus tienen varias promociones preparadas. ¿Dudas? Escríbenos en Instagram.",
          badge: "Estudiantes",
        },
        "online-ticket": {
          title: "Entrada online",
          description:
            "Compra online — shot gratis al inicio y precio fijo toda la noche. Oferta hasta fin de octubre.",
          badge: "Online",
        },
        newsletter: {
          title: "Newsletter",
          description:
            "Los miembros del newsletter tienen un 10% extra en la barra. Regístrate en la cuenta o en la web.",
          badge: "−10% barra",
        },
        birthday: {
          title: "Cumpleaños en Galaxy",
          description:
            "En tu cumpleaños — entrada gratis hasta las 00:00 y bebida de bienvenida. Se requiere DNI; avisa en recepción.",
          badge: "Invitados 18+",
        },
        "student-thursday": {
          title: "Student Thursday",
          description:
            "Los jueves el carné de estudiante = descuento en la entrada. No se combina con otras promos sin permiso del personal.",
          badge: "Jueves",
        },
        "promoter-bonus": {
          title: "Bonus de promotor",
          description:
            "La entrada con código de promotor activo puede dar condiciones preferentes — detalles con el promotor y recepción.",
          badge: "Programa",
        },
      },
    },
    promoters: {
      eyebrow: "Programa",
      title: "Sistema de promotores",
      intro: (pct) =>
        `Genera un QR, imprímelo y vende entradas. Tras el pago recibes ${pct}% en tu monedero de promotor.`,
      stepQr: "1. QR",
      stepQrBody: "Tu código único y QR para imprimir.",
      stepSale: "2. Ventas",
      stepSaleBody: "Escaneo → evento → Stripe Checkout con tu ID.",
      stepFee: "3. Comisión",
      stepFeeBody: (pct) => `${pct}% va a tu monedero tras el pago.`,
      contest: "Concurso",
      leagueTitle: "Liga de promotores",
      league1:
        "Cada 1 PLN gastado por un cliente en entrada con tu enlace = 1 punto.",
      league2: "Algunos eventos marcados cuentan ×2.",
      league3: "El ganador de cada mes recibe 250 PLN extra.",
      league4:
        "El promotor con mejor resultado a fin de año recibe 1000 PLN extra.",
    },
    events: {
      eyebrow: "Calendario",
      title: "Eventos",
      intro: "Próximas noches en Galaxy Music Club.",
      upcoming: "Próximos",
      archive: "Archivo",
      archiveEmpty: "No hay eventos en el archivo para el período seleccionado.",
      upcomingEmpty: "No hay próximos eventos para el período seleccionado.",
      showMonth: "mostrar todo el mes",
      dayFilter: "Filtro del día",
      noEventsMonth: "Sin eventos",
      archiveBadge: "Archivo",
      details: "Detalles",
      nearest: "Próximo evento",
      upcomingHeading: "Próximos eventos",
      calendarHeading: "Calendario de eventos",
      share: "Compartir",
      save: "Guardar",
      saved: "Guardado",
    },
    eventPage: {
      back: "Eventos",
      floorsTitle: "Plantas y estilo musical",
      floorOne: "planta",
      floorMany: "plantas",
      styleTba: "Estilo TBA",
      lineup: "Lineup",
      tickets: "Entradas",
      loungeTitle: "Reserva de lounge",
      loungeIntro:
        "Elige un lounge, mesa o VIP libre y paga el 20% de anticipo online. La entrada está incluida y el importe completo vuelve como saldo en la barra.",
      promoterHint: "¿Tienes código de promotor? Introdúcelo al comprar →",
      loadingOffer: "Cargando entradas…",
      paymentOnline: "Pago online",
      offer: "Oferta",
      quantity: "Cantidad",
      promoterCode: "Código de promotor",
      promoterPlaceholder: "Código de 12 caracteres",
      promoterAssigned: (code) => `Venta asignada a: ${code}`,
      loginToBuyBefore: "Debes estar",
      loginLink: "conectado",
      loginToBuyAfter: " para comprar una entrada.",
      buy: "Comprar entrada",
      redirecting: "Redirigiendo…",
      soldOut: "Agotado",
      loginRequired: "Inicia sesión para comprar una entrada.",
      checkoutError: "No se pudo iniciar el pago.",
      noCheckoutUrl: "Falta la URL de pago.",
      checkoutConnError: "Error de conexión con el checkout.",
      pieces: "uds.",
      loungeDepositBefore: "La reserva requiere un anticipo del",
      loungeDepositAfter: "del precio del lounge (Stripe).",
      loungePerkBefore: "El lounge incluye",
      loungePerkMid: "entrada gratuita",
      loungePerkAfter: "para sus invitados. El importe total es saldo para la barra durante el evento.",
      loginToReserveBefore: "Debes estar",
      loginToReserveAfter: " para terminar la reserva.",
      loadingAvailability: "Cargando disponibilidad…",
      noLounges: "No hay lounges en la base.",
      pickOnMap: "Elige un lounge, mesa o VIP libre en el plano.",
      allReserved: "Todos los lounges de este evento ya están reservados.",
      payDeposit: "Pagar anticipo y reservar",
      payDepositAmount: (amount) => `Pagar anticipo ${amount}`,
      redirectPay: "Redirigiendo al pago…",
      selectedLounge: "Lounge elegido:",
      selectedTable: "Mesa elegida:",
      selectedVip: "Zona VIP elegida:",
      dueNow: "A pagar ahora:",
      loungeBalance: "Importe total = saldo en barra + entrada gratuita.",
      free: "Libre",
      taken: "Ocupado",
      mapHint: "Pulsa un lounge, mesa o VIP en el plano. Los ocupados están atenuados y marcados con un candado.",
      floorLabel: (n) => `Planta ${n}`,
    },
    news: {
      eyebrow: "News",
      title: "Eventos",
      tagline: "Próximas noches y nuevas promociones.",
      intro: "Próximos eventos y nuevas promociones.",
      videoLabel: "Vídeo del encabezado de Eventos",
    },
    venue: {
      eyebrow: "Galaxy · Gdańsk",
      title: "Club",
      tagline: "Un espacio para fiestas y alquiler de sala.",
      videoLabel: "Vídeo del encabezado del Club",
      tourTitle: "Recorrido virtual",
      tourBody: "Espacio reservado para el recorrido virtual del club.",
      mapTitle: "Plano del club",
      mapHint: "Pulsa una zona del plano.",
      mapScroll: "Desliza el plano para ver todo el club.",
      mapSelected: (name) => `Seleccionado: ${name}`,
      hireEyebrow: "Alquiler",
      hireTitle: "Reserva la sala",
      hireBody:
        "Cumpleaños, fiestas de empresa o noches privadas. Cuéntanos qué necesitas y te responderemos con disponibilidad y precio.",
    },
    bar: {
      eyebrow: "Galaxy · Gdańsk",
      title: "Barra",
      tagline: "Cócteles, shots y refrescos toda la noche.",
      intro:
        "La barra de Galaxy Music Club en Tkacka 9/10. Cócteles, shots y refrescos toda la noche.",
      lounge:
        "El importe de la reserva de palco es saldo para gastar en la barra.",
      newsletter:
        "Los miembros del newsletter tienen un 10% de descuento en la barra — muestra tu estado en el club.",
      birthday:
        "El día de tu cumpleaños — un cóctel de bienvenida tras registrarte en recepción con documento.",
      videoLabel: "Vídeo de la barra de Galaxy Music Club",
      menuAlt: "Menú de la barra de Galaxy Music Club",
      menuTitle: "Menú",
      drinks: "Cócteles",
      beer: "Cervezas",
      shots: "Shots",
      soft: "Refrescos",
      bottles: "Botellas",
      share: "Compartir",
      save: "Guardar",
      saved: "Guardado",
      orderTitle: "Pedir a la mesa",
      orderNeedLogin: "Inicia sesión para pedir bebidas a la mesa y pagar online.",
      orderNeedAccess: "El pedido a la mesa está disponible si tienes un lobby o una reserva activa.",
      orderLogin: "Ir a la cuenta",
      orderLobby: "Lobby",
      orderReservation: "Reserva",
      add: "Añadir",
      cart: "Cesta",
      emptyCart: "La cesta está vacía.",
      table: "Mesa",
      tablePlaceholder: "p. ej. 12",
      destination: "Entregar en",
      pay: "Pagar online",
      paying: "Redirigiendo…",
      discount: "Descuento newsletter −10%",
      total: "A pagar",
      orderHint: "Tras el pago el camarero lleva el pedido a la mesa indicada.",
      orderPublic:
        "El pedido a la mesa se hace en la app si tienes un lobby o una reserva activa.",
      orderPublicCta: "Pedir en la app",
    },
    campus: {
      title: "Escanea el cartel",
      body: "La única opción aquí es escanear el cartel con el código de la universidad.",
      ready: "Coloca el código del cartel en el encuadre.",
      scan: "Escanear cartel",
      scanning: "Escaneando…",
      cameraError: "No se pudo iniciar la cámara.",
      unknownCode: "Este código no pertenece a un cartel de Galaxy.",
    },
    lobby: {
      tagline: "¿No tienes con quién salir? Conoce a tu grupo.",
      filterAll: "Todos",
      filterIntegration: "Social",
      filterDating: "Citas",
      freeEntry: "Entrada gratis",
      paidEntry: "Entrada de pago",
      perPersonFull: "por persona con el grupo completo",
      join: "Unirse al lobby",
      joinPay: "Unirse y pagar",
      leave: "Salir del lobby",
      open: "Entrar al lobby",
      back: "Volver a la lista",
      description: "Descripción",
      criteria: "Criterios",
      fee: "Cuota al unirse",
      full: "Lobby lleno",
      working: "Un momento…",
      empty: "No hay lobbies abiertos en esta categoría.",
      loadError: "No se pudieron cargar los lobbies.",
      joinError: "No se pudo iniciar el pago del lobby.",
      leaveError: "No se pudo salir del lobby.",
      joinedOk: "Estás en el lobby. Nos vemos en el club.",
      leftOk: "Saliste del lobby.",
      loginHint: "Inicia sesión para unirte a un lobby.",
      missing: "Este lobby no está disponible.",
    },
    pwa: {
      appLabel: "App",
      homeTitle: "Galaxy en el teléfono",
      homeBody: "Lobby, eventos, barra y cuenta — en una sola app.",
      tagline: "Notificaciones y gestión durante la fiesta.",
      videoLabel: "Vídeo del encabezado de la app Galaxy",
      lobbyCard: "Únete a un grupo, conoce a tu gente y comparte una botella.",
      eventsCard: "Calendario de noches del club y compra de entradas.",
      barCard: "Menú de la barra. Con lobby o reserva puedes pedir cócteles a la mesa.",
      accountCard: "Entradas, reservas, pedidos, lobby y perfil.",
      seeAll: "Ver todo",
      installTitle: "Instala la app Galaxy",
      installBody: "Lobby, eventos y cuenta en la pantalla de inicio.",
      iosHint: "En iPhone: Compartir → Añadir a pantalla de inicio.",
      install: "Instalar",
      openApp: "Abrir",
      tabs: {
        home: "Inicio",
        lobby: "Lobby",
        events: "Eventos",
        bar: "Barra",
        account: "Cuenta",
      },
      notify: {
        title: "Notificaciones",
        intro: "Regístrate y activa avisos de lobby, eventos y noticias del club.",
        open: "Cómo activarlas",
        stepAccount: "1. Crea una cuenta o inicia sesión",
        stepAccountBody: "Entra en Cuenta e inicia sesión con e-mail o Google.",
        stepNewsletter: "2. Suscríbete a los avisos por e-mail",
        stepNewsletterBody: "En el perfil marca el newsletter. Es el consentimiento para noticias de Galaxy.",
        stepInstall: "3. Instala la app",
        stepInstallBody: "En el teléfono añade Galaxy a la pantalla de inicio. En iPhone las notificaciones funcionan solo después de instalar.",
        stepEnable: "4. Activa las notificaciones en la app",
        stepEnableBody: "Pulsa Activar notificaciones y elige Permitir en el aviso del navegador.",
        stepIos: "iPhone: Ajustes → Notificaciones → Galaxy → Permitir notificaciones.",
        stepAndroid: "Android: mantén pulsado el icono Galaxy → Información → Notificaciones → activar.",
        stepDesktop: "Ordenador: candado junto a la dirección → Notificaciones → Permitir.",
        enable: "Activar notificaciones",
        disableHint: "Para desactivarlas, bloquea las notificaciones en el navegador o el teléfono.",
        test: "Enviar prueba",
        enabled: "Las notificaciones están activas en este dispositivo.",
        denied: "Las notificaciones están bloqueadas. Desbloquéalas en ajustes y vuelve aquí.",
        unsupported: "Este navegador no admite notificaciones.",
        needInstallIos: "En iPhone, primero añade la app a la pantalla de inicio y luego activa las notificaciones.",
        testTitle: "Galaxy",
        testBody: "Las notificaciones funcionan. Aquí recibirás avisos del club.",
        goAccount: "Ir a la cuenta",
      },
    },
  },
};

export const localeLabels: Record<AppLocale, string> = {
  pl: "PL",
  en: "EN",
  es: "ES",
};

export const locales: AppLocale[] = ["pl", "en", "es"];
