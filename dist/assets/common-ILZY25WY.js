const e = {
    version: "v{{version}}",
    staging: "Staging",
    vbucksIcon: "Значок В-баксов",
    userMenu: {
      settings: "Настройки",
      logOut: "Выйти"
    },
    minimize: "Свернуть",
    close: "Закрыть",
    bell: {
      label: "Уведомления",
      clearAll: "Очистить всё",
      empty: "Уведомлений пока нет",
      now: "сейчас"
    }
  },
  t = {
    roulette: "Рулетка",
    drops: "Дропы",
    battles: "Битвы",
    account: "Аккаунт",
    redeem: "Активация",
    referrals: "Приглашения",
    appearance: "Внешний вид",
    language: "Язык",
    home: "Главная",
    library: "Библиотека",
    shop: "Магазин",
    casino: "Казино",
    return: "Назад",
    settings: "Настройки",
    support: "Поддержка"
  },
  n = {
    title: "Выйти?",
    body: "Чтобы пользоваться Sovereign на этом устройстве, нужно будет снова войти.",
    cancel: "Отмена",
    confirm: "Выйти"
  },
  a = {
    maintenance: "Техобслуживание",
    launcherUnavailable: "Лаунчер недоступен",
    updateRequired: {
      title: "Требуется обновление",
      body: "Обновите лаунчер до версии {{version}} или новее."
    },
    dismiss: "Закрыть"
  },
  s = {
    defaultTitle: {
      success: "Готово",
      gift: "Получен подарок",
      warning: "Внимание",
      error: "Что-то пошло не так"
    },
    region: "Уведомления",
    dismiss: "Закрыть уведомление",
    invite: {
      title: "Приглашение в битву",
      message: "{{name}} приглашает вас в битву {{format}}",
      join: "Войти за",
      view: "Открыть",
      notEnough: "Недостаточно В-баксов"
    },
    partyInvite: {
      title: "{{name}} хочет поиграть",
      message: "Приглашение в группу",
      launch: "Запустить",
      mode: {
        solo: "Соло",
        duos: "Дуэты",
        trios: "Трио",
        squads: "Отряды",
        party: "Группа"
      }
    },
    noSpace: {
      title: "Недостаточно места на {{drive}}",
      message: "Удалите часть своих файлов, чтобы освободить {{amount}} ГБ. Обновление продолжится само."
    },
    support: {
      reply: "Новый ответ в обращении #{{number}}",
      closed: "Обращение #{{number}} закрыто",
      closedMessage: "Напиши в нём, если помощь ещё нужна.",
      open: "Открыть обращение"
    }
  },
  o = {
    close: "Закрыть"
  },
  i = {
    purchase: "Купить",
    confirm: "Точно?",
    owned: "Куплено"
  },
  r = {
    installFailed: "The launcher update could not be installed. Restart the launcher to try again."
  },
  l = {
    joining: "Подключение к матчу в режиме зрителя.",
    expired: "Срок действия этой ссылки для зрителя истёк. Запустите её снова из панели администратора.",
    refused: "Не удалось начать просмотр этого матча."
  },
  u = {
    frame: e,
    nav: t,
    logoutConfirm: n,
    statusBanner: a,
    notification: s,
    modal: o,
    heldButton: i,
    updater: r,
    spectate: l
  };
export {
  u as
  default, e as frame, i as heldButton, n as logoutConfirm, o as modal, t as nav, s as notification, l as spectate, a as statusBanner, r as updater
};
