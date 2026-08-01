import React from 'react';
import { Building2, Award, ShieldCheck, MapPin, Phone, Mail, Clock, ExternalLink, FileCheck, Users, CheckCircle2 } from 'lucide-react';
import { COMPANY_LICENSE, BRANCH_OFFICES } from '../data/mockData';

interface AboutSectionProps {
  onOpenLicenseModal: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenLicenseModal }) => {
  const coreValues = [
    { title: '專業誠信 (Integrity)', desc: '成立 20 年來堅持合法合規，絕不非法靠行，公開透明收費明細。' },
    { title: '源頭嚴選 (Quality)', desc: '印/越/菲/泰四國海外優質訓練中心直接合作，嚴審專長與健康體檢。' },
    { title: '雙語照顧 (Welfare)', desc: '雙語生活輔導員 24 小時線上與現場協助，降低雇主與移工磨合成本。' },
    { title: '永續服務 (Long-term)', desc: '從招募、許可、入境到期滿續聘或順利轉換，專人一條龍追蹤到底。' }
  ];

  const teamConsultants = [
    { name: '張正德 總經理', role: '高級就業服務專業人員', license: '就業服務乙級技術士證字第 01288 號', exp: '22 年外勞引進與勞資爭議處理經驗' },
    { name: '陳俐婷 副總經理', role: '資深雇主專案總監', license: '製造業 3K5級制專案特考核可', exp: '成功輔導超 300 家製造業企業引進移工' },
    { name: 'Siti Rahma', role: '印尼語高級駐廠輔導員', license: '專職雙語翻譯與心理輔導認證', exp: '在台輔導印尼看護與廠工超 10 年' },
    { name: 'Nguyễn Văn Minh', role: '越南語專案溝通專員', license: '越南勞工部合作外派翻譯資格', exp: '協助大型營造工程與製造廠工安雙語宣導' }
  ];

  return (
    <section id="about" className="py-16 bg-white text-slate-900 border-b border-sky-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-16">
        {/* Company Overview & Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-900 text-xs font-bold border border-blue-200">
              <Building2 className="w-4 h-4 text-blue-700" />
              關於誠信就業服務 ‧ About Us
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug">
              20 年專業深耕 ‧ 勞動部評鑑 A 級特優機構
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              誠信立案就業服務股份有限公司創立於 2005 年，為勞動部正式核准立案之私立就業服務機構（許可證字號：{COMPANY_LICENSE.permitNumber}）。我們以「誠信、合規、安心、效率」為核心精神，致力於打破傳統人力仲介資訊不透明的弊端。
            </p>
            <p className="text-slate-600 text-sm leading-relaxed">
              針對製造業、營造業、農業及家庭看護，我們建立全球四國（印尼、越南、菲律賓、泰國）直聘選工與雙語生活輔導網絡；同時為本國企業提供中高階高階獵才與短期派遣服務，成為企業最值得信賴的人力資源戰略夥伴。
            </p>

            {/* License Trigger Card */}
            <div className="p-4 rounded-2xl bg-sky-50 border border-sky-100 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xs">
              <div className="space-y-0.5">
                <span className="text-[11px] font-bold text-blue-900">官方合法立案證明</span>
                <p className="font-extrabold text-slate-900 text-sm sm:text-base">{COMPANY_LICENSE.permitNumber} | {COMPANY_LICENSE.grade}</p>
              </div>
              <button
                onClick={onOpenLicenseModal}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors shrink-0 cursor-pointer flex items-center gap-1.5"
              >
                <FileCheck className="w-4 h-4" />
                線上檢視證明正本
              </button>
            </div>
          </div>

          {/* Core Values 2x2 Grid */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {coreValues.map((v, i) => (
              <div key={i} className="p-5 rounded-2xl bg-sky-50/50 border border-sky-100 space-y-2">
                <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-sm shadow-xs">
                  0{i + 1}
                </div>
                <h3 className="font-bold text-slate-900 text-sm sm:text-base">{v.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Professional Team Section */}
        <div className="space-y-8 pt-8 border-t border-sky-100">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              國家考試合格就業服務專業人員與雙語團隊
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm">
              我們的服務顧問均取得國家就業服務乙級技術士證照，並配置印、越、菲、泰四國專職母語輔導員。
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamConsultants.map((member, idx) => (
              <div key={idx} className="bg-white rounded-2xl border border-sky-100 p-5 space-y-3 shadow-2xs">
                <div className="w-12 h-12 rounded-xl bg-sky-50 text-blue-700 font-bold flex items-center justify-center text-lg shadow-xs border border-sky-100">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-base">{member.name}</h4>
                  <span className="text-xs font-bold text-blue-800">{member.role}</span>
                </div>
                <div className="text-[11px] text-slate-500 font-mono space-y-1 pt-1 border-t border-sky-100">
                  <p>📜 {member.license}</p>
                  <p>⭐ {member.exp}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Branch Offices & Map Directory */}
        <div className="space-y-8 pt-8 border-t border-sky-100">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              全台直營服務據點 ‧ 在地即時支援
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm">
              設有台北總公司、新竹分公司、台中分公司與高雄分公司，提供全台雇主與移工零時差現場服務。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {BRANCH_OFFICES.map((branch) => (
              <div
                key={branch.id}
                className="bg-white rounded-2xl border border-sky-100 p-6 shadow-xs hover:border-blue-300 hover:shadow-md transition-all space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold bg-blue-600 text-white px-2.5 py-1 rounded-lg">
                      {branch.city}
                    </span>
                    <span className="text-[11px] text-slate-500 font-medium">{branch.manager}</span>
                  </div>

                  <h4 className="font-bold text-slate-900 text-base">{branch.name}</h4>

                  <div className="space-y-2 text-xs text-slate-600">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <span className="line-clamp-2">{branch.address}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-emerald-600 shrink-0" />
                      <a href={`tel:${branch.phone}`} className="font-bold text-slate-800 hover:text-blue-600">
                        {branch.phone}
                      </a>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-amber-600 shrink-0" />
                      <span className="font-mono text-[11px] text-slate-600">{branch.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-500 text-[11px]">
                      <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                      <span>{branch.hours}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-sky-100">
                  <a
                    href={branch.googleMapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2 bg-sky-50 hover:bg-blue-600 text-blue-900 hover:text-white text-xs font-bold rounded-xl transition-colors border border-sky-200 flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    開啟 Google 地圖導引
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
