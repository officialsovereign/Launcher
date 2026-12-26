const e = {
    title: "Sovereign <highlight>Terms</highlight>",
    lastUpdated: "Last updated {{date, datetime(year: numeric; month: long; day: numeric)}}",
    lead: "Please read these Terms before continuing. By using Sovereign, you agree to the rules, disclaimers, privacy notice, and anti-abuse checks below.",
    sections: {
      whatIs: {
        title: "1. What Sovereign is",
        p1: "Sovereign is an independent community launcher and online service with accounts, matchmaking, gameplay support services, virtual rewards, shop/redeem features, drops, Discord-linked registration, reports, moderation tools, and related community features.",
        p2: "Sovereign is provided for entertainment and community use. Features may change, break, reset, be removed, or become unavailable at any time."
      },
      epicDisclaimer: {
        title: "2. Epic Games and Fortnite disclaimer",
        p1: "Sovereign is not created, sponsored, approved, endorsed, maintained, published, or operated by Epic Games, Inc. or any Epic affiliate. Sovereign is not Fortnite and is not an official Fortnite service.",
        p2: "Epic Games, Fortnite, Unreal Engine, V-Bucks, and related names, marks, art, gameplay elements, and materials are owned by Epic Games or its licensors. References to them are for compatibility, identification, community/fan context, or descriptive purposes only.",
        p3: "You are responsible for following any terms that apply to your official Epic Games account, Fortnite installation, or Epic software."
      },
      communityFunded: {
        title: "3. Community-funded operation",
        p1: "Sovereign is intended to operate on a community-funded, not-for-private-profit basis. Contributions, packages, sponsorship, donations, or similar funds are intended to go back into hosting, bandwidth, security, development, moderation, tools, rewards, and maintenance.",
        p2: "Unless Sovereign separately publishes formal legal registration details, this does not mean Sovereign is a registered charity, tax-exempt organization, or legally incorporated nonprofit entity. Contributions may not be tax deductible."
      },
      accounts: {
        title: "4. Accounts and Discord login",
        p1: "You may need a Sovereign account and linked Discord account to use the service. Registration may use Discord information such as your Discord user ID, username, avatar, email address, server membership, multi-factor authentication status, and eligibility checks.",
        p2: "You are responsible for your account, password, device, linked Discord account, and anything that happens through your account. Do not share, sell, transfer, or use accounts to evade restrictions."
      },
      rules: {
        title: "5. Service rules",
        p1: "You agree not to cheat, use hacks, use unauthorized tools, tamper with the launcher, spoof device checks, bypass security systems, evade bans, exploit bugs, attack servers, overload endpoints, harass users, scam, impersonate staff, submit false reports, or abuse Sovereign systems.",
        p2: "Violations may lead to warnings, revoked perks, restricted matchmaking, disconnected sessions, suspensions, bans, or other moderation actions."
      },
      deviceIntegrity: {
        title: "6. HWID, device integrity, and anti-abuse checks",
        p1: "Sovereign uses HWID and device integrity checks to protect the service from cheating, ban evasion, spoofing, tampering, multi-account abuse, fraud, and attacks.",
        p2: "When you log in or launch, the launcher and backend may collect, generate, compare, transmit, and store device and integrity data. This can include device fingerprints, hardware-related identifiers, firmware and operating system signals, driver/network/peripheral/security-state signals, anti-tamper and virtualization indicators, verification snapshots, hashes, summaries, account/session context, and launcher version information.",
        p3: "For security reasons, Sovereign does not publish the exact collection list, matching logic, field weights, recipes, thresholds, or internal ban triggers. Publishing those details would help people bypass protections.",
        p4: "Sovereign is not intended to collect your private documents, browser history, unrelated passwords, keystrokes, unrelated screenshots, or unrelated voice/audio recordings."
      },
      data: {
        title: "7. Data we use",
        p1: "Depending on how you use Sovereign, we may process account data, Discord registration data, gameplay/service data, reports, virtual rewards, shop activity, contribution context, support/moderation records, connection logs, diagnostics, technical data, and device integrity records.",
        p2: "We use this data to provide the service, authenticate users, run matchmaking, process rewards and perks, prevent abuse, investigate reports, moderate the community, secure the launcher/backend, enforce these Terms, and communicate with users."
      },
      reports: {
        title: "8. Reports and moderation",
        p1: "Reports may include the reporter, reported player, reason, details, timestamp, report ID, and related account identifiers. Reports may be mirrored to staff systems or Discord channels for review.",
        p2: "If a report is marked anonymous, that may limit what other players see, but it does not guarantee anonymity from Sovereign staff, administrators, security systems, or logs."
      },
      virtualItems: {
        title: "9. Virtual items, balances, rewards, and perks",
        p1: "Sovereign virtual balances, items, cosmetics, drops, rewards, coupons, access tiers, and perks exist only inside Sovereign unless explicitly stated otherwise.",
        p2: "They are not official Epic V-Bucks, are not official Fortnite purchases, are not legal currency, have no cash value, and are not redeemable for money or official Epic goods.",
        p3: "We may change, rebalance, revoke, expire, reset, or remove virtual items, balances, perks, rewards, coupons, or access tiers for technical, moderation, legal, security, or operational reasons."
      },
      payments: {
        title: "10. Contributions and payments",
        p1: "Sovereign may use third-party services such as SellAuth or other processors for support packages, contributions, coupons, or access perks. Those third parties may have their own terms, privacy policies, fees, refund rules, fraud checks, and support procedures.",
        p2: "Unless required by law or by the payment processor policy, contributions and support package payments are final. Access perks may be denied or revoked for chargebacks, fraud, abuse, cheating, ban evasion, Terms violations, or security risk."
      },
      retention: {
        title: "11. Retention and security",
        p1: "We keep data for as long as reasonably needed to operate Sovereign, provide accounts and rewards, handle support, maintain records, comply with law, and protect the service.",
        p2: "Security, ban, fraud, device integrity, report, and abuse-prevention records may be retained longer than ordinary account data where needed to prevent repeat abuse or protect the community."
      },
      liability: {
        title: "12. Availability and liability",
        p1: "Sovereign is provided as-is and as-available. We may update, patch, interrupt, limit, migrate, reset, discontinue, or shut down any part of the service at any time.",
        p2: "To the fullest extent allowed by law, Sovereign and its operators, staff, contributors, and service providers are not liable for indirect damages, lost data, lost access, lost virtual items, service outages, account restrictions, device issues, or third-party actions related to your use of Sovereign."
      },
      changes: {
        title: "13. Changes and contact",
        p1: "We may update these Terms from time to time. Continued use of Sovereign after the Terms are updated means you accept the updated Terms.",
        p2: "For support, account questions, moderation questions, or data requests, use the official Sovereign Discord/support channel published by the Sovereign team."
      }
    },
    hint: {
      preview: "Scroll through the Terms to review them.",
      atEnd: "You reached the bottom. You can accept and continue.",
      scroll: "Scroll to the bottom to unlock Accept."
    },
    close: "Close",
    logOut: "Log Out",
    accept: "Accept and continue"
  },
  t = {
    failedGeneric: "Verification failed. Please restart Sovereign and try again.",
    insufficientData: "Sovereign could not collect enough stable hardware identifiers from this PC. Restart Windows, run the launcher normally, and try again.",
    insufficientDataFound: "Sovereign could not collect enough stable hardware identifiers from this PC ({{found}}/2 found). Restart Windows, run the launcher normally, and try again.",
    vmDetected: "Virtual machines are not supported for Sovereign.",
    unreachable: "Could not reach the verification server. Check your connection, VPN/firewall, and try again.",
    rejected: "The verification server rejected this session. Restart Sovereign and try again.",
    rejectedReason: "The verification server rejected this session ({{reason}}). Restart Sovereign and try again.",
    unexpectedStatus: "The verification server returned an unsupported response. Please update Sovereign and try again.",
    preparationFailed: "Launcher preparation failed. Please retry.",
    failedDetail: "Verification failed: {{detail}}",
    errorDetail: "Error: {{detail}}",
    failedTitle: "Verification <highlight>Failed</highlight>",
    retry: "Retry",
    logOut: "Log Out"
  },
  i = {
    title: "Preparing <highlight>launcher...</highlight>",
    descriptionProgress: "Sovereign is getting everything ready. This can take a few seconds.",
    description: "Please wait while Sovereign prepares your session.",
    phase: {
      preparingLauncher: "Preparing launcher",
      checkingReadiness: "Checking launch readiness",
      finalizingSession: "Finalizing session",
      startingLauncher: "Starting launcher"
    }
  },
  r = {
    title: "Security <highlight>Requirements.</highlight>",
    description: "Enable these firmware security settings before launching Sovereign.",
    pill: {
      ready: "Ready",
      notSupported: "Not Supported",
      required: "Required"
    },
    tpm: {
      label: "TPM 2.0",
      detected: "Version {{version}}.0 detected",
      unsupported: "Your hardware doesn't have a compatible TPM chip — this requirement is waived.",
      missing: "Not detected or disabled in BIOS/UEFI"
    },
    secureBoot: {
      label: "Secure Boot",
      enabled: "Enabled",
      unsupported: "Your system doesn't support Secure Boot — this requirement is waived.",
      disabled: "Disabled. Enable Secure Boot in your BIOS/UEFI firmware settings."
    },
    guideLink: "Open setup guides",
    retry: "Retry",
    logOut: "Log Out"
  },
  a = {
    multiAccountTitle: "Multiple <highlight>Accounts Detected</highlight>",
    title: "You are <highlight>Banned.</highlight>",
    multiAccountDescription: "Please log into your original account. Do not share or use different accounts. For help, contact staff.",
    defaultReason: "Your device has been banned from Sovereign.",
    logOut: "Log Out"
  },
  n = {
    title: "You're <highlight>Offline.</highlight>",
    description: "Sovereign could not establish an internet connection. Please check your connection and try again."
  },
  o = {
    title: "Sovereign is <br/> currently in <highlight>testing</highlight>",
    becomeTester: "If you're interested in <br/> becoming a tester, click here to learn more",
    loggedInAs: "currently logged in as {{username}}",
    logOut: "Log Out"
  },
  s = {
    title: "The launcher <br/> is <highlight>Updating</highlight>",
    description: "Please do not close the launcher <br/> be patient as this might take a bit."
  },
  c = {
    title: "Did a friend <br/> <highlight>invite you?</highlight>",
    description: "Enter their code. Once you’ve played 90 minutes, <br/> you both get 2,500 V-Bucks.",
    placeholder: "Referral code",
    skip: "Skip",
    submit: "Continue",
    linked: {
      title: "You and <highlight>{{name}}</highlight> <br/> are linked",
      description: "Play 90 minutes and you both get 2,500 V-Bucks. <br/> Track your progress in Settings.",
      submit: "Let’s go"
    }
  },
  d = {
    title: "It’s almost time to hop <br/> on the battle bus <highlight>{{username}}</highlight>",
    description: "Before continuing, let’s make sure your account is <br/> secure. Start by creating a strong password.",
    newPasswordPlaceholder: "New Password",
    confirmPasswordPlaceholder: "Confirm Password",
    submit: "Set password",
    failed: "Password update failed."
  },
  l = {
    waitingTitle: "Waiting for <br/> callback <highlight>information</highlight>",
    waitingDescription: "Please complete the steps <br/> on the website that opened in your browser.",
    cancel: "Cancel"
  },
  u = {
    slogan: "<gradient>Squad up and </gradient><highlight>reignite</highlight><gradient> <br/> the spark in Fortnite</gradient>",
    description: "Get started with Sovereign and unwrap <br/> the memories the future holds",
    discordButton: "Sign in with Discord",
    separator: "or continue with",
    placeholder: {
      email: "Email",
      password: "Password",
      incorrectPassword: "Incorrect password",
      incorrectEmailOrPassword: "Incorrect email or password",
      cleared: "..."
    },
    signIn: "Sign in",
    signingIn: "Signing in...",
    signUp: "Don't have an account? Sign up",
    termsLink: "Terms of Service"
  },
  h = {
    unableToConnect: "Unable to connect to the server. Please try again later.",
    generic: "An error occurred"
  },
  p = {
    terms: e,
    verification: t,
    preparing: i,
    requirements: r,
    banned: a,
    offline: n,
    testing: o,
    updating: s,
    referral: c,
    newPassword: d,
    discord: l,
    form: u,
    error: h
  };
export {
  a as banned, p as
  default, l as discord, h as error, u as form, d as newPassword, n as offline, i as preparing, c as referral, r as requirements, e as terms, o as testing, s as updating, t as verification
};
