const e = {
    version: "v{{version}}",
    staging: "Staging",
    vbucksIcon: "Ícone de V-Bucks",
    userMenu: {
      settings: "Configurações",
      logOut: "Sair"
    },
    minimize: "Minimizar",
    close: "Fechar",
    bell: {
      label: "Notificações",
      clearAll: "Limpar tudo",
      empty: "Nenhuma notificação ainda",
      now: "agora"
    }
  },
  a = {
    roulette: "Roleta",
    drops: "Drops",
    battles: "Batalhas",
    account: "Conta",
    redeem: "Resgatar",
    referrals: "Indicações",
    appearance: "Aparência",
    language: "Idioma",
    home: "Início",
    library: "Biblioteca",
    shop: "Loja",
    casino: "Cassino",
    return: "Voltar",
    settings: "Configurações",
    support: "Suporte"
  },
  o = {
    title: "Sair?",
    body: "Você precisará entrar novamente para usar o Sovereign neste dispositivo.",
    cancel: "Cancelar",
    confirm: "Sair"
  },
  i = {
    maintenance: "Manutenção",
    launcherUnavailable: "Launcher indisponível",
    updateRequired: {
      title: "Atualização necessária",
      body: "Atualize o launcher para a versão {{version}} ou mais recente."
    },
    dismiss: "Dispensar"
  },
  r = {
    defaultTitle: {
      success: "Pronto",
      gift: "Presente recebido",
      warning: "Atenção",
      error: "Algo deu errado"
    },
    region: "Notificações",
    dismiss: "Dispensar notificação",
    invite: {
      title: "Convite para batalha",
      message: "{{name}} convidou você para uma batalha {{format}}",
      join: "Entrar por",
      view: "Ver",
      notEnough: "V-Bucks insuficientes"
    },
    partyInvite: {
      title: "{{name}} quer jogar",
      message: "Convite de grupo",
      launch: "Iniciar",
      mode: {
        solo: "Solo",
        duos: "Duplas",
        trios: "Trios",
        squads: "Esquadrões",
        party: "Grupo"
      }
    },
    noSpace: {
      title: "Espaço insuficiente em {{drive}}",
      message: "Apague alguns dos seus arquivos para liberar {{amount}} GB. A atualização continua sozinha."
    },
    support: {
      reply: "Nova resposta no ticket #{{number}}",
      closed: "O ticket #{{number}} foi fechado",
      closedMessage: "Escreva nele se ainda precisar de ajuda.",
      open: "Abrir ticket"
    }
  },
  n = {
    close: "Fechar"
  },
  s = {
    purchase: "Comprar",
    confirm: "Confirmar?",
    owned: "Adquirido"
  },
  t = {
    installFailed: "The launcher update could not be installed. Restart the launcher to try again."
  },
  u = {
    joining: "Entrando na partida como espectador.",
    expired: "Este link de espectador expirou. Inicie de novo pelo painel de administração.",
    refused: "Não foi possível assistir a esta partida."
  },
  c = {
    frame: e,
    nav: a,
    logoutConfirm: o,
    statusBanner: i,
    notification: r,
    modal: n,
    heldButton: s,
    updater: t,
    spectate: u
  };
export {
  c as
  default, e as frame, s as heldButton, o as logoutConfirm, n as modal, a as nav, r as notification, u as spectate, i as statusBanner, t as updater
};
