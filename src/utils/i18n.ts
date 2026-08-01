import { Language } from '../types';

export interface UIStringMap {
  nav: {
    home: string;
    services: string;
    calculator: string;
    process: string;
    about: string;
    resources: string;
    migrantCare: string;
    contact: string;
    moreNav: string;
    onlineBook: string;
    permitLabel: string;
    phoneConsult: string;
    calculatorBadge: string;
  };
  hero: {
    govtBadge: string;
    mainTitle1: string;
    mainTitle2: string;
    subtitle: string;
    freeConsultBtn: string;
    calculatorBtn: string;
    checkLicense: string;
    contractGuaranteed: string;
    b2bGateway: string;
    b2bDesc: string;
    localGateway: string;
    localDesc: string;
    toolGateway: string;
    toolDesc: string;
    yearsExp: string;
    successCases: string;
    topGrade: string;
    feeTransparent: string;
  };
  trust: {
    tag: string;
    title: string;
    subtitle: string;
    c1Title: string;
    c1Desc: string;
    c2Title: string;
    c2Desc: string;
    c3Title: string;
    c3Desc: string;
  };
  calculator: {
    tag: string;
    title: string;
    subtitle: string;
  };
  resources: {
    tag: string;
    title: string;
    subtitle: string;
    downloadPdf: string;
    generatingPdf: string;
  };
  contact: {
    tag: string;
    title: string;
    subtitle: string;
    submitBtn: string;
  };
}

