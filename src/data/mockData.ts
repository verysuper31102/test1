import { LicenseInfo, NewsItem, ServiceCategory, JobPosting, ResourceItem, FAQItem, BranchOffice } from '../types';

export const COMPANY_LICENSE: LicenseInfo = {
  permitNumber: "私署許可字第 3288 號",
  grade: "勞動部評鑑 A 級特優機構",
  companyName: "誠信立案就業服務股份有限公司",
  issueDate: "2010 年 03 月 15 日",
  expiryDate: "2028 年 03 月 14 日",
  capital: "新臺幣 50,000,000 元",
  responsiblePerson: "張正德 (具高級就業服務專業人員證照)"
};

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: "news-1",
    title: "【重點法規】2026年最新基本工資調整，移工薪資與勞健保投保金額更新說明",
    date: "2026-07-15",
    category: "政策法規",
    summary: "勞動部最新公告基本工資調漲，相關勞健保扣繳基準表與雇主人事成本試算懶人包出爐。",
    content: "因應基本工資調升，本機構特別彙整雇主申辦移工所需之每月薪資發放規範、勞健保雇主負擔與勞工自負額明細。詳細對照表可至檔案下載區下載。",
    isImportant: true
  },
  {
    id: "news-2",
    title: "【看護申請新制】家庭看護移工多元免評估條款適用對象擴大解析",
    date: "2026-06-28",
    category: "移工最新規定",
    summary: "針對80歲以上長者或特定身心障礙者，免巴氏量表申辦外籍看護之完整手續說明。",
    content: "為簡化高齡家庭照顧負擔，勞動部擴大免重覆評估對象，包含初次申請或重新招募。本公司提供全台免費到府評估與送件諮詢服務。",
    isImportant: true
  },
  {
    id: "news-3",
    title: "【企業專案】製造業 3K 5級制配額評估與留用外國中階技術人力政策",
    date: "2026-05-20",
    category: "雇主指南",
    summary: "協助製造業企業轉型升級，評估附加案增額移工配額及轉任中階技術人力（無工作年限限制）。",
    content: "資深移工符合條件可轉任「中階技術人力」，雇主免繳就業安定費，且不受在台最長12年工作限制，協助企業留住核心技術幹部。",
    isImportant: false
  },
  {
    id: "news-4",
    title: "【榮譽榜】本機構榮獲勞動部 114 年度就業服務機構評鑑 最高等級「A級機構」",
    date: "2026-04-10",
    category: "機構公告",
    summary: "連續十年榮獲 A 級特優評鑑，專業品質與雙語輔導服務獲得政府機關高度肯定。",
    content: "感謝廣大雇主與求職夥伴的信任！我們將持續秉持「合法、透明、安心、效率」理念，提供最高品質的媒合與後續照顧服務。",
    isImportant: false
  }
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "foreign-workers",
    title: "外國人引進與生活管理",
    subtitle: "合法合規 ‧ 源頭嚴選 ‧ 雙語生活輔導",
    icon: "Users",
    description: "提供製造業、營造業、農業及家庭/機構看護幫傭之專業外籍移工引進與全方位生活照顧。",
    features: ["四國海外直接選工與視訊面試", "專業雙語專員到廠/到府輔導", "24hr 緊急應變與法令諮詢", "離境退稅與期滿續聘申辦"],
    targetAudience: "B2B",
    subServices: [
      {
        name: "製造業 & 科技業移工",
        description: "針對 3K5級制、高科技製造廠人力需求，提供客製化面試與專業技術訓練。",
        tags: ["3K5級制", "附加案增額", "廠區宿舍管理"]
      },
      {
        name: "營造業 & 公共工程移工",
        description: "配合國家公共工程與大型民間建案，專案申請營造移工配額與現場安全講習。",
        tags: ["公共工程", "民間建案", "工安雙語講習"]
      },
      {
        name: "機構 & 家庭看護 / 幫傭",
        description: "針對長期照護、長者護理與家庭照顧，精選具備護理底子或受訓合格看護工。",
        tags: ["長照看護", "免巴氏量表諮詢", "到府指導"]
      },
      {
        name: "農業與農糧加工移工",
        description: "因應農業季節性勞力短缺，合法申辦農事、溫室栽培及畜牧養殖外籍人力。",
        tags: ["農業外勞", "季節性派遣", "農會專案"]
      }
    ]
  },
  {
    id: "domestic-talents",
    title: "本國人才媒合與派遣",
    subtitle: "精準獵才 ‧ 靈活派遣 ‧ 高效招募",
    icon: "Briefcase",
    description: "為企業量身打造本土關鍵人才招募方案，涵蓋中高階主管獵才與基層短期派遣服務。",
    features: ["嚴謹人資履歷審查與背景調查", "快速遞補短期人力缺口", "合規勞健保與勞退管理", "降低企業試錯與招募成本"],
    targetAudience: "BOTH",
    subServices: [
      {
        name: "中高階主管 & 專業技術獵才",
        description: "深耕科技、製造、醫療與服務業，為企業尋訪急需之關鍵經營與工程人才。",
        tags: ["獵頭服務", "高階人才", "背景調查"]
      },
      {
        name: "企業短期派遣與專案包攬",
        description: "彈性應對旺季訂單與臨時代班，提供合規派遣人力管理與薪酬代發服務。",
        tags: ["短期派遣", "薪酬代算", "靈活人力"]
      },
      {
        name: "本國求職媒合與職涯轉介",
        description: "免費為本國求職者提供職缺媒合、履歷健檢與政府免費職業訓練轉介。",
        tags: ["求職免費", "職涯諮詢", "政府補助"]
      }
    ]
  },
  {
    id: "compliance-consulting",
    title: "企業勞動法規與配額諮詢",
    subtitle: "風險控管 ‧ 配額最佳化 ‧ 政府補助申請",
    icon: "ShieldCheck",
    description: "協助企業掌握最新勞基法、移工管理法規，並進行移工配額試算與補助極大化。",
    features: ["企業外勞配額上限試算評估", "勞動檢查合規輔導與實務健檢", "中階技術人力轉任諮詢", "雇主僱用獎勵金等補助申請"],
    targetAudience: "B2B",
    subServices: [
      {
        name: "移工配額上限與 3K 附加案試算",
        description: "精算企業本國投保人數與最適移工引進配額，降低企業繳納就業安定費成本。",
        tags: ["配額試算", "3K附加案", "成本優化"]
      },
      {
        name: "移工留用中階技術人力專案",
        description: "協助將工作滿6年資深優秀移工轉任中階技術人員，解鎖最長工作年限限制。",
        tags: ["中階技術", "免就安費", "永久留才"]
      },
      {
        name: "勞檢防禦與企業人事法規顧問",
        description: "排查企業出勤紀錄、工資清冊與外勞管理規範，降低違規裁罰風險。",
        tags: ["勞檢輔導", "工資清冊", "法律顧問"]
      }
    ]
  }
];

