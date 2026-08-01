export type Language = 'zh-TW' | 'en' | 'id' | 'vi';

export interface LicenseInfo {
  permitNumber: string; // e.g. 私署許可字第 3288 號
  grade: string; // e.g. 勞動部評鑑 A 級機構
  companyName: string; // 正式登記名稱
  issueDate: string;
  expiryDate: string;
  capital: string;
  responsiblePerson: string;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  category: '政策法規' | '移工最新規定' | '機構公告' | '雇主指南';
  summary: string;
  content: string;
  isImportant?: boolean;
}

export interface ServiceCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  description: string;
  features: string[];
  targetAudience: 'B2B' | 'B2C' | 'BOTH';
  subServices: {
    name: string;
    description: string;
    tags: string[];
  }[];
}

export interface QuotaCalculationResult {
  industry: string;
  totalTaiwanese: number;
  baseRate: number;
  extraRate: number;
  maxAllowableQuota: number;
  estimatedDays: number;
  steps: string[];
  checklist: string[];
}

export interface JobPosting {
  id: string;
  title: string;
  category: '製造業' | '營造業' | '看護幫傭' | '本國中高階' | '短期派遣';
  location: string;
  salary: string;
  requirements: string[];
  description: string;
  isForeignWorkerFriendly?: boolean;
  postedDate: string;
}

export interface ResourceItem {
  id: string;
  title: string;
  category: '委任契約' | '求職表單' | '醫療評估' | '政府法規' | '生活指南';
  fileSize: string;
  format: 'PDF' | 'DOCX';
  description: string;
  downloadUrl: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: '雇主申辦' | '移工費用與權益' | '管理與轉換' | '法規與試算';
}

export interface BranchOffice {
  id: string;
  city: string;
  name: string;
  address: string;
  phone: string;
  fax: string;
  email: string;
  hours: string;
  googleMapUrl: string;
  manager: string;
}

export interface ConsultationSubmission {
  id: string;
  type: 'B2B' | 'B2C';
  name: string;
  phone: string;
  email?: string;
  companyName?: string;
  industryCategory?: string;
  requiredCount?: number;
  serviceType: string;
  preferredTime: string;
  notes?: string;
  createdAt: string;
}
