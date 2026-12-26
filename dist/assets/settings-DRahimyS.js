const e = {
    username: {
      title: "사용자 이름",
      description: "다른 플레이어에게 표시되는 이름을 변경합니다",
      change: "사용자 이름 변경",
      changing: "사용자 이름 변경 중...",
      wait: {
        days_other: "{{count}}일 남음",
        hours_other: "{{count}}시간 남음",
        minutes_other: "{{count}}분 남음",
        seconds_other: "{{count}}초 남음"
      },
      modal: {
        heading: "안녕하세요 <highlight>{{username}}님,</highlight><br/>새롭게 바꿔 볼까요?",
        placeholder: "새 사용자 이름",
        ruleLength: "사용자 이름은 3~17자여야 합니다",
        rulePersonalInfo: "주소나 전화번호 같은 개인 정보는 절대 포함하지 마세요",
        nextChangeOn: "{{date, datetime}}에 사용자 이름을 다시 변경할 수 있습니다.",
        agreeUntil: "{{date, datetime}}까지 사용자 이름을 다시 변경할 수 없다는 것을 이해합니다."
      },
      errors: {
        notAllowed: "사용할 수 없는 사용자 이름입니다. 3~17자의 영문, 숫자, 공백, - 또는 _를 사용하세요.",
        changeFailed: "사용자 이름을 변경하지 못했습니다. 이미 사용 중일 수 있습니다."
      }
    },
    password: {
      title: "비밀번호",
      description: "로그인에 사용하는 비밀번호를 변경합니다",
      lastReset: "비밀번호 마지막 변경일: {{date, datetime}}",
      neverChanged: "아직 비밀번호를 변경하지 않았습니다.",
      currentPlaceholder: "현재 비밀번호",
      newPlaceholder: "새 비밀번호",
      confirmPlaceholder: "새 비밀번호 확인",
      hint: "새 비밀번호는 8자 이상이어야 합니다",
      change: "비밀번호 변경",
      changing: "비밀번호 변경 중...",
      errors: {
        mismatch: "비밀번호가 일치하지 않습니다",
        sameAsCurrent: "현재 비밀번호와 같을 수 없습니다",
        changeFailed: "비밀번호를 업데이트하지 못했습니다. 다시 시도하세요."
      }
    },
    linked: {
      title: "연결된 계정",
      description: "계정에 연결된 이메일과 계정 ID를 확인합니다",
      show: "표시",
      hide: "숨기기",
      readOnly: "읽기 전용",
      email: {
        label: "Discord 및 Sovereign 이메일",
        show: "Discord 및 Sovereign 이메일 표시",
        hide: "Discord 및 Sovereign 이메일 숨기기"
      },
      accountId: {
        label: "Sovereign 계정 ID",
        show: "Sovereign 계정 ID 표시",
        hide: "Sovereign 계정 ID 숨기기"
      }
    },
    roles: {
      member: "멤버"
    },
    logout: {
      title: "로그아웃",
      description: "이 기기에서 Sovereign 로그아웃",
      button: "로그아웃"
    },
    toast: {
      usernameUpdated: {
        title: "사용자 이름 변경됨",
        message: "이제 {{username}}입니다."
      },
      passwordChanged: {
        title: "비밀번호 변경됨",
        message: "다음 로그인부터 새 비밀번호를 사용하세요."
      }
    }
  },
  t = {
    fontStyle: {
      title: "글꼴 스타일",
      description: "런처 전체에서 영문 대소문자 표시 방식을 선택합니다",
      uppercase: "대문자",
      normal: "기본",
      lowercase: "소문자"
    },
    holidayLights: {
      title: "홀리데이 조명",
      description: "런처에 축제 조명을 표시합니다"
    },
    scrollbars: {
      title: "스크롤바",
      description: "마우스 휠 없이도 끌어서 스크롤할 수 있도록 스크롤바를 표시합니다"
    },
    holdToPurchase: {
      title: "길게 눌러 구매",
      description: "버튼을 길게 눌러 아이템을 구매합니다. 끄면 구매를 클릭한 다음 확인을 클릭합니다"
    },
    temperature: {
      title: "온도 단위",
      description: "날씨 위젯의 온도 표시 방식을 선택합니다",
      celsius: "섭씨",
      fahrenheit: "화씨"
    },
    theme: {
      title: "테마",
      description: "런처의 색상 테마를 선택합니다",
      label: "{{name}} 테마",
      names: {
        classic: "클래식",
        hotChocolate: "핫초코",
        winterMorning: "겨울 아침",
        evergreen: "에버그린",
        summerNight: "여름밤",
        pumpkinSpice: "펌킨 스파이스"
      }
    },
    silverLocked: "Silver 멤버가 되면 사용할 수 있습니다"
  },
  i = {
    imageAlt: "Fortnite 아이콘"
  },
  o = {
    title: "코드 사용",
    description: "코드를 입력해 계정에서 사용합니다",
    redeem: "사용",
    redeeming: "사용 중...",
    giftButton: "이 아이템을 친구에게 선물",
    errors: {
      invalidCode: "사용할 수 있는 올바른 코드를 입력하세요"
    },
    unclaimed: {
      title: "받지 않은 선물",
      description: "아이템을 선택해 사용하거나 선물로 보냅니다",
      loading: "선물 불러오는 중",
      empty: "받지 않은 아이템이 없습니다",
      giftedOn: "{{date}}에 선물됨"
    },
    claimed: {
      title: "최근 받은 항목",
      description: "최근에 사용한 아이템을 확인합니다",
      loading: "선물 불러오는 중",
      empty: "최근에 받은 아이템이 없습니다",
      claimedOn: "{{date}}에 받음"
    }
  },
  n = {
    back: "코드 사용",
    title: "아이템 선물하기",
    friend: {
      title: "친구 선택",
      description: "이 선물을 보낼 친구를 선택합니다",
      searchPlaceholder: "친구 검색",
      friendsSince: "{{date, datetime}}부터 친구",
      empty: "친구를 찾을 수 없습니다"
    },
    letter: {
      title: "메시지 작성",
      description_other: "최대 {{count}}자의 메시지를 추가할 수 있습니다",
      giftingTo: "받는 사람: {{username}}",
      selectFriend: "받는 사람: 친구를 선택하세요",
      messagePlaceholder: "여기에 메시지를 입력하세요",
      giftedOn: "{{date, datetime}}에 선물함",
      signaturePlaceholder: "서명"
    },
    deliver: "선물 보내기",
    delivering: "보내는 중...",
    errors: {
      invalidCode: "사용할 수 있는 올바른 코드를 입력하세요",
      notConfirmed: "선물을 확인하지 못했습니다. 다시 시도하기 전에 코드 사용 기록을 확인하세요."
    },
    toast: {
      sent: {
        title: "선물 보냄",
        message: "{{item}}을(를) {{username}}님에게 보내는 중입니다."
      }
    }
  },
  r = {
    subtitle: {
      offer: "3일 무료 체험",
      active: "체험 중",
      coupon: "독점 혜택"
    },
    claim: "무료 체험 시작",
    claiming: "처리 중…",
    expiring: "만료 중…",
    used: "체험 사용함",
    endedTitle: "Gold 체험 종료",
    infoLabel: "이 혜택 자세히 보기",
    info: {
      coupon: "무료 체험을 이용해 주셔서 감사합니다! 감사의 뜻으로 Sovereign Gold 20% 할인 독점 코드를 드립니다.",
      trial: "체험에는 V-Bucks와 사용자 이름 변경이 포함되지 않습니다"
    },
    countdown: {
      days: "{{days}}일 {{hours}}시간 남음",
      hours: "{{hours}}시간 {{minutes}}분 남음",
      minutes: "{{minutes}}분 남음",
      seconds: "{{seconds}}초 남음"
    },
    coupon: {
      copy: "쿠폰 코드 복사",
      copied: "쿠폰 코드 복사됨",
      clickToCopy: "클릭하여 복사",
      expires: "만료: {{countdown}}"
    }
  },
  d = {
    code: {
      title: "내 추천 코드",
      description: "친구가 코드를 입력하고 {{minutes}}분 플레이하면 둘 다 {{vbucks}} V-Bucks를 받습니다.",
      copy: "초대 복사",
      copied: "복사됨",
      invite: "나랑 같이 Sovereign 하자! 계정을 만들 때 내 코드 {{code}}를 입력하고 {{minutes}}분 플레이하면 둘 다 {{vbucks}} V-Bucks를 받아."
    },
    none: "아직 추천한 친구가 없습니다",
    friends_other: "친구 {{count}}명 추천",
    next_other: "{{count}}명 더 추천하면 {{reward}} 잠금 해제.",
    allDone: "모든 보상을 잠금 해제했습니다.",
    reward: {
      gold7d: "7일 Gold",
      silver: "평생 Silver",
      gold: "평생 Gold"
    },
    length: {
      gold7d: "7일",
      silver: "평생",
      gold: "평생"
    },
    unlocked: "잠금 해제됨",
    progress: "친구 {{done}} / {{goal}}명",
    minutes: "{{minutes}} / {{goal}}분",
    completed: "완료",
    notCounted: "집계 안 됨",
    referredBy: {
      title: "{{name}}님이 추천했습니다",
      description: "{{goal}}분 중 {{minutes}}분 플레이했습니다. 완료하면 둘 다 {{vbucks}} V-Bucks를 받습니다."
    },
    loadFailed: "추천 정보를 불러오지 못했습니다."
  },
  s = {
    title: "언어",
    description: "런처에 표시할 언어를 선택합니다"
  },
  l = {
    title: "지원",
    description: "티켓을 열고 여기서 팀과 대화하세요. 답변이 오면 알림을 받습니다.",
    newTicket: "새 티켓",
    back: "뒤로",
    kind: {
      title: "어떤 문제인가요?",
      gameplay: "게임 플레이",
      graphics: "그래픽",
      crash: "튕김 또는 멈춤",
      lag: "렉 또는 연결",
      launcher: "런처",
      account: "계정",
      player: "플레이어 신고",
      other: "기타"
    },
    player: {
      title: "어떤 플레이어인가요?",
      placeholder: "플레이어 이름"
    },
    what: {
      title: "무슨 일이 있었나요?",
      description: "무엇을 하고 있었는지, 무엇이 보였는지, 매 매치마다 일어나는지 적어 주세요.",
      placeholder: "예: 언덕의 지면이 늘어나고 흐릿하게 보여요. 주로 Hollows 근처. 오늘부터 매 매치마다 일어나요."
    },
    shot: {
      title: "사진 또는 동영상",
      optional: "(선택)",
      description: "가장 최근 Fortnite 스크린샷이 추가되어 있습니다. 맞지 않으면 제거하세요.",
      add: "추가",
      remove: "삭제"
    },
    video: {
      hint: "MP4, MOV, WebM, MKV, 최대 90MB"
    },
    ask: {
      title: "팀에서 요청한 항목",
      logs: "로그",
      logsHint: "자동으로 모아 드려요. 보내기만 누르세요",
      screenshot: "사진",
      screenshotHint: "문제가 보이는 스크린샷이나 사진",
      video: "동영상",
      choose: "선택",
      sent: "보냄"
    },
    files: {
      title: "보내는 내용",
      description: "로그인 코드와 Windows 사용자 이름은 PC를 떠나기 전에 로그에서 지워집니다.",
      notFound: "이 PC에서 찾을 수 없음",
      view: "보기",
      specs: {
        name: "PC 사양",
        description: "그래픽 카드, 드라이버, CPU, RAM, Windows"
      },
      game_logs: {
        name: "게임 로그",
        description: "최근 3매치"
      },
      launcher_log: {
        name: "런처 로그",
        description: "로그인, 다운로드, 게임 실행"
      },
      errors: {
        name: "오류",
        description: "마지막 게임, 마지막 충돌, 런처에서 나온 오류"
      },
      settings: {
        name: "게임 설정",
        description: "품질, 해상도, 프레임 제한"
      },
      versions: {
        name: "게임 버전",
        description: "가지고 있는 Sovereign 파일"
      }
    },
    footer: "티켓은 Sovereign 팀만 볼 수 있습니다.",
    create: "티켓 열기",
    send: "보내기",
    sending: "보내는 중...",
    status: {
      open: "팀 답변 대기 중",
      answered: "답변됨",
      closed: "닫힘"
    },
    ticket: {
      team: "Sovereign 지원",
      you: "나",
      about: "대상: {{name}}",
      uploading: "보내는 중... 런처를 닫지 마세요.",
      uploadFailed: "파일이 도착하지 않았습니다.",
      retry: "다시 시도",
      close: "티켓 닫기",
      closedByTeam: "팀이 이 티켓을 닫았습니다",
      closedByYou: "내가 이 티켓을 닫았습니다",
      reopened: "티켓이 다시 열렸습니다",
      placeholder: "답변 쓰기",
      closedHint: "닫힌 티켓입니다. 여기에 쓰면 다시 열립니다.",
      ended: "닫힌 티켓입니다. 도움이 더 필요하면 새 티켓을 여세요.",
      addLogs: "로그 추가",
      addMedia: "사진 또는 동영상 추가"
    },
    errors: {
      invalid_token: "다시 로그인해 주세요.",
      rate_limited: "짧은 시간에 너무 많이 보냈습니다. 나중에 다시 시도하세요.",
      support_unavailable: "지금은 지원이 꺼져 있습니다. 나중에 다시 시도하세요.",
      too_many_open: "이미 열린 티켓이 3개 있습니다. 하나를 닫거나 거기에 써 주세요.",
      ticket_closed: "닫힌 티켓입니다. 새 티켓을 여세요.",
      ticket_full: "이 티켓은 가득 찼습니다. 새 티켓을 여세요.",
      ticket_not_found: "더 이상 없는 티켓입니다.",
      files_limited: "파일을 너무 많이 보냈습니다. 메시지는 도착했지만 파일은 도착하지 않았습니다. 1시간 후 다시 시도하세요.",
      network: "연결되지 않았습니다. 인터넷을 확인하고 다시 시도하세요.",
      generic: "문제가 생겼어요. 다시 시도하세요.",
      bad_image: "그 이미지를 열 수 없어요. PNG나 JPG를 고르세요.",
      bad_video: "사용할 수 없는 동영상이에요. 90MB 이하의 MP4, MOV, WebM, MKV를 선택하세요.",
      videos_limited: "오늘 보낼 수 있는 동영상을 모두 보냈어요. 내일 다시 시도하거나 사진을 보내세요."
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
