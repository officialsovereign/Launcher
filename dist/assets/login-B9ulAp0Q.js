const i = {
    title: "<highlight>Regulamin</highlight> Sovereign",
    lastUpdated: "Ostatnia aktualizacja: {{date, datetime(year: numeric; month: long; day: numeric)}}",
    lead: "Przeczytaj ten Regulamin, zanim przejdziesz dalej. Korzystając z Sovereign, akceptujesz poniższe zasady, zastrzeżenia, informację o prywatności i kontrole antynadużyciowe.",
    sections: {
      whatIs: {
        title: "1. Czym jest Sovereign",
        p1: "Sovereign to niezależny, społecznościowy launcher i usługa online z kontami, matchmakingiem, usługami wspierającymi rozgrywkę, wirtualnymi nagrodami, funkcjami sklepu i realizacji kodów, dropami, rejestracją powiązaną z Discordem, zgłoszeniami, narzędziami moderacji i powiązanymi funkcjami społecznościowymi.",
        p2: "Sovereign jest udostępniany w celach rozrywkowych i społecznościowych. Funkcje mogą w każdej chwili zostać zmienione, przestać działać, zostać zresetowane, usunięte lub stać się niedostępne."
      },
      epicDisclaimer: {
        title: "2. Zastrzeżenie dotyczące Epic Games i Fortnite",
        p1: "Sovereign nie jest tworzony, sponsorowany, zatwierdzany, popierany, utrzymywany, wydawany ani obsługiwany przez Epic Games, Inc. ani żaden podmiot powiązany z Epic. Sovereign nie jest Fortnite i nie jest oficjalną usługą Fortnite.",
        p2: "Epic Games, Fortnite, Unreal Engine, V-dolce oraz powiązane nazwy, znaki, grafiki, elementy rozgrywki i materiały należą do Epic Games lub jego licencjodawców. Odniesienia do nich służą wyłącznie zgodności, identyfikacji, kontekstowi społecznościowemu/fanowskiemu lub celom opisowym.",
        p3: "Odpowiadasz za przestrzeganie wszelkich warunków dotyczących twojego oficjalnego konta Epic Games, instalacji Fortnite lub oprogramowania Epic."
      },
      communityFunded: {
        title: "3. Działalność finansowana przez społeczność",
        p1: "Sovereign ma działać w oparciu o finansowanie społecznościowe, bez celu prywatnego zysku. Wpłaty, pakiety, sponsoring, darowizny i podobne środki mają wracać na hosting, transfer, bezpieczeństwo, rozwój, moderację, narzędzia, nagrody i utrzymanie.",
        p2: "O ile Sovereign osobno nie opublikuje formalnych danych rejestrowych, nie oznacza to, że Sovereign jest zarejestrowaną organizacją charytatywną, organizacją zwolnioną z podatku ani prawnie zarejestrowanym podmiotem non-profit. Wpłat może nie dać się odliczyć od podatku."
      },
      accounts: {
        title: "4. Konta i logowanie przez Discord",
        p1: "Do korzystania z usługi może być potrzebne konto Sovereign i powiązane konto Discord. Rejestracja może wykorzystywać informacje z Discorda, takie jak twój identyfikator użytkownika Discord, nazwa użytkownika, awatar, adres e-mail, członkostwo na serwerach, stan uwierzytelniania wieloskładnikowego oraz kontrole uprawnień.",
        p2: "Odpowiadasz za swoje konto, hasło, urządzenie, powiązane konto Discord i wszystko, co dzieje się za pośrednictwem twojego konta. Nie udostępniaj, nie sprzedawaj, nie przekazuj kont ani nie używaj ich do omijania ograniczeń."
      },
      rules: {
        title: "5. Zasady usługi",
        p1: "Zobowiązujesz się nie oszukiwać, nie używać hacków ani nieautoryzowanych narzędzi, nie ingerować w launcher, nie fałszować kontroli urządzenia, nie obchodzić zabezpieczeń, nie omijać banów, nie wykorzystywać błędów, nie atakować serwerów, nie przeciążać punktów końcowych, nie nękać użytkowników, nie oszukiwać innych, nie podszywać się pod administrację, nie wysyłać fałszywych zgłoszeń ani nie nadużywać systemów Sovereign.",
        p2: "Naruszenia mogą skutkować ostrzeżeniami, odebraniem korzyści, ograniczeniem matchmakingu, rozłączeniem sesji, zawieszeniem, banem lub innymi działaniami moderacyjnymi."
      },
      deviceIntegrity: {
        title: "6. HWID, integralność urządzenia i kontrole antynadużyciowe",
        p1: "Sovereign korzysta z HWID i kontroli integralności urządzenia, aby chronić usługę przed oszukiwaniem, omijaniem banów, fałszowaniem, ingerencją, nadużyciami z wielu kont, oszustwami i atakami.",
        p2: "Podczas logowania lub uruchamiania launcher i backend mogą zbierać, generować, porównywać, przesyłać i przechowywać dane o urządzeniu i jego integralności. Mogą to być odciski urządzenia, identyfikatory związane ze sprzętem, sygnały oprogramowania układowego i systemu operacyjnego, sygnały dotyczące sterowników/sieci/urządzeń peryferyjnych/stanu zabezpieczeń, wskaźniki ingerencji i wirtualizacji, migawki weryfikacji, skróty, podsumowania, kontekst konta/sesji oraz informacje o wersji launchera.",
        p3: "Ze względów bezpieczeństwa Sovereign nie publikuje dokładnej listy zbieranych danych, logiki dopasowywania, wag pól, receptur, progów ani wewnętrznych wyzwalaczy banów. Ujawnienie tych szczegółów pomogłoby obchodzić zabezpieczenia.",
        p4: "Sovereign nie ma na celu zbierania twoich prywatnych dokumentów, historii przeglądarki, niezwiązanych haseł, naciśnięć klawiszy, niezwiązanych zrzutów ekranu ani niezwiązanych nagrań głosu/dźwięku."
      },
      data: {
        title: "7. Dane, z których korzystamy",
        p1: "W zależności od tego, jak korzystasz z Sovereign, możemy przetwarzać dane konta, dane rejestracyjne z Discorda, dane z rozgrywki/usługi, zgłoszenia, wirtualne nagrody, aktywność w sklepie, kontekst wpłat, zapisy pomocy technicznej/moderacji, dzienniki połączeń, diagnostykę, dane techniczne i zapisy integralności urządzenia.",
        p2: "Używamy tych danych, aby świadczyć usługę, uwierzytelniać użytkowników, prowadzić matchmaking, przetwarzać nagrody i korzyści, zapobiegać nadużyciom, rozpatrywać zgłoszenia, moderować społeczność, zabezpieczać launcher/backend, egzekwować ten Regulamin i komunikować się z użytkownikami."
      },
      reports: {
        title: "8. Zgłoszenia i moderacja",
        p1: "Zgłoszenia mogą zawierać dane zgłaszającego, zgłoszonego gracza, powód, szczegóły, znacznik czasu, identyfikator zgłoszenia i powiązane identyfikatory kont. Zgłoszenia mogą być przekazywane do systemów administracji lub kanałów na Discordzie w celu rozpatrzenia.",
        p2: "Oznaczenie zgłoszenia jako anonimowego może ograniczyć to, co widzą inni gracze, ale nie gwarantuje anonimowości wobec administracji Sovereign, administratorów, systemów bezpieczeństwa ani dzienników."
      },
      virtualItems: {
        title: "9. Wirtualne przedmioty, salda, nagrody i korzyści",
        p1: "Wirtualne salda, przedmioty, kosmetyki, dropy, nagrody, kupony, poziomy dostępu i korzyści Sovereign istnieją wyłącznie w Sovereign, chyba że wyraźnie zaznaczono inaczej.",
        p2: "Nie są to oficjalne V-dolce Epic ani oficjalne zakupy w Fortnite, nie są prawnym środkiem płatniczym, nie mają wartości pieniężnej i nie można ich wymienić na pieniądze ani oficjalne towary Epic.",
        p3: "Możemy zmieniać, równoważyć, odbierać, wygaszać, resetować lub usuwać wirtualne przedmioty, salda, korzyści, nagrody, kupony lub poziomy dostępu z przyczyn technicznych, moderacyjnych, prawnych, bezpieczeństwa lub operacyjnych."
      },
      payments: {
        title: "10. Wpłaty i płatności",
        p1: "Sovereign może korzystać z usług zewnętrznych, takich jak SellAuth lub inni operatorzy płatności, w przypadku pakietów wsparcia, wpłat, kuponów lub korzyści dostępu. Te podmioty mogą mieć własne warunki, zasady prywatności, opłaty, zasady zwrotów, kontrole antyfraudowe i procedury pomocy technicznej.",
        p2: "O ile prawo lub zasady operatora płatności nie stanowią inaczej, wpłaty i płatności za pakiety wsparcia są ostateczne. Korzyści dostępu mogą zostać odmówione lub odebrane w przypadku obciążeń zwrotnych, oszustw, nadużyć, oszukiwania, omijania banów, naruszeń Regulaminu lub zagrożeń bezpieczeństwa."
      },
      retention: {
        title: "11. Przechowywanie danych i bezpieczeństwo",
        p1: "Przechowujemy dane tak długo, jak jest to rozsądnie potrzebne do prowadzenia Sovereign, obsługi kont i nagród, pomocy technicznej, prowadzenia dokumentacji, przestrzegania prawa i ochrony usługi.",
        p2: "Zapisy dotyczące bezpieczeństwa, banów, oszustw, integralności urządzeń, zgłoszeń i zapobiegania nadużyciom mogą być przechowywane dłużej niż zwykłe dane konta, jeśli jest to potrzebne, aby zapobiec powtarzaniu się nadużyć lub chronić społeczność."
      },
      liability: {
        title: "12. Dostępność i odpowiedzialność",
        p1: "Sovereign jest udostępniany w stanie „takim, jaki jest” i „w miarę dostępności”. W każdej chwili możemy aktualizować, łatać, przerywać, ograniczać, przenosić, resetować, wycofywać lub wyłączać dowolną część usługi.",
        p2: "W najszerszym zakresie dozwolonym przez prawo Sovereign oraz jego operatorzy, administracja, współtwórcy i usługodawcy nie ponoszą odpowiedzialności za szkody pośrednie, utratę danych, utratę dostępu, utratę wirtualnych przedmiotów, awarie usługi, ograniczenia konta, problemy z urządzeniem ani działania stron trzecich związane z korzystaniem przez ciebie z Sovereign."
      },
      changes: {
        title: "13. Zmiany i kontakt",
        p1: "Od czasu do czasu możemy aktualizować ten Regulamin. Dalsze korzystanie z Sovereign po aktualizacji Regulaminu oznacza akceptację zaktualizowanego Regulaminu.",
        p2: "W sprawach pomocy, pytań o konto, moderację lub wniosków dotyczących danych skorzystaj z oficjalnego Discorda/kanału pomocy Sovereign opublikowanego przez zespół Sovereign."
      }
    },
    hint: {
      preview: "Przewiń Regulamin, aby się z nim zapoznać.",
      atEnd: "To już koniec. Możesz zaakceptować i kontynuować.",
      scroll: "Przewiń do końca, aby odblokować akceptację."
    },
    close: "Zamknij",
    logOut: "Wyloguj się",
    accept: "Akceptuj i kontynuuj"
  },
  e = {
    failedGeneric: "Weryfikacja nie powiodła się. Uruchom ponownie Sovereign i spróbuj jeszcze raz.",
    insufficientData: "Sovereign nie zdołał zebrać wystarczającej liczby stabilnych identyfikatorów sprzętu z tego komputera. Uruchom ponownie Windows, uruchom launcher normalnie i spróbuj jeszcze raz.",
    insufficientDataFound: "Sovereign nie zdołał zebrać wystarczającej liczby stabilnych identyfikatorów sprzętu z tego komputera (znaleziono {{found}}/2). Uruchom ponownie Windows, uruchom launcher normalnie i spróbuj jeszcze raz.",
    vmDetected: "Sovereign nie obsługuje maszyn wirtualnych.",
    unreachable: "Nie udało się połączyć z serwerem weryfikacji. Sprawdź połączenie, VPN/zaporę i spróbuj ponownie.",
    rejected: "Serwer weryfikacji odrzucił tę sesję. Uruchom ponownie Sovereign i spróbuj jeszcze raz.",
    rejectedReason: "Serwer weryfikacji odrzucił tę sesję ({{reason}}). Uruchom ponownie Sovereign i spróbuj jeszcze raz.",
    unexpectedStatus: "Serwer weryfikacji zwrócił nieobsługiwaną odpowiedź. Zaktualizuj Sovereign i spróbuj ponownie.",
    preparationFailed: "Nie udało się przygotować launchera. Spróbuj ponownie.",
    failedDetail: "Weryfikacja nie powiodła się: {{detail}}",
    errorDetail: "Błąd: {{detail}}",
    failedTitle: "Weryfikacja <highlight>nieudana</highlight>",
    retry: "Ponów",
    logOut: "Wyloguj się"
  },
  a = {
    title: "Przygotowywanie <highlight>launchera...</highlight>",
    descriptionProgress: "Sovereign wszystko przygotowuje. To może potrwać kilka sekund.",
    description: "Poczekaj, aż Sovereign przygotuje twoją sesję.",
    phase: {
      preparingLauncher: "Przygotowywanie launchera",
      checkingReadiness: "Sprawdzanie gotowości do uruchomienia",
      finalizingSession: "Finalizowanie sesji",
      startingLauncher: "Uruchamianie launchera"
    }
  },
  o = {
    title: "Wymagania <highlight>bezpieczeństwa.</highlight>",
    description: "Włącz te ustawienia zabezpieczeń oprogramowania układowego przed uruchomieniem Sovereign.",
    pill: {
      ready: "Gotowe",
      notSupported: "Nieobsługiwane",
      required: "Wymagane"
    },
    tpm: {
      label: "TPM 2.0",
      detected: "Wykryto wersję {{version}}.0",
      unsupported: "Twój sprzęt nie ma zgodnego układu TPM — to wymaganie zostaje pominięte.",
      missing: "Nie wykryto lub wyłączono w BIOS/UEFI"
    },
    secureBoot: {
      label: "Secure Boot",
      enabled: "Włączony",
      unsupported: "Twój system nie obsługuje Secure Boot — to wymaganie zostaje pominięte.",
      disabled: "Wyłączony. Włącz Secure Boot w ustawieniach BIOS/UEFI."
    },
    guideLink: "Otwórz poradniki konfiguracji",
    retry: "Ponów",
    logOut: "Wyloguj się"
  },
  n = {
    multiAccountTitle: "Wykryto <highlight>wiele kont</highlight>",
    title: "Masz <highlight>bana.</highlight>",
    multiAccountDescription: "Zaloguj się na swoje pierwotne konto. Nie udostępniaj ani nie używaj innych kont. Jeśli potrzebujesz pomocy, skontaktuj się z administracją.",
    defaultReason: "Twoje urządzenie zostało zbanowane w Sovereign.",
    logOut: "Wyloguj się"
  },
  r = {
    title: "Jesteś <highlight>offline.</highlight>",
    description: "Sovereign nie może połączyć się z internetem. Sprawdź połączenie i spróbuj ponownie."
  },
  t = {
    title: "Sovereign jest <br/> obecnie w fazie <highlight>testów</highlight>",
    becomeTester: "Jeśli chcesz <br/> zostać testerem, kliknij tutaj, aby dowiedzieć się więcej",
    loggedInAs: "zalogowano jako {{username}}",
    logOut: "Wyloguj się"
  },
  z = {
    title: "Launcher <br/> się <highlight>aktualizuje</highlight>",
    description: "Nie zamykaj launchera <br/> to może chwilę potrwać."
  },
  s = {
    title: "Zaprosił cię <br/> <highlight>znajomy?</highlight>",
    description: "Wpisz jego kod. Gdy rozegrasz 90 minut, <br/> oboje dostaniecie po 2500 V-dolców.",
    placeholder: "Kod polecający",
    skip: "Pomiń",
    submit: "Dalej",
    linked: {
      title: "Ty i <highlight>{{name}}</highlight> <br/> jesteście połączeni",
      description: "Zagraj 90 minut, a oboje dostaniecie po 2500 V-dolców. <br/> Postępy sprawdzisz w ustawieniach.",
      submit: "Zaczynamy"
    }
  },
  c = {
    title: "Już prawie czas wskoczyć <br/> do Autobusu Bojowego, <highlight>{{username}}</highlight>",
    description: "Zanim przejdziesz dalej, zadbajmy o bezpieczeństwo <br/> twojego konta. Zacznij od utworzenia silnego hasła.",
    newPasswordPlaceholder: "Nowe hasło",
    confirmPasswordPlaceholder: "Potwierdź hasło",
    submit: "Ustaw hasło",
    failed: "Nie udało się zmienić hasła."
  },
  w = {
    waitingTitle: "Oczekiwanie na <br/> <highlight>dane zwrotne</highlight>",
    waitingDescription: "Wykonaj kroki <br/> na stronie otwartej w przeglądarce.",
    cancel: "Anuluj"
  },
  p = {
    slogan: "<gradient>Zbierz ekipę i </gradient><highlight>rozpal</highlight><gradient> <br/> na nowo iskrę w Fortnite</gradient>",
    description: "Zacznij przygodę z Sovereign i odkryj <br/> wspomnienia, które przyniesie przyszłość",
    discordButton: "Zaloguj się przez Discord",
    separator: "lub kontynuuj przez",
    placeholder: {
      email: "E-mail",
      password: "Hasło",
      incorrectPassword: "Nieprawidłowe hasło",
      incorrectEmailOrPassword: "Nieprawidłowy e-mail lub hasło",
      cleared: "..."
    },
    signIn: "Zaloguj się",
    signingIn: "Logowanie...",
    signUp: "Nie masz konta? Zarejestruj się",
    termsLink: "Regulamin"
  },
  u = {
    unableToConnect: "Nie można połączyć się z serwerem. Spróbuj ponownie później.",
    generic: "Wystąpił błąd"
  },
  y = {
    terms: i,
    verification: e,
    preparing: a,
    requirements: o,
    banned: n,
    offline: r,
    testing: t,
    updating: z,
    referral: s,
    newPassword: c,
    discord: w,
    form: p,
    error: u
  };
export {
  n as banned, y as
  default, w as discord, u as error, p as form, c as newPassword, r as offline, a as preparing, s as referral, o as requirements, i as terms, t as testing, z as updating, e as verification
};
