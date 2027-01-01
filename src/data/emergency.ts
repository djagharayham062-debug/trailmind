import type { Localized } from '../i18n';

export type CountryCode = 'DZ' | 'IT' | 'JO' | 'JP' | 'MA' | 'NZ' | 'US';
export type ServiceKind = 'all' | 'police' | 'medical' | 'gendarmerie';

export interface EmergencyService {
  kind: ServiceKind;
  number: string;
}

export interface CountryEmergency {
  name: Localized;
  services: EmergencyService[];
  tip?: Localized;
  /** Where and when the numbers were looked up, so a person can check them again. */
  source: { label: string; url: string; checkedOn: string };
}

/**
 * Starting values only. The app labels them "unconfirmed" until the hiker
 * checks them, and every number can be edited in the Safety Center.
 */
export const emergencyByCountry: Record<CountryCode, CountryEmergency> = {
  DZ: {
    name: { en: 'Algeria', ar: 'الجزائر' },
    services: [{ kind: 'medical', number: '1021' }, { kind: 'gendarmerie', number: '1055' }, { kind: 'police', number: '1548' }],
    tip: {
      en: 'If a number doesn’t connect, try 14 for civil protection or 17 for police.',
      ar: 'إذا لم يجب الرقم، جرّب 14 للحماية المدنية أو 17 للشرطة.',
    },
    source: { label: 'travel.state.gov', url: 'https://travel.state.gov/en/international-travel/travel-advisories/algeria.html', checkedOn: '2027-01-01' },
  },
  IT: {
    name: { en: 'Italy', ar: 'إيطاليا' },
    services: [{ kind: 'all', number: '112' }, { kind: 'medical', number: '118' }],
    tip: { en: 'Say you need mountain rescue (Soccorso Alpino).', ar: 'اطلب الإنقاذ الجبلي (Soccorso Alpino).' },
    source: { label: 'italia.it', url: 'https://www.italia.it/en/italy/practical-information/emergency-and-assistance', checkedOn: '2026-12-27' },
  },
  JO: {
    name: { en: 'Jordan', ar: 'الأردن' },
    services: [{ kind: 'all', number: '911' }],
    source: { label: 'gov.uk', url: 'https://www.gov.uk/guidance/living-in-jordan', checkedOn: '2026-12-27' },
  },
  JP: {
    name: { en: 'Japan', ar: 'اليابان' },
    services: [{ kind: 'medical', number: '119' }, { kind: 'police', number: '110' }],
    source: { label: 'japan.travel', url: 'https://www.japan.travel/en/plan/hotline/', checkedOn: '2026-12-27' },
  },
  MA: {
    name: { en: 'Morocco', ar: 'المغرب' },
    services: [{ kind: 'medical', number: '150' }, { kind: 'police', number: '190' }],
    tip: { en: 'From a landline, dial 15 or 19 instead.', ar: 'من الهاتف الثابت اطلب 15 أو 19 بدلًا من ذلك.' },
    source: { label: 'travel.state.gov', url: 'https://travel.state.gov/en/international-travel/travel-advisories/morocco.html', checkedOn: '2026-12-27' },
  },
  NZ: {
    name: { en: 'New Zealand', ar: 'نيوزيلندا' },
    services: [{ kind: 'all', number: '111' }],
    tip: { en: 'Ask for Police; they coordinate search and rescue.', ar: 'اطلب الشرطة، فهي التي تنسّق البحث والإنقاذ.' },
    source: { label: 'mountainsafety.org.nz', url: 'https://www.mountainsafety.org.nz/learn/skills/emergency/', checkedOn: '2026-12-27' },
  },
  US: {
    name: { en: 'United States', ar: 'الولايات المتحدة' },
    services: [{ kind: 'all', number: '911' }],
    source: { label: '911.gov', url: 'https://www.911.gov/', checkedOn: '2026-12-27' },
  },
};

export const countryCodes = Object.keys(emergencyByCountry) as CountryCode[];
