import { createApp } from 'vue'
import App from './App.vue'
import i18next from 'i18next'
import I18NextVue from 'i18next-vue'
import LanguageDetector from 'i18next-browser-languagedetector'
import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'
import localizedFormat from 'dayjs/plugin/localizedFormat'
import 'dayjs/locale/de'
import 'dayjs/locale/es'
import 'dayjs/locale/fr'
import 'dayjs/locale/ja'
import 'dayjs/locale/ko'
import 'dayjs/locale/pt-br'
import 'dayjs/locale/zh-cn'
import 'dayjs/locale/zh-tw'
import PrimeVue from 'primevue/config'
import ToastService from 'primevue/toastservice'
import ConfirmationService from 'primevue/confirmationservice'
import Tooltip from 'primevue/tooltip'
import { definePreset } from '@primeuix/themes'
import Nora from '@primeuix/themes/nora'
import 'primeicons/primeicons.css'
import './style.css'

import enTranslation from './locales/en-US/translation.json'
import deTranslation from './locales/de-DE/translation.json'
import frTranslation from './locales/fr-FR/translation.json'
import zhTranslation from './locales/zh-CN/translation.json'
import zhTwTranslation from './locales/zh-TW/translation.json'
import jaTranslation from './locales/ja-JP/translation.json'
import koTranslation from './locales/ko-KR/translation.json'
import esTranslation from './locales/es-ES/translation.json'
import ptTranslation from './locales/pt-BR/translation.json'

dayjs.extend(relativeTime)
dayjs.extend(localizedFormat)

const HighClawsThemePreset = definePreset(Nora, {
  semantic: {
    primary: {
      300: '{cyan.300}',
      400: '{cyan.400}',
      500: '{cyan.500}',
      600: '{cyan.600}',
      700: '{cyan.700}',
      800: '{cyan.800}',
    },
    colorScheme: {
      light: {
        primary: { color: '{cyan.600}', hoverColor: '{cyan.700}', activeColor: '{cyan.800}' },
        highlight: { background: '{cyan.600}', focusBackground: '{cyan.700}' },
      },
      dark: {
        primary: { color: '{cyan.500}', hoverColor: '{cyan.400}', activeColor: '{cyan.300}' },
        highlight: { background: '{cyan.500}', focusBackground: '{cyan.400}' },
      },
    },
  },
})

const setDayjsLocale = (lng) => {
  if (lng === 'de-DE') dayjs.locale('de')
  else if (lng === 'fr-FR') dayjs.locale('fr')
  else if (lng === 'zh-CN') dayjs.locale('zh-cn')
  else if (lng === 'zh-TW') dayjs.locale('zh-tw')
  else if (lng === 'ja-JP') dayjs.locale('ja')
  else if (lng === 'ko-KR') dayjs.locale('ko')
  else if (lng === 'es-ES') dayjs.locale('es')
  else if (lng === 'pt-BR') dayjs.locale('pt-br')
  else dayjs.locale('en')
}

i18next
  .use(LanguageDetector)
  .init({
    fallbackLng: 'en-US',
    resources: {
      'en-US': { translation: enTranslation },
      'de-DE': { translation: deTranslation },
      'fr-FR': { translation: frTranslation },
      'zh-CN': { translation: zhTranslation },
      'zh-TW': { translation: zhTwTranslation },
      'ja-JP': { translation: jaTranslation },
      'ko-KR': { translation: koTranslation },
      'es-ES': { translation: esTranslation },
      'pt-BR': { translation: ptTranslation },
    },
    detection: {
      order: ['querystring', 'cookie', 'localStorage', 'navigator'],
      lookupQuerystring: 'lang',
      caches: ['localStorage', 'cookie'],
    },
  })

const updateHtmlTitle = () => {
  document.title = i18next.t('app_title')
}

setDayjsLocale(i18next.language)
i18next.on('languageChanged', (lng) => {
  setDayjsLocale(lng)
  updateHtmlTitle()
})
updateHtmlTitle()

createApp(App)
  .use(I18NextVue, { i18next })
  .use(ToastService)
  .use(ConfirmationService)
  .directive('tooltip', Tooltip)
  .use(PrimeVue, {
    theme: {
      preset: HighClawsThemePreset,
      options: { darkModeSelector: '.p-dark' },
    },
  })
  .mount('#app')
