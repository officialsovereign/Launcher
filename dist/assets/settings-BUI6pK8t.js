const e = {
    username: {
      title: "Nombre de usuario",
      description: "Cambia el nombre que ven los demás jugadores",
      change: "Cambiar nombre de usuario",
      changing: "Cambiando nombre de usuario...",
      wait: {
        days_one: "Espera {{count}} día",
        days_many: "Espera {{count}} días",
        days_other: "Espera {{count}} días",
        hours_one: "Espera {{count}} hora",
        hours_many: "Espera {{count}} horas",
        hours_other: "Espera {{count}} horas",
        minutes_one: "Espera {{count}} minuto",
        minutes_many: "Espera {{count}} minutos",
        minutes_other: "Espera {{count}} minutos",
        seconds_one: "Espera {{count}} segundo",
        seconds_many: "Espera {{count}} segundos",
        seconds_other: "Espera {{count}} segundos"
      },
      modal: {
        heading: "Hola, <highlight>{{username}}.</highlight> ¿Listo para<br/>un cambio?",
        placeholder: "Nuevo nombre de usuario",
        ruleLength: "Tu nombre de usuario debe tener entre 3 y 17 caracteres",
        rulePersonalInfo: "No incluyas nunca datos personales, como tu dirección o tu número de teléfono",
        nextChangeOn: "Podrás volver a cambiar tu nombre de usuario el {{date, datetime}}.",
        agreeUntil: "Entiendo que no podré volver a cambiar mi nombre de usuario hasta el {{date, datetime}}."
      },
      errors: {
        notAllowed: "Ese nombre de usuario no está permitido. Usa de 3 a 17 letras, números, espacios, - o _.",
        changeFailed: "No se ha podido cambiar tu nombre de usuario. Puede que ya esté en uso."
      }
    },
    password: {
      title: "Contraseña",
      description: "Cambia la contraseña con la que inicias sesión",
      lastReset: "Contraseña restablecida por última vez el {{date, datetime}}",
      neverChanged: "Aún no has cambiado tu contraseña.",
      currentPlaceholder: "Contraseña actual",
      newPlaceholder: "Nueva contraseña",
      confirmPlaceholder: "Confirmar nueva contraseña",
      hint: "Tu nueva contraseña debe tener al menos 8 caracteres",
      change: "Cambiar contraseña",
      changing: "Cambiando contraseña...",
      errors: {
        mismatch: "Las contraseñas no coinciden",
        sameAsCurrent: "No puede ser igual que la contraseña actual",
        changeFailed: "No se ha podido actualizar tu contraseña. Inténtalo de nuevo."
      }
    },
    linked: {
      title: "Cuenta vinculada",
      description: "Consulta el correo electrónico y el ID de cuenta vinculados a tu cuenta",
      show: "Mostrar",
      hide: "Ocultar",
      readOnly: "solo lectura",
      email: {
        label: "Correo de Discord y Sovereign",
        show: "Mostrar correo de Discord y Sovereign",
        hide: "Ocultar correo de Discord y Sovereign"
      },
      accountId: {
        label: "ID de cuenta de Sovereign",
        show: "Mostrar ID de cuenta de Sovereign",
        hide: "Ocultar ID de cuenta de Sovereign"
      }
    },
    roles: {
      member: "Miembro"
    },
    logout: {
      title: "Cerrar sesión",
      description: "Cierra sesión en Sovereign en este dispositivo",
      button: "Cerrar sesión"
    },
    toast: {
      usernameUpdated: {
        title: "Nombre de usuario actualizado",
        message: "Ahora eres {{username}}."
      },
      passwordChanged: {
        title: "Contraseña cambiada",
        message: "Usa tu nueva contraseña la próxima vez que inicies sesión."
      }
    }
  },
  a = {
    fontStyle: {
      title: "Estilo de fuente",
      description: "Elige cómo se escriben las mayúsculas en el launcher",
      uppercase: "Texto en mayúsculas",
      normal: "Texto normal",
      lowercase: "Texto en minúsculas"
    },
    holidayLights: {
      title: "Luces navideñas",
      description: "Muestra luces festivas en el launcher"
    },
    scrollbars: {
      title: "Barras de desplazamiento",
      description: "Muestra las barras de desplazamiento para poder desplazarte sin la rueda del ratón"
    },
    holdToPurchase: {
      title: "Mantener para comprar",
      description: "Mantén pulsado el botón para comprar objetos. Si está desactivado, haz clic en Comprar y luego en Confirmar"
    },
    temperature: {
      title: "Unidad de temperatura",
      description: "Elige cómo se muestran las temperaturas en el widget del tiempo",
      celsius: "Celsius",
      fahrenheit: "Fahrenheit"
    },
    theme: {
      title: "Tema",
      description: "Elige el tema de colores del launcher",
      label: "Tema {{name}}",
      names: {
        classic: "Clásico",
        hotChocolate: "Chocolate caliente",
        winterMorning: "Mañana de invierno",
        evergreen: "Hoja perenne",
        summerNight: "Noche de verano",
        pumpkinSpice: "Especias de calabaza"
      }
    },
    silverLocked: "Desbloquéalo haciéndote miembro Silver"
  },
  o = {
    imageAlt: "Icono de Fortnite"
  },
  n = {
    title: "Canjear un código",
    description: "Introduce un código para canjearlo en tu cuenta",
    redeem: "Canjear",
    redeeming: "Canjeando...",
    giftButton: "Regalar este objeto a un amigo",
    errors: {
      invalidCode: "Introduce un código válido que se pueda canjear"
    },
    unclaimed: {
      title: "Regalos sin reclamar",
      description: "Selecciona un objeto para canjearlo o enviarlo como regalo",
      loading: "Cargando regalos",
      empty: "No tienes objetos sin reclamar",
      giftedOn: "Regalado el {{date}}"
    },
    claimed: {
      title: "Reclamados recientemente",
      description: "Consulta los objetos que has canjeado recientemente",
      loading: "Cargando regalos",
      empty: "No tienes objetos reclamados recientemente",
      claimedOn: "Reclamado el {{date}}"
    }
  },
  r = {
    back: "Canjear",
    title: "Regalar un objeto",
    friend: {
      title: "Elige a un amigo",
      description: "Selecciona al amigo al que quieres enviar este regalo",
      searchPlaceholder: "Buscar amigos",
      friendsSince: "Amigos desde el {{date, datetime}}",
      empty: "No se han encontrado amigos"
    },
    letter: {
      title: "Escribe un mensaje",
      description_one: "Añade un mensaje personal de hasta {{count}} carácter",
      description_many: "Añade un mensaje personal de hasta {{count}} caracteres",
      description_other: "Añade un mensaje personal de hasta {{count}} caracteres",
      giftingTo: "Regalo para: {{username}}",
      selectFriend: "Regalo para: elige a un amigo",
      messagePlaceholder: "Escribe tu mensaje aquí",
      giftedOn: "Regalado el {{date, datetime}}",
      signaturePlaceholder: "Tu firma"
    },
    deliver: "Enviar regalo",
    delivering: "Enviando...",
    errors: {
      invalidCode: "Introduce un código válido que se pueda canjear",
      notConfirmed: "No se ha podido confirmar el regalo. Revisa tu historial de canjes antes de volver a intentarlo."
    },
    toast: {
      sent: {
        title: "Regalo enviado",
        message: "{{item}} va de camino a {{username}}."
      }
    }
  },
  i = {
    subtitle: {
      offer: "Prueba gratuita de 3 días",
      active: "Prueba activa",
      coupon: "Oferta exclusiva"
    },
    claim: "Reclamar prueba gratuita",
    claiming: "Reclamando…",
    expiring: "Caducando…",
    used: "Prueba usada",
    endedTitle: "Prueba de Gold terminada",
    infoLabel: "Más información sobre esta oferta",
    info: {
      coupon: "¡Gracias por probar la prueba gratuita! Como muestra de agradecimiento, aquí tienes un código de descuento exclusivo del 20 % en Sovereign Gold.",
      trial: "La prueba no incluye pavos ni cambios de nombre de usuario"
    },
    countdown: {
      days: "{{days}} d {{hours}} h restantes",
      hours: "{{hours}} h {{minutes}} min restantes",
      minutes: "{{minutes}} min restantes",
      seconds: "{{seconds}} s restantes"
    },
    coupon: {
      copy: "Copiar código de cupón",
      copied: "Código de cupón copiado",
      clickToCopy: "Haz clic para copiar",
      expires: "Caduca: {{countdown}}"
    }
  },
  s = {
    code: {
      title: "Tu código de referido",
      description: "Un amigo lo introduce y juega {{minutes}} minutos. Los dos conseguís {{vbucks}} paVos.",
      copy: "Copiar invitación",
      copied: "Copiada",
      invite: "¡Juega a Sovereign conmigo! Introduce mi código {{code}} al crear tu cuenta y juega {{minutes}} minutos. Los dos conseguimos {{vbucks}} paVos."
    },
    none: "Aún no has invitado a ningún amigo",
    friends_one: "{{count}} amigo referido",
    friends_many: "{{count}} de amigos referidos",
    friends_other: "{{count}} amigos referidos",
    next_one: "{{count}} amigo más para desbloquear {{reward}}.",
    next_many: "{{count}} de amigos más para desbloquear {{reward}}.",
    next_other: "{{count}} amigos más para desbloquear {{reward}}.",
    allDone: "Has desbloqueado todas las recompensas.",
    reward: {
      gold7d: "Gold durante 7 días",
      silver: "Silver para siempre",
      gold: "Gold para siempre"
    },
    length: {
      gold7d: "7 días",
      silver: "Para siempre",
      gold: "Para siempre"
    },
    unlocked: "Desbloqueado",
    progress: "{{done}} de {{goal}} amigos",
    minutes: "{{minutes}} de {{goal}} min",
    completed: "Completado",
    notCounted: "No cuenta",
    referredBy: {
      title: "{{name}} te ha invitado",
      description: "{{minutes}} de {{goal}} minutos jugados. Después, los dos conseguís {{vbucks}} paVos."
    },
    loadFailed: "No se han podido cargar tus referidos."
  },
  t = {
    title: "Idioma",
    description: "Elige el idioma del launcher"
  },
  d = {
    title: "Soporte",
    description: "Abre un ticket y habla con el equipo aquí. Recibirás una notificación cuando respondan.",
    newTicket: "Nuevo ticket",
    back: "Atrás",
    kind: {
      title: "¿Qué tipo de problema?",
      gameplay: "Jugabilidad",
      graphics: "Gráficos",
      crash: "Cierre o congelación",
      lag: "Lag o conexión",
      launcher: "Launcher",
      account: "Cuenta",
      player: "Denunciar a un jugador",
      other: "Otro"
    },
    player: {
      title: "¿Qué jugador?",
      placeholder: "Nombre del jugador"
    },
    what: {
      title: "¿Qué ha pasado?",
      description: "Qué estabas haciendo, qué viste y si pasa en todas las partidas.",
      placeholder: "p. ej. El suelo se ve estirado y borroso en las colinas, sobre todo cerca de Hollows. Empezó hoy, pasa en todas las partidas."
    },
    shot: {
      title: "Imagen o vídeo",
      optional: "(opcional)",
      description: "Tu captura de Fortnite más reciente ya está añadida. Quítala si no es la correcta.",
      add: "Añadir",
      remove: "Quitar"
    },
    video: {
      hint: "MP4, MOV, WebM o MKV, hasta 90 MB"
    },
    ask: {
      title: "El equipo necesita esto de ti",
      logs: "Registros",
      logsHint: "Se recopilan solos, solo pulsa Enviar",
      screenshot: "Imagen",
      screenshotHint: "Una captura o foto del problema",
      video: "Vídeo",
      choose: "Elegir",
      sent: "Enviado"
    },
    files: {
      title: "Qué se envía",
      description: "Los códigos de inicio de sesión y tu usuario de Windows se quitan de los registros antes de que nada salga de tu PC.",
      notFound: "No encontrado en este PC",
      view: "Ver",
      specs: {
        name: "Datos del PC",
        description: "Tarjeta gráfica, controlador, CPU, RAM, Windows"
      },
      game_logs: {
        name: "Registros del juego",
        description: "Tus últimas 3 partidas"
      },
      launcher_log: {
        name: "Registro del launcher",
        description: "Inicio de sesión, descargas, inicio del juego"
      },
      errors: {
        name: "Errores",
        description: "De tu última partida, tu último fallo y el launcher"
      },
      settings: {
        name: "Ajustes del juego",
        description: "Calidad, resolución, límite de FPS"
      },
      versions: {
        name: "Versión del juego",
        description: "Qué archivos de Sovereign tienes"
      }
    },
    footer: "Los tickets solo los ve el equipo de Sovereign.",
    create: "Abrir ticket",
    send: "Enviar",
    sending: "Enviando...",
    status: {
      open: "Esperando al equipo",
      answered: "Respondido",
      closed: "Cerrado"
    },
    ticket: {
      team: "Soporte de Sovereign",
      you: "Tú",
      about: "Sobre {{name}}",
      uploading: "Enviando... no cierres el launcher.",
      uploadFailed: "Los archivos no llegaron.",
      retry: "Reintentar",
      close: "Cerrar ticket",
      closedByTeam: "El equipo cerró este ticket",
      closedByYou: "Cerraste este ticket",
      reopened: "Ticket reabierto",
      placeholder: "Escribe una respuesta",
      closedHint: "Este ticket está cerrado. Escribe aquí para reabrirlo.",
      ended: "Este ticket está cerrado. Abre uno nuevo si aún necesitas ayuda.",
      addLogs: "Añadir registros",
      addMedia: "Añadir imagen o vídeo"
    },
    errors: {
      invalid_token: "Vuelve a iniciar sesión.",
      rate_limited: "Has enviado mucho en poco tiempo. Inténtalo más tarde.",
      support_unavailable: "El soporte está desactivado ahora mismo. Inténtalo más tarde.",
      too_many_open: "Ya tienes 3 tickets abiertos. Cierra uno o escribe en él.",
      ticket_closed: "Este ticket está cerrado. Abre uno nuevo.",
      ticket_full: "Este ticket está lleno. Abre uno nuevo.",
      ticket_not_found: "Este ticket ya no existe.",
      files_limited: "Has enviado muchos archivos. El mensaje llegó, pero los archivos no. Inténtalo dentro de una hora.",
      network: "Sin conexión. Comprueba tu internet e inténtalo de nuevo.",
      generic: "Algo ha fallado. Inténtalo de nuevo.",
      bad_image: "No se pudo abrir esa imagen. Elige un PNG o JPG.",
      bad_video: "Ese vídeo no se puede usar. Elige un MP4, MOV, WebM o MKV de hasta 90 MB.",
      videos_limited: "Ya has enviado bastantes vídeos hoy. Prueba mañana o envía una imagen."
    }
  },
  l = {
    account: e,
    appearance: a,
    item: o,
    redeem: n,
    gift: r,
    freeTrial: i,
    referrals: s,
    language: t,
    support: d
  };
export {
  e as account, a as appearance, l as
  default, i as freeTrial, r as gift, o as item, t as language, n as redeem, s as referrals, d as support
};