export const JOB_POSTINGS: JobPosting[] = [
  {
    id: "job-1",
    title: "科技製造廠 - 自動化設備技術員 (含本國/雙語人才)",
    category: "製造業",
    location: "新竹科學園區",
    salary: "月薪 38,000 ~ 48,000 元 (輪班津貼另計)",
    requirements: ["專科以上電子/機械相關", "具備基本設備維修經驗", "細心、可配合輪班"],
    description: "負責晶圓與封裝產線自動化機台操作、維護與故障排除，享完善三節獎金與勞健保。",
    isForeignWorkerFriendly: false,
    postedDate: "2026-07-20"
  },
  {
    id: "job-2",
    title: "精密金屬加工廠 - CNC操作技術員 (歡迎合規轉聘移工)",
    category: "製造業",
    location: "台中市西屯區工業區",
    salary: "月薪 32,000 ~ 42,000 元 (加班費依勞基法)",
    requirements: ["具CNC車床或銑床經驗佳", "肯學習、態度認真", "中文或基本英文溝通"],
    description: "金屬零件加工與量測，提供宿舍補助與免費工作餐，歡迎轉換雇主之合格移工面試。",
    isForeignWorkerFriendly: true,
    postedDate: "2026-07-18"
  },
  {
    id: "job-3",
    title: "大型醫療機構 - 專照機構護理師 / 照服員",
    category: "看護幫傭",
    location: "台北市士林區",
    salary: "月薪 36,000 ~ 45,000 元",
    requirements: ["具照顧服務員結業證書或護士證照", "對長者具耐性與愛心"],
    description: "照顧機構內長者日常生活、給藥與體徵紀錄，排班制，享年終獎金與進修補助。",
    isForeignWorkerFriendly: true,
    postedDate: "2026-07-15"
  },
  {
    id: "job-4",
    title: "國家級公共工程 - 營造土木現場施工人員",
    category: "營造業",
    location: "高雄市小港區",
    salary: "日薪 2,200 ~ 3,000 元",
    requirements: ["具營造工地安全講習卡", "刻苦耐勞、具團隊合作精神"],
    description: "負責鋼筋綁扎、模板搭設或基礎土木施工，提供工地安全防護配備與團體保險。",
    isForeignWorkerFriendly: true,
    postedDate: "2026-07-10"
  },
  {
    id: "job-5",
    title: "外籍移工雙語生活輔導員 (印尼語 / 越南語專長)",
    category: "本國中高階",
    location: "桃園市中壢區",
    salary: "月薪 38,000 ~ 50,000 元",
    requirements: ["精通印尼語或越南語聽說讀寫", "具汽車駕照", "具就業服務專業人員證照優先錄用"],
    description: "負責派駐廠區移工生活輔導、醫療陪診、勞資溝通翻譯與文件翻譯申辦作業。",
    isForeignWorkerFriendly: false,
    postedDate: "2026-07-22"
  }
];

