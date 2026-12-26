import type { RulesLang } from "@/data/rules";

export type AppLocale = RulesLang;

export type NavKey =
  | "account"
  | "news"
  | "venue"
  | "bar"
  | "promoters"
  | "rules";

export const navHrefs: Record<NavKey, string> = {
  account: "/konto",
  news: "/aktualnosci",
  venue: "/wynajem",
  bar: "/bar",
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
      klubTitle: string;
      klubBody: string;
      followIg: string;
      nearestEvent: string;
      soonTitle: string;
      calendar: string;
      joinEyebrow: string;
      joinTitle: string;
      joinBody: string;
      createAccount: string;
      promoterProgram: string;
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
    news: {
      eyebrow: string;
      title: string;
      intro: string;
      videoLabel: string;
    };
    venue: {
      eyebrow: string;
      title: string;
      tourTitle: string;
      tourBody: string;
      mapTitle: string;
      mapHint: string;
      mapSelected: (name: string) => string;
    };
    bar: {
      eyebrow: string;
      title: string;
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
  }
> = {
  pl: {
    nav: {
      account: "Konto",
      news: "Aktualności",
      venue: "Klub",
      bar: "Bar",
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
      klubTitle: "Dwa poziomy. Dwa\nbrzmienia. Jedna\nnoc na Starówce.",
      klubBody:
        "Wychodzisz z ekipą, a każdy słucha czegoś innego? W sobotę nie musicie się dogadywać — na dole dyskoteka i przeboje, na górze elektronika, wejście to samo. W czwartek i piątek gra sam parter. Tkacka 9/10, od 21:30.",
      followIg: "Śledź nas na Instagramie",
      nearestEvent: "Najbliższy event",
      soonTitle: "Nowe eventy już wkrótce",
      calendar: "Kalendarz eventów",
      joinEyebrow: "Dołącz",
      joinTitle: "Konto gościa i program promotorski",
      joinBody:
        "Załóż konto, śledź eventy i — jeśli chcesz — zarabiaj za zaproszonych gości w systemie promotorskim.",
      createAccount: "Załóż konto",
      promoterProgram: "Program promotorski",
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
      title: "Eventy",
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
    news: {
      eyebrow: "News",
      title: "Aktualności",
      intro: "Nadchodzące wydarzenia i nowe promocje.",
      videoLabel: "Film w nagłówku Aktualności",
    },
    venue: {
      eyebrow: "Galaxy · Gdańsk",
      title: "Klub",
      tourTitle: "Wirtualny spacer",
      tourBody: "Miejsce na wirtualny spacer po klubie.",
      mapTitle: "Plan klubu",
      mapHint: "Kliknij strefę na planie.",
      mapSelected: (name) => `Wybrano: ${name}`,
    },
    bar: {
      eyebrow: "Galaxy · Gdańsk",
      title: "Bar",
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
  },
  en: {
    nav: {
      account: "Account",
      news: "News",
      venue: "Club",
      bar: "Bar",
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
      klubTitle: "Two floors. Two\nsounds. One\nnight in the Old Town.",
      klubBody:
        "Going out with friends who like different music? On Saturday you don't have to choose — disco hits downstairs, electronic upstairs, same entry. Thursday and Friday it's the ground floor only. Tkacka 9/10, from 21:30.",
      followIg: "Follow us on Instagram",
      nearestEvent: "Next event",
      soonTitle: "New events coming soon",
      calendar: "Events calendar",
      joinEyebrow: "Join",
      joinTitle: "Guest account & promoter program",
      joinBody:
        "Create an account, follow events, and — if you want — earn from invited guests in the promoter system.",
      createAccount: "Create account",
      promoterProgram: "Promoter program",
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
    news: {
      eyebrow: "News",
      title: "News",
      intro: "Upcoming events and new promotions.",
      videoLabel: "News header video",
    },
    venue: {
      eyebrow: "Galaxy · Gdańsk",
      title: "Club",
      tourTitle: "Virtual tour",
      tourBody: "Space reserved for the virtual club tour.",
      mapTitle: "Club map",
      mapHint: "Click a zone on the map.",
      mapSelected: (name) => `Selected: ${name}`,
    },
    bar: {
      eyebrow: "Galaxy · Gdańsk",
      title: "Bar",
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
  },
  es: {
    nav: {
      account: "Cuenta",
      news: "Noticias",
      venue: "Club",
      bar: "Barra",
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
      klubTitle: "Dos plantas. Dos\nsonidos. Una\nnoche en el casco antiguo.",
      klubBody:
        "¿Sales con amigos que escuchan cosas distintas? El sábado no hace falta elegir — disco hits abajo, electrónica arriba, misma entrada. Jueves y viernes solo la planta baja. Tkacka 9/10, desde las 21:30.",
      followIg: "Síguenos en Instagram",
      nearestEvent: "Próximo evento",
      soonTitle: "Nuevos eventos pronto",
      calendar: "Calendario de eventos",
      joinEyebrow: "Únete",
      joinTitle: "Cuenta de invitado y programa de promotores",
      joinBody:
        "Crea una cuenta, sigue los eventos y — si quieres — gana por invitados en el sistema de promotores.",
      createAccount: "Crear cuenta",
      promoterProgram: "Programa de promotores",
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
    news: {
      eyebrow: "News",
      title: "Noticias",
      intro: "Próximos eventos y nuevas promociones.",
      videoLabel: "Vídeo del encabezado de Noticias",
    },
    venue: {
      eyebrow: "Galaxy · Gdańsk",
      title: "Club",
      tourTitle: "Recorrido virtual",
      tourBody: "Espacio reservado para el recorrido virtual del club.",
      mapTitle: "Plano del club",
      mapHint: "Pulsa una zona del plano.",
      mapSelected: (name) => `Seleccionado: ${name}`,
    },
    bar: {
      eyebrow: "Galaxy · Gdańsk",
      title: "Barra",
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
  },
};

export const localeLabels: Record<AppLocale, string> = {
  pl: "PL",
  en: "EN",
  es: "ES",
};

export const locales: AppLocale[] = ["pl", "en", "es"];
