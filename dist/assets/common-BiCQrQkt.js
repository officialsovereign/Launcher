const e = {
    version: "v{{version}}",
    staging: "Staging",
    vbucksIcon: "Icono de pavos",
    userMenu: {
      settings: "Ajustes",
      logOut: "Cerrar sesión"
    },
    minimize: "Minimizar",
    close: "Cerrar",
    bell: {
      label: "Notificaciones",
      clearAll: "Borrar todo",
      empty: "Aún no hay notificaciones",
      now: "ahora"
    }
  },
  a = {
    roulette: "Ruleta",
    drops: "Cajas",
    battles: "Batallas",
    account: "Cuenta",
    redeem: "Canjear",
    referrals: "Referidos",
    appearance: "Apariencia",
    language: "Idioma",
    home: "Inicio",
    library: "Biblioteca",
    shop: "Tienda",
    casino: "Casino",
    return: "Volver",
    settings: "Ajustes",
    support: "Soporte"
  },
  i = {
    title: "¿Cerrar sesión?",
    body: "Tendrás que volver a iniciar sesión para usar Sovereign en este dispositivo.",
    cancel: "Cancelar",
    confirm: "Cerrar sesión"
  },
  r = {
    maintenance: "Mantenimiento",
    launcherUnavailable: "Launcher no disponible",
    updateRequired: {
      title: "Actualización necesaria",
      body: "Actualiza el launcher a la versión {{version}} o posterior."
    },
    dismiss: "Descartar"
  },
  n = {
    defaultTitle: {
      success: "Hecho",
      gift: "Regalo recibido",
      warning: "Atención",
      error: "Algo ha salido mal"
    },
    region: "Notificaciones",
    dismiss: "Descartar notificación",
    invite: {
      title: "Invitación a batalla",
      message: "{{name}} te ha invitado a una batalla {{format}}",
      join: "Unirse por",
      view: "Ver",
      notEnough: "No tienes suficientes paVos"
    },
    partyInvite: {
      title: "{{name}} quiere jugar",
      message: "Invitación al grupo",
      launch: "Iniciar",
      mode: {
        solo: "Solo",
        duos: "Dúos",
        trios: "Tríos",
        squads: "Escuadrones",
        party: "Grupo"
      }
    },
    noSpace: {
      title: "No hay espacio suficiente en {{drive}}",
      message: "Borra algunos de tus archivos para liberar {{amount}} GB. La actualización seguirá sola."
    },
    support: {
      reply: "Nueva respuesta en el ticket #{{number}}",
      closed: "El ticket #{{number}} está cerrado",
      closedMessage: "Escribe en él si aún necesitas ayuda.",
      open: "Abrir ticket"
    }
  },
  o = {
    close: "Cerrar"
  },
  s = {
    purchase: "Comprar",
    confirm: "¿Confirmar?",
    owned: "Adquirido"
  },
  t = {
    installFailed: "The launcher update could not be installed. Restart the launcher to try again."
  },
  l = {
    joining: "Entrando en la partida como espectador.",
    expired: "Este enlace de espectador ha caducado. Vuelve a iniciarlo desde el panel de administración.",
    refused: "No se ha podido ver esta partida."
  },
  c = {
    frame: e,
    nav: a,
    logoutConfirm: i,
    statusBanner: r,
    notification: n,
    modal: o,
    heldButton: s,
    updater: t,
    spectate: l
  };
export {
  c as
  default, e as frame, s as heldButton, i as logoutConfirm, o as modal, a as nav, n as notification, l as spectate, r as statusBanner, t as updater
};
