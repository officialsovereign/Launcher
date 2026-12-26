const e = {
    title: "Sovereign-<highlight>Nutzungsbedingungen</highlight>",
    lastUpdated: "Zuletzt aktualisiert am {{date, datetime(year: numeric; month: long; day: numeric)}}",
    lead: "Bitte lies diese Bedingungen, bevor du fortfährst. Mit der Nutzung von Sovereign stimmst du den unten stehenden Regeln, Haftungsausschlüssen, Datenschutzhinweisen und Missbrauchsprüfungen zu.",
    sections: {
      whatIs: {
        title: "1. Was Sovereign ist",
        p1: "Sovereign ist ein unabhängiger Community-Launcher und Onlinedienst mit Konten, Matchmaking, Diensten zur Unterstützung des Spielbetriebs, virtuellen Belohnungen, Shop- und Einlösefunktionen, Drops, Registrierung über Discord, Meldungen, Moderationstools und weiteren Community-Funktionen.",
        p2: "Sovereign wird zur Unterhaltung und für die Community bereitgestellt. Funktionen können sich jederzeit ändern, fehlerhaft sein, zurückgesetzt, entfernt oder unverfügbar werden."
      },
      epicDisclaimer: {
        title: "2. Hinweis zu Epic Games und Fortnite",
        p1: "Sovereign wird weder von Epic Games, Inc. noch von einem mit Epic verbundenen Unternehmen erstellt, gesponsert, genehmigt, unterstützt, gepflegt, veröffentlicht oder betrieben. Sovereign ist nicht Fortnite und kein offizieller Fortnite-Dienst.",
        p2: "Epic Games, Fortnite, Unreal Engine, V-Bucks sowie zugehörige Namen, Marken, Grafiken, Spielelemente und Materialien sind Eigentum von Epic Games oder seinen Lizenzgebern. Verweise darauf dienen ausschließlich der Kompatibilität, Identifizierung, dem Community- bzw. Fan-Kontext oder der Beschreibung.",
        p3: "Du bist selbst dafür verantwortlich, alle Bedingungen einzuhalten, die für dein offizielles Epic-Games-Konto, deine Fortnite-Installation oder Epic-Software gelten."
      },
      communityFunded: {
        title: "3. Finanzierung durch die Community",
        p1: "Sovereign soll durch die Community finanziert und ohne private Gewinnerzielungsabsicht betrieben werden. Beiträge, Pakete, Sponsoring, Spenden oder ähnliche Mittel sollen in Hosting, Bandbreite, Sicherheit, Entwicklung, Moderation, Tools, Belohnungen und Wartung zurückfließen.",
        p2: "Sofern Sovereign keine gesonderten, formellen Registrierungsangaben veröffentlicht, bedeutet dies nicht, dass Sovereign eine eingetragene gemeinnützige Organisation, steuerbefreit oder eine rechtlich eingetragene Non-Profit-Organisation ist. Beiträge sind möglicherweise nicht steuerlich absetzbar."
      },
      accounts: {
        title: "4. Konten und Discord-Anmeldung",
        p1: "Für die Nutzung des Dienstes benötigst du möglicherweise ein Sovereign-Konto und ein verknüpftes Discord-Konto. Bei der Registrierung können Discord-Daten wie deine Discord-Benutzer-ID, dein Benutzername, Avatar, deine E-Mail-Adresse, Servermitgliedschaften, der Status der Zwei-Faktor-Authentifizierung und Berechtigungsprüfungen verwendet werden.",
        p2: "Du bist verantwortlich für dein Konto, dein Passwort, dein Gerät, dein verknüpftes Discord-Konto und alles, was über dein Konto geschieht. Konten dürfen nicht geteilt, verkauft, übertragen oder zur Umgehung von Einschränkungen genutzt werden."
      },
      rules: {
        title: "5. Regeln des Dienstes",
        p1: "Du verpflichtest dich, nicht zu cheaten, keine Hacks oder unerlaubten Tools zu verwenden, den Launcher nicht zu manipulieren, keine Geräteprüfungen zu fälschen, keine Sicherheitssysteme zu umgehen, keine Sperren zu umgehen, keine Bugs auszunutzen, keine Server anzugreifen, keine Endpunkte zu überlasten, niemanden zu belästigen oder zu betrügen, dich nicht als Teammitglied auszugeben, keine falschen Meldungen abzugeben und die Systeme von Sovereign nicht zu missbrauchen.",
        p2: "Verstöße können zu Verwarnungen, dem Entzug von Vorteilen, eingeschränktem Matchmaking, getrennten Sitzungen, Sperren, Banns oder anderen Moderationsmaßnahmen führen."
      },
      deviceIntegrity: {
        title: "6. HWID, Geräteintegrität und Missbrauchsprüfungen",
        p1: "Sovereign verwendet HWID- und Geräteintegritätsprüfungen, um den Dienst vor Cheating, Bann-Umgehung, Spoofing, Manipulation, Missbrauch durch Mehrfachkonten, Betrug und Angriffen zu schützen.",
        p2: "Wenn du dich anmeldest oder das Spiel startest, können Launcher und Backend Geräte- und Integritätsdaten erfassen, erzeugen, abgleichen, übertragen und speichern. Dazu können Geräte-Fingerabdrücke, hardwarebezogene Kennungen, Firmware- und Betriebssystemsignale, Treiber-, Netzwerk-, Peripherie- und Sicherheitsstatussignale, Hinweise auf Manipulation und Virtualisierung, Verifizierungs-Snapshots, Hashes, Zusammenfassungen, Konto- und Sitzungskontext sowie Informationen zur Launcher-Version gehören.",
        p3: "Aus Sicherheitsgründen veröffentlicht Sovereign weder die genaue Liste der erfassten Daten noch die Abgleichslogik, Gewichtungen, Verfahren, Schwellenwerte oder internen Bann-Auslöser. Die Veröffentlichung dieser Details würde es erleichtern, die Schutzmaßnahmen zu umgehen.",
        p4: "Sovereign ist nicht dafür vorgesehen, deine privaten Dokumente, deinen Browserverlauf, fremde Passwörter, Tastatureingaben, unabhängige Screenshots oder unabhängige Sprach- bzw. Audioaufnahmen zu erfassen."
      },
      data: {
        title: "7. Welche Daten wir verwenden",
        p1: "Je nachdem, wie du Sovereign nutzt, können wir Kontodaten, Discord-Registrierungsdaten, Spiel- und Dienstdaten, Meldungen, virtuelle Belohnungen, Shop-Aktivitäten, Angaben zu Beiträgen, Support- und Moderationsaufzeichnungen, Verbindungsprotokolle, Diagnosedaten, technische Daten und Aufzeichnungen zur Geräteintegrität verarbeiten.",
        p2: "Wir verwenden diese Daten, um den Dienst bereitzustellen, Nutzer zu authentifizieren, Matchmaking zu betreiben, Belohnungen und Vorteile zu verarbeiten, Missbrauch zu verhindern, Meldungen zu untersuchen, die Community zu moderieren, Launcher und Backend abzusichern, diese Bedingungen durchzusetzen und mit Nutzern zu kommunizieren."
      },
      reports: {
        title: "8. Meldungen und Moderation",
        p1: "Meldungen können die meldende Person, den gemeldeten Spieler, den Grund, Details, einen Zeitstempel, eine Meldungs-ID und zugehörige Kontokennungen enthalten. Meldungen können zur Prüfung an Team-Systeme oder Discord-Kanäle weitergeleitet werden.",
        p2: "Wird eine Meldung als anonym markiert, kann das einschränken, was andere Spieler sehen. Es garantiert jedoch keine Anonymität gegenüber dem Sovereign-Team, Administratoren, Sicherheitssystemen oder Protokollen."
      },
      virtualItems: {
        title: "9. Virtuelle Gegenstände, Guthaben, Belohnungen und Vorteile",
        p1: "Virtuelle Guthaben, Gegenstände, kosmetische Objekte, Drops, Belohnungen, Gutscheine, Zugangsstufen und Vorteile von Sovereign existieren nur innerhalb von Sovereign, sofern nicht ausdrücklich anders angegeben.",
        p2: "Sie sind keine offiziellen V-Bucks von Epic, keine offiziellen Fortnite-Käufe und kein gesetzliches Zahlungsmittel. Sie haben keinen Geldwert und können nicht gegen Geld oder offizielle Epic-Produkte eingetauscht werden.",
        p3: "Wir können virtuelle Gegenstände, Guthaben, Vorteile, Belohnungen, Gutscheine oder Zugangsstufen aus technischen, rechtlichen, betrieblichen, Moderations- oder Sicherheitsgründen ändern, neu ausbalancieren, entziehen, ablaufen lassen, zurücksetzen oder entfernen."
      },
      payments: {
        title: "10. Beiträge und Zahlungen",
        p1: "Sovereign kann Drittanbieter wie SellAuth oder andere Zahlungsdienstleister für Unterstützerpakete, Beiträge, Gutscheine oder Zugangsvorteile nutzen. Diese Drittanbieter können eigene Bedingungen, Datenschutzrichtlinien, Gebühren, Erstattungsregeln, Betrugsprüfungen und Supportverfahren haben.",
        p2: "Sofern nicht gesetzlich oder durch die Richtlinien des Zahlungsdienstleisters vorgeschrieben, sind Beiträge und Zahlungen für Unterstützerpakete endgültig. Zugangsvorteile können bei Rückbuchungen, Betrug, Missbrauch, Cheating, Bann-Umgehung, Verstößen gegen diese Bedingungen oder Sicherheitsrisiken verweigert oder entzogen werden."
      },
      retention: {
        title: "11. Speicherdauer und Sicherheit",
        p1: "Wir speichern Daten so lange, wie es vernünftigerweise nötig ist, um Sovereign zu betreiben, Konten und Belohnungen bereitzustellen, Support zu leisten, Aufzeichnungen zu führen, Gesetze einzuhalten und den Dienst zu schützen.",
        p2: "Aufzeichnungen zu Sicherheit, Sperren, Betrug, Geräteintegrität, Meldungen und Missbrauchsprävention können länger als gewöhnliche Kontodaten gespeichert werden, wenn dies nötig ist, um wiederholten Missbrauch zu verhindern oder die Community zu schützen."
      },
      liability: {
        title: "12. Verfügbarkeit und Haftung",
        p1: "Sovereign wird ohne Gewähr und nach Verfügbarkeit bereitgestellt. Wir können jeden Teil des Dienstes jederzeit aktualisieren, patchen, unterbrechen, einschränken, migrieren, zurücksetzen, einstellen oder abschalten.",
        p2: "Soweit gesetzlich zulässig, haften Sovereign und seine Betreiber, Teammitglieder, Mitwirkenden und Dienstleister nicht für indirekte Schäden, Datenverlust, Zugangsverlust, verlorene virtuelle Gegenstände, Dienstausfälle, Kontoeinschränkungen, Geräteprobleme oder Handlungen Dritter im Zusammenhang mit deiner Nutzung von Sovereign."
      },
      changes: {
        title: "13. Änderungen und Kontakt",
        p1: "Wir können diese Bedingungen von Zeit zu Zeit aktualisieren. Wenn du Sovereign nach einer Aktualisierung weiter nutzt, akzeptierst du die aktualisierten Bedingungen.",
        p2: "Bei Fragen zum Support, zu deinem Konto, zur Moderation oder für Datenanfragen nutze den offiziellen Discord- bzw. Support-Kanal, den das Sovereign-Team veröffentlicht."
      }
    },
    hint: {
      preview: "Scrolle durch die Bedingungen, um sie zu lesen.",
      atEnd: "Du bist am Ende angekommen. Du kannst jetzt zustimmen und fortfahren.",
      scroll: "Scrolle bis zum Ende, um „Zustimmen“ freizuschalten."
    },
    close: "Schließen",
    logOut: "Abmelden",
    accept: "Zustimmen und fortfahren"
  },
  n = {
    failedGeneric: "Verifizierung fehlgeschlagen. Bitte starte Sovereign neu und versuche es erneut.",
    insufficientData: "Sovereign konnte nicht genügend stabile Hardwarekennungen von diesem PC erfassen. Starte Windows neu, starte den Launcher normal und versuche es erneut.",
    insufficientDataFound: "Sovereign konnte nicht genügend stabile Hardwarekennungen von diesem PC erfassen ({{found}}/2 gefunden). Starte Windows neu, starte den Launcher normal und versuche es erneut.",
    vmDetected: "Virtuelle Maschinen werden von Sovereign nicht unterstützt.",
    unreachable: "Der Verifizierungsserver ist nicht erreichbar. Überprüfe deine Verbindung, dein VPN bzw. deine Firewall und versuche es erneut.",
    rejected: "Der Verifizierungsserver hat diese Sitzung abgelehnt. Starte Sovereign neu und versuche es erneut.",
    rejectedReason: "Der Verifizierungsserver hat diese Sitzung abgelehnt ({{reason}}). Starte Sovereign neu und versuche es erneut.",
    unexpectedStatus: "Der Verifizierungsserver hat eine nicht unterstützte Antwort gesendet. Bitte aktualisiere Sovereign und versuche es erneut.",
    preparationFailed: "Vorbereitung des Launchers fehlgeschlagen. Bitte versuche es erneut.",
    failedDetail: "Verifizierung fehlgeschlagen: {{detail}}",
    errorDetail: "Fehler: {{detail}}",
    failedTitle: "Verifizierung <highlight>fehlgeschlagen</highlight>",
    retry: "Erneut versuchen",
    logOut: "Abmelden"
  },
  i = {
    title: "Launcher wird <highlight>vorbereitet …</highlight>",
    descriptionProgress: "Sovereign bereitet alles vor. Das kann einige Sekunden dauern.",
    description: "Bitte warte, während Sovereign deine Sitzung vorbereitet.",
    phase: {
      preparingLauncher: "Launcher wird vorbereitet",
      checkingReadiness: "Startbereitschaft wird geprüft",
      finalizingSession: "Sitzung wird abgeschlossen",
      startingLauncher: "Launcher wird gestartet"
    }
  },
  t = {
    title: "Sicherheits<highlight>anforderungen.</highlight>",
    description: "Aktiviere diese Firmware-Sicherheitseinstellungen, bevor du Sovereign startest.",
    pill: {
      ready: "Bereit",
      notSupported: "Nicht unterstützt",
      required: "Erforderlich"
    },
    tpm: {
      label: "TPM 2.0",
      detected: "Version {{version}}.0 erkannt",
      unsupported: "Deine Hardware hat keinen kompatiblen TPM-Chip – diese Anforderung entfällt.",
      missing: "Nicht erkannt oder im BIOS/UEFI deaktiviert"
    },
    secureBoot: {
      label: "Secure Boot",
      enabled: "Aktiviert",
      unsupported: "Dein System unterstützt Secure Boot nicht – diese Anforderung entfällt.",
      disabled: "Deaktiviert. Aktiviere Secure Boot in den Firmware-Einstellungen deines BIOS/UEFI."
    },
    guideLink: "Einrichtungsanleitungen öffnen",
    retry: "Erneut versuchen",
    logOut: "Abmelden"
  },
  r = {
    multiAccountTitle: "Mehrere <highlight>Konten erkannt</highlight>",
    title: "Du bist <highlight>gebannt.</highlight>",
    multiAccountDescription: "Bitte melde dich mit deinem ursprünglichen Konto an. Teile keine Konten und verwende keine anderen Konten. Wende dich bei Fragen an das Team.",
    defaultReason: "Dein Gerät wurde von Sovereign gebannt.",
    logOut: "Abmelden"
  },
  s = {
    title: "Du bist <highlight>offline.</highlight>",
    description: "Sovereign konnte keine Internetverbindung herstellen. Bitte überprüfe deine Verbindung und versuche es erneut."
  },
  u = {
    title: "Sovereign befindet sich <br/> derzeit in der <highlight>Testphase</highlight>",
    becomeTester: "Du möchtest <br/> Tester werden? Klicke hier, um mehr zu erfahren",
    loggedInAs: "derzeit angemeldet als {{username}}",
    logOut: "Abmelden"
  },
  d = {
    title: "Der Launcher <br/> wird <highlight>aktualisiert</highlight>",
    description: "Bitte schließe den Launcher nicht <br/> und hab etwas Geduld, das kann einen Moment dauern."
  },
  a = {
    title: "Hat dich ein Freund <br/> <highlight>eingeladen?</highlight>",
    description: "Gib seinen Code ein. Nach 90 gespielten Minuten <br/> bekommt ihr beide 2.500 V-Bucks.",
    placeholder: "Empfehlungscode",
    skip: "Überspringen",
    submit: "Weiter",
    linked: {
      title: "Du und <highlight>{{name}}</highlight> <br/> seid verbunden",
      description: "Spiel 90 Minuten und ihr bekommt beide 2.500 V-Bucks. <br/> Deinen Fortschritt siehst du in den Einstellungen.",
      submit: "Los geht’s"
    }
  },
  g = {
    title: "Gleich geht’s in den <br/> Schlachtbus, <highlight>{{username}}</highlight>",
    description: "Bevor es weitergeht, sorgen wir dafür, dass dein Konto <br/> sicher ist. Erstelle zuerst ein starkes Passwort.",
    newPasswordPlaceholder: "Neues Passwort",
    confirmPasswordPlaceholder: "Passwort bestätigen",
    submit: "Passwort festlegen",
    failed: "Passwort konnte nicht aktualisiert werden."
  },
  h = {
    waitingTitle: "Warte auf <br/> <highlight>Rückmeldung</highlight>",
    waitingDescription: "Bitte schließe die Schritte <br/> auf der Website ab, die sich in deinem Browser geöffnet hat.",
    cancel: "Abbrechen"
  },
  l = {
    slogan: "<gradient>Bilde ein Squad und </gradient><highlight>entfache</highlight><gradient> <br/> das Fortnite-Feuer neu</gradient>",
    description: "Leg los mit Sovereign und entdecke <br/> die Erinnerungen, die die Zukunft bereithält",
    discordButton: "Mit Discord anmelden",
    separator: "oder weiter mit",
    placeholder: {
      email: "E-Mail",
      password: "Passwort",
      incorrectPassword: "Falsches Passwort",
      incorrectEmailOrPassword: "Falsche E-Mail oder falsches Passwort",
      cleared: "..."
    },
    signIn: "Anmelden",
    signingIn: "Anmeldung läuft …",
    signUp: "Noch kein Konto? Registrieren",
    termsLink: "Nutzungsbedingungen"
  },
  o = {
    unableToConnect: "Verbindung zum Server nicht möglich. Bitte versuche es später erneut.",
    generic: "Ein Fehler ist aufgetreten"
  },
  c = {
    terms: e,
    verification: n,
    preparing: i,
    requirements: t,
    banned: r,
    offline: s,
    testing: u,
    updating: d,
    referral: a,
    newPassword: g,
    discord: h,
    form: l,
    error: o
  };
export {
  r as banned, c as
  default, h as discord, o as error, l as form, g as newPassword, s as offline, i as preparing, a as referral, t as requirements, e as terms, u as testing, d as updating, n as verification
};
