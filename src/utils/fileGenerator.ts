import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { ResourceItem } from '../types';

export async function downloadResourceFile(resource: ResourceItem): Promise<void> {
  // Generate filename ending with .pdf
  const cleanTitle = resource.title.replace(/[\\/:*?"<>|]/g, '_');
  const filename = `${cleanTitle}.pdf`;

  // Create an off-screen container for rendering standard A4 official document layout
  const container = document.createElement('div');
  container.style.position = 'absolute';
  container.style.left = '-9999px';
  container.style.top = '-9999px';
  container.style.width = '794px'; // Standard A4 width in px at 96 DPI
  container.style.backgroundColor = '#ffffff';
  container.style.color = '#1e293b';
  container.style.fontFamily = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Microsoft JhengHei", sans-serif';
  container.style.padding = '40px 48px';
  container.style.boxSizing = 'border-box';

  let documentHTML = '';

  switch (resource.id) {
    case 'res-1':
      documentHTML = `
        <div style="border: 2px solid #1e3a8a; padding: 24px; border-radius: 8px;">
          <!-- Header -->
          <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #3b82f6; padding-bottom: 16px; margin-bottom: 20px;">
            <div>
              <h1 style="font-size: 22px; font-weight: 800; color: #1e3a8a; margin: 0 0 6px 0;">私立就業服務機構委任契約書</h1>
              <p style="font-size: 13px; color: #3b82f6; margin: 0; font-weight: 600;">中華民國勞動部公告標準定型化契約範本</p>
            </div>
            <div style="text-align: right; border: 1px solid #bfdbfe; background-color: #eff6ff; padding: 8px 12px; border-radius: 6px;">
              <div style="font-size: 12px; font-weight: 700; color: #1e40af;">許可證字號：私署許可字第 3288 號</div>
              <div style="font-size: 11px; color: #1d4ed8; margin-top: 2px;">評鑑等級：勞動部 A 級特優機構</div>
            </div>
          </div>

          <!-- Parties -->
          <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 16px; margin-bottom: 20px; font-size: 13px; line-height: 1.8;">
            <p style="margin: 0 0 8px 0; font-weight: 700; color: #0f172a; font-size: 14px;">立契約書人：</p>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
              <div>
                <strong>委任人（甲方／雇主）：</strong> _______________________<br/>
                <strong>身分證字號／統編：</strong> _______________________<br/>
                <strong>聯絡電話：</strong> _______________________
              </div>
              <div>
                <strong>受任人（乙方）：</strong> 誠信立案就業服務股份有限公司<br/>
                <strong>負責人：</strong> 張正德<br/>
                <strong>服務專線：</strong> (02) 2568-3288
              </div>
            </div>
          </div>

          <!-- Articles -->
          <div style="font-size: 13px; line-height: 1.7; color: #334155;">
            <h3 style="font-size: 14px; font-weight: 700; color: #1e3a8a; margin: 16px 0 6px 0; border-left: 4px solid #2563eb; padding-left: 8px;">第一條（委任辦理事項）</h3>
            <p style="margin: 0 0 8px 0;">甲方委託乙方辦理下列事項：<br/>
            一、外國人招募許可、引進、聘僱許可及展延許可之申辦手續。<br/>
            二、安排外國人入境體檢、居留證申辦及相關稅務輔導。<br/>
            三、提供外國人入境後雙語生活輔導與勞資溝通翻譯服務。</p>

            <h3 style="font-size: 14px; font-weight: 700; color: #1e3a8a; margin: 16px 0 6px 0; border-left: 4px solid #2563eb; padding-left: 8px;">第二條（服務費用與收費標準）</h3>
            <p style="margin: 0 0 8px 0;">一、乙方向甲方收取之服務費用，嚴格遵循勞動部公告之《私立就業服務機構收費簡章》規定，絕不超收。<br/>
            二、代辦手續費及登記費按政府規定標準收取，並隨時開立正式發票或收據。</p>

            <h3 style="font-size: 14px; font-weight: 700; color: #1e3a8a; margin: 16px 0 6px 0; border-left: 4px solid #2563eb; padding-left: 8px;">第三條（退費與品質保障）</h3>
            <p style="margin: 0 0 8px 0;">若因不可歸責於甲方之事由，致外國人未能順利引進或聘僱許可遭撤銷者，乙方應無條件退還已收取但未發生之手續費用。</p>

            <h3 style="font-size: 14px; font-weight: 700; color: #1e3a8a; margin: 16px 0 6px 0; border-left: 4px solid #2563eb; padding-left: 8px;">第四條（個人資料保護與保密條款）</h3>
            <p style="margin: 0 0 8px 0;">雙方因履行本契約所知悉之對方商業機密或個人資料，非經書面同意，不得洩漏予第三方。</p>
          </div>

          <!-- Signature Block -->
          <div style="margin-top: 36px; pt-16; border-top: 2px dashed #cbd5e1; padding-top: 20px;">
            <div style="display: flex; justify-content: space-between; font-size: 13px;">
              <div style="width: 45%;">
                <p style="font-weight: 700;">甲方（雇主）：__________________（蓋章）</p>
                <p>代表人：________________________</p>
              </div>
              <div style="width: 45%;">
                <p style="font-weight: 700;">乙方（機構）：誠信立案就業服務股份有限公司</p>
                <p>負責人：張正德 （已簽章核可）</p>
              </div>
            </div>
            <p style="text-align: center; margin-top: 30px; font-size: 13px; font-weight: 700; color: #475569;">
              簽約日期：中華民國 ________ 年 ____ 月 ____ 日
            </p>
          </div>
        </div>
      `;
      break;

    case 'res-2':
      documentHTML = `
        <div style="border: 2px solid #0369a1; padding: 24px; border-radius: 8px;">
          <div style="text-align: center; border-bottom: 2px solid #0284c7; padding-bottom: 12px; margin-bottom: 20px;">
            <h1 style="font-size: 22px; font-weight: 800; color: #0369a1; margin: 0 0 6px 0;">雇主申請聘僱外國人招募許可授權書與委託書</h1>
            <p style="font-size: 12px; color: #0284c7; margin: 0;">勞動部勞動力發展署 申辦專用官方授權格式</p>
          </div>

          <div style="font-size: 13px; line-height: 1.8; color: #1e293b; margin-bottom: 24px;">
            <p style="margin-bottom: 12px;"><strong>委託人（雇主／公司名稱）：</strong> ________________________________________</p>
            <p style="margin-bottom: 12px;"><strong>統一編號／身分證字號：</strong> ________________________________________</p>
            <p style="margin-bottom: 12px;"><strong>法定代理人／負責人：</strong> ________________________________________</p>
            <p style="margin-bottom: 12px;"><strong>地址：</strong> ____________________________________________________</p>
            <p style="margin-bottom: 20px;"><strong>聯絡電話：</strong> ________________________________________________</p>

            <div style="background-color: #f0f9ff; border-left: 4px solid #0284c7; padding: 12px; margin-bottom: 20px;">
              <strong>受託人（私立就業服務機構）：</strong> 誠信立案就業服務股份有限公司<br/>
              <strong>許可證字號：</strong> 私署許可字第 3288 號<br/>
              <strong>公司地址：</strong> 台北市中山區南京東路二段 108 號 8 樓<br/>
              <strong>服務電話：</strong> (02) 2568-3288
            </div>

            <h3 style="font-size: 14px; font-weight: 700; color: #0369a1; margin: 16px 0 8px 0;">【授權事項與權限範圍】</h3>
            <ol style="margin: 0; padding-left: 20px;">
              <li style="margin-bottom: 6px;">代為向勞動部申請國內求職登記、國內招募程序及初次／重新招募許可。</li>
              <li style="margin-bottom: 6px;">代為申辦外籍移工入境簽證、入國通報、體檢安排及居留證（ARC）申辦。</li>
              <li style="margin-bottom: 6px;">代為向衛生福利部及地方政府勞工局辦理相關報備與異動登記。</li>
              <li style="margin-bottom: 6px;">代表委託人處理移工入境接機、定期體檢與離境手續。</li>
            </ol>
          </div>

          <div style="margin-top: 40px; border-top: 2px solid #e2e8f0; padding-top: 24px; font-size: 13px;">
            <div style="display: flex; justify-content: space-between;">
              <div style="width: 48%;">
                <p style="font-weight: 700;">委託人（蓋章）：____________________</p>
                <p>負責人（簽章）：____________________</p>
              </div>
              <div style="width: 48%;">
                <p style="font-weight: 700;">受託人（蓋章）：誠信立案就業服務</p>
                <p>負責人（簽章）：張正德</p>
              </div>
            </div>
            <p style="text-align: center; margin-top: 36px; font-weight: 700;">中華民國 ________ 年 ____ 月 ____ 日</p>
          </div>
        </div>
      `;
      break;

    case 'res-3':
      documentHTML = `
        <div style="border: 2px solid #047857; padding: 24px; border-radius: 8px;">
          <div style="text-align: center; border-bottom: 2px solid #059669; padding-bottom: 12px; margin-bottom: 20px;">
            <h1 style="font-size: 20px; font-weight: 800; color: #047857; margin: 0 0 6px 0;">家庭看護工病症及失能診斷證明書</h1>
            <p style="font-size: 12px; color: #059669; margin: 0; font-weight: 600;">附：80歲以上及身心障礙免巴氏量表評估對照指南</p>
          </div>

          <div style="font-size: 13px; line-height: 1.7; color: #1e293b;">
            <div style="background-color: #ecfdf5; border: 1px solid #a7f3d0; padding: 12px; rounded-md; margin-bottom: 16px;">
              <h3 style="font-size: 13px; font-weight: 700; color: #047857; margin: 0 0 6px 0;">一、免經醫療機構評估（免巴氏量表）三大適用對象：</h3>
              <ul style="margin: 0; padding-left: 20px; font-size: 12px;">
                <li><strong>1. 年滿 80 歲以上長者：</strong> 具長照需求或持續聘僱看護滿 1 年以上者，重新招募免重複評估。</li>
                <li><strong>2. 特定身心障礙項目（重度以上）：</strong> 失智症、肢體障害、罕見疾病、視覺/聽覺障害。</li>
                <li><strong>3. 使用長照服務：</strong> 連續使用居家照顧、日間照顧或家庭托顧服務滿 6 個月以上者。</li>
              </ul>
            </div>

            <h3 style="font-size: 14px; font-weight: 700; color: #047857; margin: 16px 0 8px 0;">二、被照顧者基本資料（醫療機構填寫）：</h3>
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px; font-size: 12px;">
              <tr>
                <td style="border: 1px solid #cbd5e1; padding: 8px; background-color: #f8fafc; font-weight: 700; width: 20%;">被照顧者姓名</td>
                <td style="border: 1px solid #cbd5e1; padding: 8px; width: 30%;">_________________</td>
                <td style="border: 1px solid #cbd5e1; padding: 8px; background-color: #f8fafc; font-weight: 700; width: 20%;">身分證字號</td>
                <td style="border: 1px solid #cbd5e1; padding: 8px; width: 30%;">_________________</td>
              </tr>
              <tr>
                <td style="border: 1px solid #cbd5e1; padding: 8px; background-color: #f8fafc; font-weight: 700;">出生年月日</td>
                <td style="border: 1px solid #cbd5e1; padding: 8px;">____ 年 __ 月 __ 日</td>
                <td style="border: 1px solid #cbd5e1; padding: 8px; background-color: #f8fafc; font-weight: 700;">巴氏量表總分</td>
                <td style="border: 1px solid #cbd5e1; padding: 8px;">______ 分（分值需≤35分）</td>
              </tr>
            </table>

            <h3 style="font-size: 14px; font-weight: 700; color: #047857; margin: 16px 0 8px 0;">三、主治醫師診斷與評估：</h3>
            <div style="border: 1px solid #cbd5e1; padding: 12px; height: 100px; margin-bottom: 20px; border-radius: 4px;">
              <p style="color: #94a3b8; font-size: 12px; margin: 0;">主治醫師填寫病症說明及日常生活自我照顧能力失能狀況...</p>
            </div>

            <div style="display: flex; justify-content: space-between; font-size: 12px; margin-top: 20px;">
              <div>主治醫師簽章：__________________</div>
              <div>醫療機構蓋章：__________________</div>
            </div>
          </div>
        </div>
      `;
      break;

    case 'res-4':
      documentHTML = `
        <div style="border: 2px solid #1e40af; padding: 24px; border-radius: 8px;">
          <div style="text-align: center; border-bottom: 2px solid #2563eb; padding-bottom: 12px; margin-bottom: 20px;">
            <h1 style="font-size: 20px; font-weight: 800; color: #1e40af; margin: 0 0 6px 0;">本國求職者登記表暨個人履歷格式</h1>
            <p style="font-size: 12px; color: #2563eb; margin: 0;">誠信立案就業服務股份有限公司 ‧ 免費人才媒合專用</p>
          </div>

          <div style="font-size: 12px; line-height: 1.6; color: #1e293b;">
            <h3 style="font-size: 13px; font-weight: 700; color: #1e40af; margin: 12px 0 6px 0;">一、個人基本資料</h3>
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px;">
              <tr>
                <td style="border: 1px solid #cbd5e1; padding: 6px; background-color: #f1f5f9; font-weight: 700; width: 15%;">姓名</td>
                <td style="border: 1px solid #cbd5e1; padding: 6px; width: 35%;">__________________</td>
                <td style="border: 1px solid #cbd5e1; padding: 6px; background-color: #f1f5f9; font-weight: 700; width: 15%;">性別 / 生日</td>
                <td style="border: 1px solid #cbd5e1; padding: 6px; width: 35%;">[ ]男 [ ]女  __年__月__日</td>
              </tr>
              <tr>
                <td style="border: 1px solid #cbd5e1; padding: 6px; background-color: #f1f5f9; font-weight: 700;">身分證號</td>
                <td style="border: 1px solid #cbd5e1; padding: 6px;">__________________</td>
                <td style="border: 1px solid #cbd5e1; padding: 6px; background-color: #f1f5f9; font-weight: 700;">聯絡電話</td>
                <td style="border: 1px solid #cbd5e1; padding: 6px;">__________________</td>
              </tr>
            </table>

            <h3 style="font-size: 13px; font-weight: 700; color: #1e40af; margin: 12px 0 6px 0;">二、期望職務與工作條件</h3>
            <p style="margin-bottom: 6px;"><strong>期望應徵職缺：</strong> 1. ________________________  2. ________________________</p>
            <p style="margin-bottom: 6px;"><strong>期望工作地區：</strong> [ ] 台北市 [ ] 新北市 [ ] 桃園市 [ ] 新竹縣市 [ ] 其他</p>
            <p style="margin-bottom: 16px;"><strong>期望薪資待遇：</strong> [ ] 面議  [ ] 月薪 ____________ 元以上</p>

            <h3 style="font-size: 13px; font-weight: 700; color: #1e40af; margin: 12px 0 6px 0;">三、學歷與工作經歷簡述</h3>
            <div style="border: 1px solid #cbd5e1; padding: 12px; height: 120px; margin-bottom: 20px; border-radius: 4px;">
              <p style="color: #94a3b8; margin: 0;">填寫最高學歷、任職公司、工作年資與主要工作範疇...</p>
            </div>

            <div style="text-align: right; margin-top: 20px;">
              <p style="font-weight: 700;">求職者簽名：____________________  日期：____年____月____日</p>
            </div>
          </div>
        </div>
      `;
      break;

    default:
      documentHTML = `
        <div style="border: 2px solid #3b82f6; padding: 24px; border-radius: 8px;">
          <div style="border-bottom: 2px solid #2563eb; padding-bottom: 12px; margin-bottom: 20px;">
            <h1 style="font-size: 20px; font-weight: 800; color: #1e3a8a; margin: 0 0 6px 0;">${resource.title}</h1>
            <p style="font-size: 12px; color: #2563eb; margin: 0;">誠信立案就業服務股份有限公司 ‧ 官方資源指南</p>
          </div>
          <div style="font-size: 13px; line-height: 1.8; color: #334155;">
            <p style="margin-bottom: 12px;"><strong>文件分類：</strong> ${resource.category}</p>
            <p style="margin-bottom: 16px;"><strong>檔案簡介：</strong> ${resource.description}</p>
            <div style="background-color: #eff6ff; border: 1px solid #bfdbfe; padding: 16px; border-radius: 6px; margin-top: 20px;">
              <h3 style="font-size: 14px; font-weight: 700; color: #1e40af; margin: 0 0 8px 0;">誠信就業服務 專業服務承諾</h3>
              <p style="margin: 0; font-size: 12px; color: #1e3a8a;">
                本機構具備勞動部私署許可字第 3288 號許可證，連續 10 年獲評 A 級特優機構。如需進一步文件協助，歡迎撥打諮詢熱線：(02) 2568-3288。
              </p>
            </div>
          </div>
        </div>
      `;
      break;
  }

  // Construct standard header/footer layout
  container.innerHTML = `
    <div style="position: relative; min-height: 1000px; display: flex; flex-col; justify-content: space-between;">
      <div>
        <!-- Company Header Bar -->
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 3px double #1e3a8a; pb-12; margin-bottom: 24px;">
          <div>
            <h2 style="font-size: 18px; font-weight: 900; color: #1e3a8a; margin: 0; letter-spacing: -0.5px;">誠信立案就業服務股份有限公司</h2>
            <p style="font-size: 10px; font-family: monospace; color: #64748b; margin: 2px 0 0 0;">INTEGRITY EMPLOYMENT SERVICE CO., LTD.</p>
          </div>
          <div style="text-align: right; font-size: 11px; color: #475569;">
            <div>勞動部許可證：<strong style="color: #1e40af;">私署許可字第 3288 號</strong></div>
            <div>評鑑等級：<strong style="color: #b45309;">A 級特優機構</strong></div>
          </div>
        </div>

        <!-- Document Main Content -->
        ${documentHTML}
      </div>

      <!-- Footer Branding & Official Seal Stamp Overlay -->
      <div style="margin-top: 40px; border-top: 1px solid #cbd5e1; padding-top: 16px; display: flex; justify-content: space-between; align-items: flex-end;">
        <div style="font-size: 10px; color: #64748b; line-height: 1.5;">
          <div>地址：台北市中山區南京東路二段 108 號 8 樓 | 免費諮詢電話：(02) 2568-3288</div>
          <div>本文件為誠信就業服務股份有限公司官方提供之標準 PDF 格式表格，請安心使用。</div>
        </div>
        <!-- Official Red Stamp Graphic -->
        <div style="border: 2px solid #dc2626; color: #dc2626; padding: 4px 8px; border-radius: 50%; width: 70px; height: 70px; display: flex; align-items: center; justify-content: center; text-align: center; font-size: 10px; font-weight: 800; transform: rotate(-12deg); opacity: 0.85;">
          誠信立案<br/>審核章
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(container);

  try {
    // Render the container to HTML Canvas
    const canvas = await html2canvas(container, {
      scale: 2, // High resolution crisp text rendering
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
    });

    // Create PDF document
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(filename);
  } finally {
    // Clean up DOM element
    if (document.body.contains(container)) {
      document.body.removeChild(container);
    }
  }
}
