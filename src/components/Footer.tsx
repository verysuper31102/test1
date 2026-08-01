import React from 'react';
import { ShieldCheck, Award, Phone, Mail, MapPin, ExternalLink, Lock } from 'lucide-react';
import { COMPANY_LICENSE } from '../data/mockData';

interface FooterProps {
  onOpenLicenseModal: () => void;
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenLicenseModal, onNavigate }) => {
  return (
    <footer className="bg-sky-950 text-sky-200 pt-16 pb-12 border-t border-sky-900 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
        {/* Main Footer Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          {/* Brand & License Col */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <span className="text-lg font-extrabold text-white tracking-tight">誠信就業服務股份有限公司</span>
                <p className="text-[11px] text-sky-300 font-mono">INTEGRITY EMPLOYMENT SERVICE AGENCY CO., LTD.</p>
              </div>
            </div>

            {/* Legal Badge Card */}
            <div className="bg-sky-900/60 border border-sky-800 rounded-xl p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-amber-300 font-bold text-xs flex items-center gap-1">
                  <Award className="w-4 h-4 text-amber-300" />
                  {COMPANY_LICENSE.grade}
                </span>
                <button
                  onClick={onOpenLicenseModal}
                  className="text-sky-300 hover:text-white font-bold text-[11px] cursor-pointer"
                >
                  正本查驗 ➔
                </button>
              </div>
              <p className="text-white font-mono text-xs font-bold">
                勞動部許可證字號：{COMPANY_LICENSE.permitNumber}
              </p>
              <p className="text-sky-200 text-[11px]">
                主管機關：勞動部勞動力發展署 ‧ 定型化契約與收費標準公開
              </p>
            </div>

            <p className="text-sky-200/90 leading-relaxed text-[11px]">
              專業辦理製造業 3K5 級制外勞引進、公共工程營造移工、家庭看護幫傭、本國中高階獵才及短期派遣。專職印/越/菲/泰雙語生活輔導團隊。
            </p>
          </div>

          {/* Quick Nav Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-bold text-white text-sm">快速導覽 Links</h4>
            <ul className="space-y-2 text-sky-200 text-xs">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-white cursor-pointer transition-colors">
                  首頁 Home
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-white cursor-pointer transition-colors">
                  關於我們與合法立案證照
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-white cursor-pointer transition-colors">
                  核心服務 (外勞引進 / 本勞派遣)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('calculator')} className="hover:text-white cursor-pointer transition-colors">
                  移工配額與費用線上試算器
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('migrant-care')} className="hover:text-white cursor-pointer transition-colors">
                  移工關懷與多語系申訴專區
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Headquarter */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="font-bold text-white text-sm">台北總公司 聯絡資訊</h4>
            <div className="space-y-2 text-sky-200 text-xs">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span>台北市中山區南京東路二段 108 號 8 樓</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="font-bold text-white">(02) 2568-3288 (代表號)</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-300 shrink-0" />
                <span>service@integrity-hr.com.tw</span>
              </p>
            </div>

            <div className="pt-2">
              <a
                href="https://meps.wda.gov.tw"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-sky-900 hover:bg-sky-800 text-sky-100 rounded-lg border border-sky-800 text-[11px] font-bold transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5 text-sky-300" />
                勞動部私立就業服務機構查詢網
              </a>
            </div>
          </div>
        </div>

        {/* Anti-Fraud Warning Banner */}
        <div className="bg-sky-900/60 border border-sky-800 p-4 rounded-xl flex items-center gap-3 text-[11px] text-sky-200">
          <Lock className="w-5 h-5 text-amber-300 shrink-0" />
          <span>
            <b>防詐騙與非法仲介重要宣告：</b>本公司絕不以個人名義私下收取現金、不留置移工護照居留證正本，所有收費皆開立勞動部標準發票。若接獲可疑詐騙電話，請撥打 165 反詐騙專線或向本公司客服查證。
          </span>
        </div>

        {/* Copyright */}
        <div className="pt-6 border-t border-sky-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-sky-300 text-[11px]">
          <p>© {new Date().getFullYear()} 誠信立案就業服務股份有限公司. All Rights Reserved. 許可證字號：{COMPANY_LICENSE.permitNumber}</p>
          <div className="flex gap-4">
            <a href="#about" onClick={(e) => { e.preventDefault(); onOpenLicenseModal(); }} className="hover:text-white transition-colors">隱私權政策與許可證聲明</a>
            <span>•</span>
            <a href="https://1955.wda.gov.tw" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">1955 專線官網</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