export const I18N_STRINGS: Record<Language, UIStringMap> = {
  'zh-TW': {
    nav: {
      home: '首頁',
      services: '服務項目',
      calculator: '配額試算',
      process: '申辦流程',
      about: '關於我們',
      resources: '資源下載',
      migrantCare: '移工關懷',
      contact: '聯絡我們',
      moreNav: '更多專區',
      onlineBook: '線上預約諮詢',
      permitLabel: '許可證：',
      phoneConsult: '諮詢專線：(02) 2568-3288',
      calculatorBadge: '工具',
    },
    hero: {
      govtBadge: '政府合法立案',
      mainTitle1: '專業誠信 ‧ 合規安心',
      mainTitle2: '全方位外勞引進與人才媒合首選',
      subtitle: '深耕台灣人力資源服務超過 20 年，恪遵勞動部法規，提供製造業、營造業、農業及家庭看護之外籍移工引進、雙語生活管理與本國高階人才精準媒合。',
      freeConsultBtn: '免費企業配額與線上諮詢',
      calculatorBtn: '移工配額與天數線上試算',
      checkLicense: '點此查驗勞動部許可證正本與 A 級證書',
      contractGuaranteed: '100% 勞動部定型化契約 ‧ 絕不非法超收',
      b2bGateway: '外國人引進與生活管理',
      b2bDesc: '製造業3K5級制、公共工程與營造業、農業及家庭/機構看護。海外直接源頭面試選工。',
      localGateway: '本國人才媒合與專案派遣',
      localDesc: '中高階主管獵才、基層短期人力派遣、科技與製造業大規模專案招募與薪酬代發。',
      toolGateway: '企業外勞配額與申辦天數試算',
      toolDesc: '線上輸入企業員工人數與產業別，即時評估配額上限，並免費產出客製化申辦文件清單。',
      yearsExp: '政府核准立案深耕經驗',
      successCases: '順利引進與媒合成功人次',
      topGrade: '勞動部機構評鑑最高等級',
      feeTransparent: '費用透明 ‧ 勞動部標準契約',
    },
    trust: {
      tag: '信譽標章 ‧ 政府評鑑 A 級特優',
      title: '恪遵法規 ‧ 100% 費用透明與專業輔導',
      subtitle: '嚴格遵守勞動部私立就業服務機構收費標準，絕不向雇主或移工額外收取非法費用。',
      c1Title: '勞動部連續 10 年 A 級評鑑',
      c1Desc: '合法私署許可字第 3288 號，各項營運與雙語輔導品質均獲最高等級肯定。',
      c2Title: '海外源頭親自面試與專長核對',
      c2Desc: '印尼、越南、菲律賓、泰國四國嚴選合作訓練中心，精準媒合符合需求的人才。',
      c3Title: '24 小時駐廠與到府雙語輔導',
      c3Desc: '配置經驗豐富之母語雙語輔導員，定期訪視、生活適應溝通與急難救助支援。',
    },
    calculator: {
      tag: '線上試算工具 ‧ Legal Quota Estimator',
      title: '外籍移工配額與申辦天數線上試算器',
      subtitle: '輸入企業本國勞保員工人數或家庭需求，即時評估勞動部法定核配上限與文件清單。',
    },
    resources: {
      tag: '表單下載與政策資源 ‧ Resources & Legal Downloads',
      title: '官方表單範本 ‧ 最新勞動法規懶人包',
      subtitle: '免費提供勞動部標準定型化契約、雇主授權書、求職登記表及看護免評估資格說明表，促進資訊公開與實施透明。',
      downloadPdf: '下載 PDF 檔案',
      generatingPdf: '正在生成 PDF 檔案...',
    },
    contact: {
      tag: '線上預約 ‧ Instant Consultation',
      title: '企業配額評估與專案諮詢',
      subtitle: '請填寫您的需求，專業就業服務顧問將於 2 小時內主動與您聯繫並提供免費試算報告。',
      submitBtn: '立即送出免費諮詢需求',
    },
  },

  en: {
    nav: {
      home: 'Home',
      services: 'Services',
      calculator: 'Quota Calculator',
      process: 'Process',
      about: 'About Us',
      resources: 'Downloads',
      migrantCare: 'Worker Welfare',
      contact: 'Contact Us',
      moreNav: 'More',
      onlineBook: 'Book Consultation',
      permitLabel: 'Permit No.:',
      phoneConsult: 'Hotline: +886-2-2568-3288',
      calculatorBadge: 'Tool',
    },
    hero: {
      govtBadge: 'Govt Approved Agency',
      mainTitle1: 'Professional, Honest & Compliant',
      mainTitle2: 'Your Premier Choice for Foreign Worker Recruitment',
      subtitle: 'Over 20 years of HR excellence in Taiwan strictly following Ministry of Labor regulations. Providing manufacturing, construction, agriculture, and home nursing placement with bilingual support.',
      freeConsultBtn: 'Free Quota & Online Consultation',
      calculatorBtn: 'Online Quota & Days Calculator',
      checkLicense: 'Click to Verify Ministry License & A-Grade Certificate',
      contractGuaranteed: '100% Standard Govt Contract ‧ Zero Overcharging',
      b2bGateway: 'Foreign Worker Recruitment & Management',
      b2bDesc: 'Manufacturing 3K 5-tier system, construction, agriculture & home care nursing. Direct overseas interviews.',
      localGateway: 'Local Talent Recruitment & Staffing',
      localDesc: 'Executive headhunting, short-term worker dispatch, tech & manufacturing project recruitment.',
      toolGateway: 'Corporate Quota & Application Timeline Tool',
      toolDesc: 'Enter employee count and industry to calculate maximum legal quota and customized document list.',
      yearsExp: 'Years of Official Licensed Experience',
      successCases: 'Successful Candidate Placements',
      topGrade: 'Highest A-Grade Govt Evaluation',
      feeTransparent: 'Transparent Fees & Standard Contracts',
    },
    trust: {
      tag: 'Quality Mark ‧ A-Grade Agency',
      title: 'Full Compliance ‧ 100% Fee Transparency & Support',
      subtitle: 'Strict adherence to Ministry of Labor fee standards with zero illegal extra charges to employers or workers.',
      c1Title: 'A-Grade Rating for 10 Consecutive Years',
      c1Desc: 'Official License No. 3288 with top ratings in operations, compliance, and bilingual support.',
      c2Title: 'Direct Overseas Sourcing & Skill Verification',
      c2Desc: 'Verified training centers in Indonesia, Vietnam, Philippines, and Thailand for exact job matching.',
      c3Title: '24/7 On-site & Home Bilingual Assistance',
      c3Desc: 'Experienced native bilingual counselors providing regular visits, communication support, and emergency help.',
    },
    calculator: {
      tag: 'Legal Quota Estimator Tool',
      title: 'Migrant Worker Quota & Application Timeline Calculator',
      subtitle: 'Enter your local employee count or care needs to calculate maximum legal foreign worker quotas instantly.',
    },
    resources: {
      tag: 'Resources & Legal Downloads',
      title: 'Official Document Templates & Legal Guidelines',
      subtitle: 'Free standard contracts, power of attorney, job application forms, and nursing assessment guidelines.',
      downloadPdf: 'Download PDF File',
      generatingPdf: 'Generating PDF File...',
    },
    contact: {
      tag: 'Instant Consultation',
      title: 'Corporate Quota Assessment & Booking',
      subtitle: 'Fill out your request and our certified HR advisors will contact you within 2 hours with a free report.',
      submitBtn: 'Submit Free Request Now',
    },
  },

  id: {
    nav: {
      home: 'Beranda',
      services: 'Layanan',
      calculator: 'Kalkulator Kuota',
      process: 'Proses',
      about: 'Tentang Kami',
      resources: 'Unduhan',
      migrantCare: 'Kesejahteraan Pekerja',
      contact: 'Hubungi Kami',
      moreNav: 'Lainnya',
      onlineBook: 'Konsultasi Online',
      permitLabel: 'Izin Resmi:',
      phoneConsult: 'Hotline: +886-2-2568-3288',
      calculatorBadge: 'Alat',
    },
    hero: {
      govtBadge: 'Agensi Resmi Pemerintah',
      mainTitle1: 'Profesional, Jujur & Terpercaya',
      mainTitle2: 'Pilihan Utama Perekrutan Tenaga Kerja Asing',
      subtitle: 'Lebih dari 20 tahun melayani SDM di Taiwan sesuai aturan Kementerian Tenaga Kerja. Menyediakan tenaga manufaktur, konstruksi, pertanian, dan perawat lansia dengan dukungan bilingual.',
      freeConsultBtn: 'Konsultasi Kuota & Online Gratis',
      calculatorBtn: 'Kalkulator Kuota & Hari Online',
      checkLicense: 'Klik untuk Verifikasi Izin Resmi & Sertifikat Peringkat A',
      contractGuaranteed: '100% Kontrak Standar Pemerintah ‧ Bebas Biaya Ilegal',
      b2bGateway: 'Perekrutan & Manajemen Pekerja Asing',
      b2bDesc: 'Manufaktur sistem 3K, konstruksi, pertanian & perawat rumah tangga. Wawancara langsung luar negeri.',
      localGateway: 'Perekrutan & Penyaluran Tenaga Kerja Lokal',
      localDesc: 'Perekrutan eksekutif, penyaluran tenaga kerja jangka pendek, dan rekrutmen proyek industri.',
      toolGateway: 'Kalkulator Kuota Perusahaan & Estimasi Waktu',
      toolDesc: 'Masukkan jumlah karyawan lokal untuk menghitung kuota legal dan dokumen permohonan.',
      yearsExp: 'Tahun Pengalaman Resmi Berizin',
      successCases: 'Penempatan Pekerja Sukses',
      topGrade: 'Peringkat A Terbaik Ketenagakerjaan',
      feeTransparent: 'Biaya Transparan & Kontrak Standar',
    },
    trust: {
      tag: 'Jaminan Kualitas ‧ Agensi Peringkat A',
      title: 'Kepatuhan Hukum ‧ 100% Transparan & Bantuan 24/7',
      subtitle: 'Mematuhi standar biaya Kementerian Tenaga Kerja tanpa pemotongan atau biaya tambahan ilegal.',
      c1Title: 'Peringkat A Berturut-turut Selama 10 Tahun',
      c1Desc: 'Izin Resmi No. 3288 dengan penilaian terbaik dalam operasional dan pendampingan bilingual.',
      c2Title: 'Seleksi Langsung Luar Negeri & Uji Keterampilan',
      c2Desc: 'Bekerja sama dengan pusat pelatihan di Indonesia, Vietnam, Filipina, dan Thailand.',
      c3Title: 'Pendampingan Bilingual 24 Jam di Lokasi Kerja & Rumah',
      c3Desc: 'Penerjemah berpengalaman siap membantu kunjungan rutin, komunikasi, dan kondisi darurat.',
    },
    calculator: {
      tag: 'Alat Estimasi Kuota Resmi',
      title: 'Kalkulator Kuota Pekerja Migran & Estimasi Waktu',
      subtitle: 'Masukkan jumlah karyawan lokal atau kebutuhan keluarga untuk menghitung kuota legal secara instan.',
    },
    resources: {
      tag: 'Unduhan Formulir Resmi & Hukum',
      title: 'Materi Unduhan Formulir & Panduan Hukum Terbaru',
      subtitle: 'Unduh gratis formulir kontrak standar, surat kuasa, pendaftaran kerja, dan panduan perawat.',
      downloadPdf: 'Unduh Berkas PDF',
      generatingPdf: 'Sedang Memproses Berkas PDF...',
    },
    contact: {
      tag: 'Konsultasi Instan',
      title: 'Penilaian Kuota Perusahaan & Konsultasi Proyek',
      subtitle: 'Isi kebutuhan Anda dan konsultan kami akan menghubungi Anda dalam waktu 2 jam.',
      submitBtn: 'Kirim Permohonan Gratis Sekarang',
    },
  },

  vi: {
    nav: {
      home: 'Trang chủ',
      services: 'Dịch vụ',
      calculator: 'Tính chỉ tiêu',
      process: 'Quy trình',
      about: 'Về chúng tôi',
      resources: 'Tải tài liệu',
      migrantCare: 'Chăm sóc lao động',
      contact: 'Liên hệ',
      moreNav: 'Xem thêm',
      onlineBook: 'Tư vấn trực tuyến',
      permitLabel: 'Giấy phép:',
      phoneConsult: 'Đường dây nóng: +886-2-2568-3288',
      calculatorBadge: 'Công cụ',
    },
    hero: {
      govtBadge: 'Cơ quan uy tín cấp phép chính thức',
      mainTitle1: 'Chuyên nghiệp, Uy tín & Hợp pháp',
      mainTitle2: 'Lựa chọn hàng đầu tuyển dụng lao động nước ngoài',
      subtitle: 'Hơn 20 năm kinh nghiệm nhân lực tại Đài Loan tuân thủ nghiêm ngặt quy định Bộ Lao động. Cung cấp lao động sản xuất, xây dựng, nông nghiệp và hộ lý chăm sóc gia đình.',
      freeConsultBtn: 'Tư vấn chỉ tiêu doanh nghiệp miễn phí',
      calculatorBtn: 'Công cụ tính chỉ tiêu & thời gian',
      checkLicense: 'Nhấp để xác minh Giấy phép Bộ Lao động & Bằng Hạng A',
      contractGuaranteed: '100% Hợp đồng chuẩn Bộ Lao động ‧ Không thu phí trái phép',
      b2bGateway: 'Tuyển dụng & Quản lý Lao động Nước ngoài',
      b2bDesc: 'Sản xuất hệ thống 3K, xây dựng, nông nghiệp & hộ lý gia đình. Phỏng vấn trực tiếp nước ngoài.',
      localGateway: 'Tuyển dụng & Phái cử Nhân lực Trong nước',
      localDesc: 'Tuyển dụng quản lý cao cấp, phái cử lao động ngắn hạn và dự án quy mô lớn.',
      toolGateway: 'Tính toán Chỉ tiêu Doanh nghiệp & Thời gian',
      toolDesc: 'Nhập số lượng nhân viên để tính toán chỉ tiêu hợp pháp và danh mục hồ sơ cần thiết.',
      yearsExp: 'Năm kinh nghiệm được cấp phép chính thức',
      successCases: 'Lượt tuyển dụng thành công',
      topGrade: 'Đánh giá hạng A xuất sắc Bộ Lao động',
      feeTransparent: 'Minh bạch chi phí ‧ Hợp đồng chuẩn',
    },
    trust: {
      tag: 'Đảm bảo chất lượng ‧ Cơ quan Hạng A',
      title: 'Tuân thủ pháp luật ‧ Minh bạch 100% chi phí',
      subtitle: 'Tuân thủ nghiêm ngặt khung phí của Bộ Lao động, không thu bất kỳ khoản phí phi pháp nào.',
      c1Title: 'Đạt Đánh Giá Hạng A 10 Năm Liên Tiếp',
      c1Desc: 'Giấy phép chính thức số 3288 với đánh giá xuất sắc về vận hành và hỗ trợ song ngữ.',
      c2Title: 'Tuyển Chọn Trực Tiếp & Kiểm Tra Tay Nghề',
      c2Desc: 'Hợp tác với các trung tâm đào tạo uy tín tại Indonesia, Việt Nam, Philippines và Thái Lan.',
      c3Title: 'Hỗ Trợ Song Ngữ 24/7 Tận Nơi & Tại Nhà',
      c3Desc: 'Đội ngũ chuyên viên song ngữ sẵn sàng hỗ trợ kiểm tra định kỳ, giao tiếp và tình huống khẩn cấp.',
    },
    calculator: {
      tag: 'Công cụ ước tính chỉ tiêu',
      title: 'Công cụ tính chỉ tiêu lao động & thời gian nộp đơn',
      subtitle: 'Nhập số lượng nhân viên hoặc nhu cầu gia đình để tính toán chỉ tiêu tối đa hợp pháp.',
    },
    resources: {
      tag: 'Tải biểu mẫu & Văn bản pháp luật',
      title: 'Tải Mẫu Đơn Chính Thức & Quy Định Mới Nhất',
      subtitle: 'Tải miễn phí các mẫu hợp đồng chuẩn, giấy ủy quyền, đơn đăng ký việc làm và hướng dẫn hộ lý.',
      downloadPdf: 'Tải Tập Tin PDF',
      generatingPdf: 'Đang tạo tập tin PDF...',
    },
    contact: {
      tag: 'Tư vấn nhanh',
      title: 'Đánh giá Chỉ tiêu Doanh nghiệp & Đăng ký Tư vấn',
      subtitle: 'Điền thông tin nhu cầu của bạn, chuyên viên sẽ liên hệ lại trong vòng 2 giờ.',
      submitBtn: 'Gửi yêu cầu tư vấn miễn phí',
    },
  },
};
