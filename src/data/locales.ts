import type { Locale } from '@tensorpass/aiconnect-react';

export interface StudioLocaleConfig {
  code: Locale;
  shortLabel: string;
  label: string;
  dir: 'ltr' | 'rtl';
  stageTitle: string;
  stageBody: string;
  intro: string;
  placeholder: string;
  suggestions: string[];
}

export const STUDIO_LOCALES: StudioLocaleConfig[] = [
  {
    code: 'en',
    shortLabel: 'EN',
    label: 'English (LTR)',
    dir: 'ltr',
    stageTitle: 'Preview host page',
    stageBody: 'This surface simulates a real product page carrying your active tokens and direction.',
    intro: 'Inspect this theme with your AI',
    placeholder: 'Ask to audit contrast or switch presets…',
    suggestions: [
      'Audit the contrast of the current theme',
      'List all brand presets',
      'Switch to Atelier Paper in dark mode',
    ],
  },
  {
    code: 'fr',
    shortLabel: 'FR',
    label: 'Français (LTR)',
    dir: 'ltr',
    stageTitle: 'Page hôte en aperçu',
    stageBody: 'Cette surface simule une vraie page produit avec vos jetons CSS actifs.',
    intro: 'Testez ce thème avec votre IA',
    placeholder: 'Demandez un audit de contraste ou un thème…',
    suggestions: [
      'Audit the contrast of the current theme',
      'Switch to Swiss Print in light mode',
    ],
  },
  {
    code: 'ar',
    shortLabel: 'AR',
    label: 'العربية (RTL)',
    dir: 'rtl',
    stageTitle: 'معاينة صفحة الموقع',
    stageBody: 'تحاكي هذه المساحة صفحة منتج حقيقية تطبق متغيرات الألوان واتجاه الكتابة من اليمين إلى اليسار.',
    intro: 'اختبر هذا التصميم بالذكاء الاصطناعي',
    placeholder: 'اطلب فحص التباين أو تغيير النمط…',
    suggestions: [
      'Audit the contrast of the current theme',
      'Switch to Nocturne Ledger in dark mode',
    ],
  },
  {
    code: 'he',
    shortLabel: 'HE',
    label: 'עברית (RTL)',
    dir: 'rtl',
    stageTitle: 'תצוגה מקדימה של עמוד האתר',
    stageBody: 'משטח זה מדמה עמוד מוצר אמיתי עם משתני הצבע הפעילים וכיווניות מימין לשמאל.',
    intro: 'בדוק את ערכת העיצוב עם הבינה שלך',
    placeholder: 'בקש בדיקת ניגודיות או החלפת ערכה…',
    suggestions: [
      'Audit the contrast of the current theme',
      'Switch to Atelier Paper in light mode',
    ],
  },
  {
    code: 'zh',
    shortLabel: 'ZH',
    label: '简体中文 (LTR)',
    dir: 'ltr',
    stageTitle: '宿主页面预览',
    stageBody: '此区域模拟加载了当前颜色令牌与文字方向的真实产品页面。',
    intro: '使用你的 AI 检查当前主题',
    placeholder: '请求检查对比度或切换品牌预设…',
    suggestions: [
      'Audit the contrast of the current theme',
      'List all brand presets',
    ],
  },
];

export const LOCALE_BY_CODE = new Map(STUDIO_LOCALES.map((item) => [item.code, item]));