export const RESOURCE_ITEMS: ResourceItem[] = [
  {
    id: "res-1",
    title: "私立就業服務機構委任契約書 (勞動部標準範本)",
    category: "委任契約",
    fileSize: "1.2 MB",
    format: "PDF",
    description: "含雇主與服務機構權利義務說明、收費標準明細表及不符規定之解約退費條款。",
    downloadUrl: "#"
  },
  {
    id: "res-2",
    title: "雇主申請聘僱外國人招募許可授權書與委託書",
    category: "委任契約",
    fileSize: "850 KB",
    format: "PDF",
    description: "企業或家庭雇主委托本機構向勞動部勞動力發展署申辦各項招募許可之授權文件。",
    downloadUrl: "#"
  },
  {
    id: "res-3",
    title: "家庭看護工病症及失能診斷證明書 (包含免評估適用表)",
    category: "醫療評估",
    fileSize: "2.1 MB",
    format: "PDF",
    description: "最新版醫療機構評估病症與失能診斷表，附 80 歲以上長者免評估適用對象對照指南。",
    downloadUrl: "#"
  },
  {
    id: "res-4",
    title: "本國求職者登記表 & 個人履歷格式",
    category: "求職表單",
    fileSize: "450 KB",
    format: "PDF",
    description: "提供求職者填寫個人經歷、技能專長與期望薪資，上傳後由專人為您免費媒合優質職缺。",
    downloadUrl: "#"
  },
  {
    id: "res-5",
    title: "外籍移工在台生活須知與權益手冊 (四國多語版)",
    category: "生活指南",
    fileSize: "5.4 MB",
    format: "PDF",
    description: "涵蓋印尼文、越南文、泰文、英文與中文之在台法律權益、1955專線申訴、健保使用及薪資單核對指南。",
    downloadUrl: "#"
  },
  {
    id: "res-6",
    title: "製造業 3K5級制外勞配額試算表與申請自我檢核清單",
    category: "政府法規",
    fileSize: "1.8 MB",
    format: "PDF",
    description: "收錄工業局審查標準、Extra 附加案比例扣繳標準與公司勞保人數檢核作業流程圖。",
    downloadUrl: "#"
  }
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: "faq-1",
    category: "雇主申辦",
    question: "委託貴公司辦理外籍移工引進，需要準備哪些文件？大概要多久時間？",
    answer: "製造業雇主需準備公司登記證、工廠登記證、最近一期勞保投保人數證明；家庭看護則需病症診斷證明書或身心障礙證明。從提出申請、國內求職登記、勞動部招募許可到國外選工入境，一般製造業約需 45-60 天，家庭看護約需 30-45 天。我們提供專人全流程免費代辦顧問服務。"
  },
  {
    id: "faq-2",
    category: "移工費用與權益",
    question: "貴機構的收費標準為何？是否有政府規範的透明標準？",
    answer: "本機構嚴格遵循勞動部公告之《私立就業服務機構收費簡章》，絕不向雇主或移工超收任何法定外費用。雇主服務費與代辦費皆明訂於委任契約中；移工端僅收取法定服務費，且提供項目明確之中文與母語收據，絕對透明合規。"
  },
  {
    id: "faq-3",
    category: "管理與轉換",
    question: "移工入境後若發生適應不良、語言不通或工作態度問題，該如何處理？",
    answer: "我們配有專職印/越/菲/泰四國雙語輔導員，入境第一時間即提供生活與工作規則講習。若發生溝通障礙或適應問題，輔導員會於24小時內到廠或到府進行雙語協調；若經多次輔導仍不符需求，我們亦協助辦理合法合意轉換雇主或遞補程序。"
  },
  {
    id: "faq-4",
    category: "法規與試算",
    question: "什麼是「3K 5級制」與「Extra 附加案」？企業最高可以申請多少比例的移工？",
    answer: "勞動部將製造業依特定辛苦程度分為 A+(35%)、A(25%)、B(20%)、C(15%)、D(10%) 五個等級。企業可透過額外繳納就業安定費（Extra 附加案）提高 5%~15% 配額，但總移工人數上限不得超過企業僱用本國勞工人數之 40%。您可以使用本站的「移工配額線上試算器」快速評估。"
  },
  {
    id: "faq-5",
    category: "雇主申辦",
    question: "家庭看護移工免巴氏量表（免評估）的適用條件是什麼？",
    answer: "符合以下任一條件者免經巴氏量表評估：1. 被照顧者年滿80歲以上；2. 被照顧者持有特定重度以上身心障礙證明（如失智症、罕見疾病等）；3. 聘僱長照服務滿6個月以上且經評估有繼續照護需求者。歡迎隨時聯繫我們免費檢核診斷資格。"
  },
  {
    id: "faq-6",
    category: "移工費用與權益",
    question: "移工失聯（逃跑）時，雇主的配額會被扣扣多久？該如何處理？",
    answer: "若移工失聯，雇主應於3日內通報勞動部、移民署及警察機關。依最新規定，製造業失聯滿3個月、家庭看護失聯滿1個月（或經雙方合意轉換），雇主即可申請遞補招募許可，免除舊制過長的等待期。我們亦提供完整失聯通報法律程序代辦。"
  }
];

