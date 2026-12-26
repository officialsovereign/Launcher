const e = {
    title: "Sovereign <highlight>利用規約</highlight>",
    lastUpdated: "最終更新日：{{date, datetime(year: numeric; month: long; day: numeric)}}",
    lead: "続行する前に本規約をお読みください。Sovereignを利用することで、以下のルール、免責事項、プライバシーに関する通知、不正防止チェックに同意したものとみなされます。",
    sections: {
      whatIs: {
        title: "1. Sovereignについて",
        p1: "Sovereignは独立したコミュニティ運営のランチャーおよびオンラインサービスであり、アカウント、マッチメイキング、ゲームプレイ支援サービス、バーチャル報酬、ショップ/コード引き換え機能、ドロップ、Discord連携による登録、通報、モデレーションツール、その他関連するコミュニティ機能を提供します。",
        p2: "Sovereignは娯楽およびコミュニティ利用を目的として提供されています。機能はいつでも変更、不具合、リセット、削除、または利用不可となる場合があります。"
      },
      epicDisclaimer: {
        title: "2. Epic GamesおよびFortniteに関する免責事項",
        p1: "Sovereignは、Epic Games, Inc.またはそのいずれの関連会社によっても作成、後援、承認、推奨、保守、配信、運営されていません。SovereignはFortniteではなく、Fortniteの公式サービスでもありません。",
        p2: "Epic Games、Fortnite、Unreal Engine、V-Bucks、および関連する名称、商標、アート、ゲームプレイ要素、素材は、Epic Gamesまたはそのライセンサーが所有しています。これらへの言及は、互換性、識別、コミュニティ/ファン活動上の文脈、または説明のみを目的としています。",
        p3: "公式のEpic Gamesアカウント、Fortniteのインストール、またはEpicのソフトウェアに適用される規約を守る責任は、あなた自身にあります。"
      },
      communityFunded: {
        title: "3. コミュニティの支援による運営",
        p1: "Sovereignは、コミュニティの資金で運営され、私的な利益を目的としない形で運営されることを意図しています。寄付、パッケージ、スポンサーシップ、その他の資金は、ホスティング、帯域、セキュリティ、開発、モデレーション、ツール、報酬、保守に充てられることを意図しています。",
        p2: "Sovereignが正式な法的登録情報を別途公開しない限り、これはSovereignが登録慈善団体、免税団体、または法人格を持つ非営利団体であることを意味するものではありません。寄付は税控除の対象にならない場合があります。"
      },
      accounts: {
        title: "4. アカウントとDiscordログイン",
        p1: "本サービスを利用するには、SovereignアカウントとDiscordアカウントの連携が必要な場合があります。登録には、DiscordのユーザーID、ユーザー名、アバター、メールアドレス、サーバーへの参加状況、多要素認証の状態、資格確認などのDiscord情報が使用されることがあります。",
        p2: "あなたのアカウント、パスワード、デバイス、連携済みのDiscordアカウント、およびアカウントを通じて行われるすべての行為については、あなたが責任を負います。アカウントの共有、売買、譲渡、または制限回避のための利用は禁止です。"
      },
      rules: {
        title: "5. サービスのルール",
        p1: "あなたは、チート、ハックの使用、許可されていないツールの使用、ランチャーの改ざん、デバイスチェックの偽装、セキュリティシステムの回避、BANの回避、バグの悪用、サーバーへの攻撃、エンドポイントへの過負荷、他のユーザーへの嫌がらせ、詐欺、スタッフへのなりすまし、虚偽の通報、Sovereignのシステムの悪用を行わないことに同意します。",
        p2: "違反した場合、警告、特典の取り消し、マッチメイキングの制限、セッションの切断、一時停止、BAN、その他のモデレーション措置が取られる場合があります。"
      },
      deviceIntegrity: {
        title: "6. HWID、デバイスの整合性、不正防止チェック",
        p1: "Sovereignは、チート、BAN回避、偽装、改ざん、複数アカウントの悪用、詐欺、攻撃からサービスを守るため、HWIDおよびデバイスの整合性チェックを使用しています。",
        p2: "ログインまたは起動の際、ランチャーとバックエンドは、デバイスおよび整合性に関するデータを収集、生成、比較、送信、保存することがあります。これには、デバイスのフィンガープリント、ハードウェア関連の識別子、ファームウェアおよびOSの情報、ドライバー/ネットワーク/周辺機器/セキュリティ状態の情報、改ざん防止および仮想化の指標、検証スナップショット、ハッシュ、要約、アカウント/セッションの情報、ランチャーのバージョン情報が含まれる場合があります。",
        p3: "セキュリティ上の理由から、Sovereignは収集項目の正確な一覧、照合ロジック、項目の重み付け、算出方法、しきい値、内部のBAN条件を公開しません。これらを公開すると、保護を回避する手助けになってしまうためです。",
        p4: "Sovereignは、あなたの個人的な文書、閲覧履歴、無関係なパスワード、キー入力、無関係なスクリーンショット、無関係な音声/録音を収集することを意図していません。"
      },
      data: {
        title: "7. 使用するデータ",
        p1: "Sovereignの利用方法に応じて、アカウントデータ、Discord登録データ、ゲームプレイ/サービスデータ、通報、バーチャル報酬、ショップでの活動、寄付に関する情報、サポート/モデレーションの記録、接続ログ、診断情報、技術データ、デバイスの整合性に関する記録を処理することがあります。",
        p2: "これらのデータは、サービスの提供、ユーザー認証、マッチメイキングの実行、報酬と特典の処理、不正の防止、通報の調査、コミュニティのモデレーション、ランチャー/バックエンドの保護、本規約の執行、ユーザーとの連絡のために使用します。"
      },
      reports: {
        title: "8. 通報とモデレーション",
        p1: "通報には、通報者、通報されたプレイヤー、理由、詳細、日時、通報ID、関連するアカウント識別子が含まれる場合があります。通報は確認のため、スタッフ用システムやDiscordチャンネルに転送されることがあります。",
        p2: "匿名として送信された通報では、他のプレイヤーに表示される内容が制限される場合がありますが、Sovereignのスタッフ、管理者、セキュリティシステム、ログに対する匿名性は保証されません。"
      },
      virtualItems: {
        title: "9. バーチャルアイテム、残高、報酬、特典",
        p1: "Sovereignのバーチャル残高、アイテム、コスメティック、ドロップ、報酬、クーポン、アクセス階層、特典は、特に明記されていない限り、Sovereign内にのみ存在します。",
        p2: "これらはEpicの公式V-Bucksではなく、Fortniteの公式購入でもなく、法定通貨でもありません。現金価値はなく、金銭やEpicの公式商品と交換することはできません。",
        p3: "技術、モデレーション、法律、セキュリティ、運営上の理由により、バーチャルアイテム、残高、特典、報酬、クーポン、アクセス階層を変更、再調整、取り消し、失効、リセット、削除する場合があります。"
      },
      payments: {
        title: "10. 寄付と支払い",
        p1: "Sovereignは、サポートパッケージ、寄付、クーポン、アクセス特典のために、SellAuthなどの第三者サービスや決済代行業者を利用することがあります。これらの第三者には、独自の規約、プライバシーポリシー、手数料、返金ルール、不正チェック、サポート手続きがある場合があります。",
        p2: "法律または決済代行業者のポリシーで求められない限り、寄付およびサポートパッケージの支払いは返金できません。チャージバック、詐欺、不正行為、チート、BAN回避、規約違反、セキュリティ上のリスクがある場合、アクセス特典の付与を拒否または取り消すことがあります。"
      },
      retention: {
        title: "11. データの保持とセキュリティ",
        p1: "Sovereignの運営、アカウントと報酬の提供、サポート対応、記録の維持、法令の遵守、サービスの保護に合理的に必要な期間、データを保持します。",
        p2: "セキュリティ、BAN、詐欺、デバイスの整合性、通報、不正防止に関する記録は、不正の再発防止やコミュニティの保護に必要な場合、通常のアカウントデータより長く保持されることがあります。"
      },
      liability: {
        title: "12. 提供状況と責任",
        p1: "Sovereignは「現状のまま」かつ「提供可能な範囲で」提供されます。サービスの一部または全部を、いつでも更新、修正、中断、制限、移行、リセット、提供終了、停止する場合があります。",
        p2: "法律で認められる最大限の範囲で、Sovereignおよびその運営者、スタッフ、協力者、サービス提供者は、Sovereignの利用に関連する間接的な損害、データの損失、アクセスの喪失、バーチャルアイテムの損失、サービスの停止、アカウントの制限、デバイスの問題、または第三者の行為について責任を負いません。"
      },
      changes: {
        title: "13. 変更とお問い合わせ",
        p1: "本規約は随時更新されることがあります。規約の更新後もSovereignを引き続き利用した場合、更新後の規約に同意したものとみなされます。",
        p2: "サポート、アカウントに関する質問、モデレーションに関する質問、データに関するリクエストは、Sovereignチームが公開している公式のSovereign Discord/サポートチャンネルをご利用ください。"
      }
    },
    hint: {
      preview: "スクロールして規約を確認してください。",
      atEnd: "最後まで確認しました。同意して続行できます。",
      scroll: "最後までスクロールすると「同意」できるようになります。"
    },
    close: "閉じる",
    logOut: "ログアウト",
    accept: "同意して続行"
  },
  i = {
    failedGeneric: "認証に失敗しました。Sovereignを再起動して、もう一度お試しください。",
    insufficientData: "このPCから安定したハードウェア識別子を十分に取得できませんでした。Windowsを再起動し、ランチャーを通常の方法で起動してから、もう一度お試しください。",
    insufficientDataFound: "このPCから安定したハードウェア識別子を十分に取得できませんでした（{{found}}/2件）。Windowsを再起動し、ランチャーを通常の方法で起動してから、もう一度お試しください。",
    vmDetected: "Sovereignは仮想マシンに対応していません。",
    unreachable: "認証サーバーに接続できませんでした。インターネット接続、VPN/ファイアウォールを確認して、もう一度お試しください。",
    rejected: "認証サーバーがこのセッションを拒否しました。Sovereignを再起動して、もう一度お試しください。",
    rejectedReason: "認証サーバーがこのセッションを拒否しました（{{reason}}）。Sovereignを再起動して、もう一度お試しください。",
    unexpectedStatus: "認証サーバーから対応していない応答が返されました。Sovereignをアップデートして、もう一度お試しください。",
    preparationFailed: "ランチャーの準備に失敗しました。もう一度お試しください。",
    failedDetail: "認証に失敗しました：{{detail}}",
    errorDetail: "エラー：{{detail}}",
    failedTitle: "認証に<highlight>失敗しました</highlight>",
    retry: "再試行",
    logOut: "ログアウト"
  },
  t = {
    title: "<highlight>ランチャーを準備中...</highlight>",
    descriptionProgress: "Sovereignの準備をしています。数秒かかる場合があります。",
    description: "Sovereignがセッションを準備しています。しばらくお待ちください。",
    phase: {
      preparingLauncher: "ランチャーを準備中",
      checkingReadiness: "起動準備を確認中",
      finalizingSession: "セッションを確定中",
      startingLauncher: "ランチャーを起動中"
    }
  },
  r = {
    title: "セキュリティ<highlight>要件</highlight>",
    description: "Sovereignを起動する前に、以下のファームウェアのセキュリティ設定を有効にしてください。",
    pill: {
      ready: "準備完了",
      notSupported: "非対応",
      required: "必須"
    },
    tpm: {
      label: "TPM 2.0",
      detected: "バージョン{{version}}.0を検出",
      unsupported: "お使いのハードウェアには対応するTPMチップがないため、この要件は免除されます。",
      missing: "検出されないか、BIOS/UEFIで無効になっています"
    },
    secureBoot: {
      label: "セキュアブート",
      enabled: "有効",
      unsupported: "お使いのシステムはセキュアブートに対応していないため、この要件は免除されます。",
      disabled: "無効です。BIOS/UEFIのファームウェア設定でセキュアブートを有効にしてください。"
    },
    guideLink: "設定ガイドを開く",
    retry: "再試行",
    logOut: "ログアウト"
  },
  n = {
    multiAccountTitle: "<highlight>複数のアカウントを検出しました</highlight>",
    title: "あなたは<highlight>BANされています</highlight>",
    multiAccountDescription: "元のアカウントでログインしてください。アカウントの共有や複数アカウントの使用は禁止されています。お困りの場合はスタッフにお問い合わせください。",
    defaultReason: "お使いのデバイスはSovereignからBANされています。",
    logOut: "ログアウト"
  },
  o = {
    title: "<highlight>オフラインです</highlight>",
    description: "Sovereignがインターネットに接続できませんでした。接続を確認して、もう一度お試しください。"
  },
  g = {
    title: "Sovereignは<br/>現在<highlight>テスト中</highlight>です",
    becomeTester: "テスターに興味がある方は<br/>こちらをクリックして詳細をご覧ください",
    loggedInAs: "{{username}}としてログイン中",
    logOut: "ログアウト"
  },
  l = {
    title: "ランチャーを<br/><highlight>アップデート中</highlight>",
    description: "ランチャーを閉じないでください。<br/>少し時間がかかる場合があります。"
  },
  s = {
    title: "フレンドに<br/><highlight>招待されましたか？</highlight>",
    description: "フレンドのコードを入力してください。90分プレイすると、<br/>2人とも2,500 V-Bucksを獲得できます。",
    placeholder: "紹介コード",
    skip: "スキップ",
    submit: "続ける",
    linked: {
      title: "<highlight>{{name}}</highlight>と<br/>リンクしました",
      description: "90分プレイすると、2人とも2,500 V-Bucksを獲得できます。<br/>進行状況は設定で確認できます。",
      submit: "始める"
    }
  },
  h = {
    title: "<highlight>{{username}}</highlight>、もうすぐ<br/>バトルバスに乗る時間です",
    description: "続行する前に、アカウントの安全を確保しましょう。<br/>まずは強力なパスワードを作成してください。",
    newPasswordPlaceholder: "新しいパスワード",
    confirmPasswordPlaceholder: "パスワードの確認",
    submit: "パスワードを設定",
    failed: "パスワードを更新できませんでした。"
  },
  a = {
    waitingTitle: "<highlight>認証情報</highlight>の<br/>受信を待っています",
    waitingDescription: "ブラウザで開いたウェブサイトで<br/>手順を完了してください。",
    cancel: "キャンセル"
  },
  c = {
    slogan: "<gradient>仲間と集まり、</gradient><highlight>Fortniteの輝き</highlight><gradient><br/>をもう一度</gradient>",
    description: "Sovereignを始めて、<br/>これからの思い出を開けよう",
    discordButton: "Discordでサインイン",
    separator: "または",
    placeholder: {
      email: "メールアドレス",
      password: "パスワード",
      incorrectPassword: "パスワードが正しくありません",
      incorrectEmailOrPassword: "メールアドレスまたはパスワードが正しくありません",
      cleared: "..."
    },
    signIn: "サインイン",
    signingIn: "サインイン中...",
    signUp: "アカウントをお持ちでない方は登録",
    termsLink: "利用規約"
  },
  d = {
    unableToConnect: "サーバーに接続できません。しばらくしてからもう一度お試しください。",
    generic: "エラーが発生しました"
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
