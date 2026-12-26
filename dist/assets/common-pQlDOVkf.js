const e = {
    version: "v{{version}}",
    staging: "Staging",
    vbucksIcon: "V-Bucks 아이콘",
    userMenu: {
      settings: "설정",
      logOut: "로그아웃"
    },
    minimize: "최소화",
    close: "닫기",
    bell: {
      label: "알림",
      clearAll: "모두 지우기",
      empty: "아직 알림이 없습니다",
      now: "방금"
    }
  },
  t = {
    roulette: "룰렛",
    drops: "드롭",
    battles: "배틀",
    account: "계정",
    redeem: "코드 사용",
    referrals: "추천",
    appearance: "외관",
    language: "언어",
    home: "홈",
    library: "라이브러리",
    shop: "상점",
    casino: "카지노",
    return: "돌아가기",
    settings: "설정",
    support: "지원"
  },
  n = {
    title: "로그아웃하시겠습니까?",
    body: "이 기기에서 Sovereign을 사용하려면 다시 로그인해야 합니다.",
    cancel: "취소",
    confirm: "로그아웃"
  },
  a = {
    maintenance: "점검 중",
    launcherUnavailable: "런처를 사용할 수 없음",
    updateRequired: {
      title: "업데이트 필요",
      body: "런처를 {{version}} 이상으로 업데이트하세요."
    },
    dismiss: "닫기"
  },
  s = {
    defaultTitle: {
      success: "완료",
      gift: "선물 도착",
      warning: "알림",
      error: "문제가 발생했습니다"
    },
    region: "알림",
    dismiss: "알림 닫기",
    invite: {
      title: "배틀 초대",
      message: "{{name}}님이 {{format}} 배틀에 초대했습니다",
      join: "참가",
      view: "보기",
      notEnough: "V-Bucks가 부족합니다"
    },
    partyInvite: {
      title: "{{name}} 님이 같이 플레이하고 싶어 합니다",
      message: "파티 초대",
      launch: "실행",
      mode: {
        solo: "솔로",
        duos: "듀오",
        trios: "트리오",
        squads: "스쿼드",
        party: "파티"
      }
    },
    noSpace: {
      title: "{{drive}}에 공간이 부족합니다",
      message: "파일을 삭제해 {{amount}} GB를 확보하세요. 업데이트는 자동으로 계속됩니다."
    },
    support: {
      reply: "티켓 #{{number}}에 새 답변",
      closed: "티켓 #{{number}}이 닫혔습니다",
      closedMessage: "도움이 더 필요하면 거기에 써 주세요.",
      open: "티켓 열기"
    }
  },
  o = {
    close: "닫기"
  },
  i = {
    purchase: "구매",
    confirm: "확인?",
    owned: "보유 중"
  },
  r = {
    installFailed: "The launcher update could not be installed. Restart the launcher to try again."
  },
  l = {
    joining: "관전자로 매치에 참가하는 중입니다.",
    expired: "이 관전 링크는 만료되었습니다. 관리자 패널에서 다시 시작하세요.",
    refused: "이 매치를 관전할 수 없습니다."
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
