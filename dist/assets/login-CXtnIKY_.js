const e = {
    title: "Sovereign <highlight>条款</highlight>",
    lastUpdated: "最后更新于 {{date, datetime(year: numeric; month: long; day: numeric)}}",
    lead: "继续之前，请阅读本条款。使用 Sovereign 即表示你同意以下规则、免责声明、隐私声明及防滥用检查。",
    sections: {
      whatIs: {
        title: "1. Sovereign 是什么",
        p1: "Sovereign 是一个独立的社区启动器和在线服务，提供账户、匹配、游戏支持服务、虚拟奖励、商城/兑换功能、开箱、Discord 关联注册、举报、管理工具及相关社区功能。",
        p2: "Sovereign 仅供娱乐和社区使用。各项功能可能随时变更、出现故障、被重置、被移除或无法使用。"
      },
      epicDisclaimer: {
        title: "2. Epic Games 与 Fortnite 免责声明",
        p1: "Sovereign 并非由 Epic Games, Inc. 或其任何关联公司创建、赞助、批准、认可、维护、发行或运营。Sovereign 不是 Fortnite，也不是 Fortnite 官方服务。",
        p2: "Epic Games、Fortnite、Unreal Engine、V币及相关名称、标志、美术、游戏元素和素材归 Epic Games 或其许可方所有。对其的提及仅用于兼容性、识别、社区/粉丝语境或描述目的。",
        p3: "你有责任遵守适用于你的 Epic Games 官方账户、Fortnite 安装或 Epic 软件的任何条款。"
      },
      communityFunded: {
        title: "3. 社区资助运营",
        p1: "Sovereign 旨在以社区资助、非私人营利的方式运营。捐助、礼包、赞助、捐款或类似资金将用于服务器托管、带宽、安全、开发、管理、工具、奖励和维护。",
        p2: "除非 Sovereign 另行公布正式的法律注册信息，否则这并不意味着 Sovereign 是注册慈善机构、免税组织或依法成立的非营利实体。捐助可能无法抵税。"
      },
      accounts: {
        title: "4. 账户与 Discord 登录",
        p1: "使用本服务可能需要一个 Sovereign 账户和关联的 Discord 账户。注册时可能会使用你的 Discord 信息，例如 Discord 用户 ID、用户名、头像、电子邮箱、服务器成员身份、多重身份验证状态及资格检查。",
        p2: "你需要对自己的账户、密码、设备、关联的 Discord 账户以及通过你的账户发生的一切负责。请勿共享、出售、转让账户，或利用账户规避限制。"
      },
      rules: {
        title: "5. 服务规则",
        p1: "你同意不作弊、不使用外挂、不使用未经授权的工具、不篡改启动器、不伪造设备检查、不绕过安全系统、不规避封禁、不利用漏洞、不攻击服务器、不使接口过载、不骚扰用户、不诈骗、不冒充工作人员、不提交虚假举报，也不滥用 Sovereign 的系统。",
        p2: "违规行为可能导致警告、撤销特权、限制匹配、断开会话、暂停账户、封禁或其他管理措施。"
      },
      deviceIntegrity: {
        title: "6. HWID、设备完整性与防滥用检查",
        p1: "Sovereign 使用 HWID 和设备完整性检查来保护服务免受作弊、规避封禁、伪造、篡改、多账户滥用、欺诈和攻击的影响。",
        p2: "在你登录或启动游戏时，启动器和后端可能会收集、生成、比对、传输并存储设备及完整性数据。这可能包括设备指纹、硬件相关标识、固件和操作系统信号、驱动/网络/外设/安全状态信号、防篡改和虚拟化指标、验证快照、哈希值、摘要、账户/会话上下文以及启动器版本信息。",
        p3: "出于安全考虑，Sovereign 不会公开具体的收集清单、匹配逻辑、字段权重、算法、阈值或内部封禁触发条件。公开这些细节会帮助他人绕过防护。",
        p4: "Sovereign 无意收集你的私人文档、浏览记录、无关密码、键盘输入、无关截图或无关的语音/音频录音。"
      },
      data: {
        title: "7. 我们使用的数据",
        p1: "根据你使用 Sovereign 的方式，我们可能会处理账户数据、Discord 注册数据、游戏/服务数据、举报、虚拟奖励、商城活动、捐助相关信息、支持/管理记录、连接日志、诊断信息、技术数据和设备完整性记录。",
        p2: "我们使用这些数据来提供服务、验证用户身份、运行匹配、处理奖励和特权、防止滥用、调查举报、管理社区、保护启动器/后端、执行本条款以及与用户沟通。"
      },
      reports: {
        title: "8. 举报与管理",
        p1: "举报可能包含举报人、被举报玩家、原因、详情、时间戳、举报 ID 及相关账户标识。举报可能会同步到工作人员系统或 Discord 频道以供审核。",
        p2: "如果举报被标记为匿名，可能会限制其他玩家看到的内容，但并不保证对 Sovereign 工作人员、管理员、安全系统或日志匿名。"
      },
      virtualItems: {
        title: "9. 虚拟物品、余额、奖励与特权",
        p1: "除非另有明确说明，Sovereign 的虚拟余额、物品、外观、开箱、奖励、优惠券、访问等级和特权仅存在于 Sovereign 内。",
        p2: "它们不是 Epic 官方 V币，不是 Fortnite 官方购买，不是法定货币，没有现金价值，也不能兑换为金钱或 Epic 官方商品。",
        p3: "出于技术、管理、法律、安全或运营原因，我们可能会更改、重新平衡、撤销、使其过期、重置或移除虚拟物品、余额、特权、奖励、优惠券或访问等级。"
      },
      payments: {
        title: "10. 捐助与付款",
        p1: "Sovereign 可能会使用 SellAuth 或其他支付处理方等第三方服务来提供支持礼包、捐助、优惠券或访问特权。这些第三方可能有自己的条款、隐私政策、费用、退款规则、欺诈检查和支持流程。",
        p2: "除非法律或支付处理方政策另有要求，捐助和支持礼包的付款均不可退还。如出现退单、欺诈、滥用、作弊、规避封禁、违反本条款或存在安全风险，访问特权可能会被拒绝或撤销。"
      },
      retention: {
        title: "11. 保留与安全",
        p1: "我们会在运营 Sovereign、提供账户和奖励、处理支持请求、保存记录、遵守法律及保护服务所合理需要的期限内保留数据。",
        p2: "为防止重复滥用或保护社区，安全、封禁、欺诈、设备完整性、举报及防滥用记录的保留时间可能长于普通账户数据。"
      },
      liability: {
        title: "12. 可用性与责任",
        p1: "Sovereign 按“现状”和“现有”基础提供。我们可能随时更新、修补、中断、限制、迁移、重置、停止或关闭服务的任何部分。",
        p2: "在法律允许的最大范围内，Sovereign 及其运营者、工作人员、贡献者和服务提供方不对与你使用 Sovereign 相关的间接损失、数据丢失、访问权限丢失、虚拟物品丢失、服务中断、账户限制、设备问题或第三方行为承担责任。"
      },
      changes: {
        title: "13. 变更与联系方式",
        p1: "我们可能会不时更新本条款。条款更新后继续使用 Sovereign，即表示你接受更新后的条款。",
        p2: "如需支持，或有账户问题、管理问题或数据请求，请通过 Sovereign 团队公布的官方 Sovereign Discord/支持频道联系我们。"
      }
    },
    hint: {
      preview: "滚动浏览以查看条款。",
      atEnd: "你已到达底部，现在可以接受并继续。",
      scroll: "滚动到底部以解锁“接受”。"
    },
    close: "关闭",
    logOut: "退出登录",
    accept: "接受并继续"
  },
  i = {
    failedGeneric: "验证失败。请重启 Sovereign 后重试。",
    insufficientData: "Sovereign 无法从这台电脑收集到足够稳定的硬件标识。请重启 Windows，以正常方式运行启动器后重试。",
    insufficientDataFound: "Sovereign 无法从这台电脑收集到足够稳定的硬件标识（找到 {{found}}/2）。请重启 Windows，以正常方式运行启动器后重试。",
    vmDetected: "Sovereign 不支持虚拟机。",
    unreachable: "无法连接验证服务器。请检查你的网络连接及 VPN/防火墙后重试。",
    rejected: "验证服务器拒绝了此会话。请重启 Sovereign 后重试。",
    rejectedReason: "验证服务器拒绝了此会话（{{reason}}）。请重启 Sovereign 后重试。",
    unexpectedStatus: "验证服务器返回了不支持的响应。请更新 Sovereign 后重试。",
    preparationFailed: "启动器准备失败。请重试。",
    failedDetail: "验证失败：{{detail}}",
    errorDetail: "错误：{{detail}}",
    failedTitle: "验证<highlight>失败</highlight>",
    retry: "重试",
    logOut: "退出登录"
  },
  t = {
    title: "正在准备<highlight>启动器...</highlight>",
    descriptionProgress: "Sovereign 正在做好一切准备，可能需要几秒钟。",
    description: "请稍候，Sovereign 正在准备你的会话。",
    phase: {
      preparingLauncher: "正在准备启动器",
      checkingReadiness: "正在检查启动条件",
      finalizingSession: "正在完成会话准备",
      startingLauncher: "正在启动启动器"
    }
  },
  r = {
    title: "安全<highlight>要求</highlight>",
    description: "启动 Sovereign 前，请先启用以下固件安全设置。",
    pill: {
      ready: "就绪",
      notSupported: "不支持",
      required: "必需"
    },
    tpm: {
      label: "TPM 2.0",
      detected: "检测到版本 {{version}}.0",
      unsupported: "你的硬件没有兼容的 TPM 芯片，此要求已豁免。",
      missing: "未检测到，或已在 BIOS/UEFI 中禁用"
    },
    secureBoot: {
      label: "安全启动",
      enabled: "已启用",
      unsupported: "你的系统不支持安全启动，此要求已豁免。",
      disabled: "已禁用。请在 BIOS/UEFI 固件设置中启用安全启动。"
    },
    guideLink: "打开设置指南",
    retry: "重试",
    logOut: "退出登录"
  },
  n = {
    multiAccountTitle: "检测到<highlight>多个账户</highlight>",
    title: "你已被<highlight>封禁</highlight>",
    multiAccountDescription: "请登录你的原始账户。请勿共享或使用其他账户。如需帮助，请联系工作人员。",
    defaultReason: "你的设备已被 Sovereign 封禁。",
    logOut: "退出登录"
  },
  o = {
    title: "你已<highlight>离线</highlight>",
    description: "Sovereign 无法建立网络连接。请检查你的网络连接后重试。"
  },
  g = {
    title: "Sovereign <br/> 目前正在<highlight>测试中</highlight>",
    becomeTester: "如果你有兴趣<br/>成为测试员，请点击此处了解详情",
    loggedInAs: "当前登录账户：{{username}}",
    logOut: "退出登录"
  },
  l = {
    title: "启动器 <br/> 正在<highlight>更新</highlight>",
    description: "请勿关闭启动器，<br/>可能需要一点时间，请耐心等待。"
  },
  h = {
    title: "是好友<br/><highlight>邀请你来的吗？</highlight>",
    description: "输入好友的推荐码。你游玩满 90 分钟后，<br/>你们都将获得 2,500 V-Bucks。",
    placeholder: "推荐码",
    skip: "跳过",
    submit: "继续",
    linked: {
      title: "你和 <highlight>{{name}}</highlight><br/>已关联",
      description: "游玩满 90 分钟后，你们都将获得 2,500 V-Bucks。<br/>可在设置中查看进度。",
      submit: "开始吧"
    }
  },
  s = {
    title: "马上就要登上 <br/> 战斗巴士了，<highlight>{{username}}</highlight>",
    description: "继续之前，先确保你的账户 <br/> 安全。请先创建一个强密码。",
    newPasswordPlaceholder: "新密码",
    confirmPasswordPlaceholder: "确认密码",
    submit: "设置密码",
    failed: "密码更新失败。"
  },
  a = {
    waitingTitle: "正在等待 <br/> 回调<highlight>信息</highlight>",
    waitingDescription: "请在浏览器中打开的网站上 <br/> 完成相关步骤。",
    cancel: "取消"
  },
  c = {
    slogan: "<gradient>组队出发，</gradient><highlight>重燃</highlight><gradient> <br/> Fortnite 的激情</gradient>",
    description: "开始使用 Sovereign，<br/>拆开未来的回忆",
    discordButton: "使用 Discord 登录",
    separator: "或使用以下方式继续",
    placeholder: {
      email: "电子邮箱",
      password: "密码",
      incorrectPassword: "密码错误",
      incorrectEmailOrPassword: "电子邮箱或密码错误",
      cleared: "..."
    },
    signIn: "登录",
    signingIn: "正在登录...",
    signUp: "还没有账户？立即注册",
    termsLink: "服务条款"
  },
  d = {
    unableToConnect: "无法连接服务器。请稍后再试。",
    generic: "发生错误"
  },
  p = {
    terms: e,
    verification: i,
    preparing: t,
    requirements: r,
    banned: n,
    offline: o,
    testing: g,
    updating: l,
    referral: h,
    newPassword: s,
    discord: a,
    form: c,
    error: d
  };
export {
  n as banned, p as
  default, a as discord, d as error, c as form, s as newPassword, o as offline, t as preparing, h as referral, r as requirements, e as terms, g as testing, l as updating, i as verification
};
