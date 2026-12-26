const e = {
    username: {
      title: "用户名",
      description: "更改其他玩家看到的显示名称",
      change: "更改用户名",
      changing: "正在更改用户名...",
      wait: {
        days_other: "请等待 {{count}} 天",
        hours_other: "请等待 {{count}} 小时",
        minutes_other: "请等待 {{count}} 分钟",
        seconds_other: "请等待 {{count}} 秒"
      },
      modal: {
        heading: "嘿，<highlight>{{username}}，</highlight>准备好<br/>换个新名字了吗？",
        placeholder: "新用户名",
        ruleLength: "用户名长度须为 3 到 17 个字符",
        rulePersonalInfo: "切勿包含个人信息，例如你的地址或电话号码",
        nextChangeOn: "你可以在 {{date, datetime}} 再次更改用户名。",
        agreeUntil: "我了解在 {{date, datetime}} 之前无法再次更改用户名。"
      },
      errors: {
        notAllowed: "该用户名不可用。请使用 3–17 个字母、数字、空格、- 或 _。",
        changeFailed: "无法更改用户名，该名称可能已被占用。"
      }
    },
    password: {
      title: "密码",
      description: "更改你用于登录的密码",
      lastReset: "密码上次重置于 {{date, datetime}}",
      neverChanged: "你尚未更改过密码。",
      currentPlaceholder: "当前密码",
      newPlaceholder: "新密码",
      confirmPlaceholder: "确认新密码",
      hint: "新密码至少需要 8 个字符",
      change: "更改密码",
      changing: "正在更改密码...",
      errors: {
        mismatch: "两次输入的密码不一致",
        sameAsCurrent: "不能与当前密码相同",
        changeFailed: "无法更新密码。请重试。"
      }
    },
    linked: {
      title: "已关联账户",
      description: "查看与你的账户关联的电子邮箱和账户 ID",
      show: "显示",
      hide: "隐藏",
      readOnly: "只读",
      email: {
        label: "Discord 和 Sovereign 邮箱",
        show: "显示 Discord 和 Sovereign 电子邮箱",
        hide: "隐藏 Discord 和 Sovereign 电子邮箱"
      },
      accountId: {
        label: "Sovereign 账户 ID",
        show: "显示 Sovereign 账户 ID",
        hide: "隐藏 Sovereign 账户 ID"
      }
    },
    roles: {
      member: "成员"
    },
    logout: {
      title: "退出登录",
      description: "在此设备上退出 Sovereign",
      button: "退出登录"
    },
    toast: {
      usernameUpdated: {
        title: "用户名已更新",
        message: "你现在的名字是 {{username}}。"
      },
      passwordChanged: {
        title: "密码已更改",
        message: "下次登录时请使用新密码。"
      }
    }
  },
  t = {
    fontStyle: {
      title: "字体样式",
      description: "选择启动器中文本的大小写方式",
      uppercase: "大写文本",
      normal: "常规文本",
      lowercase: "小写文本"
    },
    holidayLights: {
      title: "节日彩灯",
      description: "在启动器中显示节日彩灯"
    },
    scrollbars: {
      title: "滚动条",
      description: "显示滚动条，无需鼠标滚轮也能拖动滚动"
    },
    holdToPurchase: {
      title: "长按购买",
      description: "长按按钮购买物品。关闭后，先点击“购买”，再点击“确认”"
    },
    temperature: {
      title: "温度单位",
      description: "选择天气小组件中温度的显示方式",
      celsius: "摄氏度",
      fahrenheit: "华氏度"
    },
    theme: {
      title: "主题",
      description: "选择启动器的配色主题",
      label: "{{name}}主题",
      names: {
        classic: "经典",
        hotChocolate: "热可可",
        winterMorning: "冬日清晨",
        evergreen: "常青",
        summerNight: "夏夜",
        pumpkinSpice: "南瓜香料"
      }
    },
    silverLocked: "成为 Silver 会员即可解锁"
  },
  i = {
    imageAlt: "Fortnite 图标"
  },
  o = {
    title: "兑换代码",
    description: "输入代码以在你的账户中兑换",
    redeem: "兑换",
    redeeming: "正在兑换...",
    giftButton: "将此道具赠送给好友",
    errors: {
      invalidCode: "请输入可兑换的有效代码"
    },
    unclaimed: {
      title: "未领取的礼物",
      description: "选择一个物品进行兑换或作为礼物赠送",
      loading: "正在加载礼物",
      empty: "你没有未领取的物品",
      giftedOn: "赠送于 {{date}}"
    },
    claimed: {
      title: "最近领取",
      description: "查看你最近兑换的物品",
      loading: "正在加载礼物",
      empty: "你最近没有领取过物品",
      claimedOn: "领取于 {{date}}"
    }
  },
  n = {
    back: "兑换",
    title: "赠送道具",
    friend: {
      title: "选择好友",
      description: "选择你要赠送此礼物的好友",
      searchPlaceholder: "搜索好友",
      friendsSince: "成为好友于 {{date, datetime}}",
      empty: "未找到好友"
    },
    letter: {
      title: "写一段留言",
      description_other: "附上一段不超过 {{count}} 个字符的留言",
      giftingTo: "赠送给：{{username}}",
      selectFriend: "赠送给：请选择好友",
      messagePlaceholder: "在此输入你的留言",
      giftedOn: "赠送于 {{date, datetime}}",
      signaturePlaceholder: "你的署名"
    },
    deliver: "送出礼物",
    delivering: "正在送出...",
    errors: {
      invalidCode: "请输入可兑换的有效代码",
      notConfirmed: "无法确认礼物。请先查看你的兑换记录再重试。"
    },
    toast: {
      sent: {
        title: "礼物已送出",
        message: "{{item}} 正在送往 {{username}}。"
      }
    }
  },
  r = {
    subtitle: {
      offer: "3 天免费试用",
      active: "试用中",
      coupon: "专属优惠"
    },
    claim: "领取免费试用",
    claiming: "正在领取…",
    expiring: "即将到期…",
    used: "已使用试用",
    endedTitle: "Gold 试用已结束",
    infoLabel: "了解此优惠",
    info: {
      coupon: "感谢你体验免费试用！为表谢意，这是一张 Sovereign Gold 八折专属优惠码。",
      trial: "试用不包含 V币和用户名更改"
    },
    countdown: {
      days: "剩余 {{days}}天 {{hours}}小时",
      hours: "剩余 {{hours}}小时 {{minutes}}分",
      minutes: "剩余 {{minutes}}分",
      seconds: "剩余 {{seconds}}秒"
    },
    coupon: {
      copy: "复制优惠码",
      copied: "优惠码已复制",
      clickToCopy: "点击复制",
      expires: "{{countdown}}后到期"
    }
  },
  d = {
    code: {
      title: "你的推荐码",
      description: "好友输入推荐码并游玩{{minutes}}分钟后，你们都将获得{{vbucks}} V-Bucks。",
      copy: "复制邀请",
      copied: "已复制",
      invite: "和我一起玩 Sovereign 吧！创建账号时输入我的推荐码 {{code}}，游玩{{minutes}}分钟，我们都能获得{{vbucks}} V-Bucks。"
    },
    none: "还没有推荐好友",
    friends_other: "已推荐{{count}}位好友",
    next_other: "再推荐{{count}}位好友即可解锁{{reward}}。",
    allDone: "你已解锁全部奖励。",
    reward: {
      gold7d: "7天 Gold",
      silver: "永久 Silver",
      gold: "永久 Gold"
    },
    length: {
      gold7d: "7天",
      silver: "永久",
      gold: "永久"
    },
    unlocked: "已解锁",
    progress: "{{done}} / {{goal}} 位好友",
    minutes: "{{minutes}} / {{goal}} 分钟",
    completed: "已完成",
    notCounted: "不计入",
    referredBy: {
      title: "{{name}} 推荐了你",
      description: "已游玩{{minutes}} / {{goal}}分钟。完成后你们都将获得{{vbucks}} V-Bucks。"
    },
    loadFailed: "无法加载你的推荐。"
  },
  s = {
    title: "语言",
    description: "选择启动器的显示语言"
  },
  l = {
    title: "支持",
    description: "创建工单，在这里和团队沟通。有回复时你会收到通知。",
    newTicket: "新工单",
    back: "返回",
    kind: {
      title: "是哪种问题？",
      gameplay: "游戏玩法",
      graphics: "画面",
      crash: "崩溃或卡死",
      lag: "延迟或连接",
      launcher: "启动器",
      account: "账号",
      player: "举报玩家",
      other: "其他"
    },
    player: {
      title: "哪位玩家？",
      placeholder: "玩家名称"
    },
    what: {
      title: "发生了什么？",
      description: "你当时在做什么、看到了什么，以及是否每局都会发生。",
      placeholder: "例如：山坡上的地面看起来被拉伸、模糊，主要在 Hollows 附近。今天开始，每局都会出现。"
    },
    shot: {
      title: "图片或视频",
      optional: "（可选）",
      description: "已为你添加最新的 Fortnite 截图。如果不对，请将其移除。",
      add: "添加",
      remove: "移除"
    },
    video: {
      hint: "MP4、MOV、WebM 或 MKV,最大 90 MB"
    },
    ask: {
      title: "团队需要你提供以下内容",
      logs: "日志",
      logsHint: "自动收集,点击发送即可",
      screenshot: "图片",
      screenshotHint: "问题的截图或照片",
      video: "视频",
      choose: "选择",
      sent: "已发送"
    },
    files: {
      title: "会发送哪些内容",
      description: "登录码和你的 Windows 用户名会在发送前从日志中删除。",
      notFound: "在此电脑上未找到",
      view: "查看",
      specs: {
        name: "电脑配置",
        description: "显卡、驱动、CPU、内存、Windows"
      },
      game_logs: {
        name: "游戏日志",
        description: "你最近的 3 局"
      },
      launcher_log: {
        name: "启动器日志",
        description: "登录、下载、启动游戏"
      },
      errors: {
        name: "错误",
        description: "来自上一局游戏、上一次崩溃和启动器"
      },
      settings: {
        name: "游戏设置",
        description: "画质、分辨率、帧率上限"
      },
      versions: {
        name: "游戏版本",
        description: "你拥有哪些 Sovereign 文件"
      }
    },
    footer: "只有 Sovereign 团队能看到工单。",
    create: "创建工单",
    send: "发送",
    sending: "发送中...",
    status: {
      open: "等待团队回复",
      answered: "已回复",
      closed: "已关闭"
    },
    ticket: {
      team: "Sovereign 支持",
      you: "你",
      about: "关于 {{name}}",
      uploading: "正在发送... 请不要关闭启动器。",
      uploadFailed: "文件没有送达。",
      retry: "重试",
      close: "关闭工单",
      closedByTeam: "团队关闭了此工单",
      closedByYou: "你关闭了此工单",
      reopened: "工单已重新打开",
      placeholder: "写回复",
      closedHint: "此工单已关闭。在这里留言即可重新打开。",
      ended: "此工单已关闭。如仍需帮助，请创建新工单。",
      addLogs: "添加日志",
      addMedia: "添加图片或视频"
    },
    errors: {
      invalid_token: "请重新登录。",
      rate_limited: "短时间内发送太多了，请稍后再试。",
      support_unavailable: "支持功能目前已关闭，请稍后再试。",
      too_many_open: "你已有 3 个未关闭的工单。请关闭一个，或在其中留言。",
      ticket_closed: "此工单已关闭，请创建新工单。",
      ticket_full: "此工单已满，请创建新工单。",
      ticket_not_found: "此工单已不存在。",
      files_limited: "你发送的文件太多了。消息已送达，但文件没有。请一小时后再试。",
      network: "没有连接。请检查网络后重试。",
      generic: "出了点问题。请重试。",
      bad_image: "无法打开该图片。请选择 PNG 或 JPG。",
      bad_video: "无法使用此视频。请选择不超过 90 MB 的 MP4、MOV、WebM 或 MKV。",
      videos_limited: "今天发送的视频已达上限。请明天再试,或发送图片。"
    }
  },
  a = {
    account: e,
    appearance: t,
    item: i,
    redeem: o,
    gift: n,
    freeTrial: r,
    referrals: d,
    language: s,
    support: l
  };
export {
  e as account, t as appearance, a as
  default, r as freeTrial, n as gift, i as item, s as language, o as redeem, d as referrals, l as support
};
