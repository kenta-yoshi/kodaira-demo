// ============================================================
// 小平商工会 コミュニティ基盤 - ダミーデータ
// ============================================================

const DATA = {

  // --- 会員データ（20名）---
  members: [
    {
      id: 1, name: '山田 太郎', furigana: 'やまだ たろう',
      business: '山田食堂', industry: '飲食業', district: '小川町',
      age: 62, phone: '042-345-1001', email: 'yamada@example.com',
      description: '創業40年の地元密着型食堂。日替わりランチと手作り惣菜が人気。地域の集まりにも積極的に参加。',
      joined: '1985年', avatar: '山田'
    },
    {
      id: 2, name: '鈴木 花子', furigana: 'すずき はなこ',
      business: '鈴木美容室 ハナ', industry: '美容業', district: '花小金井',
      age: 48, phone: '042-345-1002', email: 'suzuki@example.com',
      description: 'カット・パーマ・カラーに対応。お子様からシニアまで幅広い世代に愛される美容室。',
      joined: '2005年', avatar: '鈴木'
    },
    {
      id: 3, name: '佐藤 健一', furigana: 'さとう けんいち',
      business: '佐藤建設', industry: '建設業', district: '学園東町',
      age: 55, phone: '042-345-1003', email: 'sato-k@example.com',
      description: '住宅リフォーム・新築工事を手がける地域の建設会社。丁寧な施工が評判。',
      joined: '1998年', avatar: '佐藤'
    },
    {
      id: 4, name: '田中 美咲', furigana: 'たなか みさき',
      business: '田中農園', industry: '農業', district: '小川町',
      age: 38, phone: '042-345-1004', email: 'tanaka-m@example.com',
      description: '有機野菜を中心に栽培。地元マルシェにも出店し、新鮮な野菜を提供。',
      joined: '2018年', avatar: '田中'
    },
    {
      id: 5, name: '高橋 誠', furigana: 'たかはし まこと',
      business: '高橋電気工事', industry: '建設業', district: '仲町',
      age: 60, phone: '042-345-1005', email: 'takahashi@example.com',
      description: '電気工事全般に対応。住宅・店舗の電気設備やエアコン設置工事が専門。',
      joined: '1990年', avatar: '高橋'
    },
    {
      id: 6, name: '伊藤 洋子', furigana: 'いとう ようこ',
      business: '伊藤薬局', industry: '医療・薬局', district: '小平駅前',
      age: 52, phone: '042-345-1006', email: 'ito-ph@example.com',
      description: '処方箋調剤と一般用医薬品の販売。健康相談も随時受付中。',
      joined: '2001年', avatar: '伊藤'
    },
    {
      id: 7, name: '渡辺 和夫', furigana: 'わたなべ かずお',
      business: '渡辺金物店', industry: '小売業', district: '仲町',
      age: 68, phone: '042-345-1007', email: 'watanabe@example.com',
      description: '工具・金物・日用品を取り扱う老舗金物店。プロから一般の方まで幅広く対応。',
      joined: '1978年', avatar: '渡辺'
    },
    {
      id: 8, name: '中村 理恵', furigana: 'なかむら りえ',
      business: 'なかむらパン工房', industry: '製造・食品', district: '花小金井',
      age: 44, phone: '042-345-1008', email: 'nakamura@example.com',
      description: '国産小麦にこだわった手作りパン。天然酵母パンが地域で大人気。',
      joined: '2012年', avatar: '中村'
    },
    {
      id: 9, name: '小林 正男', furigana: 'こばやし まさお',
      business: '小林板金工業', industry: '製造業', district: '学園東町',
      age: 58, phone: '042-345-1009', email: 'kobayashi@example.com',
      description: '屋根板金・雨樋工事の専門店。建物の外装メンテナンスもお任せ。',
      joined: '1995年', avatar: '小林'
    },
    {
      id: 10, name: '加藤 由美', furigana: 'かとう ゆみ',
      business: 'かとう呉服店', industry: '小売業', district: '小平駅前',
      age: 56, phone: '042-345-1010', email: 'kato@example.com',
      description: '着物の販売・レンタル・着付け教室。成人式や七五三の衣装も充実。',
      joined: '1992年', avatar: '加藤'
    },
    {
      id: 11, name: '吉田 浩二', furigana: 'よしだ こうじ',
      business: '吉田ITサポート', industry: 'IT・情報', district: '小平駅前',
      age: 35, phone: '042-345-1011', email: 'yoshida@example.com',
      description: 'ホームページ制作・ITコンサルティング。地元事業者のデジタル化を支援。',
      joined: '2020年', avatar: '吉田'
    },
    {
      id: 12, name: '松本 幸子', furigana: 'まつもと さちこ',
      business: '花の松本', industry: '小売業', district: '花小金井',
      age: 50, phone: '042-345-1012', email: 'matsumoto@example.com',
      description: '生花・アレンジメント・観葉植物の販売。冠婚葬祭の花もお任せ。',
      joined: '2003年', avatar: '松本'
    },
    {
      id: 13, name: '井上 大輔', furigana: 'いのうえ だいすけ',
      business: '井上自動車', industry: '自動車整備業', district: '小川町',
      age: 45, phone: '042-345-1013', email: 'inoue@example.com',
      description: '車検・点検・修理の総合整備工場。板金塗装も対応可能。',
      joined: '2008年', avatar: '井上'
    },
    {
      id: 14, name: '木村 智子', furigana: 'きむら ともこ',
      business: 'きむら会計事務所', industry: '士業', district: '小平駅前',
      age: 47, phone: '042-345-1014', email: 'kimura@example.com',
      description: '税務・会計・経営相談。小規模事業者の確定申告サポートが得意。',
      joined: '2010年', avatar: '木村'
    },
    {
      id: 15, name: '林 修一', furigana: 'はやし しゅういち',
      business: '林材木店', industry: '卸売業', district: '美園町',
      age: 64, phone: '042-345-1015', email: 'hayashi@example.com',
      description: '建築用木材・合板の販売。DIY用の端材販売も好評。',
      joined: '1982年', avatar: '林'
    },
    {
      id: 16, name: '清水 あゆみ', furigana: 'しみず あゆみ',
      business: 'カフェ しみず', industry: '飲食業', district: '花小金井',
      age: 33, phone: '042-345-1016', email: 'shimizu@example.com',
      description: '自家焙煎コーヒーと手作りスイーツのカフェ。Wi-Fi完備でテレワーク利用も。',
      joined: '2021年', avatar: '清水'
    },
    {
      id: 17, name: '山本 勝', furigana: 'やまもと まさる',
      business: '山本塗装工業', industry: '建設業', district: '学園東町',
      age: 59, phone: '042-345-1017', email: 'yamamoto@example.com',
      description: '外壁塗装・防水工事の専門業者。マンション大規模修繕の実績多数。',
      joined: '1993年', avatar: '山本'
    },
    {
      id: 18, name: '森田 恵子', furigana: 'もりた けいこ',
      business: '森田リラクゼーション', industry: 'サービス業', district: '仲町',
      age: 42, phone: '042-345-1018', email: 'morita@example.com',
      description: '整体・リラクゼーション。肩こり・腰痛などの体の不調に丁寧に対応。',
      joined: '2015年', avatar: '森田'
    },
    {
      id: 19, name: '阿部 裕太', furigana: 'あべ ゆうた',
      business: '阿部不動産', industry: '不動産業', district: '美園町',
      age: 51, phone: '042-345-1019', email: 'abe@example.com',
      description: '地域密着の不動産会社。賃貸・売買・土地活用のご相談を承ります。',
      joined: '2000年', avatar: '阿部'
    },
    {
      id: 20, name: '石川 直美', furigana: 'いしかわ なおみ',
      business: 'いしかわ手芸教室', industry: '教育・文化', district: '美園町',
      age: 57, phone: '042-345-1020', email: 'ishikawa@example.com',
      description: '編み物・刺繍・パッチワーク教室。初心者大歓迎。月2回の定期教室開催。',
      joined: '2007年', avatar: '石川'
    }
  ],

  // --- 業種リスト ---
  industries: [
    '全て', '飲食業', '美容業', '建設業', '農業', '医療・薬局',
    '小売業', '製造・食品', '製造業', 'IT・情報', '自動車整備業',
    '士業', '卸売業', 'サービス業', '不動産業', '教育・文化'
  ],

  // --- 地区リスト ---
  districts: [
    '全て', '小川町', '花小金井', '学園東町', '小平駅前', '仲町', '美園町'
  ],

  // --- 掲示板カテゴリ ---
  boardCategories: [
    { id: 'report',   label: '活動報告',   icon: '📝', color: '#3B9B74' },
    { id: 'recruit',  label: '案件募集',   icon: '🤝', color: '#2F6FED' },
    { id: 'question', label: '質問',       icon: '❓', color: '#D4940A' },
    { id: 'office',   label: '事務局連絡', icon: '📢', color: '#D97757' }
  ],

  // --- 掲示板投稿 ---
  posts: [
    {
      id: 1, category: 'office', authorId: 0,
      authorName: '商工会事務局', date: '2026-02-28',
      title: '3月度 会費納入のお願い',
      body: '3月度の会費納入期限は3月15日（日）です。口座振替の方は自動引き落としとなります。振込の方はお早めにお手続きをお願いいたします。',
      comments: 2
    },
    {
      id: 2, category: 'report', authorId: 4,
      authorName: '田中 美咲', date: '2026-02-27',
      title: '冬野菜の収穫祭を開催しました',
      body: '2月22日に田中農園にて冬野菜の収穫体験イベントを開催しました。地域の親子連れ15組が参加し、大根やほうれん草の収穫を楽しみました。次回は春野菜の植え付け体験を予定しています。',
      comments: 5
    },
    {
      id: 3, category: 'recruit', authorId: 11,
      authorName: '吉田 浩二', date: '2026-02-26',
      title: 'ホームページ制作のご相談受付中',
      body: '商工会の会員様向けに、ホームページ制作の特別価格プランをご用意しました。スマホ対応・SEO対策込みで通常の30%割引です。まずはお気軽にご相談ください。',
      comments: 8
    },
    {
      id: 4, category: 'question', authorId: 7,
      authorName: '渡辺 和夫', date: '2026-02-25',
      title: 'キャッシュレス決済の導入について',
      body: 'うちの金物店でもキャッシュレス決済を導入しようと思っています。おすすめの決済サービスや、導入時の注意点があれば教えていただけないでしょうか。',
      comments: 12
    },
    {
      id: 5, category: 'report', authorId: 16,
      authorName: '清水 あゆみ', date: '2026-02-24',
      title: 'テレワーク応援プランはじめました',
      body: 'カフェしみずでは、平日10時〜17時限定でテレワーク応援プランを開始しました。ドリンク飲み放題＋電源・Wi-Fi完備で1日1,200円です。会員様は1,000円に割引いたします。',
      comments: 3
    },
    {
      id: 6, category: 'office', authorId: 0,
      authorName: '商工会事務局', date: '2026-02-23',
      title: '小規模事業者持続化補助金の申請サポート',
      body: '令和8年度の小規模事業者持続化補助金の公募が開始されました。商工会では申請書類の作成サポートを行っております。ご希望の方は事務局までご連絡ください。締切は4月末です。',
      comments: 6
    },
    {
      id: 7, category: 'recruit', authorId: 3,
      authorName: '佐藤 健一', date: '2026-02-22',
      title: '【協力業者募集】住宅リフォーム案件',
      body: '3月〜4月にかけて大型リフォーム案件が入りました。内装仕上げ・電気工事の協力業者を募集しています。興味のある方はお気軽にご連絡ください。',
      comments: 4
    },
    {
      id: 8, category: 'question', authorId: 8,
      authorName: '中村 理恵', date: '2026-02-20',
      title: 'Instagramの活用方法について',
      body: 'パン工房の宣伝にInstagramを始めたいのですが、効果的な写真の撮り方や投稿頻度など、SNSマーケティングのコツを教えてください。',
      comments: 7
    },
    {
      id: 9, category: 'report', authorId: 18,
      authorName: '森田 恵子', date: '2026-02-18',
      title: '健康セミナーのご報告',
      body: '2月15日に開催した「肩こり・腰痛予防セミナー」に25名の方にご参加いただきました。簡単なストレッチ法をお伝えしました。次回は4月開催予定です。',
      comments: 3
    },
    {
      id: 10, category: 'recruit', authorId: 10,
      authorName: '加藤 由美', date: '2026-02-15',
      title: '着付けスタッフ募集',
      body: '3月の卒業シーズンに向けて、着付けのお手伝いをしてくださる方を募集しています。経験者優遇。短期（3月中旬〜4月上旬）の募集です。',
      comments: 2
    },
    {
      id: 11, category: 'office', authorId: 0,
      authorName: '商工会事務局', date: '2026-02-12',
      title: '令和8年度 通常総会のご案内',
      body: '令和8年度通常総会を下記の通り開催いたします。\n日時：4月20日（月）14:00〜\n場所：小平市中央公民館 大ホール\n議案等の詳細は追ってご連絡いたします。',
      comments: 1
    },
    {
      id: 12, category: 'question', authorId: 19,
      authorName: '阿部 裕太', date: '2026-02-10',
      title: '事業承継について相談できる窓口は？',
      body: '事業承継について検討を始めたいのですが、どこに相談すれば良いでしょうか。商工会で支援制度などはありますか？',
      comments: 5
    }
  ],

  // --- イベント ---
  events: [
    {
      id: 1, title: '経営力向上セミナー',
      date: '2026-03-08', time: '14:00〜16:00',
      location: '小平市中央公民館 第1会議室',
      description: '中小企業診断士による経営戦略セミナー。売上アップのための具体的な手法を学びます。',
      capacity: 30, registered: 18, category: 'セミナー'
    },
    {
      id: 2, title: '会員交流会（春）',
      date: '2026-03-15', time: '18:00〜20:00',
      location: '山田食堂（貸切）',
      description: '春の会員交流会です。新規会員の紹介や、各会員の近況報告を行います。軽食付き。',
      capacity: 40, registered: 28, category: '交流会'
    },
    {
      id: 3, title: 'IT活用講座 〜SNS集客編〜',
      date: '2026-03-22', time: '10:00〜12:00',
      location: '小平商工会 会議室',
      description: 'Instagram・LINEを活用した集客方法を実践的に学ぶ講座。スマートフォンをお持ちください。',
      capacity: 20, registered: 15, category: 'セミナー'
    },
    {
      id: 4, title: '地域清掃活動',
      date: '2026-04-05', time: '09:00〜11:00',
      location: '小平駅前集合',
      description: '春の地域清掃活動です。商店街とその周辺を清掃します。軍手・ゴミ袋は事務局で用意します。',
      capacity: 50, registered: 22, category: '地域活動'
    },
    {
      id: 5, title: '令和8年度 通常総会',
      date: '2026-04-20', time: '14:00〜16:00',
      location: '小平市中央公民館 大ホール',
      description: '年1回の通常総会です。事業報告・収支決算・次年度事業計画等の議案を審議します。',
      capacity: 100, registered: 0, category: '総会'
    },
    {
      id: 6, title: '小平商工祭り',
      date: '2026-05-17', time: '10:00〜16:00',
      location: '小平市中央公園',
      description: '会員事業者による出店・ステージイベント・体験コーナーなど盛りだくさん。地域の皆様もぜひお越しください。',
      capacity: 500, registered: 45, category: '祭り'
    }
  ],

  // --- 今月の活動サマリー ---
  monthlySummary: {
    month: '2026年3月',
    newMembers: 2,
    events: 3,
    posts: 15,
    totalMembers: 156
  }
};
