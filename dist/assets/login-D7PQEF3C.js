const e = {
    title: "Sovereign <highlight>이용약관</highlight>",
    lastUpdated: "최종 업데이트: {{date, datetime(year: numeric; month: long; day: numeric)}}",
    lead: "계속하기 전에 본 약관을 읽어 주세요. Sovereign을 이용하면 아래의 규칙, 면책 조항, 개인정보 고지 및 부정 이용 방지 검사에 동의하는 것으로 간주됩니다.",
    sections: {
      whatIs: {
        title: "1. Sovereign 소개",
        p1: "Sovereign은 독립적인 커뮤니티 런처이자 온라인 서비스로, 계정, 매치메이킹, 게임플레이 지원 서비스, 가상 보상, 상점/코드 사용 기능, 드롭, Discord 연동 가입, 신고, 운영 도구 및 관련 커뮤니티 기능을 제공합니다.",
        p2: "Sovereign은 오락 및 커뮤니티 이용을 위해 제공됩니다. 기능은 언제든지 변경, 오작동, 초기화, 삭제되거나 이용할 수 없게 될 수 있습니다."
      },
      epicDisclaimer: {
        title: "2. Epic Games 및 Fortnite 관련 면책 조항",
        p1: "Sovereign은 Epic Games, Inc. 또는 그 계열사가 제작, 후원, 승인, 보증, 유지, 배포 또는 운영하지 않습니다. Sovereign은 Fortnite가 아니며 Fortnite 공식 서비스도 아닙니다.",
        p2: "Epic Games, Fortnite, Unreal Engine, V-Bucks 및 관련 명칭, 상표, 아트, 게임플레이 요소와 자료는 Epic Games 또는 그 라이선스 제공자의 소유입니다. 이에 대한 언급은 호환성, 식별, 커뮤니티/팬 맥락 또는 설명 목적으로만 사용됩니다.",
        p3: "공식 Epic Games 계정, Fortnite 설치 또는 Epic 소프트웨어에 적용되는 약관을 준수할 책임은 이용자 본인에게 있습니다."
      },
      communityFunded: {
        title: "3. 커뮤니티 후원 기반 운영",
        p1: "Sovereign은 커뮤니티 후원으로, 사적 이익을 목적으로 하지 않는 방식으로 운영되는 것을 지향합니다. 기부, 패키지, 스폰서십, 후원금 등의 자금은 호스팅, 대역폭, 보안, 개발, 운영, 도구, 보상 및 유지 관리에 다시 사용되는 것을 목적으로 합니다.",
        p2: "Sovereign이 공식적인 법적 등록 정보를 별도로 공개하지 않는 한, 이는 Sovereign이 등록된 자선 단체, 면세 단체 또는 법인격을 갖춘 비영리 단체라는 의미가 아닙니다. 후원금은 세금 공제 대상이 아닐 수 있습니다."
      },
      accounts: {
        title: "4. 계정 및 Discord 로그인",
        p1: "서비스를 이용하려면 Sovereign 계정과 연동된 Discord 계정이 필요할 수 있습니다. 가입 시 Discord 사용자 ID, 사용자 이름, 아바타, 이메일 주소, 서버 가입 여부, 2단계 인증 상태 및 자격 확인 등의 Discord 정보가 사용될 수 있습니다.",
        p2: "이용자는 본인의 계정, 비밀번호, 기기, 연동된 Discord 계정 및 계정을 통해 발생하는 모든 일에 대해 책임이 있습니다. 계정을 공유, 판매, 양도하거나 제재를 회피하기 위해 사용해서는 안 됩니다."
      },
      rules: {
        title: "5. 서비스 규칙",
        p1: "이용자는 부정행위, 핵 사용, 승인되지 않은 도구 사용, 런처 변조, 기기 검사 위장, 보안 시스템 우회, 밴 회피, 버그 악용, 서버 공격, 엔드포인트 과부하 유발, 다른 이용자 괴롭힘, 사기, 운영진 사칭, 허위 신고 또는 Sovereign 시스템 악용을 하지 않을 것에 동의합니다.",
        p2: "위반 시 경고, 혜택 회수, 매치메이킹 제한, 세션 연결 끊기, 이용 정지, 밴 또는 기타 운영 조치가 취해질 수 있습니다."
      },
      deviceIntegrity: {
        title: "6. HWID, 기기 무결성 및 부정 이용 방지 검사",
        p1: "Sovereign은 부정행위, 밴 회피, 위장, 변조, 다중 계정 악용, 사기 및 공격으로부터 서비스를 보호하기 위해 HWID 및 기기 무결성 검사를 사용합니다.",
        p2: "로그인하거나 실행할 때 런처와 백엔드는 기기 및 무결성 데이터를 수집, 생성, 비교, 전송 및 저장할 수 있습니다. 여기에는 기기 지문, 하드웨어 관련 식별자, 펌웨어 및 운영체제 신호, 드라이버/네트워크/주변기기/보안 상태 신호, 변조 방지 및 가상화 지표, 검증 스냅샷, 해시, 요약, 계정/세션 정보, 런처 버전 정보가 포함될 수 있습니다.",
        p3: "보안상의 이유로 Sovereign은 정확한 수집 목록, 대조 로직, 항목별 가중치, 산출 방식, 임계값 또는 내부 밴 조건을 공개하지 않습니다. 이러한 세부 사항을 공개하면 보호 장치를 우회하는 데 도움이 되기 때문입니다.",
        p4: "Sovereign은 이용자의 개인 문서, 브라우저 기록, 관련 없는 비밀번호, 키 입력, 관련 없는 스크린샷 또는 관련 없는 음성/오디오 녹음을 수집하지 않습니다."
      },
      data: {
        title: "7. 사용하는 데이터",
        p1: "Sovereign 이용 방식에 따라 계정 데이터, Discord 가입 데이터, 게임플레이/서비스 데이터, 신고, 가상 보상, 상점 활동, 후원 관련 정보, 지원/운영 기록, 접속 로그, 진단 정보, 기술 데이터 및 기기 무결성 기록을 처리할 수 있습니다.",
        p2: "이 데이터는 서비스 제공, 이용자 인증, 매치메이킹 운영, 보상 및 혜택 처리, 부정 이용 방지, 신고 조사, 커뮤니티 운영, 런처/백엔드 보안, 본 약관 집행 및 이용자와의 소통에 사용됩니다."
      },
      reports: {
        title: "8. 신고 및 운영",
        p1: "신고에는 신고자, 신고된 플레이어, 사유, 세부 내용, 시간, 신고 ID 및 관련 계정 식별자가 포함될 수 있습니다. 신고는 검토를 위해 운영진 시스템이나 Discord 채널로 전달될 수 있습니다.",
        p2: "익명으로 표시된 신고는 다른 플레이어에게 보이는 내용이 제한될 수 있지만, Sovereign 운영진, 관리자, 보안 시스템 또는 로그에 대한 익명성은 보장되지 않습니다."
      },
      virtualItems: {
        title: "9. 가상 아이템, 잔액, 보상 및 혜택",
        p1: "Sovereign의 가상 잔액, 아이템, 치장 아이템, 드롭, 보상, 쿠폰, 이용 등급 및 혜택은 별도로 명시되지 않는 한 Sovereign 내에서만 존재합니다.",
        p2: "이는 Epic의 공식 V-Bucks가 아니며, Fortnite 공식 구매가 아니고, 법정 통화가 아니며, 현금 가치가 없고, 금전이나 Epic 공식 상품으로 교환할 수 없습니다.",
        p3: "기술, 운영, 법률, 보안 또는 운영상의 이유로 가상 아이템, 잔액, 혜택, 보상, 쿠폰 또는 이용 등급을 변경, 재조정, 회수, 만료, 초기화 또는 삭제할 수 있습니다."
      },
      payments: {
        title: "10. 후원 및 결제",
        p1: "Sovereign은 서포트 패키지, 후원, 쿠폰 또는 이용 혜택을 위해 SellAuth 등의 제3자 서비스나 기타 결제 대행사를 이용할 수 있습니다. 이러한 제3자는 자체 약관, 개인정보 처리방침, 수수료, 환불 규정, 사기 검사 및 지원 절차를 가질 수 있습니다.",
        p2: "법률이나 결제 대행사 정책에서 요구하지 않는 한, 후원 및 서포트 패키지 결제는 환불되지 않습니다. 지불 거절(차지백), 사기, 악용, 부정행위, 밴 회피, 약관 위반 또는 보안 위험이 있는 경우 이용 혜택이 거부되거나 회수될 수 있습니다."
      },
      retention: {
        title: "11. 보관 및 보안",
        p1: "Sovereign 운영, 계정 및 보상 제공, 지원 처리, 기록 유지, 법령 준수 및 서비스 보호에 합리적으로 필요한 기간 동안 데이터를 보관합니다.",
        p2: "보안, 밴, 사기, 기기 무결성, 신고 및 부정 이용 방지 기록은 반복적인 악용을 막거나 커뮤니티를 보호하기 위해 필요한 경우 일반 계정 데이터보다 오래 보관될 수 있습니다."
      },
      liability: {
        title: "12. 서비스 제공 및 책임",
        p1: "Sovereign은 '있는 그대로' 및 '이용 가능한 상태로' 제공됩니다. 서비스의 일부 또는 전부를 언제든지 업데이트, 패치, 중단, 제한, 이전, 초기화, 종료 또는 폐쇄할 수 있습니다.",
        p2: "법률이 허용하는 최대 범위 내에서, Sovereign과 그 운영자, 운영진, 기여자 및 서비스 제공자는 Sovereign 이용과 관련된 간접 손해, 데이터 손실, 이용 권한 상실, 가상 아이템 손실, 서비스 중단, 계정 제한, 기기 문제 또는 제3자의 행위에 대해 책임지지 않습니다."
      },
      changes: {
        title: "13. 변경 및 문의",
        p1: "본 약관은 수시로 업데이트될 수 있습니다. 약관이 업데이트된 후에도 Sovereign을 계속 이용하면 업데이트된 약관에 동의하는 것으로 간주됩니다.",
        p2: "지원, 계정 문의, 운영 관련 문의 또는 데이터 요청은 Sovereign 팀이 공개한 공식 Sovereign Discord/지원 채널을 이용해 주세요."
      }
    },
    hint: {
      preview: "스크롤하여 약관을 확인하세요.",
      atEnd: "끝까지 확인했습니다. 동의하고 계속할 수 있습니다.",
      scroll: "끝까지 스크롤하면 동의 버튼이 활성화됩니다."
    },
    close: "닫기",
    logOut: "로그아웃",
    accept: "동의하고 계속"
  },
  i = {
    failedGeneric: "인증에 실패했습니다. Sovereign을 다시 시작한 후 다시 시도하세요.",
    insufficientData: "이 PC에서 안정적인 하드웨어 식별자를 충분히 수집하지 못했습니다. Windows를 다시 시작하고 런처를 일반 방식으로 실행한 후 다시 시도하세요.",
    insufficientDataFound: "이 PC에서 안정적인 하드웨어 식별자를 충분히 수집하지 못했습니다({{found}}/2개 확인). Windows를 다시 시작하고 런처를 일반 방식으로 실행한 후 다시 시도하세요.",
    vmDetected: "Sovereign은 가상 머신을 지원하지 않습니다.",
    unreachable: "인증 서버에 연결할 수 없습니다. 인터넷 연결과 VPN/방화벽을 확인한 후 다시 시도하세요.",
    rejected: "인증 서버가 이 세션을 거부했습니다. Sovereign을 다시 시작한 후 다시 시도하세요.",
    rejectedReason: "인증 서버가 이 세션을 거부했습니다({{reason}}). Sovereign을 다시 시작한 후 다시 시도하세요.",
    unexpectedStatus: "인증 서버가 지원되지 않는 응답을 반환했습니다. Sovereign을 업데이트한 후 다시 시도하세요.",
    preparationFailed: "런처 준비에 실패했습니다. 다시 시도하세요.",
    failedDetail: "인증 실패: {{detail}}",
    errorDetail: "오류: {{detail}}",
    failedTitle: "인증 <highlight>실패</highlight>",
    retry: "다시 시도",
    logOut: "로그아웃"
  },
  t = {
    title: "<highlight>런처 준비 중...</highlight>",
    descriptionProgress: "Sovereign이 모든 준비를 하고 있습니다. 몇 초 정도 걸릴 수 있습니다.",
    description: "Sovereign이 세션을 준비하는 동안 잠시 기다려 주세요.",
    phase: {
      preparingLauncher: "런처 준비 중",
      checkingReadiness: "실행 준비 상태 확인 중",
      finalizingSession: "세션 마무리 중",
      startingLauncher: "런처 시작 중"
    }
  },
  r = {
    title: "보안 <highlight>요구 사항</highlight>",
    description: "Sovereign을 실행하기 전에 다음 펌웨어 보안 설정을 활성화하세요.",
    pill: {
      ready: "준비됨",
      notSupported: "지원 안 됨",
      required: "필수"
    },
    tpm: {
      label: "TPM 2.0",
      detected: "버전 {{version}}.0 감지됨",
      unsupported: "하드웨어에 호환되는 TPM 칩이 없어 이 요구 사항이 면제됩니다.",
      missing: "감지되지 않았거나 BIOS/UEFI에서 비활성화됨"
    },
    secureBoot: {
      label: "보안 부팅",
      enabled: "활성화됨",
      unsupported: "시스템이 보안 부팅을 지원하지 않아 이 요구 사항이 면제됩니다.",
      disabled: "비활성화됨. BIOS/UEFI 펌웨어 설정에서 보안 부팅을 활성화하세요."
    },
    guideLink: "설정 가이드 열기",
    retry: "다시 시도",
    logOut: "로그아웃"
  },
  n = {
    multiAccountTitle: "<highlight>다중 계정 감지됨</highlight>",
    title: "<highlight>밴</highlight>된 계정입니다",
    multiAccountDescription: "원래 계정으로 로그인하세요. 계정을 공유하거나 다른 계정을 사용하지 마세요. 도움이 필요하면 운영진에게 문의하세요.",
    defaultReason: "이 기기는 Sovereign에서 밴되었습니다.",
    logOut: "로그아웃"
  },
  o = {
    title: "<highlight>오프라인</highlight> 상태입니다",
    description: "Sovereign이 인터넷에 연결할 수 없습니다. 연결 상태를 확인한 후 다시 시도하세요."
  },
  g = {
    title: "Sovereign은 현재<br/><highlight>테스트 중</highlight>입니다",
    becomeTester: "테스터에 관심이 있다면<br/>여기를 클릭해 자세히 알아보세요",
    loggedInAs: "{{username}}(으)로 로그인됨",
    logOut: "로그아웃"
  },
  l = {
    title: "런처를<br/><highlight>업데이트하는 중</highlight>",
    description: "런처를 닫지 마세요.<br/>시간이 조금 걸릴 수 있습니다."
  },
  s = {
    title: "친구에게<br/><highlight>초대받으셨나요?</highlight>",
    description: "친구의 코드를 입력하세요. 90분을 플레이하면<br/>두 분 모두 2,500 V-Bucks를 받습니다.",
    placeholder: "추천 코드",
    skip: "건너뛰기",
    submit: "계속",
    linked: {
      title: "<highlight>{{name}}</highlight> 님과<br/>연결되었습니다",
      description: "90분을 플레이하면 두 분 모두 2,500 V-Bucks를 받습니다.<br/>진행 상황은 설정에서 확인하세요.",
      submit: "시작하기"
    }
  },
  h = {
    title: "<highlight>{{username}}</highlight>님, 곧<br/>배틀버스에 탑승할 시간입니다",
    description: "계속하기 전에 계정을 안전하게 지켜야 합니다.<br/>먼저 강력한 비밀번호를 만드세요.",
    newPasswordPlaceholder: "새 비밀번호",
    confirmPasswordPlaceholder: "비밀번호 확인",
    submit: "비밀번호 설정",
    failed: "비밀번호를 업데이트하지 못했습니다."
  },
  a = {
    waitingTitle: "<highlight>인증 정보</highlight>를<br/>기다리는 중",
    waitingDescription: "브라우저에서 열린 웹사이트에서<br/>단계를 완료하세요.",
    cancel: "취소"
  },
  c = {
    slogan: "<gradient>스쿼드를 꾸려 </gradient><highlight>Fortnite의 불꽃</highlight><gradient>을<br/>다시 지피세요</gradient>",
    description: "Sovereign과 함께<br/>앞으로의 추억을 열어 보세요",
    discordButton: "Discord로 로그인",
    separator: "또는 다음으로 계속",
    placeholder: {
      email: "이메일",
      password: "비밀번호",
      incorrectPassword: "비밀번호가 올바르지 않습니다",
      incorrectEmailOrPassword: "이메일 또는 비밀번호가 올바르지 않습니다",
      cleared: "..."
    },
    signIn: "로그인",
    signingIn: "로그인 중...",
    signUp: "계정이 없으신가요? 가입하기",
    termsLink: "서비스 약관"
  },
  d = {
    unableToConnect: "서버에 연결할 수 없습니다. 나중에 다시 시도하세요.",
    generic: "오류가 발생했습니다"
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
    referral: s,
    newPassword: h,
    discord: a,
    form: c,
    error: d
  };
export {
  n as banned, p as
  default, a as discord, d as error, c as form, h as newPassword, o as offline, t as preparing, s as referral, r as requirements, e as terms, g as testing, l as updating, i as verification
};
