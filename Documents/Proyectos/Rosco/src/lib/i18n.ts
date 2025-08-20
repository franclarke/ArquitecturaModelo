import * as Localization from 'expo-localization';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// the translations
// (tip move them in a JSON file and load them from there)
const resources = {
  en: {
    translation: {
      "welcome": "Welcome to Rosco Game!",
      "solo": "Solo",
      "presenter": "Presenter",
      "online": "Online",
      "profile": "Profile",
      "creator_ia": "AI Creator",
    }
  },
  es: {
    translation: {
      "welcome": "¡Bienvenido a Rosco Game!",
      "solo": "Solo",
      "presenter": "Presentador",
      "online": "En Línea",
      "profile": "Perfil",
      "creator_ia": "Creador IA",
    }
  }
};

i18n
  .use(initReactI18next) // passes i18n down to react-i18next
  .init({
    resources,
    lng: Localization.getLocales()[0]?.languageCode || 'en', // detect user language, fallback to 'en'
    compatibilityJSON: 'v4',
    fallbackLng: "en", // fallback in case language is not detected for example
    interpolation: {
      escapeValue: false // react already safes from xss
    }
  });

export default i18n;
