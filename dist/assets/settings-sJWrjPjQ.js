const e = {
    username: {
      title: "Имя пользователя",
      description: "Смените имя, которое видят другие игроки",
      change: "Сменить имя",
      changing: "Смена имени...",
      wait: {
        days_one: "Подождите {{count}} день",
        days_few: "Подождите {{count}} дня",
        days_many: "Подождите {{count}} дней",
        days_other: "Подождите {{count}} дня",
        hours_one: "Подождите {{count}} час",
        hours_few: "Подождите {{count}} часа",
        hours_many: "Подождите {{count}} часов",
        hours_other: "Подождите {{count}} часа",
        minutes_one: "Подождите {{count}} минуту",
        minutes_few: "Подождите {{count}} минуты",
        minutes_many: "Подождите {{count}} минут",
        minutes_other: "Подождите {{count}} минуты",
        seconds_one: "Подождите {{count}} секунду",
        seconds_few: "Подождите {{count}} секунды",
        seconds_many: "Подождите {{count}} секунд",
        seconds_other: "Подождите {{count}} секунды"
      },
      modal: {
        heading: "Привет, <highlight>{{username}},</highlight> пора<br/>что-то поменять?",
        placeholder: "Новое имя пользователя",
        ruleLength: "Имя пользователя должно содержать от 3 до 17 символов",
        rulePersonalInfo: "Никогда не указывайте личные данные, например адрес или номер телефона",
        nextChangeOn: "Ты сможешь снова сменить имя пользователя {{date, datetime}}.",
        agreeUntil: "Я понимаю, что не смогу снова сменить имя пользователя до {{date, datetime}}."
      },
      errors: {
        notAllowed: "Это имя недопустимо. Используйте 3–17 букв, цифр, пробелов, - или _.",
        changeFailed: "Не удалось сменить имя. Возможно, оно уже занято."
      }
    },
    password: {
      title: "Пароль",
      description: "Смените пароль, который используете для входа",
      lastReset: "Пароль последний раз сброшен {{date, datetime}}",
      neverChanged: "Вы ещё не меняли пароль.",
      currentPlaceholder: "Текущий пароль",
      newPlaceholder: "Новый пароль",
      confirmPlaceholder: "Подтвердите новый пароль",
      hint: "Новый пароль должен содержать не менее 8 символов",
      change: "Сменить пароль",
      changing: "Смена пароля...",
      errors: {
        mismatch: "Пароли не совпадают",
        sameAsCurrent: "Новый пароль не должен совпадать с текущим",
        changeFailed: "Не удалось обновить пароль. Повторите попытку."
      }
    },
    linked: {
      title: "Привязанный аккаунт",
      description: "Просмотрите почту и ID аккаунта, привязанные к вашему аккаунту",
      show: "Показать",
      hide: "Скрыть",
      readOnly: "только чтение",
      email: {
        label: "Эл. почта Discord и Sovereign",
        show: "Показать эл. почту Discord и Sovereign",
        hide: "Скрыть эл. почту Discord и Sovereign"
      },
      accountId: {
        label: "ID аккаунта Sovereign",
        show: "Показать ID аккаунта Sovereign",
        hide: "Скрыть ID аккаунта Sovereign"
      }
    },
    roles: {
      member: "Участник"
    },
    logout: {
      title: "Выход",
      description: "Выйти из Sovereign на этом устройстве",
      button: "Выйти"
    },
    toast: {
      usernameUpdated: {
        title: "Имя изменено",
        message: "Ваше новое имя: {{username}}."
      },
      passwordChanged: {
        title: "Пароль изменён",
        message: "При следующем входе используйте новый пароль."
      }
    }
  },
  t = {
    fontStyle: {
      title: "Стиль шрифта",
      description: "Выберите регистр текста во всём лаунчере",
      uppercase: "Заглавные буквы",
      normal: "Обычный текст",
      lowercase: "Строчные буквы"
    },
    holidayLights: {
      title: "Праздничные гирлянды",
      description: "Показывать праздничные огоньки в лаунчере"
    },
    scrollbars: {
      title: "Полосы прокрутки",
      description: "Показывать полосы прокрутки, чтобы прокручивать без колёсика мыши"
    },
    holdToPurchase: {
      title: "Удерживать для покупки",
      description: "Удерживайте кнопку, чтобы купить предмет. Если выключено, нажмите «Купить», затем «Подтвердить»"
    },
    temperature: {
      title: "Единицы температуры",
      description: "Выберите, как показывать температуру в виджете погоды",
      celsius: "Цельсий",
      fahrenheit: "Фаренгейт"
    },
    theme: {
      title: "Тема",
      description: "Выберите цветовую тему лаунчера",
      label: "Тема «{{name}}»",
      names: {
        classic: "Классика",
        hotChocolate: "Горячий шоколад",
        winterMorning: "Зимнее утро",
        evergreen: "Вечнозелёная",
        summerNight: "Летняя ночь",
        pumpkinSpice: "Тыквенный латте"
      }
    },
    silverLocked: "Откройте, оформив Silver"
  },
  o = {
    imageAlt: "Значок Fortnite"
  },
  i = {
    title: "Активировать код",
    description: "Введите код, чтобы активировать его в своём аккаунте",
    redeem: "Активировать",
    redeeming: "Активация...",
    giftButton: "Подарить этот предмет другу",
    errors: {
      invalidCode: "Введите действительный код для активации"
    },
    unclaimed: {
      title: "Неполученные подарки",
      description: "Выберите предмет, чтобы активировать его или отправить в подарок",
      loading: "Загрузка подарков",
      empty: "У вас нет неполученных предметов",
      giftedOn: "Подарено {{date}}"
    },
    claimed: {
      title: "Недавно полученные",
      description: "Просмотрите недавно активированные предметы",
      loading: "Загрузка подарков",
      empty: "У вас нет недавно полученных предметов",
      claimedOn: "Получено {{date}}"
    }
  },
  n = {
    back: "Активация",
    title: "Подарить предмет",
    friend: {
      title: "Выберите друга",
      description: "Выберите друга, которому хотите отправить этот подарок",
      searchPlaceholder: "Поиск друзей",
      friendsSince: "Друзья с {{date, datetime}}",
      empty: "Друзья не найдены"
    },
    letter: {
      title: "Напишите сообщение",
      description_one: "Добавьте личное сообщение длиной до {{count}} символа",
      description_few: "Добавьте личное сообщение длиной до {{count}} символов",
      description_many: "Добавьте личное сообщение длиной до {{count}} символов",
      description_other: "Добавьте личное сообщение длиной до {{count}} символа",
      giftingTo: "Кому: {{username}}",
      selectFriend: "Кому: выберите друга",
      messagePlaceholder: "Введите сообщение",
      giftedOn: "Подарено {{date, datetime}}",
      signaturePlaceholder: "Ваша подпись"
    },
    deliver: "Отправить подарок",
    delivering: "Отправка...",
    errors: {
      invalidCode: "Введите действительный код для активации",
      notConfirmed: "Не удалось подтвердить подарок. Проверьте историю активаций, прежде чем пробовать снова."
    },
    toast: {
      sent: {
        title: "Подарок отправлен",
        message: "{{item}} уже в пути к {{username}}."
      }
    }
  },
  r = {
    subtitle: {
      offer: "3 дня бесплатно",
      active: "Пробный период активен",
      coupon: "Эксклюзивное предложение"
    },
    claim: "Получить пробный период",
    claiming: "Получение…",
    expiring: "Истекает…",
    used: "Пробный период использован",
    endedTitle: "Пробный период Gold завершён",
    infoLabel: "Подробнее об этом предложении",
    info: {
      coupon: "Спасибо, что попробовали бесплатный период! В знак благодарности дарим эксклюзивный промокод на скидку 20% на Sovereign Gold.",
      trial: "Пробный период не включает В-баксы и смену имени"
    },
    countdown: {
      days: "Осталось {{days}} д {{hours}} ч",
      hours: "Осталось {{hours}} ч {{minutes}} мин",
      minutes: "Осталось {{minutes}} мин",
      seconds: "Осталось {{seconds}} с"
    },
    coupon: {
      copy: "Копировать промокод",
      copied: "Промокод скопирован",
      clickToCopy: "Нажмите, чтобы скопировать",
      expires: "Истекает · {{countdown}}"
    }
  },
  s = {
    code: {
      title: "Ваш пригласительный код",
      description: "Друг вводит его и играет {{minutes}} минут. Вы оба получаете {{vbucks}} В-баксов.",
      copy: "Копировать",
      copied: "Скопировано",
      invite: "Играй со мной в Sovereign! Введи мой код {{code}} при создании аккаунта и сыграй {{minutes}} минут. Мы оба получим {{vbucks}} В-баксов."
    },
    none: "Вы ещё никого не пригласили",
    friends_one: "Приглашён {{count}} друг",
    friends_few: "Приглашено {{count}} друга",
    friends_many: "Приглашено {{count}} друзей",
    friends_other: "Приглашено {{count}} друга",
    next_one: "Ещё {{count}} друг, и вы получите {{reward}}.",
    next_few: "Ещё {{count}} друга, и вы получите {{reward}}.",
    next_many: "Ещё {{count}} друзей, и вы получите {{reward}}.",
    next_other: "Ещё {{count}} друга, и вы получите {{reward}}.",
    allDone: "Вы получили все награды.",
    reward: {
      gold7d: "Gold на 7 дней",
      silver: "Silver навсегда",
      gold: "Gold навсегда"
    },
    length: {
      gold7d: "7 дней",
      silver: "Навсегда",
      gold: "Навсегда"
    },
    unlocked: "Получено",
    progress: "{{done}} из {{goal}} друзей",
    minutes: "{{minutes}} из {{goal}} мин",
    completed: "Завершено",
    notCounted: "Не засчитано",
    referredBy: {
      title: "Вас пригласил игрок {{name}}",
      description: "Сыграно {{minutes}} из {{goal}} минут. После этого вы оба получите {{vbucks}} В-баксов."
    },
    loadFailed: "Не удалось загрузить приглашения."
  },
  d = {
    title: "Язык",
    description: "Выберите язык лаунчера"
  },
  a = {
    title: "Поддержка",
    description: "Создай обращение и общайся с командой здесь. Когда ответят, придёт уведомление.",
    newTicket: "Новое обращение",
    back: "Назад",
    kind: {
      title: "Что за проблема?",
      gameplay: "Игровой процесс",
      graphics: "Графика",
      crash: "Вылет или зависание",
      lag: "Лаги или соединение",
      launcher: "Лаунчер",
      account: "Аккаунт",
      player: "Жалоба на игрока",
      other: "Другое"
    },
    player: {
      title: "Какой игрок?",
      placeholder: "Имя игрока"
    },
    what: {
      title: "Что случилось?",
      description: "Что ты делал, что увидел и бывает ли это в каждом матче.",
      placeholder: "напр. Земля на холмах выглядит растянутой и размытой, в основном возле Hollows. С сегодняшнего дня, в каждом матче."
    },
    shot: {
      title: "Изображение или видео",
      optional: "(необязательно)",
      description: "Последний скриншот из Fortnite уже добавлен. Удалите его, если он не тот.",
      add: "Добавить",
      remove: "Убрать"
    },
    video: {
      hint: "MP4, MOV, WebM или MKV, до 90 МБ"
    },
    ask: {
      title: "Команде нужно это от вас",
      logs: "Логи",
      logsHint: "Соберём сами, просто нажмите «Отправить»",
      screenshot: "Изображение",
      screenshotHint: "Скриншот или фото проблемы",
      video: "Видео",
      choose: "Выбрать",
      sent: "Отправлено"
    },
    files: {
      title: "Что будет отправлено",
      description: "Коды входа и имя пользователя Windows удаляются из логов до того, как что-то покинет твой ПК.",
      notFound: "Не найдено на этом ПК",
      view: "Показать",
      specs: {
        name: "Характеристики ПК",
        description: "Видеокарта, драйвер, процессор, ОЗУ, Windows"
      },
      game_logs: {
        name: "Логи игры",
        description: "Твои последние 3 матча"
      },
      launcher_log: {
        name: "Лог лаунчера",
        description: "Вход, загрузки, запуск игры"
      },
      errors: {
        name: "Ошибки",
        description: "Из последней игры, последнего вылета и лаунчера"
      },
      settings: {
        name: "Настройки игры",
        description: "Качество, разрешение, лимит кадров"
      },
      versions: {
        name: "Версия игры",
        description: "Какие файлы Sovereign у тебя есть"
      }
    },
    footer: "Обращения видит только команда Sovereign.",
    create: "Создать обращение",
    send: "Отправить",
    sending: "Отправка...",
    status: {
      open: "Ждёт ответа команды",
      answered: "Есть ответ",
      closed: "Закрыто"
    },
    ticket: {
      team: "Поддержка Sovereign",
      you: "Ты",
      about: "О игроке {{name}}",
      uploading: "Отправка... не закрывайте лаунчер.",
      uploadFailed: "Файлы не дошли.",
      retry: "Повторить",
      close: "Закрыть обращение",
      closedByTeam: "Команда закрыла это обращение",
      closedByYou: "Обращение закрыто тобой",
      reopened: "Обращение снова открыто",
      placeholder: "Напиши ответ",
      closedHint: "Обращение закрыто. Напиши здесь, чтобы открыть его снова.",
      ended: "Обращение закрыто. Создай новое, если помощь ещё нужна.",
      addLogs: "Добавить логи",
      addMedia: "Добавить изображение или видео"
    },
    errors: {
      invalid_token: "Войди в аккаунт ещё раз.",
      rate_limited: "Слишком много за короткое время. Попробуй позже.",
      support_unavailable: "Поддержка сейчас отключена. Попробуй позже.",
      too_many_open: "У тебя уже 3 открытых обращения. Закрой одно или напиши в нём.",
      ticket_closed: "Обращение закрыто. Создай новое.",
      ticket_full: "Обращение заполнено. Создай новое.",
      ticket_not_found: "Этого обращения больше нет.",
      files_limited: "Отправлено слишком много файлов. Сообщение дошло, а файлы нет. Попробуй через час.",
      network: "Нет соединения. Проверь интернет и попробуй снова.",
      generic: "Что-то пошло не так. Попробуй снова.",
      bad_image: "Не удалось открыть изображение. Выбери PNG или JPG.",
      bad_video: "Это видео не подходит. Выберите MP4, MOV, WebM или MKV до 90 МБ.",
      videos_limited: "На сегодня видео достаточно. Попробуйте завтра или отправьте изображение."
    }
  },
  l = {
    account: e,
    appearance: t,
    item: o,
    redeem: i,
    gift: n,
    freeTrial: r,
    referrals: s,
    language: d,
    support: a
  };
export {
  e as account, t as appearance, l as
  default, r as freeTrial, n as gift, o as item, d as language, i as redeem, s as referrals, a as support
};
