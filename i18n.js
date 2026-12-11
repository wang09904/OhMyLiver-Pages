/* Oh My Liver — Client-side i18n (EN / JA / ZH-Hans / ZH-Hant)
   Zero dependencies, progressive enhancement over static English HTML.
   Also syncs localStorage.preferredLang with privacy.html and terms.html. */
(function () {
  var TRANSLATIONS = {
    en: {
      htmlLang: 'en',
      title: 'Oh My Liver: Habit & Lab Value Log for iPhone',
      metaDescription: 'Log meals, movement, sleep, weight and lab values like ALT, AST and GGT on your iPhone. See trends and export a PDF. Records stay on your device.',
      imgPrefix: 'assets/',
      badgeCode: 'en',
      badgeAlt: 'Download on the App Store',
      badgeAria: 'Download Oh My Liver on the App Store',
      text: {
        'nav.features': 'Features',
        'nav.pro': 'Pro',
        'nav.articles': 'Articles',
        'nav.privacy': 'Privacy Policy',
        'nav.terms': 'Terms of Service',
        'hero.eyebrow': 'On-Device Only · iPhone',
        'hero.lead': 'Daily habits and lab values, organized side by side.',
        'hero.desc': 'Log meals, movement, sleep, weight, and lab values such as ALT, AST, and GGT. View trends over time and export a PDF summary—with all records kept on your iPhone and optional Pro backup to your own iCloud.',
        'hero.meta1': 'Stored locally on your iPhone',
        'hero.meta2': 'Free download · 7-day Pro trial for new subscribers',
        'intro.kicker': 'Quiet, Private Record-Keeping',
        'intro.heading': 'Built to put everyday habits and lab numbers in one place.',
        'intro.lead': 'For people tracking daily lifestyle routines alongside periodic lab results. Instead of scattering notes, spreadsheets, and lab report photos across different apps, Oh My Liver keeps them together in a single local log.',
        'pillar1.title': 'Kept on your iPhone',
        'pillar1.desc': 'All logs, body metrics, lab values, and report photos are saved in local device storage with no backend server; Pro lets you optionally back up to your own iCloud.',
        'pillar2.title': 'No account required',
        'pillar2.desc': 'Start logging immediately without sign-up or external tracking. Back up privately through your own Apple iCloud device backup if desired.',
        'pillar3.title': 'Clear, structured history',
        'pillar3.desc': 'Look back across weeks and months at both daily habits and lab entries, or export a clean PDF summary whenever you need a copy.',
        'disclaimer.lead': 'For personal tracking only:',
        'disclaimer.body': 'Oh My Liver is a record-keeping and data organization tool. It is not a diagnostic or medical tool and does not replace advice from a doctor.',
        'f1.index': '01 · Daily Log',
        'f1.title': 'Meals, movement, sleep, and weight—without the noise.',
        'f1.desc': 'Check in each day in a few taps. Record dietary choices, alcohol-free days, sleep duration, weight, and waist measurements, with optional step sync from Apple Health.',
        'f1.li1': 'Quick dietary tags and daily abstinence toggle',
        'f1.li2': 'Optional Apple Health step sync alongside manual weight and sleep entries',
        'f1.li3': 'Customizable daily targets that stay private on your phone',
        'f2.index': '02 · Lab Values',
        'f2.title': 'Every lab result and report photo in one timeline.',
        'f2.desc': 'Enter key lab numbers such as ALT, AST, GGT, platelets, lipids, and glucose by exam date, and attach photos of original reports so paper results are never misplaced.',
        'f2.li1': 'Structured fields for ALT, AST, GGT, platelets, blood lipids, and glucose',
        'f2.li2': 'Attach original lab or ultrasound report photos stored locally on your device',
        'f2.li3': 'Side-by-side comparison across exam dates',
        'f3.index': '03 · Trend Charts · Pro',
        'f3.title': 'See long-term trends across habits and numbers.',
        'f3.desc': 'Plot weight, waist, check-in consistency, and lab metrics over time in clean, legible charts—organized strictly for personal tracking and reflection, not medical diagnosis.',
        'f3.li1': 'Weight, ALT, and habit consistency plotted along matching timelines',
        'f3.li2': 'Calm, uncluttered visuals built for reading month-to-month change',
        'f3.li3': 'Included with Oh My Liver Pro (7-day free trial for new subscribers)',
        'f4.index': '04 · PDF Summary · Pro',
        'f4.title': 'Export a clean PDF summary whenever you need one.',
        'f4.desc': 'Turn your logged habits, lab value tables, and trend charts into a neatly formatted PDF right on your iPhone—easy to keep for your own records or bring to an appointment.',
        'f4.li1': 'Generated 100% locally on your device—no file leaves your iPhone unless you share it',
        'f4.li2': 'Combines check-in summary, core lab tables, and trend charts in one printable layout',
        'f4.li3': 'Share via AirDrop, Files, or print directly from iOS',
        'pro.kicker': 'Simple Model',
        'pro.heading': 'Start free. Upgrade to Pro for trends and PDF export.',
        'pro.lead': 'Daily habit logging and local record storage are available with the free download. Oh My Liver Pro adds trend charts and PDF summary export, with a 7-day free trial for new subscribers.',
        'pro.free.label': 'Included Free',
        'pro.free.title': 'Daily Logging & Local Storage',
        'pro.free.sub': 'Everything you need to build a consistent daily record on your iPhone.',
        'pro.free.li1': 'Daily log for meals, movement, sleep, weight, waist, and alcohol-free days',
        'pro.free.li2': 'Optional Apple Health step sync',
        'pro.free.li3': 'Local lab value entries and encrypted report photos',
        'pro.paid.label': 'Oh My Liver Pro · 7-Day Free Trial',
        'pro.paid.title': 'Trend Charts & PDF Summary',
        'pro.paid.sub': 'For looking across longer periods and exporting a clean copy of your records.',
        'pro.paid.li1': 'Full trend charts for weight, habits, and lab values over time',
        'pro.paid.li2': 'On-device PDF summary export for personal archiving or visits',
        'pro.paid.li3': '7-day free trial for new subscribers; manage or cancel anytime in App Store settings',
        'pro.cta.note': 'Available for iPhone on the App Store. Subscriptions are billed through your Apple ID and can be managed or canceled anytime.',
        'faq.title': 'Frequently asked questions',
        'faq.q1': 'Where is my data stored? Is it uploaded anywhere?',
        'faq.a1': 'All of your data is stored only on your device. Lab report photos are encrypted and saved on your device. Apart from in-app purchases and the optional Pro backup to your own iCloud, the app does not connect to the internet, and it uses no third-party SDKs.',
        'faq.q2': 'Do I need to create an account?',
        'faq.a2': 'No. You can start logging right away without signing up.',
        'faq.q3': 'What\'s the difference between the free version and Pro?',
        'faq.a3': 'The app is free to download. The free version includes daily habit check-ins, Apple Health step sync, the FIB-4 value shown as a number, and a home screen widget, and lets you save up to 3 lab records. Pro has no limit on lab records and also includes trend charts, PDF summary export, side-by-side comparison of two lab results, a 7-day review, and iCloud backup and restore. Pro is an annual subscription, and new users get a 7-day free trial.',
        'faq.q4': 'Is Oh My Liver a medical or diagnostic tool?',
        'faq.a4': 'No. Oh My Liver is a tool for recording and organizing your own data. It is not for diagnosis and does not replace advice from a doctor.',
        'faq.q5': 'What can I record, and can I export my records?',
        'faq.a5': 'You can log meals, movement, sleep, weight and waist measurements, sync steps from Apple Health if you want, and enter lab values such as ALT, AST, GGT, lipids and glucose by exam date. You can also attach photos of your lab reports. Pro can export a PDF summary, which is created on your device.',
        'faq.q6': 'Can I back up my data to iCloud?',
        'faq.a6': 'With Pro, you can go to Settings to upload your data to your own iCloud account, and restore it from iCloud back to your device. This uses your personal iCloud and does not go through the developer\'s servers.',
        'faq.q7': 'Which languages and devices does the app support?',
        'faq.a7': 'The app is available in English, Japanese, Simplified Chinese and Traditional Chinese. It runs on iPhone and iPad with iOS 16.0 or later.',
        'footer.privacy': 'Privacy Policy',
        'footer.terms': 'Terms of Service',
        'footer.store': 'App Store',
        'footer.support': 'Support & legal information is available via our Privacy Policy and Terms of Service.'
      },
      alts: {
        'screen-today': 'Oh My Liver Today screen showing weekly review metrics, daily progress ring, and habit task list',
        'screen-checkin': 'Oh My Liver Daily Log screen showing dietary check-ins and alcohol-free toggle',
        'screen-labs': 'Oh My Liver Edit Exam screen showing ALT, AST, GGT, platelet count, and report photo upload',
        'screen-trends': 'Oh My Liver Health Trends screen displaying lifestyle, weight, and ALT correlation charts',
        'screen-pdf': 'Oh My Liver Export Comprehensive Health PDF screen',
        'screen-pdf-sheet': 'Sample exported PDF summary page showing structured lab values and metrics'
      }
    },

    ja: {
      htmlLang: 'ja',
      title: 'Oh My Liver: iPhone で習慣と検査値を記録',
      metaDescription: '食事・運動・睡眠・体重と ALT・AST・GGT などの検査値を iPhone に記録。推移の確認や PDF 書き出しに対応。データは端末内に保存されます。',
      imgPrefix: 'assets/ja/',
      badgeCode: 'ja',
      badgeAlt: 'App Storeからダウンロード',
      badgeAria: 'App Store で Oh My Liver をダウンロード',
      text: {
        'nav.features': '主な機能',
        'nav.pro': 'Pro',
        'nav.articles': '記事',
        'nav.privacy': 'プライバシーポリシー',
        'nav.terms': '利用規約',
        'hero.eyebrow': '端末内保存のみ · iPhone',
        'hero.lead': '毎日の習慣と検査値を、ひとつの場所に。',
        'hero.desc': '食事・運動・睡眠・体重と、ALT・AST・GGT などの検査値をそのまま記録。推移をグラフで確認し、PDF サマリーとして書き出せます。データはすべて iPhone 内に保存され、Pro ではご自身の iCloud へ任意にバックアップできます。',
        'hero.meta1': 'データは iPhone 内にのみ保存',
        'hero.meta2': '無料ダウンロード · Pro 新規登録は 7 日間無料トライアル',
        'intro.kicker': '静かでプライベートな記録管理',
        'intro.heading': '生活習慣と検査の数値を、並べて振り返るために。',
        'intro.lead': '日々の食事や運動、体重の記録と、定期的な検査結果をまとめて残したい方のためのアプリです。メモや表計算、検査表の写真が分散するのを防ぎ、端末内のひとつのログに整理します。',
        'pillar1.title': 'iPhone 内にローカル保存',
        'pillar1.desc': '日々の記録、体重やウエスト、検査値、検査表の写真はすべて端末内に保存されます。開発者のサーバーは使わず、Pro ではご自身の iCloud へ任意にバックアップできます。',
        'pillar2.title': 'アカウント登録不要',
        'pillar2.desc': 'サインアップや外部トラッキングなしで、すぐに記録を始められます。必要に応じて、ご自身の Apple iCloud 端末バックアップを利用できます。',
        'pillar3.title': '見返しやすい履歴と控え',
        'pillar3.desc': '週単位・月単位で習慣と検査値の履歴を静かに見返せます。必要なときは PDF サマリーにまとめて手元に控えを残せます。',
        'disclaimer.lead': '個人の記録整理を目的としたアプリです：',
        'disclaimer.body': 'Oh My Liver は記録とデータ整理のためのツールです。診断や医療目的のツールではなく、医師の助言に代わるものではありません。',
        'f1.index': '01 · 毎日の記録',
        'f1.title': '食事・運動・睡眠・体重を、迷わず記録。',
        'f1.desc': '毎日のチェックインは数タップで完結。食事内容、飲酒なしの日、睡眠時間、体重、ウエストを記録でき、Apple ヘルスケアからの歩数同期にも対応しています。',
        'f1.li1': '食事タグと「今日は飲酒しない」スイッチで手早く記録',
        'f1.li2': 'Apple ヘルスケアの歩数同期（任意）と体重・睡眠の手入力を併用',
        'f1.li3': '毎日の目標は端末内で自由に調整可能',
        'f2.index': '02 · 検査値ログ',
        'f2.title': '検査結果と原本写真を、日付ごとに整理。',
        'f2.desc': 'ALT・AST・GGT・血小板・脂質・血糖などの検査値を検査日ごとに記録。検査表やエコー結果の写真も端末内に紐づけて残せるため、紙の控えを探す手間が減ります。',
        'f2.li1': 'ALT・AST・GGT・血小板・脂質・血糖などの主要項目を整理入力',
        'f2.li2': '検査表やエコー結果の原本写真を端末内にローカル保存',
        'f2.li3': '過去の検査日どうしの数値を並べて比較',
        'f3.index': '03 · 推移グラフ · Pro',
        'f3.title': '習慣と数値の推移を、グラフで見渡す。',
        'f3.desc': '体重・ウエスト・チェックインの継続状況・検査値を時系列グラフで表示。自己記録の振り返り用に整理した表示であり、医学的な診断を示すものではありません。',
        'f3.li1': '体重・ALT・習慣の継続状況を同じ時間軸で確認',
        'f3.li2': '月ごとの変化を落ち着いて読み取れるシンプルなグラフ設計',
        'f3.li3': 'Oh My Liver Pro に含まれます（初回 7 日間無料トライアル）',
        'f4.index': '04 · PDF サマリー · Pro',
        'f4.title': '必要なときに、整った PDF サマリーを書き出し。',
        'f4.desc': '記録した習慣、検査値の一覧表、推移グラフを iPhone 内でそのまま PDF にまとめられます。自分用の控えとしても、受診時のメモとしても持ち運びやすいレイアウトです。',
        'f4.li1': '生成処理は 100% 端末内で完結し、ご自身で共有するまで外部へ送信しません',
        'f4.li2': '習慣サマリー・主要検査値の表・推移グラフを印刷しやすい構成で収録',
        'f4.li3': 'AirDrop・「ファイル」保存・iOS からの直接印刷に対応',
        'pro.kicker': 'シンプルな構成',
        'pro.heading': '無料で始めて、推移グラフと PDF 書き出しは Pro で。',
        'pro.lead': '毎日の習慣記録とローカル保存は無料ダウンロードのまま利用できます。Oh My Liver Pro では推移グラフと PDF サマリー書き出しが利用でき、新規登録の方は 7 日間無料でお試しいただけます。',
        'pro.free.label': '無料で利用可能',
        'pro.free.title': '毎日の記録と端末内保存',
        'pro.free.sub': '日々の記録を続けるための基本機能を無料で使えます。',
        'pro.free.li1': '食事・運動・睡眠・体重・ウエスト・飲酒なしの記録',
        'pro.free.li2': 'Apple ヘルスケアからの歩数同期（任意）',
        'pro.free.li3': '検査値の記録と原本写真の端末内保存',
        'pro.paid.label': 'Oh My Liver Pro · 7 日間無料トライアル',
        'pro.paid.title': '推移グラフ & PDF 書き出し',
        'pro.paid.sub': '長期の推移を見返したり、整った控えを書き出したい方向け。',
        'pro.paid.li1': '体重・習慣・検査値の長期推移グラフ',
        'pro.paid.li2': '自分用の控えや受診時の参考になる PDF サマリー書き出し',
        'pro.paid.li3': '新規登録は 7 日間無料。App Store 設定からいつでも管理・解約可能',
        'pro.cta.note': 'iPhone 向け App Store で配信中。サブスクリプションは Apple ID 経由で管理され、いつでもキャンセルできます。',
        'faq.title': 'よくある質問',
        'faq.q1': 'データはどこに保存されますか？どこかにアップロードされますか？',
        'faq.a1': 'データはすべてお使いの端末の中だけに保存されます。検査結果の写真は端末内で暗号化して保存されます。アプリ内課金と、Pro で任意に使えるご自身の iCloud へのバックアップを除き、アプリがインターネットに接続することはありません。第三者の SDK も使用していません。',
        'faq.q2': 'アカウント登録は必要ですか？',
        'faq.a2': 'いいえ。登録しなくても、すぐに記録を始められます。',
        'faq.q3': '無料版と Pro の違いは何ですか？',
        'faq.a3': 'アプリは無料でダウンロードできます。無料版では、毎日の習慣チェックイン、Apple ヘルスケアの歩数同期、FIB-4 の数値表示、ホーム画面のウィジェットが使え、検査記録は最大 3 件まで保存できます。Pro では検査記録の件数に制限がなくなり、推移グラフ、PDF サマリーの書き出し、2 回分の検査結果の比較、7 日間の振り返り、iCloud へのバックアップと復元も使えます。Pro は年額のサブスクリプションで、新規の方は 7 日間無料でお試しいただけます。',
        'faq.q4': 'Oh My Liver は医療用や診断用のツールですか？',
        'faq.a4': 'いいえ。Oh My Liver は、ご自身のデータを記録して整理するためのツールです。診断を目的としたものではなく、医師の助言に代わるものでもありません。',
        'faq.q5': 'どんなことを記録できますか？書き出しはできますか？',
        'faq.a5': '食事、運動、睡眠、体重、ウエストを記録でき、必要に応じて Apple ヘルスケアの歩数を同期できます。ALT、AST、GGT、脂質、血糖などの検査値を検査日ごとに入力したり、検査結果の写真を添付したりすることもできます。Pro では PDF サマリーを書き出せます。PDF は端末内で作成されます。',
        'faq.q6': 'データを iCloud にバックアップできますか？',
        'faq.a6': 'Pro では、設定からご自身の iCloud アカウントにデータをアップロードしたり、iCloud から端末に復元したりできます。使うのはお客様個人の iCloud で、開発者のサーバーを経由することはありません。',
        'faq.q7': '対応している言語と端末を教えてください。',
        'faq.a7': '英語、日本語、簡体字中国語、繁体字中国語に対応しています。iPhone と iPad で使え、iOS 16.0 以降が必要です。',
        'footer.privacy': 'プライバシーポリシー',
        'footer.terms': '利用規約',
        'footer.store': 'App Store',
        'footer.support': 'サポートおよび法的情報はプライバシーポリシー・利用規約をご確認ください。'
      },
      alts: {
        'screen-today': 'Oh My Liver の「今日」画面：週間レビュー、本日の進捗リング、習慣リスト',
        'screen-checkin': 'Oh My Liver の「記録」画面：食事チェックインと飲酒なしスイッチ',
        'screen-labs': 'Oh My Liver の検査編集画面：ALT・AST・GGT・血小板の入力と原本写真の添付',
        'screen-trends': 'Oh My Liver の推移グラフ画面：生活習慣・体重・ALT の推移チャート',
        'screen-pdf': 'Oh My Liver の PDF サマリー書き出し画面',
        'screen-pdf-sheet': '書き出された PDF サマリーの見本ページ（検査値テーブルと指標）'
      }
    },

    'zh-Hans': {
      htmlLang: 'zh-Hans',
      title: 'Oh My Liver: iPhone 习惯和化验单记录',
      metaDescription: '在 iPhone 上记录饮食、运动、睡眠、体重和 ALT、AST、GGT 等化验数值，查看趋势并导出 PDF。数据保存在本机；Pro 可选择备份到你自己的 iCloud。',
      imgPrefix: 'assets/zh/',
      badgeCode: 'zh',
      badgeAlt: 'App Store 下载',
      badgeAria: '在 App Store 下载 Oh My Liver',
      text: {
        'nav.features': '核心功能',
        'nav.pro': 'Pro 会员',
        'nav.articles': '文章',
        'nav.privacy': '隐私政策',
        'nav.terms': '服务条款',
        'hero.eyebrow': '数据仅留本机 · iPhone',
        'hero.lead': '把日常习惯和化验数值，安静地放在一起看。',
        'hero.desc': '记录饮食、运动、睡眠、体重以及 ALT、AST、GGT 等化验数值，查看长期趋势并导出 PDF 汇总；所有数据默认保存在你的 iPhone 里，Pro 可选择备份到你自己的 iCloud。',
        'hero.meta1': '所有数据保存在你的 iPhone 本机',
        'hero.meta2': '免费下载 · Pro 新订阅用户免费试用 7 天',
        'intro.kicker': '安静、私密的个人记录',
        'intro.heading': '适合想把生活习惯和检验数字放在一起对照查看的人。',
        'intro.lead': '不必把饮食笔记、体重表格和化验单照片分散在多个工具里。Oh My Liver 把日常打卡与历次化验记录整理在同一条本机时间线上，方便随时回顾。',
        'pillar1.title': '仅保存在你的 iPhone 里',
        'pillar1.desc': '日常记录、身体指标、化验数值与原图默认保存在本机数据库中，没有开发者服务器；Pro 可选择备份到你自己的 iCloud。',
        'pillar2.title': '无需注册账号',
        'pillar2.desc': '打开即可记录，不强制登录、不做第三方行为追踪；如需备份，可通过你自己的 Apple iCloud 整机备份完成。',
        'pillar3.title': '清晰可追溯的历史记录',
        'pillar3.desc': '按周、按月回看习惯与化验变化，需要保存留档或就诊翻看时，可随时导出结构化 PDF 汇总。',
        'disclaimer.lead': '重要说明：',
        'disclaimer.body': '本应用仅用于日常记录与数据整理，并非诊断或医疗工具，不能替代医生建议。',
        'f1.index': '01 · 每日记录',
        'f1.title': '饮食、运动、睡眠与体重，几秒完成打卡。',
        'f1.desc': '每天轻点即可记录饮食结构、是否饮酒、睡眠时长、体重与腰围，并支持按需同步 Apple 健康中的步数数据。',
        'f1.li1': '快捷饮食勾选与「今日不饮酒」开关，减少录入负担',
        'f1.li2': '可选同步 Apple 健康步数，并手动记录体重与睡眠',
        'f1.li3': '支持按个人节奏自定义每日目标，全部留在本机',
        'f2.index': '02 · 化验数值',
        'f2.title': '历次化验单与原图，集中在一条时间线。',
        'f2.desc': '按检查日期录入 ALT、AST、GGT、血小板、血脂、血糖等常见数值，同时拍照留存化验单或 B 超单原图，翻查时不遗漏。',
        'f2.li1': '结构化录入 ALT、AST、GGT、血小板、血脂与血糖等指标',
        'f2.li2': '支持上传化验单或检查报告原图，加密保存在本机',
        'f2.li3': '支持不同日期检验记录的对照查看',
        'f3.index': '03 · 趋势图表 · Pro',
        'f3.title': '把长期趋势画出来，一目了然。',
        'f3.desc': '将体重、腰围、日常打卡情况与化验数值按时间轴绘成清晰图表。图表仅供自己对照回顾，不构成任何医学诊断。',
        'f3.li1': '体重、ALT 与日常习惯在同一时间轴上对照展示',
        'f3.li2': '克制清晰的视觉样式，方便查看跨月变化',
        'f3.li3': '包含在 Oh My Liver Pro 中（新订阅用户免费试用 7 天）',
        'f4.index': '04 · PDF 汇总 · Pro',
        'f4.title': '随时导出一份整洁的 PDF 汇总。',
        'f4.desc': '将近期打卡汇总、核心化验数值表与趋势图排版为清晰的 PDF 文档，方便自己归档保存，或在复诊时翻看沟通。',
        'f4.li1': '100% 在你的 iPhone 本机生成，除非主动分享，文件不会离开设备',
        'f4.li2': '汇总打卡情况、化验数值表与趋势图表，版式适合阅读与打印',
        'f4.li3': '支持通过隔空投送、文件 App 保存或直接打印',
        'pro.kicker': '清晰的功能划分',
        'pro.heading': '免费开始记录，按需升级 Pro 解锁趋势图与 PDF 导出。',
        'pro.lead': '下载即可免费使用每日记录与本机数据存储；Oh My Liver Pro 解锁趋势图表与 PDF 导出，新订阅用户可免费试用 7 天。',
        'pro.free.label': '免费包含',
        'pro.free.title': '每日记录与本机存储',
        'pro.free.sub': '满足日常习惯打卡与本地记录留存。',
        'pro.free.li1': '饮食、运动、睡眠、体重、腰围与控酒每日记录',
        'pro.free.li2': '可选同步 Apple 健康步数',
        'pro.free.li3': '化验数值录入与原图本机加密保存',
        'pro.paid.label': 'Oh My Liver Pro · 新订阅免费试用 7 天',
        'pro.paid.title': '趋势图表与 PDF 导出',
        'pro.paid.sub': '适合长期回顾数据趋势，以及需要整理导出 PDF 汇总的人。',
        'pro.paid.li1': '体重、习惯与化验指标的完整长期趋势图',
        'pro.paid.li2': '本机生成可打印、可分享的 PDF 数据汇总',
        'pro.paid.li3': '新订阅用户可免费试用 7 天，随时可在 App Store 账户设置中管理或取消',
        'pro.cta.note': '适用于 iPhone（App Store 下载）。订阅通过你的 Apple ID 管理，可随时取消。',
        'faq.title': '常见问题',
        'faq.q1': '我的数据存在哪里？会上传吗？',
        'faq.a1': '所有数据只存在你的设备上。化验单照片在本机加密保存。除了内购，以及 Pro 可选的、备份到你自己 iCloud 的功能，App 不联网，也没有使用第三方 SDK。',
        'faq.q2': '需要注册或登录账号吗？',
        'faq.a2': '不需要。打开就能开始记录，不用注册。',
        'faq.q3': '免费版和 Pro 有什么区别？',
        'faq.a3': 'App 可以免费下载。免费版包括每日习惯打卡、苹果健康步数同步、FIB-4 数值展示和桌面小组件，化验记录最多可以录 3 条。Pro 的化验记录不限条数，还包括趋势图表、PDF 汇总导出、两次化验对比、7 天复盘，以及 iCloud 备份和恢复。Pro 是年度订阅，新用户有 7 天免费试用。',
        'faq.q4': 'Oh My Liver 是医疗或诊断工具吗？',
        'faq.a4': '不是。它是用来记录和整理你自己数据的工具，不用于诊断，也不能替代医生的建议。',
        'faq.q5': '可以记录哪些内容？能导出吗？',
        'faq.a5': '可以记录饮食、运动、睡眠、体重和腰围，可选择同步苹果健康的步数，也可以按检查日期录入 ALT、AST、GGT、血脂、血糖等化验数值，并附上化验单照片。Pro 可以导出 PDF 汇总，PDF 在你的设备上生成。',
        'faq.q6': '可以把数据备份到 iCloud 吗？',
        'faq.a6': 'Pro 用户可以在设置里把数据上传到自己的 iCloud 账户，也可以从 iCloud 恢复到本机。用的是你个人的 iCloud，不经过开发者的服务器。',
        'faq.q7': 'App 支持哪些语言和设备？',
        'faq.a7': 'App 支持英文、日文、简体中文和繁体中文，可在 iPhone 和 iPad 上使用，需要 iOS 16.0 或更高版本。',
        'footer.privacy': '隐私政策',
        'footer.terms': '服务条款',
        'footer.store': 'App Store',
        'footer.support': '支持与法律条款详情请查看隐私政策与服务条款页面。'
      },
      alts: {
        'screen-today': 'Oh My Liver 今日总览界面：本周回顾、今日进度环与每日任务列表',
        'screen-checkin': 'Oh My Liver 每日记录界面：饮食勾选与今日不饮酒开关',
        'screen-labs': 'Oh My Liver 化验单录入界面：ALT、AST、GGT、血小板与原图上传',
        'screen-trends': 'Oh My Liver 趋势图界面：生活习惯、体重与 ALT 变化曲线',
        'screen-pdf': 'Oh My Liver PDF 报告导出界面',
        'screen-pdf-sheet': '本机生成的 PDF 汇总样张：包含核心指标与化验数值表'
      }
    },

    'zh-Hant': {
      htmlLang: 'zh-Hant',
      title: 'Oh My Liver: iPhone 習慣與檢驗單記錄',
      metaDescription: '在 iPhone 上記錄飲食、運動、睡眠、體重與 ALT、AST、GGT 等檢驗數值，查看趨勢並匯出 PDF。資料保存在本機，不上傳雲端。',
      imgPrefix: 'assets/zh/',
      badgeCode: 'zh-tw',
      badgeAlt: '於 App Store 下載',
      badgeAria: '於 App Store 下載 Oh My Liver',
      text: {
        'nav.features': '核心功能',
        'nav.pro': 'Pro 方案',
        'nav.articles': '文章',
        'nav.privacy': '隱私權政策',
        'nav.terms': '服務條款',
        'hero.eyebrow': '資料僅留本機 · iPhone',
        'hero.lead': '把日常習慣與檢驗數值，安靜地放在一起看。',
        'hero.desc': '記錄飲食、運動、睡眠、體重以及 ALT、AST、GGT 等檢驗數值，查看長期趨勢並匯出 PDF 彙總；所有資料僅保存在你的 iPhone 裡，不上傳雲端。',
        'hero.meta1': '所有資料保存在你的 iPhone 本機',
        'hero.meta2': '免費下載 · Pro 新訂閱用戶享 7 天免費試用',
        'intro.kicker': '安靜、私密的個人記錄',
        'intro.heading': '適合想把生活習慣與檢驗數字放在一起對照查看的人。',
        'intro.lead': '不必將飲食筆記、體重表格與檢驗單照片分散在多個工具裡。Oh My Liver 將日常打卡與歷次檢驗記錄整理在同一條本機時間線上，方便隨時回顧。',
        'pillar1.title': '僅保存在你的 iPhone 裡',
        'pillar1.desc': '日常記錄、身體指標、檢驗數值與報告照片皆保存在本機資料庫中，沒有後端伺服器，也不會上傳到雲端。',
        'pillar2.title': '無需註冊帳號',
        'pillar2.desc': '開啟即可開始記錄，無需登入、不做第三方行為追蹤；如需備份，可透過你自己的 Apple iCloud 整機備份完成。',
        'pillar3.title': '清晰可回溯的歷史記錄',
        'pillar3.desc': '按週、按月回看習慣與檢驗變化，需要留存備份或就診翻閱時，可隨時匯出結構化 PDF 彙總。',
        'disclaimer.lead': '重要說明：',
        'disclaimer.body': '本應用僅供日常記錄與資料整理，並非診斷或醫療工具，不能取代醫師建議。',
        'f1.index': '01 · 每日記錄',
        'f1.title': '飲食、運動、睡眠與體重，幾秒完成打卡。',
        'f1.desc': '每天輕點即可記錄飲食選擇、無酒精日、睡眠時長、體重與腰圍，並支援依需要同步 Apple 健康的步數資料。',
        'f1.li1': '快捷飲食勾選與「今日不飲酒」開關，降低記錄負擔',
        'f1.li2': '可選同步 Apple 健康步數，並手動記錄體重與睡眠',
        'f1.li3': '支援依個人節奏自訂每日目標，全部留在本機',
        'f2.index': '02 · 檢驗數值',
        'f2.title': '歷次檢驗單與原圖，集中在一條時間線。',
        'f2.desc': '依檢查日期輸入 ALT、AST、GGT、血小板、血脂、血糖等常見數值，同時拍照保存檢驗單或超音波報告原圖，查閱時不遺漏。',
        'f2.li1': '結構化記錄 ALT、AST、GGT、血小板、血脂與血糖等指標',
        'f2.li2': '支援附加檢驗單或檢查報告原圖，加密保存在本機',
        'f2.li3': '支援不同日期檢驗記錄的對照查看',
        'f3.index': '03 · 趨勢圖表 · Pro',
        'f3.title': '把長期趨勢畫出來，一目了然。',
        'f3.desc': '將體重、腰圍、日常打卡情況與檢驗數值依時間軸繪製成清晰圖表。圖表僅供自己對照回顧，不構成任何醫學診斷。',
        'f3.li1': '體重、ALT 與日常習慣在同一時間軸上對照呈現',
        'f3.li2': '克制清晰的視覺設計，方便閱讀跨月變化',
        'f3.li3': '包含於 Oh My Liver Pro（新訂閱用戶免費試用 7 天）',
        'f4.index': '04 · PDF 彙總 · Pro',
        'f4.title': '隨時匯出一份整潔的 PDF 彙總。',
        'f4.desc': '將近期打卡摘要、核心檢驗數值表與趨勢圖排版為清晰的 PDF 文件，方便自行歸檔保存，或在回診時翻閱參考。',
        'f4.li1': '100% 在你的 iPhone 本機生成，除非主動分享，檔案不會離開裝置',
        'f4.li2': '彙整打卡摘要、檢驗數值表與趨勢圖表，版面適合閱讀與列印',
        'f4.li3': '支援透過 AirDrop、「檔案」儲存或直接列印',
        'pro.kicker': '清晰的功能劃分',
        'pro.heading': '免費開始記錄，依需求升級 Pro 解鎖趨勢圖與 PDF 匯出。',
        'pro.lead': '下載即可免費使用每日記錄與本機資料儲存；Oh My Liver Pro 解鎖趨勢圖表與 PDF 匯出，新訂閱用戶可免費試用 7 天。',
        'pro.free.label': '免費包含',
        'pro.free.title': '每日記錄與本機儲存',
        'pro.free.sub': '滿足日常習慣打卡與本機記錄留存。',
        'pro.free.li1': '飲食、運動、睡眠、體重、腰圍與無酒精每日記錄',
        'pro.free.li2': '可選同步 Apple 健康步數',
        'pro.free.li3': '檢驗數值輸入與原圖本機加密保存',
        'pro.paid.label': 'Oh My Liver Pro · 新訂閱免費試用 7 天',
        'pro.paid.title': '趨勢圖表與 PDF 匯出',
        'pro.paid.sub': '適合長期回顧資料趨勢，以及需要整理匯出 PDF 彙總的人。',
        'pro.paid.li1': '體重、習慣與檢驗指標的完整長期趨勢圖',
        'pro.paid.li2': '本機生成可列印、可分享的 PDF 資料彙總',
        'pro.paid.li3': '新訂閱用戶可免費試用 7 天，隨時可於 App Store 帳號設定中管理或取消',
        'pro.cta.note': '適用於 iPhone（App Store 下載）。訂閱透過你的 Apple ID 管理，可隨時取消。',
        'faq.title': '常見問題',
        'faq.q1': '我的資料存在哪裡？會上傳嗎？',
        'faq.a1': '所有資料只存在你的裝置上。檢驗單照片在本機加密保存。除了 App 內購買，以及 Pro 可選擇的、備份到你自己 iCloud 的功能，App 不會連網，也沒有使用第三方 SDK。',
        'faq.q2': '需要註冊或登入帳號嗎？',
        'faq.a2': '不需要。打開就能開始記錄，不用註冊。',
        'faq.q3': '免費版和 Pro 有什麼不同？',
        'faq.a3': 'App 可以免費下載。免費版包括每日習慣打卡、Apple 健康步數同步、FIB-4 數值顯示和主畫面小工具，檢驗記錄最多可以記 3 筆。Pro 的檢驗記錄不限筆數，還包括趨勢圖表、PDF 彙總匯出、兩次檢驗對比、7 天回顧，以及 iCloud 備份和還原。Pro 是年度訂閱，新用戶有 7 天免費試用。',
        'faq.q4': 'Oh My Liver 是醫療或診斷工具嗎？',
        'faq.a4': '不是。它是用來記錄和整理你自己資料的工具，不用於診斷，也不能取代醫師的建議。',
        'faq.q5': '可以記錄哪些內容？能匯出嗎？',
        'faq.a5': '可以記錄飲食、運動、睡眠、體重和腰圍，可以選擇同步 Apple 健康的步數，也可以按檢查日期輸入 ALT、AST、GGT、血脂、血糖等檢驗數值，並附上檢驗單照片。Pro 可以匯出 PDF 彙總，PDF 在你的裝置上產生。',
        'faq.q6': '可以把資料備份到 iCloud 嗎？',
        'faq.a6': 'Pro 用戶可以在設定裡把資料上傳到自己的 iCloud 帳戶，也可以從 iCloud 還原到本機。使用的是你個人的 iCloud，不會經過開發者的伺服器。',
        'faq.q7': 'App 支援哪些語言和裝置？',
        'faq.a7': 'App 支援英文、日文、簡體中文和繁體中文，可以在 iPhone 和 iPad 上使用，需要 iOS 16.0 或以上版本。',
        'footer.privacy': '隱私權政策',
        'footer.terms': '服務條款',
        'footer.store': 'App Store',
        'footer.support': '支援與法律條款詳情請參閱隱私權政策與服務條款頁面。'
      },
      alts: {
        'screen-today': 'Oh My Liver 今日總覽畫面：本週回顧、今日進度環與每日任務清單',
        'screen-checkin': 'Oh My Liver 每日記錄畫面：飲食勾選與今日不飲酒開關',
        'screen-labs': 'Oh My Liver 檢驗單輸入畫面：ALT、AST、GGT、血小板與原圖上傳',
        'screen-trends': 'Oh My Liver 趨勢圖畫面：生活習慣、體重與 ALT 變化曲線',
        'screen-pdf': 'Oh My Liver PDF 報告匯出畫面',
        'screen-pdf-sheet': '本機生成的 PDF 彙總樣張：包含核心指標與檢驗數值表'
      }
    }
  };

  function normalizeLang(raw) {
    if (!raw) return null;
    var s = String(raw).trim().toLowerCase();
    if (s === 'en' || s.indexOf('en-') === 0) return 'en';
    if (s === 'ja' || s.indexOf('ja-') === 0) return 'ja';
    if (s === 'zh-hant' || s === 'zh-tw' || s === 'zh-hk' || s === 'zh-mo') return 'zh-Hant';
    if (s === 'zh' || s === 'zh-hans' || s === 'zh-cn' || s === 'zh-sg') return 'zh-Hans';
    return null;
  }

  function applyLang(lang, persist, updateUrl) {
    var code = TRANSLATIONS[lang] ? lang : 'en';
    var pack = TRANSLATIONS[code];

    document.documentElement.lang = pack.htmlLang;
    document.body.classList.remove('lang-en', 'lang-ja', 'lang-zh-hans', 'lang-zh-hant');
    document.body.classList.add('lang-' + code.toLowerCase());

    document.title = pack.title;
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', pack.metaDescription);

    // Update all text nodes
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      if (Object.prototype.hasOwnProperty.call(pack.text, key)) {
        nodes[i].textContent = pack.text[key];
      }
    }

    // Update localized 1.0.7 screenshots
    var screens = document.querySelectorAll('[data-screen]');
    for (var j = 0; j < screens.length; j++) {
      var name = screens[j].getAttribute('data-screen');
      var nextSrc = pack.imgPrefix + name + '.webp';
      if (screens[j].getAttribute('src') !== nextSrc) {
        screens[j].setAttribute('src', nextSrc);
      }
      if (pack.alts[name]) {
        screens[j].setAttribute('alt', pack.alts[name]);
      }
    }

    // Update dynamic App Store badges (Hero + Pro)
    var badgeImgs = document.querySelectorAll('[data-badge-theme]');
    for (var k = 0; k < badgeImgs.length; k++) {
      var theme = badgeImgs[k].getAttribute('data-badge-theme');
      var badgeSrc = 'assets/badges/app-store-' + pack.badgeCode + '-' + theme + '.svg';
      if (badgeImgs[k].getAttribute('src') !== badgeSrc) {
        badgeImgs[k].setAttribute('src', badgeSrc);
      }
      badgeImgs[k].setAttribute('alt', pack.badgeAlt);
    }

    var badgeLinks = document.querySelectorAll('[data-badge-link]');
    for (var m = 0; m < badgeLinks.length; m++) {
      badgeLinks[m].setAttribute('aria-label', pack.badgeAria);
    }

    // Update language switcher button states
    var btns = document.querySelectorAll('[data-set-lang]');
    for (var n = 0; n < btns.length; n++) {
      var isCurrent = btns[n].getAttribute('data-set-lang') === code;
      btns[n].classList.toggle('is-active', isCurrent);
      btns[n].setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
    }

    if (persist) {
      try {
        localStorage.setItem('siteLang', code);
        // Keep privacy.html and terms.html (which read 'preferredLang': 'en'|'ja'|'zh') in sync
        localStorage.setItem('preferredLang', code.indexOf('zh') === 0 ? 'zh' : code);
      } catch (e) {}
    }

    if (updateUrl && window.history && window.history.replaceState) {
      try {
        var url = new URL(window.location.href);
        if (code === 'en') url.searchParams.delete('lang');
        else url.searchParams.set('lang', code);
        window.history.replaceState(null, '', url.pathname + url.search + url.hash);
      } catch (e) {}
    }
  }

  // Wire up switcher buttons (top bar + bottom overview quick links)
  document.addEventListener('click', function (ev) {
    var btn = ev.target.closest('[data-set-lang]');
    if (!btn) return;
    var targetLang = btn.getAttribute('data-set-lang');
    applyLang(targetLang, true, true);
    if (btn.hasAttribute('data-scroll-top')) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  // Initial language resolution: ?lang= param -> saved siteLang -> default EN
  var urlLang = null;
  try {
    urlLang = normalizeLang(new URLSearchParams(window.location.search).get('lang'));
  } catch (e) {}

  var savedLang = null;
  try {
    savedLang = normalizeLang(localStorage.getItem('siteLang'));
  } catch (e) {}

  var initialLang = urlLang || savedLang || 'en';
  if (initialLang !== 'en' || urlLang) {
    applyLang(initialLang, Boolean(urlLang), false);
  } else {
    // Ensure button state is set cleanly for EN without mutating DOM unnecessarily
    var btns = document.querySelectorAll('[data-set-lang]');
    for (var b = 0; b < btns.length; b++) {
      var active = btns[b].getAttribute('data-set-lang') === 'en';
      btns[b].classList.toggle('is-active', active);
      btns[b].setAttribute('aria-pressed', active ? 'true' : 'false');
    }
  }
})();