export const BRANCH_OFFICES: BranchOffice[] = [
  {
    id: "taipei",
    city: "台北總公司",
    name: "誠信就業服務 台北總部",
    address: "台北市中山區南京東路二段 108 號 8 樓 (捷運松江南京站 1 號出口)",
    phone: "(02) 2568-3288",
    fax: "(02) 2568-3289",
    email: "service.taipei@integrity-hr.com.tw",
    hours: "週一至週五 08:30 - 18:00 (例假日專線服務)",
    googleMapUrl: "https://maps.google.com/?q=台北市中山區南京東路二段108號",
    manager: "陳副總經理 (資深外勞業務顧問)"
  },
  {
    id: "hsinchu",
    city: "新竹分公司",
    name: "誠信就業服務 竹科營運處",
    address: "新竹市東區光復路一段 576 巷 12 號 (竹科門口 3 分鐘)",
    phone: "(03) 578-8999",
    fax: "(03) 578-8998",
    email: "hsinchu@integrity-hr.com.tw",
    hours: "週一至週五 08:30 - 18:00",
    googleMapUrl: "https://maps.google.com/?q=新竹市東區光復路一段576巷12號",
    manager: "林經理 (科技業 3K 專案顧問)"
  },
  {
    id: "taichung",
    city: "台中分公司",
    name: "誠信就業服務 中部服務中心",
    address: "台中市西屯區台灣大道三段 658 號 12 樓 (台中工業區口)",
    phone: "(04) 2255-6688",
    fax: "(04) 2255-6689",
    email: "taichung@integrity-hr.com.tw",
    hours: "週一至週五 08:30 - 18:00",
    googleMapUrl: "https://maps.google.com/?q=台中市西屯區台灣大道三段658號",
    manager: "黃經理 (製造業與農事移工專員)"
  },
  {
    id: "kaohsiung",
    city: "高雄分公司",
    name: "誠信就業服務 南部營運處",
    address: "高雄市前鎮區中山二路 2 號 15 樓 (捷運獅甲站 3 號出口)",
    phone: "(07) 338-9988",
    fax: "(07) 338-9989",
    email: "kaohsiung@integrity-hr.com.tw",
    hours: "週一至週五 08:30 - 18:00",
    googleMapUrl: "https://maps.google.com/?q=高雄市前鎮區中山二路2號",
    manager: "許經理 (營造業與長照看護專案)"
  }
];

