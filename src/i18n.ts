import { createI18n } from 'vue-i18n'
import enUS from '@/locales/en.json'
import koKR from '@/locales/ko.json'

const language = localStorage.getItem('lang') || 'en'

export default createI18n({
    legacy: false,
    locale: language,
    fallbackLocale: import.meta.env.VITE_APP_I18N_FALLBACK_LOCALE || 'en',
    messages: {
        en: enUS,
        ko: koKR,
    },
})
