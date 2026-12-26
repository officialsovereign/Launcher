const e = {
    title: "<highlight>Termos</highlight> do Sovereign",
    lastUpdated: "Última atualização: {{date, datetime(year: numeric; month: long; day: numeric)}}",
    lead: "Leia estes Termos antes de continuar. Ao usar o Sovereign, você concorda com as regras, isenções de responsabilidade, aviso de privacidade e verificações antiabuso abaixo.",
    sections: {
      whatIs: {
        title: "1. O que é o Sovereign",
        p1: "O Sovereign é um launcher independente da comunidade e um serviço online com contas, matchmaking, serviços de suporte à jogabilidade, recompensas virtuais, recursos de loja/resgate, drops, cadastro vinculado ao Discord, denúncias, ferramentas de moderação e outros recursos da comunidade.",
        p2: "O Sovereign é oferecido para entretenimento e uso da comunidade. Os recursos podem mudar, parar de funcionar, ser redefinidos, removidos ou ficar indisponíveis a qualquer momento."
      },
      epicDisclaimer: {
        title: "2. Isenção de responsabilidade sobre Epic Games e Fortnite",
        p1: "O Sovereign não é criado, patrocinado, aprovado, endossado, mantido, publicado nem operado pela Epic Games, Inc. ou por qualquer afiliada da Epic. O Sovereign não é o Fortnite e não é um serviço oficial do Fortnite.",
        p2: "Epic Games, Fortnite, Unreal Engine, V-Bucks e nomes, marcas, artes, elementos de jogabilidade e materiais relacionados pertencem à Epic Games ou aos seus licenciadores. As referências a eles servem apenas para fins de compatibilidade, identificação, contexto da comunidade/dos fãs ou descrição.",
        p3: "Você é responsável por seguir todos os termos aplicáveis à sua conta oficial da Epic Games, à sua instalação do Fortnite ou ao software da Epic."
      },
      communityFunded: {
        title: "3. Operação financiada pela comunidade",
        p1: "O Sovereign pretende operar com financiamento da comunidade e sem fins de lucro privado. Contribuições, pacotes, patrocínios, doações ou fundos semelhantes são destinados a hospedagem, banda, segurança, desenvolvimento, moderação, ferramentas, recompensas e manutenção.",
        p2: "A menos que o Sovereign publique separadamente dados formais de registro legal, isso não significa que o Sovereign seja uma instituição de caridade registrada, uma organização isenta de impostos ou uma entidade sem fins lucrativos legalmente constituída. As contribuições podem não ser dedutíveis de impostos."
      },
      accounts: {
        title: "4. Contas e login com Discord",
        p1: "Você pode precisar de uma conta do Sovereign e de uma conta do Discord vinculada para usar o serviço. O cadastro pode usar informações do Discord, como seu ID de usuário, nome de usuário, avatar, endereço de e-mail, participação em servidores, status da autenticação multifator e verificações de elegibilidade.",
        p2: "Você é responsável pela sua conta, senha, dispositivo, conta do Discord vinculada e tudo o que acontecer por meio da sua conta. Não compartilhe, venda, transfira nem use contas para burlar restrições."
      },
      rules: {
        title: "5. Regras do serviço",
        p1: "Você concorda em não trapacear, não usar hacks ou ferramentas não autorizadas, não adulterar o launcher, não falsificar verificações de dispositivo, não burlar sistemas de segurança nem banimentos, não explorar bugs, não atacar servidores, não sobrecarregar endpoints, não assediar usuários, não aplicar golpes, não se passar pela equipe, não enviar denúncias falsas e não abusar dos sistemas do Sovereign.",
        p2: "Violações podem resultar em advertências, perda de benefícios, matchmaking restrito, sessões desconectadas, suspensões, banimentos ou outras ações de moderação."
      },
      deviceIntegrity: {
        title: "6. HWID, integridade do dispositivo e verificações antiabuso",
        p1: "O Sovereign usa verificações de HWID e de integridade do dispositivo para proteger o serviço contra trapaças, burla de banimentos, spoofing, adulteração, abuso de várias contas, fraudes e ataques.",
        p2: "Quando você entra ou inicia o jogo, o launcher e o backend podem coletar, gerar, comparar, transmitir e armazenar dados do dispositivo e de integridade. Isso pode incluir impressões digitais do dispositivo, identificadores relacionados ao hardware, sinais do firmware e do sistema operacional, sinais de driver/rede/periféricos/estado de segurança, indicadores de adulteração e virtualização, capturas de verificação, hashes, resumos, contexto da conta/sessão e informações da versão do launcher.",
        p3: "Por motivos de segurança, o Sovereign não publica a lista exata do que é coletado, a lógica de comparação, os pesos dos campos, as fórmulas, os limites ou os critérios internos de banimento. Publicar esses detalhes ajudaria as pessoas a burlar as proteções.",
        p4: "O Sovereign não tem a intenção de coletar seus documentos pessoais, histórico do navegador, senhas não relacionadas, teclas digitadas, capturas de tela não relacionadas ou gravações de voz/áudio não relacionadas."
      },
      data: {
        title: "7. Dados que usamos",
        p1: "Dependendo de como você usa o Sovereign, podemos tratar dados da conta, dados de cadastro do Discord, dados de jogo/do serviço, denúncias, recompensas virtuais, atividade na loja, contexto de contribuições, registros de suporte/moderação, logs de conexão, diagnósticos, dados técnicos e registros de integridade do dispositivo.",
        p2: "Usamos esses dados para oferecer o serviço, autenticar usuários, executar o matchmaking, processar recompensas e benefícios, evitar abusos, investigar denúncias, moderar a comunidade, proteger o launcher/backend, fazer cumprir estes Termos e nos comunicar com os usuários."
      },
      reports: {
        title: "8. Denúncias e moderação",
        p1: "As denúncias podem incluir quem denunciou, o jogador denunciado, o motivo, os detalhes, data e hora, o ID da denúncia e identificadores de contas relacionadas. As denúncias podem ser espelhadas em sistemas da equipe ou em canais do Discord para análise.",
        p2: "Se uma denúncia for marcada como anônima, isso pode limitar o que outros jogadores veem, mas não garante anonimato perante a equipe, os administradores, os sistemas de segurança ou os logs do Sovereign."
      },
      virtualItems: {
        title: "9. Itens virtuais, saldos, recompensas e benefícios",
        p1: "Saldos virtuais, itens, cosméticos, drops, recompensas, cupons, níveis de acesso e benefícios do Sovereign existem apenas dentro do Sovereign, salvo indicação explícita em contrário.",
        p2: "Eles não são V-Bucks oficiais da Epic, não são compras oficiais do Fortnite, não são moeda legal, não têm valor em dinheiro e não podem ser trocados por dinheiro ou produtos oficiais da Epic.",
        p3: "Podemos alterar, rebalancear, revogar, expirar, redefinir ou remover itens virtuais, saldos, benefícios, recompensas, cupons ou níveis de acesso por motivos técnicos, de moderação, legais, de segurança ou operacionais."
      },
      payments: {
        title: "10. Contribuições e pagamentos",
        p1: "O Sovereign pode usar serviços de terceiros, como o SellAuth ou outros processadores, para pacotes de apoio, contribuições, cupons ou benefícios de acesso. Esses terceiros podem ter seus próprios termos, políticas de privacidade, taxas, regras de reembolso, verificações antifraude e procedimentos de suporte.",
        p2: "Salvo quando exigido por lei ou pela política do processador de pagamento, as contribuições e os pagamentos de pacotes de apoio são definitivos. Os benefícios de acesso podem ser negados ou revogados em caso de estorno, fraude, abuso, trapaça, burla de banimento, violação dos Termos ou risco de segurança."
      },
      retention: {
        title: "11. Retenção e segurança",
        p1: "Mantemos os dados pelo tempo razoavelmente necessário para operar o Sovereign, fornecer contas e recompensas, prestar suporte, manter registros, cumprir a lei e proteger o serviço.",
        p2: "Registros de segurança, banimentos, fraudes, integridade do dispositivo, denúncias e prevenção de abusos podem ser mantidos por mais tempo que os dados comuns da conta quando necessário para evitar abusos repetidos ou proteger a comunidade."
      },
      liability: {
        title: "12. Disponibilidade e responsabilidade",
        p1: "O Sovereign é oferecido no estado em que se encontra e conforme disponível. Podemos atualizar, corrigir, interromper, limitar, migrar, redefinir, descontinuar ou encerrar qualquer parte do serviço a qualquer momento.",
        p2: "Na máxima extensão permitida por lei, o Sovereign e seus operadores, equipe, colaboradores e prestadores de serviço não se responsabilizam por danos indiretos, perda de dados, perda de acesso, perda de itens virtuais, interrupções do serviço, restrições de conta, problemas no dispositivo ou ações de terceiros relacionadas ao seu uso do Sovereign."
      },
      changes: {
        title: "13. Alterações e contato",
        p1: "Podemos atualizar estes Termos periodicamente. Continuar usando o Sovereign após a atualização dos Termos significa que você aceita os Termos atualizados.",
        p2: "Para suporte, dúvidas sobre conta ou moderação, ou solicitações de dados, use o canal oficial do Discord/suporte do Sovereign divulgado pela equipe do Sovereign."
      }
    },
    hint: {
      preview: "Role pelos Termos para revisá-los.",
      atEnd: "Você chegou ao final. Já pode aceitar e continuar.",
      scroll: "Role até o final para liberar o botão Aceitar."
    },
    close: "Fechar",
    logOut: "Sair",
    accept: "Aceitar e continuar"
  },
  o = {
    failedGeneric: "Falha na verificação. Reinicie o Sovereign e tente novamente.",
    insufficientData: "O Sovereign não conseguiu coletar identificadores de hardware estáveis suficientes deste PC. Reinicie o Windows, abra o launcher normalmente e tente novamente.",
    insufficientDataFound: "O Sovereign não conseguiu coletar identificadores de hardware estáveis suficientes deste PC ({{found}}/2 encontrados). Reinicie o Windows, abra o launcher normalmente e tente novamente.",
    vmDetected: "Máquinas virtuais não são suportadas pelo Sovereign.",
    unreachable: "Não foi possível acessar o servidor de verificação. Verifique sua conexão, VPN/firewall e tente novamente.",
    rejected: "O servidor de verificação rejeitou esta sessão. Reinicie o Sovereign e tente novamente.",
    rejectedReason: "O servidor de verificação rejeitou esta sessão ({{reason}}). Reinicie o Sovereign e tente novamente.",
    unexpectedStatus: "O servidor de verificação retornou uma resposta não suportada. Atualize o Sovereign e tente novamente.",
    preparationFailed: "Falha na preparação do launcher. Tente novamente.",
    failedDetail: "Falha na verificação: {{detail}}",
    errorDetail: "Erro: {{detail}}",
    failedTitle: "Falha na <highlight>verificação</highlight>",
    retry: "Tentar novamente",
    logOut: "Sair"
  },
  a = {
    title: "Preparando o <highlight>launcher...</highlight>",
    descriptionProgress: "O Sovereign está deixando tudo pronto. Isso pode levar alguns segundos.",
    description: "Aguarde enquanto o Sovereign prepara sua sessão.",
    phase: {
      preparingLauncher: "Preparando o launcher",
      checkingReadiness: "Verificando se está tudo pronto para iniciar",
      finalizingSession: "Finalizando a sessão",
      startingLauncher: "Iniciando o launcher"
    }
  },
  i = {
    title: "Requisitos de <highlight>segurança.</highlight>",
    description: "Ative estas configurações de segurança do firmware antes de iniciar o Sovereign.",
    pill: {
      ready: "Pronto",
      notSupported: "Não suportado",
      required: "Obrigatório"
    },
    tpm: {
      label: "TPM 2.0",
      detected: "Versão {{version}}.0 detectada",
      unsupported: "Seu hardware não tem um chip TPM compatível, então este requisito foi dispensado.",
      missing: "Não detectado ou desativado na BIOS/UEFI"
    },
    secureBoot: {
      label: "Secure Boot",
      enabled: "Ativado",
      unsupported: "Seu sistema não suporta Secure Boot, então este requisito foi dispensado.",
      disabled: "Desativado. Ative o Secure Boot nas configurações de firmware da BIOS/UEFI."
    },
    guideLink: "Abrir guias de configuração",
    retry: "Tentar novamente",
    logOut: "Sair"
  },
  s = {
    multiAccountTitle: "Várias <highlight>contas detectadas</highlight>",
    title: "Você foi <highlight>banido.</highlight>",
    multiAccountDescription: "Entre na sua conta original. Não compartilhe nem use contas diferentes. Para obter ajuda, fale com a equipe.",
    defaultReason: "Seu dispositivo foi banido do Sovereign.",
    logOut: "Sair"
  },
  r = {
    title: "Você está <highlight>offline.</highlight>",
    description: "O Sovereign não conseguiu se conectar à internet. Verifique sua conexão e tente novamente."
  },
  n = {
    title: "O Sovereign está <br/> atualmente em <highlight>testes</highlight>",
    becomeTester: "Se você tem interesse em <br/> ser testador, clique aqui para saber mais",
    loggedInAs: "conectado como {{username}}",
    logOut: "Sair"
  },
  t = {
    title: "O launcher <br/> está <highlight>atualizando</highlight>",
    description: "Não feche o launcher <br/> e tenha paciência, isso pode demorar um pouco."
  },
  d = {
    title: "Um amigo <br/> <highlight>convidou você?</highlight>",
    description: "Digite o código dele. Depois de 90 minutos de jogo, <br/> vocês dois ganham 2.500 V-Bucks.",
    placeholder: "Código de indicação",
    skip: "Pular",
    submit: "Continuar",
    linked: {
      title: "Você e <highlight>{{name}}</highlight> <br/> estão conectados",
      description: "Jogue 90 minutos e vocês dois ganham 2.500 V-Bucks. <br/> Acompanhe seu progresso nas configurações.",
      submit: "Vamos lá"
    }
  },
  c = {
    title: "Falta pouco para embarcar <br/> no Ônibus de Batalha, <highlight>{{username}}</highlight>",
    description: "Antes de continuar, vamos garantir que sua conta esteja <br/> segura. Comece criando uma senha forte.",
    newPasswordPlaceholder: "Nova senha",
    confirmPasswordPlaceholder: "Confirmar senha",
    submit: "Definir senha",
    failed: "Falha ao atualizar a senha."
  },
  u = {
    waitingTitle: "Aguardando as <br/> <highlight>informações</highlight> de retorno",
    waitingDescription: "Conclua as etapas <br/> no site que abriu no seu navegador.",
    cancel: "Cancelar"
  },
  l = {
    slogan: "<gradient>Monte seu esquadrão e </gradient><highlight>reacenda</highlight><gradient> <br/> a chama do Fortnite</gradient>",
    description: "Comece no Sovereign e desembrulhe <br/> as memórias que o futuro reserva",
    discordButton: "Entrar com o Discord",
    separator: "ou continue com",
    placeholder: {
      email: "E-mail",
      password: "Senha",
      incorrectPassword: "Senha incorreta",
      incorrectEmailOrPassword: "E-mail ou senha incorretos",
      cleared: "..."
    },
    signIn: "Entrar",
    signingIn: "Entrando...",
    signUp: "Não tem uma conta? Cadastre-se",
    termsLink: "Termos de Serviço"
  },
  p = {
    unableToConnect: "Não foi possível conectar ao servidor. Tente novamente mais tarde.",
    generic: "Ocorreu um erro"
  },
  m = {
    terms: e,
    verification: o,
    preparing: a,
    requirements: i,
    banned: s,
    offline: r,
    testing: n,
    updating: t,
    referral: d,
    newPassword: c,
    discord: u,
    form: l,
    error: p
  };
export {
  s as banned, m as
  default, u as discord, p as error, l as form, c as newPassword, r as offline, a as preparing, d as referral, i as requirements, e as terms, n as testing, t as updating, o as verification
};
