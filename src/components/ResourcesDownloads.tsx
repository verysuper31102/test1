import React, { useState } from 'react';
import { FileText, Download, Search, ExternalLink, ShieldCheck, FileCheck, CheckCircle2 } from 'lucide-react';
import { RESOURCE_ITEMS, NEWS_ITEMS } from '../data/mockData';
import { downloadResourceFile } from '../utils/fileGenerator';
import { ResourceItem, Language } from '../types';
import { I18N_STRINGS } from '../utils/i18n';

interface ResourcesDownloadsProps {
  currentLang?: Language;
}

export const ResourcesDownloads: React.FC<ResourcesDownloadsProps> = ({ currentLang = 'zh-TW' }) => {
  const t = I18N_STRINGS[currentLang] || I18N_STRINGS['zh-TW'];
  const [activeTab, setActiveTab] = useState<string>('ALL');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [downloadSuccessMsg, setDownloadSuccessMsg] = useState<string | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const filteredResources = RESOURCE_ITEMS.filter((res) => {
    const matchesCat = activeTab === 'ALL' || res.category === activeTab;
    const matchesSearch =
      res.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      res.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleDownload = async (res: ResourceItem) => {
    try {
      setDownloadingId(res.id);
      await downloadResourceFile(res);
      setDownloadSuccessMsg(`已成功下載「${res.title}」PDF 官方標準文件`);
      setTimeout(() => {
        setDownloadSuccessMsg(null);
      }, 4000);
    } catch (err) {
      console.error('PDF download error:', err);
    } finally {
      setDownloadingId(null);
    }
  };

  return (
    <section id="resources" className="py-16 bg-sky-50/50 dark:bg-slate-950 border-y border-sky-100 dark:border-slate-800 text-slate-900 dark:text-slate-100 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-900 dark:text-blue-300 text-xs font-bold border border-blue-200 dark:border-blue-800">
            <FileText className="w-4 h-4 text-blue-700 dark:text-blue-400" />
            {t.resources.tag}
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t.resources.title}
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
            {t.resources.subtitle}
          </p>
        </div>

        {/* Download Feedback Notification */}
        {downloadSuccessMsg && (
          <div className="bg-emerald-500 text-white p-4 rounded-xl shadow-md flex items-center justify-between animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="flex items-center gap-2 font-bold text-sm">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <span>{downloadSuccessMsg}</span>
            </div>
            <span className="text-xs opacity-80">檔案已儲存至您的電腦/裝置</span>
          </div>
        )}

        {/* Filter and Search Bar */}
        <div className="bg-white dark:bg-slate-900 border border-sky-100 dark:border-slate-800 p-4 sm:p-6 rounded-2xl space-y-4 shadow-2xs">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="搜尋文件名稱或關鍵字..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-sky-50/50 dark:bg-slate-800 border border-sky-200 dark:border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap gap-1.5 w-full md:w-auto">
              {['ALL', '委任契約', '醫療評估', '求職表單', '生活指南', '政府法規'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveTab(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                    activeTab === cat
                      ? 'bg-blue-600 dark:bg-blue-500 text-white'
                      : 'bg-sky-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-sky-100 dark:hover:bg-slate-700 border border-sky-200 dark:border-slate-700'
                  }`}
                >
                  {cat === 'ALL' ? '全部檔案' : cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Downloads Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResources.map((res) => (
            <div
              key={res.id}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-sky-100 dark:border-slate-800 p-6 shadow-xs hover:border-blue-300 dark:hover:border-blue-600 hover:shadow-md transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold bg-blue-100 dark:bg-blue-950 text-blue-900 dark:text-blue-300 px-2.5 py-0.5 rounded border border-blue-200 dark:border-blue-800">
                    {res.category}
                  </span>
                  <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 font-mono">
                    {res.format} • {res.fileSize}
                  </span>
                </div>

                <h3 className="font-bold text-slate-900 dark:text-white text-base leading-snug">{res.title}</h3>

                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{res.description}</p>
              </div>

              <div className="pt-3 border-t border-sky-100 dark:border-slate-800">
                <button
                  onClick={() => handleDownload(res)}
                  disabled={downloadingId === res.id}
                  className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 disabled:opacity-60 text-white text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <Download className={`w-4 h-4 ${downloadingId === res.id ? 'animate-bounce' : ''}`} />
                  {downloadingId === res.id ? t.resources.generatingPdf : `${t.resources.downloadPdf} (${res.format})`}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Official Links & Latest Policy Announcements */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6">
          {/* Policy News */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-2xl border border-sky-100 dark:border-slate-800 p-6 sm:p-8 space-y-4 shadow-xs">
            <div className="flex items-center justify-between border-b border-sky-100 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-slate-900 dark:text-white text-base sm:text-lg flex items-center gap-2">
                <FileCheck className="w-5 h-5 text-blue-700 dark:text-blue-400" />
                最新動態與勞動政策公告
              </h3>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">即時法規彙整</span>
            </div>

            <div className="space-y-3">
              {NEWS_ITEMS.map((news) => (
                <div
                  key={news.id}
                  className="p-4 rounded-xl bg-sky-50/50 dark:bg-slate-800/60 hover:bg-sky-50 dark:hover:bg-slate-800 border border-sky-100 dark:border-slate-700 transition-colors space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-blue-900 dark:text-blue-300 bg-blue-100 dark:bg-blue-950 px-2 py-0.5 rounded border border-blue-200 dark:border-blue-800">
                      {news.category}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400 font-mono">{news.date}</span>
                  </div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm leading-snug">{news.title}</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{news.summary}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Official Government Portals */}
          <div className="lg:col-span-5 bg-sky-900 border border-sky-800 text-white rounded-2xl p-6 sm:p-8 space-y-4 shadow-md flex flex-col justify-between">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-400/20 text-amber-300 text-xs font-bold rounded-full border border-amber-300/30">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-300" />
                政府官方入口網站傳送門
              </div>
              <h3 className="text-xl font-bold text-white">重要主管機關連結</h3>
              <p className="text-xs text-sky-100 leading-relaxed">
                雇主與求職者可透過以下勞動部官方入口網站，查驗政策法規、移工配額規定與檢舉申訴管道。
              </p>

              <div className="space-y-2 pt-2">
                {[
                  { name: '勞動部勞動力發展署', url: 'https://www.wda.gov.tw' },
                  { name: '私立就業服務機構查詢系統', url: 'https://meps.wda.gov.tw' },
                  { name: '1955 勞工諮詢申訴專線網', url: 'https://1955.wda.gov.tw' },
                  { name: '衛生福利部中央健康保險署', url: 'https://www.nhi.gov.tw' }
                ].map((link, idx) => (
                  <a
                    key={idx}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-sky-800 hover:bg-sky-700 text-sky-100 hover:text-white rounded-xl border border-sky-700 flex items-center justify-between text-xs font-bold transition-colors"
                  >
                    <span>{link.name}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-sky-300" />
                  </a>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-sky-800 text-[11px] text-sky-200 text-center">
              聲明：本公司定型化契約完全遵循勞動部公告範本，無暗扣無規避責任條款。
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
