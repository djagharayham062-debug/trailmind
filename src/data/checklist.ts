import type { Localized } from '../i18n';

export interface ChecklistItem {
  id: string;
  label: Localized;
}

export const checklist: ChecklistItem[] = [
  { id: 'plan', label: { en: 'Someone knows my route and when I’ll be back', ar: 'هناك من يعرف مساري وموعد عودتي' } },
  { id: 'forecast', label: { en: 'I checked an official mountain forecast today', ar: 'راجعت اليوم نشرة رسمية لطقس الجبال' } },
  { id: 'status', label: { en: 'I checked that the trail is open', ar: 'تأكدت من أن المسار مفتوح' } },
  { id: 'phone', label: { en: 'Phone fully charged, with a power bank', ar: 'الهاتف مشحون بالكامل ومعي شاحن متنقل' } },
  { id: 'map', label: { en: 'Paper or offline map that doesn’t need signal', ar: 'خريطة ورقية أو محفوظة لا تحتاج إلى شبكة' } },
  { id: 'water', label: { en: 'Enough water and food, plus extra', ar: 'ماء وطعام كافيان مع كمية إضافية' } },
  { id: 'layers', label: { en: 'Warm layer and waterproof jacket', ar: 'طبقة دافئة وسترة مقاومة للماء' } },
  { id: 'aid', label: { en: 'First-aid kit and my medication', ar: 'حقيبة إسعافات أولية وأدويتي' } },
  { id: 'light', label: { en: 'Headlamp and whistle', ar: 'مصباح رأس وصافرة' } },
  { id: 'turn', label: { en: 'I set a time to turn around, summit or not', ar: 'حددت وقتًا للعودة سواء بلغت القمة أم لا' } },
];