export const MIGRANT_CARE_TRANSLATIONS = {
  'zh-TW': {
    title: "移工關懷與權益保障專區",
    subtitle: "我們致力於為每一位在台灣工作的外籍夥伴提供安心、尊嚴與合法的就業與生活環境。",
    rights: [
      { title: "合法薪資與明細", desc: "每月按時發放薪資，並提供包含母語翻譯之薪資明細表（Pay Slip），扣款項目完全透明。" },
      { title: "勞健保與安全防護", desc: "強制參加全民健康保險與勞工職業災害保險，保障您在台醫療與工作意外權益。" },
      { title: "24小時緊急求助", desc: "本公司提供印/越/菲/泰雙語輔導員專線，協助處理醫療、急難與勞資協調。" },
      { title: "政府1955申訴管道", desc: "勞動部 1955 24小時免付費保護專線，提供免費諮詢、申訴與法律扶助。" }
    ],
    hotlineBanner: "緊急支援專線：(02) 2568-3288 或直撥 1955 免付費專線",
    complaintButton: "線上秘密申訴與關懷登記"
  },
  'en': {
    title: "Migrant Worker Welfare & Rights Center",
    subtitle: "We are committed to providing a safe, respectful, and legal work and living environment for every foreign worker in Taiwan.",
    rights: [
      { title: "Legal Wage & Pay Slip", desc: "Wages paid on time monthly with detailed pay slips in your native language. All deductions strictly legal." },
      { title: "Labor & Health Insurance", desc: "Mandatory participation in National Health Insurance (NHI) and Occupational Accident Insurance." },
      { title: "24/7 Bilingual Helpline", desc: "Direct support from Indonesian, Vietnamese, Filipino, and Thai advisors for emergency and medical assistance." },
      { title: "1955 Hotline Support", desc: "Ministry of Labor 1955 toll-free 24-hour protection hotline for advice, complaints, and legal aid." }
    ],
    hotlineBanner: "Emergency Line: (02) 2568-3288 or Call 1955 Free Protection Hotline",
    complaintButton: "Online Confidential Care & Complaint Form"
  },
  'id': {
    title: "Pusat Kesejahteraan & Hak Pekerja Migran",
    subtitle: "Kami berkomitmen untuk menyediakan lingkungan kerja dan kehidupan yang aman, bermartabat, dan legal bagi setiap pekerja asing di Taiwan.",
    rights: [
      { title: "Gaji Legal & Slip Gaji", desc: "Gaji dibayar tepat waktu setiap bulan dengan slip gaji lengkap dalam Bahasa Indonesia. Rincian potongannya transparan." },
      { title: "Asuransi Kesehatan & Kerja", desc: "Wajib terdaftar Asuransi Kesehatan Nasional (NHI) dan Asuransi Kecelakaan Kerja untuk perlindungan medis Anda." },
      { title: "Layanan Darurat 24 Jam", desc: "Penerjemah Bahasa Indonesia kami siap membantu Anda 24/7 dalam masalah medis, darurat, atau hubungan kerja." },
      { title: "Saluran Pengaduan 1955", desc: "Hotline perlindungan bebas pulsa 24 jam Kementerian Tenaga Kerja 1955 untuk konsultasi dan bantuan hukum." }
    ],
    hotlineBanner: "Saluran Darurat: (02) 2568-3288 atau Hubungi Hotline Bebas Pulsa 1955",
    complaintButton: "Formulir Konsultasi & Pengaduan Rahasia Online"
  },
  'vi': {
    title: "Khu Vực Chăm Sóc & Quyền Lợi Lao Động Nước Ngoài",
    subtitle: "Chúng tôi cam kết mang lại môi trường làm việc và sinh sống an toàn, hợp pháp và tôn trọng cho mọi người lao động nước ngoài tại Đài Loan.",
    rights: [
      { title: "Lương Hợp Pháp & Bảng Lương", desc: "Lương được phát đúng hạn hàng tháng kèm bảng lương chi tiết bằng tiếng Việt. Các khoản khấu trừ hoàn toàn minh bạch." },
      { title: "Bảo Hiểm Y Tế & Lao Động", desc: "Bắt buộc tham gia Bảo hiểm Y tế Toàn dân (NHI) và Bảo hiểm Tai nạn Lao động để bảo vệ sức khỏe và an toàn." },
      { title: "Hỗ Trợ Khẩn Cấp 24/7", desc: "Chuyên viên tư vấn tiếng Việt sẵn sàng hỗ trợ 24/7 về y tế, khẩn cấp và giải quyết tranh chấp lao động." },
      { title: "Đường Dây Nóng 1955", desc: "Đường dây nóng miễn phí 24/7 của Bộ Lao động 1955 cung cấp tư vấn, khiếu nại và trợ giúp pháp lý." }
    ],
    hotlineBanner: "Đường Dây Khẩn Cấp: (02) 2568-3288 hoặc Gọi Miễn Phí 1955",
    complaintButton: "Mẫu Khiếu Nại & Yêu Cầu Hỗ Trợ Bảo Mật Online"
  }
};
