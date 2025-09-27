import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './locales/en.json';
import ar from './locales/ar.json';

// Get saved language from localStorage if available
const savedLang = typeof window !== 'undefined' ? (localStorage.getItem('lang') as 'en' | 'ar' | null) : null;

// Initialize i18next with React integration
i18n
    .use(initReactI18next)
    .init({
        // Translation resources
        resources: {
            en: { translation: en },
            ar: { translation: ar },
        } as any, // Type casting used to bypass TypeScript typing complexity
        lng: savedLang || 'en',          // Set initial language
        fallbackLng: 'en',               // Fallback language if translation missing
        interpolation: { escapeValue: false }, // Do not escape HTML characters
    });

// Immediately set HTML lang and dir attributes to reduce flash on load
if (typeof document !== 'undefined') {
    document.documentElement.lang = i18n.language;
    document.documentElement.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
}

export default i18n; // Export configured i18n instance
