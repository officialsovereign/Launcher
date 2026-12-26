const e = {
    username: {
      title: "Nazwa użytkownika",
      description: "Zmień nazwę wyświetlaną, którą widzą inni gracze",
      change: "Zmień nazwę",
      changing: "Zmienianie nazwy...",
      wait: {
        days_one: "Poczekaj {{count}} dzień",
        days_few: "Poczekaj {{count}} dni",
        days_many: "Poczekaj {{count}} dni",
        days_other: "Poczekaj {{count}} dnia",
        hours_one: "Poczekaj {{count}} godzinę",
        hours_few: "Poczekaj {{count}} godziny",
        hours_many: "Poczekaj {{count}} godzin",
        hours_other: "Poczekaj {{count}} godziny",
        minutes_one: "Poczekaj {{count}} minutę",
        minutes_few: "Poczekaj {{count}} minuty",
        minutes_many: "Poczekaj {{count}} minut",
        minutes_other: "Poczekaj {{count}} minuty",
        seconds_one: "Poczekaj {{count}} sekundę",
        seconds_few: "Poczekaj {{count}} sekundy",
        seconds_many: "Poczekaj {{count}} sekund",
        seconds_other: "Poczekaj {{count}} sekundy"
      },
      modal: {
        heading: "Hej, <highlight>{{username}},</highlight> czas na<br/>małą zmianę?",
        placeholder: "Nowa nazwa użytkownika",
        ruleLength: "Nazwa użytkownika musi mieć od 3 do 17 znaków",
        rulePersonalInfo: "Nigdy nie podawaj danych osobowych, takich jak adres czy numer telefonu",
        nextChangeOn: "Nazwę użytkownika możesz ponownie zmienić {{date, datetime}}.",
        agreeUntil: "Rozumiem, że nie mogę ponownie zmienić nazwy użytkownika do {{date, datetime}}."
      },
      errors: {
        notAllowed: "Ta nazwa jest niedozwolona. Użyj 3–17 liter, cyfr, spacji, - lub _.",
        changeFailed: "Nie udało się zmienić nazwy. Możliwe, że jest już zajęta."
      }
    },
    password: {
      title: "Hasło",
      description: "Zmień hasło, którego używasz do logowania",
      lastReset: "Ostatnia zmiana hasła: {{date, datetime}}",
      neverChanged: "Hasło nie było jeszcze zmieniane.",
      currentPlaceholder: "Obecne hasło",
      newPlaceholder: "Nowe hasło",
      confirmPlaceholder: "Potwierdź nowe hasło",
      hint: "Nowe hasło musi mieć co najmniej 8 znaków",
      change: "Zmień hasło",
      changing: "Zmienianie hasła...",
      errors: {
        mismatch: "Hasła nie są zgodne",
        sameAsCurrent: "Nowe hasło musi się różnić od obecnego",
        changeFailed: "Nie udało się zmienić hasła. Spróbuj ponownie."
      }
    },
    linked: {
      title: "Połączone konto",
      description: "Wyświetl adres e-mail i identyfikator konta powiązane z Twoim kontem",
      show: "Pokaż",
      hide: "Ukryj",
      readOnly: "tylko do odczytu",
      email: {
        label: "E-mail Discord i Sovereign",
        show: "Pokaż e-mail Discord i Sovereign",
        hide: "Ukryj e-mail Discord i Sovereign"
      },
      accountId: {
        label: "ID konta Sovereign",
        show: "Pokaż ID konta Sovereign",
        hide: "Ukryj ID konta Sovereign"
      }
    },
    roles: {
      member: "Członek"
    },
    logout: {
      title: "Wyloguj się",
      description: "Wyloguj się z Sovereign na tym urządzeniu",
      button: "Wyloguj się"
    },
    toast: {
      usernameUpdated: {
        title: "Zmieniono nazwę",
        message: "Twoja nowa nazwa to {{username}}."
      },
      passwordChanged: {
        title: "Zmieniono hasło",
        message: "Przy następnym logowaniu użyj nowego hasła."
      }
    }
  },
  o = {
    fontStyle: {
      title: "Styl czcionki",
      description: "Wybierz wielkość liter w całym launcherze",
      uppercase: "Wielkie litery",
      normal: "Zwykły tekst",
      lowercase: "Małe litery"
    },
    holidayLights: {
      title: "Świąteczne lampki",
      description: "Wyświetlaj świąteczne lampki w launcherze"
    },
    scrollbars: {
      title: "Paski przewijania",
      description: "Pokazuj paski przewijania, aby przewijać bez kółka myszy"
    },
    holdToPurchase: {
      title: "Przytrzymaj, aby kupić",
      description: "Przytrzymaj przycisk, aby kupić przedmiot. Gdy wyłączone, kliknij Kup, a potem Potwierdź"
    },
    temperature: {
      title: "Jednostka temperatury",
      description: "Wybierz, jak wyświetlać temperaturę w widżecie pogody",
      celsius: "Celsjusz",
      fahrenheit: "Fahrenheit"
    },
    theme: {
      title: "Motyw",
      description: "Wybierz motyw kolorystyczny launchera",
      label: "Motyw: {{name}}",
      names: {
        classic: "Klasyczny",
        hotChocolate: "Gorąca czekolada",
        winterMorning: "Zimowy poranek",
        evergreen: "Wiecznie zielony",
        summerNight: "Letnia noc",
        pumpkinSpice: "Dyniowa przyprawa"
      }
    },
    silverLocked: "Odblokuj, zostając członkiem Silver"
  },
  i = {
    imageAlt: "Ikona Fortnite"
  },
  a = {
    title: "Zrealizuj kod",
    description: "Wpisz kod, aby zrealizować go na swoim koncie",
    redeem: "Zrealizuj",
    redeeming: "Realizowanie...",
    giftButton: "Podaruj ten przedmiot znajomemu",
    errors: {
      invalidCode: "Wpisz prawidłowy kod, który można zrealizować"
    },
    unclaimed: {
      title: "Nieodebrane prezenty",
      description: "Wybierz przedmiot, aby go zrealizować lub wysłać jako prezent",
      loading: "Wczytywanie prezentów",
      empty: "Nie masz nieodebranych przedmiotów",
      giftedOn: "Podarowano {{date}}"
    },
    claimed: {
      title: "Ostatnio odebrane",
      description: "Wyświetl ostatnio zrealizowane przedmioty",
      loading: "Wczytywanie prezentów",
      empty: "Nie masz ostatnio odebranych przedmiotów",
      claimedOn: "Odebrano {{date}}"
    }
  },
  n = {
    back: "Zrealizuj",
    title: "Podaruj przedmiot",
    friend: {
      title: "Wybierz znajomego",
      description: "Wybierz znajomego, któremu chcesz wysłać ten prezent",
      searchPlaceholder: "Szukaj znajomych",
      friendsSince: "Znajomi od {{date, datetime}}",
      empty: "Nie znaleziono znajomych"
    },
    letter: {
      title: "Napisz wiadomość",
      description_one: "Dodaj osobistą wiadomość o długości do {{count}} znaku",
      description_few: "Dodaj osobistą wiadomość o długości do {{count}} znaków",
      description_many: "Dodaj osobistą wiadomość o długości do {{count}} znaków",
      description_other: "Dodaj osobistą wiadomość o długości do {{count}} znaku",
      giftingTo: "Dla: {{username}}",
      selectFriend: "Dla: wybierz znajomego",
      messagePlaceholder: "Wpisz tutaj swoją wiadomość",
      giftedOn: "Podarowano {{date, datetime}}",
      signaturePlaceholder: "Twój podpis"
    },
    deliver: "Wyślij prezent",
    delivering: "Wysyłanie...",
    errors: {
      invalidCode: "Wpisz prawidłowy kod, który można zrealizować",
      notConfirmed: "Nie udało się potwierdzić prezentu. Zanim spróbujesz ponownie, sprawdź historię realizacji."
    },
    toast: {
      sent: {
        title: "Wysłano prezent",
        message: "{{item}} jest już w drodze do {{username}}."
      }
    }
  },
  t = {
    subtitle: {
      offer: "3-dniowy darmowy okres próbny",
      active: "Okres próbny aktywny",
      coupon: "Ekskluzywna oferta"
    },
    claim: "Odbierz okres próbny",
    claiming: "Odbieranie…",
    expiring: "Wygasa…",
    used: "Okres próbny wykorzystany",
    endedTitle: "Okres próbny Gold zakończony",
    infoLabel: "Więcej o tej ofercie",
    info: {
      coupon: "Dzięki za wypróbowanie darmowego okresu próbnego! W ramach podziękowania mamy dla ciebie ekskluzywny kod rabatowy: 20% zniżki na Sovereign Gold.",
      trial: "Okres próbny nie obejmuje V-dolców ani zmiany nazwy"
    },
    countdown: {
      days: "Pozostało: {{days}} d {{hours}} h",
      hours: "Pozostało: {{hours}} h {{minutes}} min",
      minutes: "Pozostało: {{minutes}} min",
      seconds: "Pozostało: {{seconds}} s"
    },
    coupon: {
      copy: "Kopiuj kod kuponu",
      copied: "Skopiowano kod kuponu",
      clickToCopy: "Kliknij, aby skopiować",
      expires: "Wygasa · {{countdown}}"
    }
  },
  r = {
    code: {
      title: "Twój kod polecający",
      description: "Znajomy wpisuje go i gra {{minutes}} minut. Oboje dostajecie {{vbucks}} V-dolców.",
      copy: "Kopiuj zaproszenie",
      copied: "Skopiowano",
      invite: "Zagraj ze mną w Sovereign! Wpisz mój kod {{code}} podczas zakładania konta i graj {{minutes}} minut. Oboje dostaniemy {{vbucks}} V-dolców."
    },
    none: "Nie masz jeszcze poleconych znajomych",
    friends_one: "{{count}} polecony znajomy",
    friends_few: "{{count}} poleconych znajomych",
    friends_many: "{{count}} poleconych znajomych",
    friends_other: "{{count}} poleconego znajomego",
    next_one: "Jeszcze {{count}} znajomy, aby odblokować: {{reward}}.",
    next_few: "Jeszcze {{count}} znajomych, aby odblokować: {{reward}}.",
    next_many: "Jeszcze {{count}} znajomych, aby odblokować: {{reward}}.",
    next_other: "Jeszcze {{count}} znajomego, aby odblokować: {{reward}}.",
    allDone: "Masz już wszystkie nagrody.",
    reward: {
      gold7d: "Gold na 7 dni",
      silver: "Silver na zawsze",
      gold: "Gold na zawsze"
    },
    length: {
      gold7d: "7 dni",
      silver: "Na zawsze",
      gold: "Na zawsze"
    },
    unlocked: "Odblokowano",
    progress: "{{done}} z {{goal}} znajomych",
    minutes: "{{minutes}} z {{goal}} min",
    completed: "Ukończono",
    notCounted: "Nie liczy się",
    referredBy: {
      title: "Poleca Cię {{name}}",
      description: "Rozegrano {{minutes}} z {{goal}} minut. Potem oboje dostaniecie {{vbucks}} V-dolców."
    },
    loadFailed: "Nie udało się wczytać poleceń."
  },
  s = {
    title: "Język",
    description: "Wybierz język launchera"
  },
  d = {
    title: "Pomoc",
    description: "Otwórz zgłoszenie i pisz z zespołem tutaj. Gdy odpowiedzą, dostaniesz powiadomienie.",
    newTicket: "Nowe zgłoszenie",
    back: "Wstecz",
    kind: {
      title: "Jaki to problem?",
      gameplay: "Rozgrywka",
      graphics: "Grafika",
      crash: "Crash lub zawieszenie",
      lag: "Lag lub połączenie",
      launcher: "Launcher",
      account: "Konto",
      player: "Zgłoś gracza",
      other: "Inne"
    },
    player: {
      title: "Który gracz?",
      placeholder: "Nazwa gracza"
    },
    what: {
      title: "Co się stało?",
      description: "Co robiłeś, co zobaczyłeś i czy dzieje się to w każdym meczu.",
      placeholder: "np. Teren na wzgórzach wygląda na rozciągnięty i rozmyty, głównie przy Hollows. Od dziś, w każdym meczu."
    },
    shot: {
      title: "Zdjęcie lub wideo",
      optional: "(opcjonalnie)",
      description: "Twój najnowszy zrzut ekranu z Fortnite jest już dodany. Usuń go, jeśli to nie ten.",
      add: "Dodaj",
      remove: "Usuń"
    },
    video: {
      hint: "MP4, MOV, WebM lub MKV, do 90 MB"
    },
    ask: {
      title: "Zespół potrzebuje tego od ciebie",
      logs: "Logi",
      logsHint: "Zbierane za ciebie, kliknij tylko Wyślij",
      screenshot: "Zdjęcie",
      screenshotHint: "Zrzut ekranu lub zdjęcie problemu",
      video: "Wideo",
      choose: "Wybierz",
      sent: "Wysłano"
    },
    files: {
      title: "Co zostanie wysłane",
      description: "Kody logowania i twoja nazwa użytkownika Windows są usuwane z logów, zanim cokolwiek opuści twój PC.",
      notFound: "Nie znaleziono na tym PC",
      view: "Pokaż",
      specs: {
        name: "Dane PC",
        description: "Karta graficzna, sterownik, CPU, RAM, Windows"
      },
      game_logs: {
        name: "Logi gry",
        description: "Twoje ostatnie 3 mecze"
      },
      launcher_log: {
        name: "Log launchera",
        description: "Logowanie, pobieranie, start gry"
      },
      errors: {
        name: "Błędy",
        description: "Z ostatniej gry, ostatniej awarii i launchera"
      },
      settings: {
        name: "Ustawienia gry",
        description: "Jakość, rozdzielczość, limit klatek"
      },
      versions: {
        name: "Wersja gry",
        description: "Jakie masz pliki Sovereign"
      }
    },
    footer: "Zgłoszenia widzi tylko zespół Sovereign.",
    create: "Otwórz zgłoszenie",
    send: "Wyślij",
    sending: "Wysyłanie...",
    status: {
      open: "Czeka na zespół",
      answered: "Odpowiedź",
      closed: "Zamknięte"
    },
    ticket: {
      team: "Pomoc Sovereign",
      you: "Ty",
      about: "Dotyczy: {{name}}",
      uploading: "Wysyłanie... nie zamykaj launchera.",
      uploadFailed: "Pliki nie dotarły.",
      retry: "Spróbuj ponownie",
      close: "Zamknij zgłoszenie",
      closedByTeam: "Zespół zamknął to zgłoszenie",
      closedByYou: "Zamknięto przez ciebie",
      reopened: "Zgłoszenie otwarte ponownie",
      placeholder: "Napisz odpowiedź",
      closedHint: "To zgłoszenie jest zamknięte. Napisz tutaj, aby otworzyć je ponownie.",
      ended: "To zgłoszenie jest zamknięte. Otwórz nowe, jeśli nadal potrzebujesz pomocy.",
      addLogs: "Dodaj logi",
      addMedia: "Dodaj zdjęcie lub wideo"
    },
    errors: {
      invalid_token: "Zaloguj się ponownie.",
      rate_limited: "To dużo jak na tak krótki czas. Spróbuj później.",
      support_unavailable: "Pomoc jest teraz wyłączona. Spróbuj później.",
      too_many_open: "Masz już 3 otwarte zgłoszenia. Zamknij jedno lub napisz w nim.",
      ticket_closed: "To zgłoszenie jest zamknięte. Otwórz nowe.",
      ticket_full: "To zgłoszenie jest pełne. Otwórz nowe.",
      ticket_not_found: "To zgłoszenie już nie istnieje.",
      files_limited: "Wysłano dużo plików. Wiadomość dotarła, ale pliki nie. Spróbuj za godzinę.",
      network: "Brak połączenia. Sprawdź internet i spróbuj ponownie.",
      generic: "Coś poszło nie tak. Spróbuj ponownie.",
      bad_image: "Nie udało się otworzyć obrazu. Wybierz PNG lub JPG.",
      bad_video: "Tego wideo nie można użyć. Wybierz MP4, MOV, WebM lub MKV do 90 MB.",
      videos_limited: "Na dziś wystarczy filmów. Spróbuj jutro albo wyślij zdjęcie."
    }
  },
  z = {
    account: e,
    appearance: o,
    item: i,
    redeem: a,
    gift: n,
    freeTrial: t,
    referrals: r,
    language: s,
    support: d
  };
export {
  e as account, o as appearance, z as
  default, t as freeTrial, n as gift, i as item, s as language, a as redeem, r as referrals, d as support
};
