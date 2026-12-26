const e = {
    username: {
      title: "Username",
      description: "Change the display name other players see",
      change: "Change username",
      changing: "Changing username...",
      wait: {
        days_one: "Wait {{count}} day",
        days_other: "Wait {{count}} days",
        hours_one: "Wait {{count}} hour",
        hours_other: "Wait {{count}} hours",
        minutes_one: "Wait {{count}} minute",
        minutes_other: "Wait {{count}} minutes",
        seconds_one: "Wait {{count}} second",
        seconds_other: "Wait {{count}} seconds"
      },
      modal: {
        heading: "Hey <highlight>{{username}},</highlight> ready to<br/>switch things up?",
        placeholder: "New username",
        ruleLength: "Your username must be between 3 and 17 characters long",
        rulePersonalInfo: "Never include personal info, like your address or phone number",
        nextChangeOn: "You can change your username again on {{date, datetime}}.",
        agreeUntil: "I understand I can't change my username again until {{date, datetime}}."
      },
      errors: {
        notAllowed: "That username isn't allowed. Use 3–17 letters, numbers, spaces, - or _.",
        changeFailed: "Couldn't change your username. It may already be taken."
      }
    },
    password: {
      title: "Password",
      description: "Change the password you use to sign in",
      lastReset: "Password last reset on {{date, datetime}}",
      neverChanged: "You have not changed your password yet.",
      currentPlaceholder: "Current password",
      newPlaceholder: "New password",
      confirmPlaceholder: "Confirm new password",
      hint: "Your new password must be at least 8 characters",
      change: "Change password",
      changing: "Changing password...",
      errors: {
        mismatch: "Passwords don't match",
        sameAsCurrent: "Can't be the same as current password",
        changeFailed: "Unable to update your password. Please try again."
      }
    },
    linked: {
      title: "Linked account",
      description: "View the email and account ID linked to your account",
      show: "Show",
      hide: "Hide",
      readOnly: "read-only",
      email: {
        label: "Discord & Sovereign email",
        show: "Show Discord & Sovereign email",
        hide: "Hide Discord & Sovereign email"
      },
      accountId: {
        label: "Sovereign account ID",
        show: "Show Sovereign account ID",
        hide: "Hide Sovereign account ID"
      }
    },
    roles: {
      member: "Member"
    },
    logout: {
      title: "Log out",
      description: "Sign out of Sovereign on this device",
      button: "Log out"
    },
    toast: {
      usernameUpdated: {
        title: "Username updated",
        message: "You're now {{username}}."
      },
      passwordChanged: {
        title: "Password changed",
        message: "Use your new password next time you sign in."
      }
    }
  },
  t = {
    fontStyle: {
      title: "Font style",
      description: "Choose how text is capitalized across the launcher",
      uppercase: "Uppercase text",
      normal: "Normal text",
      lowercase: "Lowercase text"
    },
    holidayLights: {
      title: "Holiday lights",
      description: "Show festive lights around the launcher"
    },
    scrollbars: {
      title: "Scrollbars",
      description: "Show scrollbars so you can drag to scroll without a mouse wheel"
    },
    holdToPurchase: {
      title: "Hold to purchase",
      description: "Hold the button to buy items. When off, click Purchase, then click Confirm"
    },
    temperature: {
      title: "Temperature unit",
      description: "Choose how temperatures are displayed in the weather widget",
      celsius: "Celsius",
      fahrenheit: "Fahrenheit"
    },
    theme: {
      title: "Theme",
      description: "Choose the color theme used across the launcher",
      label: "{{name}} theme",
      names: {
        classic: "Classic",
        hotChocolate: "Hot Chocolate",
        winterMorning: "Winter Morning",
        evergreen: "Evergreen",
        summerNight: "Summer Night",
        pumpkinSpice: "Pumpkin Spice"
      }
    },
    silverLocked: "Unlock this by becoming a Silver member"
  },
  o = {
    imageAlt: "Fortnite Icon"
  },
  i = {
    title: "Redeem a code",
    description: "Enter a code to redeem it on your account",
    redeem: "Redeem",
    redeeming: "Redeeming...",
    giftButton: "Gift this item to a friend",
    errors: {
      invalidCode: "Enter a valid code that can be redeemed"
    },
    unclaimed: {
      title: "Unclaimed gifts",
      description: "Select an item to redeem it or send it as a gift",
      loading: "Loading gifts",
      empty: "You have no unclaimed items",
      giftedOn: "Gifted on {{date}}"
    },
    claimed: {
      title: "Recently claimed",
      description: "View the items you have redeemed recently",
      loading: "Loading gifts",
      empty: "You have no recently claimed items",
      claimedOn: "Claimed on {{date}}"
    }
  },
  n = {
    back: "Redeem",
    title: "Gift an item",
    friend: {
      title: "Choose a friend",
      description: "Select the friend you want to send this gift to",
      searchPlaceholder: "Search friends",
      friendsSince: "Friends since {{date, datetime}}",
      empty: "No friends found"
    },
    letter: {
      title: "Write a message",
      description_one: "Add a personal message of up to {{count}} character",
      description_other: "Add a personal message of up to {{count}} characters",
      giftingTo: "Gifting to: {{username}}",
      selectFriend: "Gifting to: Select a friend",
      messagePlaceholder: "Type your message here",
      giftedOn: "Gifted on {{date, datetime}}",
      signaturePlaceholder: "Your signature"
    },
    deliver: "Deliver gift",
    delivering: "Delivering...",
    errors: {
      invalidCode: "Enter a valid code that can be redeemed",
      notConfirmed: "Gift could not be confirmed. Check your redeem history before retrying."
    },
    toast: {
      sent: {
        title: "Gift sent",
        message: "{{item}} is on its way to {{username}}."
      }
    }
  },
  r = {
    subtitle: {
      offer: "3-day free trial",
      active: "Trial active",
      coupon: "Exclusive offer"
    },
    claim: "Claim Free Trial",
    claiming: "Claiming…",
    expiring: "Expiring…",
    used: "Trial used",
    endedTitle: "Gold Trial Ended",
    infoLabel: "More about this offer",
    info: {
      coupon: "Thank you for trying the free trial! As a token of our appreciation, here's an exclusive discount code for 20% off Sovereign Gold.",
      trial: "Trial doesn't include V-Bucks or username changes"
    },
    countdown: {
      days: "{{days}}d {{hours}}h left",
      hours: "{{hours}}h {{minutes}}m left",
      minutes: "{{minutes}}m left",
      seconds: "{{seconds}}s left"
    },
    coupon: {
      copy: "Copy coupon code",
      copied: "Coupon code copied",
      clickToCopy: "Click to copy",
      expires: "Expires {{countdown}}"
    }
  },
  a = {
    code: {
      title: "Your referral code",
      description: "A friend enters it and plays {{minutes}} minutes. You both get {{vbucks}} V-Bucks.",
      copy: "Copy invite",
      copied: "Copied",
      invite: "Play Sovereign with me! Enter my code {{code}} when you make your account and play {{minutes}} minutes. We both get {{vbucks}} V-Bucks."
    },
    none: "No friends referred yet",
    friends_one: "{{count}} friend referred",
    friends_other: "{{count}} friends referred",
    next_one: "{{count}} more friend to unlock {{reward}}.",
    next_other: "{{count}} more friends to unlock {{reward}}.",
    allDone: "You unlocked every reward.",
    reward: {
      gold7d: "Gold for 7 days",
      silver: "Silver for life",
      gold: "Gold for life"
    },
    length: {
      gold7d: "7 days",
      silver: "For life",
      gold: "For life"
    },
    unlocked: "Unlocked",
    progress: "{{done}} of {{goal}} friends",
    minutes: "{{minutes}} of {{goal}} min",
    completed: "Completed",
    notCounted: "Not counted",
    referredBy: {
      title: "{{name}} referred you",
      description: "{{minutes}} of {{goal}} minutes played. Then you both get {{vbucks}} V-Bucks."
    },
    loadFailed: "Couldn't load your referrals."
  },
  s = {
    title: "Language",
    description: "Choose the language used across the launcher"
  },
  d = {
    title: "Support",
    description: "Open a ticket and talk to the team here. You get a notification when they reply.",
    newTicket: "New ticket",
    back: "Back",
    kind: {
      title: "What kind of problem?",
      gameplay: "Gameplay",
      graphics: "Graphics",
      crash: "Crash or freeze",
      lag: "Lag or connection",
      launcher: "Launcher",
      account: "Account",
      player: "Report a player",
      other: "Other"
    },
    player: {
      title: "Which player?",
      placeholder: "Player name"
    },
    what: {
      title: "What happened?",
      description: "What you were doing, what you saw, and whether it happens every match.",
      placeholder: "e.g. The ground looks stretched and blurry on hills, mostly near Hollows. Started today, happens every match."
    },
    shot: {
      title: "Picture or video",
      optional: "(optional)",
      description: "Your newest Fortnite screenshot is added for you. Remove it if it's not the right one.",
      add: "Add",
      remove: "Remove"
    },
    video: {
      hint: "MP4, MOV, WebM or MKV, up to 90 MB"
    },
    ask: {
      title: "The team needs this from you",
      logs: "Logs",
      logsHint: "Collected for you, just press Send",
      screenshot: "Picture",
      screenshotHint: "A screenshot or photo of the problem",
      video: "Video",
      choose: "Choose",
      sent: "Sent"
    },
    files: {
      title: "What gets sent",
      description: "Login codes and your Windows user name are removed from the logs before anything leaves your PC.",
      notFound: "Not found on this PC",
      view: "View",
      specs: {
        name: "PC specs",
        description: "Graphics card, driver, CPU, RAM, Windows"
      },
      game_logs: {
        name: "Game logs",
        description: "Your last 3 matches"
      },
      launcher_log: {
        name: "Launcher log",
        description: "Sign-in, downloads, game start"
      },
      errors: {
        name: "Errors",
        description: "From your last game, last crash and the launcher"
      },
      settings: {
        name: "Game settings",
        description: "Quality, resolution, frame limit"
      },
      versions: {
        name: "Game version",
        description: "Which Sovereign files you have"
      }
    },
    footer: "Tickets go to the Sovereign team only.",
    create: "Open ticket",
    send: "Send",
    sending: "Sending...",
    status: {
      open: "Waiting for the team",
      answered: "Answered",
      closed: "Closed"
    },
    ticket: {
      team: "Sovereign Support",
      you: "You",
      about: "About {{name}}",
      uploading: "Sending... keep the launcher open.",
      uploadFailed: "The files didn't arrive.",
      retry: "Try again",
      close: "Close ticket",
      closedByTeam: "The team closed this ticket",
      closedByYou: "You closed this ticket",
      reopened: "Ticket reopened",
      placeholder: "Write a reply",
      closedHint: "This ticket is closed. Write here to open it again.",
      ended: "This ticket is closed. Open a new one if you still need help.",
      addLogs: "Add logs",
      addMedia: "Add picture or video"
    },
    errors: {
      invalid_token: "Please sign in again.",
      rate_limited: "That was a lot in a short time. Try again later.",
      support_unavailable: "Support is switched off right now. Try again later.",
      too_many_open: "You already have 3 open tickets. Close one, or write in it.",
      ticket_closed: "This ticket is closed. Open a new one.",
      ticket_full: "This ticket is full. Open a new one.",
      ticket_not_found: "This ticket doesn't exist anymore.",
      files_limited: "You've sent a lot of files. The message arrived, but the files didn't. Try them again in an hour.",
      network: "No connection. Check your internet and try again.",
      generic: "Something went wrong. Try again.",
      bad_image: "That picture couldn't be opened. Pick a PNG or JPG.",
      bad_video: "That video can't be used. Pick an MP4, MOV, WebM or MKV up to 90 MB.",
      videos_limited: "That's enough videos for today. Try again tomorrow, or send a picture."
    }
  },
  l = {
    account: e,
    appearance: t,
    item: o,
    redeem: i,
    gift: n,
    freeTrial: r,
    referrals: a,
    language: s,
    support: d
  };
export {
  e as account, t as appearance, l as
  default, r as freeTrial, n as gift, o as item, s as language, i as redeem, a as referrals, d as support
};
