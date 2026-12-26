const e = {
    title: "<highlight>Términos</highlight> de Sovereign",
    lastUpdated: "Última actualización: {{date, datetime(year: numeric; month: long; day: numeric)}}",
    lead: "Lee estos Términos antes de continuar. Al usar Sovereign, aceptas las normas, avisos legales, aviso de privacidad y comprobaciones antiabuso que se indican a continuación.",
    sections: {
      whatIs: {
        title: "1. Qué es Sovereign",
        p1: "Sovereign es un launcher comunitario independiente y un servicio en línea con cuentas, emparejamiento, servicios de apoyo al juego, recompensas virtuales, funciones de tienda y canje, cajas, registro vinculado a Discord, denuncias, herramientas de moderación y otras funciones comunitarias relacionadas.",
        p2: "Sovereign se ofrece con fines de entretenimiento y uso comunitario. Las funciones pueden cambiar, dejar de funcionar, reiniciarse, eliminarse o dejar de estar disponibles en cualquier momento."
      },
      epicDisclaimer: {
        title: "2. Aviso sobre Epic Games y Fortnite",
        p1: "Sovereign no ha sido creado, patrocinado, aprobado, respaldado, mantenido, publicado ni gestionado por Epic Games, Inc. ni por ninguna filial de Epic. Sovereign no es Fortnite y no es un servicio oficial de Fortnite.",
        p2: "Epic Games, Fortnite, Unreal Engine, los pavos (V-Bucks) y los nombres, marcas, ilustraciones, elementos de juego y materiales relacionados son propiedad de Epic Games o de sus licenciantes. Las referencias a ellos tienen fines únicamente de compatibilidad, identificación, contexto comunitario o de fans, o descriptivos.",
        p3: "Eres responsable de cumplir cualquier condición que se aplique a tu cuenta oficial de Epic Games, a tu instalación de Fortnite o al software de Epic."
      },
      communityFunded: {
        title: "3. Funcionamiento financiado por la comunidad",
        p1: "Sovereign pretende funcionar con financiación de la comunidad y sin ánimo de lucro privado. Las aportaciones, paquetes, patrocinios, donaciones o fondos similares se destinan a alojamiento, ancho de banda, seguridad, desarrollo, moderación, herramientas, recompensas y mantenimiento.",
        p2: "Salvo que Sovereign publique por separado datos formales de registro legal, esto no significa que Sovereign sea una organización benéfica registrada, una entidad exenta de impuestos o una entidad sin ánimo de lucro constituida legalmente. Es posible que las aportaciones no sean deducibles fiscalmente."
      },
      accounts: {
        title: "4. Cuentas e inicio de sesión con Discord",
        p1: "Es posible que necesites una cuenta de Sovereign y una cuenta de Discord vinculada para usar el servicio. El registro puede usar información de Discord como tu ID de usuario de Discord, nombre de usuario, avatar, dirección de correo electrónico, pertenencia a servidores, estado de la autenticación multifactor y comprobaciones de requisitos.",
        p2: "Eres responsable de tu cuenta, contraseña, dispositivo, cuenta de Discord vinculada y de todo lo que ocurra a través de tu cuenta. No compartas, vendas ni transfieras cuentas, ni las uses para eludir restricciones."
      },
      rules: {
        title: "5. Normas del servicio",
        p1: "Aceptas no hacer trampas, no usar hacks ni herramientas no autorizadas, no manipular el launcher, no falsear las comprobaciones del dispositivo, no eludir los sistemas de seguridad ni las suspensiones, no aprovechar errores, no atacar servidores ni sobrecargar endpoints, no acosar a otros usuarios, no estafar, no suplantar al equipo, no enviar denuncias falsas ni abusar de los sistemas de Sovereign.",
        p2: "Las infracciones pueden conllevar advertencias, retirada de ventajas, emparejamiento restringido, desconexión de sesiones, suspensiones temporales o permanentes u otras medidas de moderación."
      },
      deviceIntegrity: {
        title: "6. HWID, integridad del dispositivo y comprobaciones antiabuso",
        p1: "Sovereign usa comprobaciones de HWID y de integridad del dispositivo para proteger el servicio frente a trampas, evasión de suspensiones, suplantación, manipulación, abuso de varias cuentas, fraude y ataques.",
        p2: "Al iniciar sesión o jugar, el launcher y el backend pueden recopilar, generar, comparar, transmitir y almacenar datos del dispositivo y de integridad. Esto puede incluir huellas del dispositivo, identificadores relacionados con el hardware, señales del firmware y del sistema operativo, señales de controladores, red, periféricos y estado de seguridad, indicadores de manipulación y virtualización, capturas de verificación, hashes, resúmenes, contexto de la cuenta y la sesión, e información de la versión del launcher.",
        p3: "Por motivos de seguridad, Sovereign no publica la lista exacta de datos recopilados, la lógica de coincidencia, la ponderación de los campos, los métodos, los umbrales ni los desencadenantes internos de suspensión. Publicar esos detalles ayudaría a eludir las protecciones.",
        p4: "Sovereign no pretende recopilar tus documentos privados, historial de navegación, contraseñas no relacionadas, pulsaciones de teclas, capturas de pantalla no relacionadas ni grabaciones de voz o audio no relacionadas."
      },
      data: {
        title: "7. Datos que usamos",
        p1: "Según cómo uses Sovereign, podemos tratar datos de la cuenta, datos de registro de Discord, datos del juego y del servicio, denuncias, recompensas virtuales, actividad en la tienda, contexto de las aportaciones, registros de soporte y moderación, registros de conexión, diagnósticos, datos técnicos y registros de integridad del dispositivo.",
        p2: "Usamos estos datos para prestar el servicio, autenticar a los usuarios, gestionar el emparejamiento, procesar recompensas y ventajas, prevenir abusos, investigar denuncias, moderar la comunidad, proteger el launcher y el backend, hacer cumplir estos Términos y comunicarnos con los usuarios."
      },
      reports: {
        title: "8. Denuncias y moderación",
        p1: "Las denuncias pueden incluir al denunciante, al jugador denunciado, el motivo, los detalles, la fecha y hora, el ID de la denuncia y los identificadores de cuenta relacionados. Las denuncias pueden replicarse en sistemas del equipo o en canales de Discord para su revisión.",
        p2: "Si una denuncia se marca como anónima, eso puede limitar lo que ven otros jugadores, pero no garantiza el anonimato frente al equipo de Sovereign, los administradores, los sistemas de seguridad ni los registros."
      },
      virtualItems: {
        title: "9. Objetos virtuales, saldos, recompensas y ventajas",
        p1: "Los saldos virtuales, objetos, cosméticos, cajas, recompensas, cupones, niveles de acceso y ventajas de Sovereign solo existen dentro de Sovereign, salvo que se indique expresamente lo contrario.",
        p2: "No son pavos oficiales de Epic, no son compras oficiales de Fortnite, no son moneda de curso legal, no tienen valor en efectivo y no se pueden canjear por dinero ni por productos oficiales de Epic.",
        p3: "Podemos cambiar, reequilibrar, revocar, hacer caducar, reiniciar o eliminar objetos virtuales, saldos, ventajas, recompensas, cupones o niveles de acceso por motivos técnicos, de moderación, legales, de seguridad u operativos."
      },
      payments: {
        title: "10. Aportaciones y pagos",
        p1: "Sovereign puede usar servicios de terceros como SellAuth u otros procesadores para paquetes de apoyo, aportaciones, cupones o ventajas de acceso. Esos terceros pueden tener sus propias condiciones, políticas de privacidad, comisiones, normas de reembolso, controles antifraude y procedimientos de soporte.",
        p2: "Salvo que lo exija la ley o la política del procesador de pagos, las aportaciones y los pagos de paquetes de apoyo son definitivos. Las ventajas de acceso pueden denegarse o revocarse en caso de devoluciones de cargo, fraude, abuso, trampas, evasión de suspensiones, infracciones de estos Términos o riesgos de seguridad."
      },
      retention: {
        title: "11. Conservación y seguridad",
        p1: "Conservamos los datos durante el tiempo razonablemente necesario para gestionar Sovereign, ofrecer cuentas y recompensas, atender el soporte, mantener registros, cumplir la ley y proteger el servicio.",
        p2: "Los registros de seguridad, suspensiones, fraude, integridad del dispositivo, denuncias y prevención de abusos pueden conservarse más tiempo que los datos normales de la cuenta cuando sea necesario para evitar abusos reiterados o proteger a la comunidad."
      },
      liability: {
        title: "12. Disponibilidad y responsabilidad",
        p1: "Sovereign se ofrece tal cual y según disponibilidad. Podemos actualizar, parchear, interrumpir, limitar, migrar, reiniciar, interrumpir definitivamente o cerrar cualquier parte del servicio en cualquier momento.",
        p2: "En la máxima medida permitida por la ley, Sovereign y sus operadores, equipo, colaboradores y proveedores de servicios no son responsables de daños indirectos, pérdida de datos, pérdida de acceso, pérdida de objetos virtuales, interrupciones del servicio, restricciones de cuenta, problemas del dispositivo ni acciones de terceros relacionadas con tu uso de Sovereign."
      },
      changes: {
        title: "13. Cambios y contacto",
        p1: "Podemos actualizar estos Términos de vez en cuando. Si sigues usando Sovereign después de que se actualicen, aceptas los Términos actualizados.",
        p2: "Para soporte, preguntas sobre tu cuenta o la moderación, o solicitudes de datos, usa el canal oficial de Discord o de soporte de Sovereign publicado por el equipo de Sovereign."
      }
    },
    hint: {
      preview: "Desplázate por los Términos para revisarlos.",
      atEnd: "Has llegado al final. Ya puedes aceptar y continuar.",
      scroll: "Desplázate hasta el final para desbloquear Aceptar."
    },
    close: "Cerrar",
    logOut: "Cerrar sesión",
    accept: "Aceptar y continuar"
  },
  a = {
    failedGeneric: "La verificación ha fallado. Reinicia Sovereign e inténtalo de nuevo.",
    insufficientData: "Sovereign no ha podido recopilar suficientes identificadores de hardware estables de este ordenador. Reinicia Windows, abre el launcher con normalidad e inténtalo de nuevo.",
    insufficientDataFound: "Sovereign no ha podido recopilar suficientes identificadores de hardware estables de este ordenador ({{found}}/2 encontrados). Reinicia Windows, abre el launcher con normalidad e inténtalo de nuevo.",
    vmDetected: "Sovereign no es compatible con máquinas virtuales.",
    unreachable: "No se ha podido contactar con el servidor de verificación. Revisa tu conexión, VPN o cortafuegos e inténtalo de nuevo.",
    rejected: "El servidor de verificación ha rechazado esta sesión. Reinicia Sovereign e inténtalo de nuevo.",
    rejectedReason: "El servidor de verificación ha rechazado esta sesión ({{reason}}). Reinicia Sovereign e inténtalo de nuevo.",
    unexpectedStatus: "El servidor de verificación ha devuelto una respuesta no compatible. Actualiza Sovereign e inténtalo de nuevo.",
    preparationFailed: "La preparación del launcher ha fallado. Inténtalo de nuevo.",
    failedDetail: "La verificación ha fallado: {{detail}}",
    errorDetail: "Error: {{detail}}",
    failedTitle: "Verificación <highlight>fallida</highlight>",
    retry: "Reintentar",
    logOut: "Cerrar sesión"
  },
  i = {
    title: "Preparando el <highlight>launcher...</highlight>",
    descriptionProgress: "Sovereign lo está dejando todo listo. Puede tardar unos segundos.",
    description: "Espera mientras Sovereign prepara tu sesión.",
    phase: {
      preparingLauncher: "Preparando el launcher",
      checkingReadiness: "Comprobando que todo esté listo",
      finalizingSession: "Finalizando la sesión",
      startingLauncher: "Iniciando el launcher"
    }
  },
  o = {
    title: "Requisitos de <highlight>seguridad.</highlight>",
    description: "Activa estas opciones de seguridad del firmware antes de abrir Sovereign.",
    pill: {
      ready: "Listo",
      notSupported: "No compatible",
      required: "Obligatorio"
    },
    tpm: {
      label: "TPM 2.0",
      detected: "Versión {{version}}.0 detectada",
      unsupported: "Tu hardware no tiene un chip TPM compatible, así que este requisito no se aplica.",
      missing: "No detectado o desactivado en la BIOS/UEFI"
    },
    secureBoot: {
      label: "Arranque seguro",
      enabled: "Activado",
      unsupported: "Tu sistema no es compatible con el arranque seguro, así que este requisito no se aplica.",
      disabled: "Desactivado. Activa el arranque seguro en la configuración del firmware BIOS/UEFI."
    },
    guideLink: "Abrir guías de configuración",
    retry: "Reintentar",
    logOut: "Cerrar sesión"
  },
  s = {
    multiAccountTitle: "Se han detectado <highlight>varias cuentas</highlight>",
    title: "Estás <highlight>suspendido.</highlight>",
    multiAccountDescription: "Inicia sesión con tu cuenta original. No compartas ni uses otras cuentas. Si necesitas ayuda, contacta con el equipo.",
    defaultReason: "Tu dispositivo ha sido suspendido de Sovereign.",
    logOut: "Cerrar sesión"
  },
  n = {
    title: "Estás <highlight>sin conexión.</highlight>",
    description: "Sovereign no ha podido conectarse a internet. Revisa tu conexión e inténtalo de nuevo."
  },
  r = {
    title: "Sovereign está <br/> actualmente en <highlight>pruebas</highlight>",
    becomeTester: "Si te interesa <br/> ser tester, haz clic aquí para saber más",
    loggedInAs: "sesión iniciada como {{username}}",
    logOut: "Cerrar sesión"
  },
  t = {
    title: "El launcher <br/> se está <highlight>actualizando</highlight>",
    description: "No cierres el launcher <br/> y ten paciencia, puede tardar un poco."
  },
  d = {
    title: "¿Te ha invitado <br/> <highlight>un amigo?</highlight>",
    description: "Introduce su código. Cuando hayas jugado 90 minutos, <br/> los dos recibiréis 2500 paVos.",
    placeholder: "Código de referido",
    skip: "Omitir",
    submit: "Continuar",
    linked: {
      title: "<highlight>{{name}}</highlight> y tú <br/> estáis conectados",
      description: "Juega 90 minutos y los dos recibiréis 2500 paVos. <br/> Sigue tu progreso en Ajustes.",
      submit: "Vamos"
    }
  },
  c = {
    title: "Ya casi es hora de subirse <br/> al autobús de batalla, <highlight>{{username}}</highlight>",
    description: "Antes de continuar, vamos a asegurarnos de que tu cuenta <br/> está protegida. Empieza creando una contraseña segura.",
    newPasswordPlaceholder: "Nueva contraseña",
    confirmPasswordPlaceholder: "Confirmar contraseña",
    submit: "Establecer contraseña",
    failed: "No se ha podido actualizar la contraseña."
  },
  l = {
    waitingTitle: "Esperando la <br/> <highlight>información</highlight> de respuesta",
    waitingDescription: "Completa los pasos <br/> en la web que se ha abierto en tu navegador.",
    cancel: "Cancelar"
  },
  u = {
    slogan: "<gradient>Forma escuadrón y </gradient><highlight>reaviva</highlight><gradient> <br/> la chispa de Fortnite</gradient>",
    description: "Empieza con Sovereign y desenvuelve <br/> los recuerdos que te depara el futuro",
    discordButton: "Iniciar sesión con Discord",
    separator: "o continúa con",
    placeholder: {
      email: "Correo electrónico",
      password: "Contraseña",
      incorrectPassword: "Contraseña incorrecta",
      incorrectEmailOrPassword: "Correo electrónico o contraseña incorrectos",
      cleared: "..."
    },
    signIn: "Iniciar sesión",
    signingIn: "Iniciando sesión...",
    signUp: "¿No tienes cuenta? Regístrate",
    termsLink: "Condiciones del servicio"
  },
  p = {
    unableToConnect: "No se ha podido conectar con el servidor. Inténtalo de nuevo más tarde.",
    generic: "Se ha producido un error"
  },
  g = {
    terms: e,
    verification: a,
    preparing: i,
    requirements: o,
    banned: s,
    offline: n,
    testing: r,
    updating: t,
    referral: d,
    newPassword: c,
    discord: l,
    form: u,
    error: p
  };
export {
  s as banned, g as
  default, l as discord, p as error, u as form, c as newPassword, n as offline, i as preparing, d as referral, o as requirements, e as terms, r as testing, t as updating, a as verification
};
