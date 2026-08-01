import React, { useState } from 'react';
import { Send, Phone, Mail, MapPin, CheckCircle2, MessageSquare, Building2, UserCheck, ShieldCheck, Sparkles } from 'lucide-react';
import { BRANCH_OFFICES } from '../data/mockData';
import { Language } from '../types';
import { I18N_STRINGS } from '../utils/i18n';

interface ContactFormProps {
  currentLang?: Language;
}

export const ContactForm: React.FC<ContactFormProps> = ({ currentLang = 'zh-TW' }) => {
  const t = I18N_STRINGS[currentLang] || I18N_STRINGS['zh-TW'];
  const [formType, setFormType] = useState<'B2B' | 'B2C'>('B2B');
  const [submitted, setSubmitted] = useState(false);

  // Form State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [industry, setIndustry] = useState('製造業 (3K5級制)');
  const [requiredCount, setRequiredCount] = useState<number>(5);
  const [selectedBranch, setSelectedBranch] = useState('taipei');
  const [preferredTime, setPreferredTime] = useState('上午 (09:00 - 12:00)');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-16 bg-sky-50/50 border-y border-sky-100 text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-900 text-xs font-bold border border-blue-200">
            <MessageSquare className="w-4 h-4 text-blue-700" />
            {t.contact.tag}
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {t.contact.title}
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Form Left */}
          <div className="lg:col-span-7 bg-white border border-sky-100 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs">
            {/* Form Type Tabs */}
            <div className="flex bg-sky-50 p-1 rounded-xl text-xs font-bold border border-sky-200">
              <button
                type="button"
                onClick={() => setFormType('B2B')}
                className={`flex-1 py-2.5 rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
                  formType === 'B2B' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-700 hover:text-blue-700'
                }`}
              >
                <Building2 className="w-3.5 h-3.5" />
                企業/家庭 雇主諮詢 (B2B)
              </button>
              <button
                type="button"
                onClick={() => setFormType('B2C')}
                className={`flex-1 py-2.5 rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
                  formType === 'B2C' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-700 hover:text-blue-700'
                }`}
              >
                <UserCheck className="w-3.5 h-3.5" />
                本國/移工 求職諮詢 (B2C)
              </button>
            </div>

            {submitted ? (
              <div className="py-12 text-center space-y-4 bg-sky-50/50 rounded-2xl border border-emerald-200 p-6">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-xs border border-emerald-200">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">需求表單已成功送出！</h3>
                <p className="text-xs text-slate-600 max-w-sm mx-auto leading-relaxed">
                  感謝您的預約。誠信就業服務專屬高級顧問將於 <b className="text-slate-900">2 小時內 (營業時間)</b> 透過電話或 LINE 主動與您聯繫，提供免費到府/到廠評估。
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition-colors cursor-pointer"
                >
                  再次填寫諮詢表單
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-slate-700 font-bold block">聯絡人姓名 *</label>
                    <input
                      type="text"
                      required
                      placeholder="請輸入姓名 (例: 王經理 / 張先生)"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-sky-50/50 border border-sky-200 rounded-xl p-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-slate-700 font-bold block">聯絡電話 *</label>
                    <input
                      type="tel"
                      required
                      placeholder="例: 0912-345-678 或 02-2568-3288"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-sky-50/50 border border-sky-200 rounded-xl p-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                {formType === 'B2B' ? (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-slate-700 font-bold block">公司/機構名稱 (家庭免填)</label>
                        <input
                          type="text"
                          placeholder="請輸入公司完整名稱"
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          className="w-full bg-sky-50/50 border border-sky-200 rounded-xl p-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-slate-700 font-bold block">需求產業類別</label>
                        <select
                          value={industry}
                          onChange={(e) => setIndustry(e.target.value)}
                          className="w-full bg-sky-50/50 border border-sky-200 rounded-xl p-2.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                        >
                          <option value="製造業 (3K5級制)">製造業 (3K 5級制與附加案)</option>
                          <option value="營造業 / 公共工程">營造業 / 公共工程建案</option>
                          <option value="機構 / 家庭看護">機構看護 / 家庭照顧看護</option>
                          <option value="家庭幫傭">家庭幫傭 / 育幼</option>
                          <option value="農業 / 農糧加工">農業 / 農糧加工</option>
                          <option value="本國獵才派遣">本國中高階獵才與短期派遣</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-slate-700 font-bold block">預估引進/需求人數</label>
                        <input
                          type="number"
                          min="1"
                          max="200"
                          value={requiredCount}
                          onChange={(e) => setRequiredCount(Number(e.target.value))}
                          className="w-full bg-sky-50/50 border border-sky-200 rounded-xl p-2.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-slate-700 font-bold block">方便接聽諮詢時間</label>
                        <select
                          value={preferredTime}
                          onChange={(e) => setPreferredTime(e.target.value)}
                          className="w-full bg-sky-50/50 border border-sky-200 rounded-xl p-2.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                        >
                          <option value="上午 (09:00 - 12:00)">上午 (09:00 - 12:00)</option>
                          <option value="下午 (13:30 - 18:00)">下午 (13:30 - 18:00)</option>
                          <option value="晚上或例假日專線">晚上或例假日 (文字簡訊/LINE)</option>
                        </select>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="space-y-1">
                    <label className="text-slate-700 font-bold block">電子信箱 Email (選填)</label>
                    <input
                      type="email"
                      placeholder="例: example@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-sky-50/50 border border-sky-200 rounded-xl p-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                )}

                <div className="space-y-1">
                  <label className="text-slate-700 font-bold block">指定服務據點分公司</label>
                  <select
                    value={selectedBranch}
                    onChange={(e) => setSelectedBranch(e.target.value)}
                    className="w-full bg-sky-50/50 border border-sky-200 rounded-xl p-2.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                  >
                    <option value="taipei">台北總公司 (中山區南京東路)</option>
                    <option value="hsinchu">新竹分公司 (竹科營運處)</option>
                    <option value="taichung">台中分公司 (西屯區工業區)</option>
                    <option value="kaohsiung">高雄分公司 (前鎮區中山路)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-slate-700 font-bold block">具體需求與備註 (選填)</label>
                  <textarea
                    rows={3}
                    placeholder="請簡述您的需求或問題，如：看護病症評估、製造業配額增額諮詢、目前是否有現成移工轉換等..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full bg-sky-50/50 border border-sky-200 rounded-xl p-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    送出免費諮詢需求
                  </button>
                </div>

                <div className="text-[11px] text-slate-500 text-center font-medium">
                  🔒 本公司恪遵個人資料保護法，所填資訊僅供本次人力專案評估使用。
                </div>
              </form>
            )}
          </div>

          {/* Social Channels & Contact Info Right */}
          <div className="lg:col-span-5 space-y-6">
            {/* Quick Instant Messaging Box */}
            <div className="bg-sky-900 text-white rounded-2xl p-6 sm:p-8 space-y-4 shadow-md border border-sky-800">
              <span className="text-xs font-bold text-amber-300 uppercase tracking-widest bg-amber-400/20 px-2.5 py-1 rounded border border-amber-300/30">
                多元通訊軟體 ‧ 零時差諮詢
              </span>
              <h3 className="text-xl font-bold text-white">用熟悉的軟體直接聯繫顧問</h3>
              <p className="text-xs text-sky-100 leading-relaxed">
                我們支援台灣與海外最常用的即時通訊工具。點擊下方按鈕可直接開啟 LINE 或 WhatsApp 官方帳號進行一對一隱私對話。
              </p>

              <div className="space-y-3 pt-2">
                <a
                  href="https://line.me"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm rounded-xl transition-all shadow-xs flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  加入 LINE 官方帳號 (@integrity-hr)
                </a>

                <a
                  href="https://whatsapp.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs sm:text-sm rounded-xl transition-all shadow-xs flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  開啟 WhatsApp 線上客服
                </a>
              </div>
            </div>

            {/* Direct Phone Call Card */}
            <div className="bg-white border border-sky-100 rounded-2xl p-6 space-y-3 shadow-2xs">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold text-blue-900">24 小時免付費專線</span>
                  <p className="text-lg font-extrabold text-slate-900">(02) 2568-3288</p>
                </div>
              </div>
              <p className="text-xs text-slate-600">
                專人即時接聽，例假日提供緊急通報與移工求助專線服務。
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
