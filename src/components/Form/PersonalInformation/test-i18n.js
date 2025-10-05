// test-i18n.js
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

i18n.use(initReactI18next).init({
  lng: 'en',
  fallbackLng: 'en',
  debug: false,
  resources: {
    en: {
      translation: {
        name: 'Name',
        'formSteps.step1.fields.nationalId': 'National ID',
        'formSteps.step1.fields.dateOfBirth': 'Date of Birth',
        'formSteps.step1.fields.gender': 'Gender',

        address: 'Address',
        city: 'City',
        state: 'State',
        country: 'Country',
        phone: 'Phone',
        email: 'Email',
        'formSteps.step1.submitAriaLabel': 'Save',
        save: 'Save',
        clear: 'Clear',
        required: 'Required',
        // Add any other keys your component relies on
      },
    },
  },
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
