const e = {
    version: "v{{version}}",
    staging: "Staging",
    vbucksIcon: "V-Bucks icon",
    userMenu: {
      settings: "Settings",
      logOut: "Log out"
    },
    minimize: "Minimize",
    close: "Close",
    bell: {
      label: "Notifications",
      clearAll: "Clear all",
      empty: "No notifications yet",
      now: "now"
    }
  },
  t = {
    roulette: "Roulette",
    drops: "Drops",
    battles: "Battles",
    account: "Account",
    redeem: "Redeem",
    referrals: "Referrals",
    appearance: "Appearance",
    language: "Language",
    home: "Home",
    library: "Library",
    shop: "Shop",
    casino: "Casino",
    return: "Return",
    settings: "Settings",
    support: "Support"
  },
  i = {
    title: "Log out?",
    body: "You'll need to sign in again to use Sovereign on this device.",
    cancel: "Cancel",
    confirm: "Log out"
  },
  n = {
    maintenance: "Maintenance",
    launcherUnavailable: "Launcher unavailable",
    updateRequired: {
      title: "Update required",
      body: "Please update the launcher to {{version}} or newer."
    },
    dismiss: "Dismiss"
  },
  o = {
    defaultTitle: {
      success: "Done",
      gift: "Gift received",
      warning: "Heads up",
      error: "Something went wrong"
    },
    region: "Notifications",
    dismiss: "Dismiss notification",
    invite: {
      title: "Battle invite",
      message: "{{name}} invited you to a {{format}} battle",
      join: "Join for",
      view: "View",
      notEnough: "Not enough V-Bucks"
    },
    partyInvite: {
      title: "{{name}} wants to play",
      message: "Party invite",
      launch: "Launch",
      mode: {
        solo: "Solo",
        duos: "Duos",
        trios: "Trios",
        squads: "Squads",
        party: "Party"
      }
    },
    noSpace: {
      title: "Not Enough Space on {{drive}}",
      message: "Delete some of your files to free {{amount}} GB. The update carries on by itself."
    },
    support: {
      reply: "New reply on ticket #{{number}}",
      closed: "Ticket #{{number}} is closed",
      closedMessage: "Write in it if you still need help.",
      open: "Open ticket"
    }
  },
  a = {
    close: "Close"
  },
  s = {
    purchase: "Purchase",
    confirm: "Confirm?",
    owned: "Owned"
  },
  r = {
    installFailed: "The launcher update could not be installed. Restart the launcher to try again."
  },
  l = {
    joining: "Joining the match as a spectator.",
    expired: "This spectate link has expired. Start it again from the admin panel.",
    refused: "Could not spectate this match."
  },
  u = {
    frame: e,
    nav: t,
    logoutConfirm: i,
    statusBanner: n,
    notification: o,
    modal: a,
    heldButton: s,
    updater: r,
    spectate: l
  };
export {
  u as
  default, e as frame, s as heldButton, i as logoutConfirm, a as modal, t as nav, o as notification, l as spectate, n as statusBanner, r as updater
};
