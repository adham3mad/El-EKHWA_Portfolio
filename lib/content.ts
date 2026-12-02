export type Lang = 'ar' | 'en'

export type Bilingual = {
  ar: string
  en: string
}

export type ServiceIconKey = 'wrench' | 'scan' | 'gauge' | 'settings' | 'cog' | 'package'
export type EquipmentIconKey = 'office' | 'cable' | 'programming' | 'workspace'
export type RepairIconKey =
  | 'zap'
  | 'gauge'
  | 'flame'
  | 'wrench'
  | 'droplets'
  | 'cable'
  | 'scan'
  | 'droplet'
  | 'cpu'
  | 'toggle'

export const brand = {
  name: 'AL-EKHWA',
  center: { ar: 'مركز الإخوة', en: 'Al-Ekhwa Center' },
  location: { ar: 'السنبلاوين', en: 'Sanbalawein' },
  tagline: {
    ar: 'صيانة وإصلاح شاحنات مرسيدس أكتروس، متخصصون في كنترولات الشاحنة.',
    en: 'Repair and maintenance of Mercedes-Benz Actros trucks, specialized in truck control units.',
  },
}

export const navItems: { href: string; label: Bilingual }[] = [
  { href: '#services', label: { ar: 'خدماتنا', en: 'Services' } },
  { href: '#units', label: { ar: 'الوحدات', en: 'Units' } },
  { href: '#trucks', label: { ar: 'الشاحنات', en: 'Trucks' } },
  { href: '#workshop', label: { ar: 'الورشة', en: 'Workshop' } },
  { href: '#work', label: { ar: 'شغل صيانة', en: 'Our work' } },
  { href: '#contact', label: { ar: 'تواصل معنا', en: 'Contact' } },
]

export const ui = {
  mainNav: { ar: 'التنقل الرئيسي', en: 'Main navigation' },
  menu: { ar: 'فتح القائمة', en: 'Open menu' },
  closeMenu: { ar: 'إغلاق القائمة', en: 'Close menu' },
  switchLanguage: { ar: 'English', en: 'العربية' },
  themeToLight: { ar: 'التبديل للوضع الفاتح', en: 'Switch to light mode' },
  themeToDark: { ar: 'التبديل للوضع الداكن', en: 'Switch to dark mode' },
  whatsapp: { ar: 'واتساب', en: 'WhatsApp' },
  call: { ar: 'اتصال', en: 'Call' },
  openMap: { ar: 'افتح الموقع على الخريطة', en: 'Open location on map' },
  address: { ar: 'العنوان', en: 'Address' },
  workingHours: { ar: 'مواعيد العمل', en: 'Working hours' },
  generation: { ar: 'الجيل', en: 'Generation' },
  supportedGenerations: { ar: 'الأجيال المدعومة', en: 'Supported generations' },
  rights: { ar: 'جميع الحقوق محفوظة', en: 'All rights reserved' },
  viewPhoto: { ar: 'عرض الصورة', en: 'View photo' },
  closePreview: { ar: 'إغلاق', en: 'Close' },
}

export const hero = {
  eyebrow: { ar: 'السنبلاوين · مركز الإخوة', en: 'Sanbalawein · Al-Ekhwa Center' },
  title: { ar: 'صيانة كنترولات مرسيدس أكتروس', en: 'Mercedes-Benz Actros control unit repair' },
  subtitle: {
    ar: 'بنصلح كنترولات مرسيدس أكتروس من MP1 لـ MP5: MR و FR و GS و GM و FM و HM. ابعت الوحدة أو تعالى بالشاحنة وهنفحصها.',
    en: 'We repair Mercedes-Benz Actros control units from MP1 to MP5: MR, FR, GS, GM, FM and HM. Send us the unit or bring the truck in and we will inspect it.',
  },
  specialty: {
    ar: 'فحص وصيانة جميع أنواع الكنترولات، وبيع وشراء الكنترولات وقطع الغيار.',
    en: 'Inspection and repair of all control unit types, plus buying and selling control units and spare parts.',
  },
  primaryCta: { ar: 'واتساب م/ محمد سعد', en: 'WhatsApp Eng. Mohamed Saad' },
  secondaryCta: { ar: 'تواصل معنا', en: 'Contact us' },
  stats: [
    { value: 'MP1–MP5', label: { ar: 'الأجيال المدعومة', en: 'Supported generations' } },
    { value: '6', label: { ar: 'أنواع الوحدات', en: 'Unit types' } },
    { value: '10–22', label: { ar: 'ساعات العمل يومياً', en: 'Daily working hours' } },
  ],
}

export const sections = {
  services: {
    eyebrow: { ar: 'خدماتنا', en: 'Services' },
    title: { ar: 'كل اللي تحتاجه لكنترولات شاحنتك', en: 'Everything your truck control units need' },
    description: {
      ar: 'بيع وشراء جميع أنواع الكنترولات وقطع الغيار، مع الفحص والصيانة والبرمجة.',
      en: 'We buy and sell all types of control units and spare parts, with inspection, repair and programming.',
    },
  },
  units: {
    eyebrow: { ar: 'الوحدات', en: 'Units' },
    title: { ar: 'الوحدات اللي بنصلحها', en: 'The units we repair' },
    description: { ar: 'من MP1 لـ MP5.', en: 'From MP1 to MP5.' },
  },
  trucks: {
    eyebrow: { ar: 'الشاحنات', en: 'Trucks' },
    title: { ar: 'مرسيدس أكتروس · الأجيال', en: 'Mercedes-Benz Actros · generations' },
    description: {
      ar: 'بنغطي كل أجيال مرسيدس أكتروس من MP1 لحد MP5.',
      en: 'We cover every Mercedes-Benz Actros generation from MP1 to MP5.',
    },
  },
  workshop: {
    eyebrow: { ar: 'الورشة', en: 'Workshop' },
    title: { ar: 'المكان والتجهيزات', en: 'Our workshop and equipment' },
    description: {
      ar: 'مكتب فحص وإصلاح مجهز، وأحدث الأجهزة لفحص الكنترولات وبرمجتها.',
      en: 'A dedicated inspection and repair office with the latest tools for checking and programming control units.',
    },
  },
  work: {
    eyebrow: { ar: 'شغل صيانة', en: 'Our work' },
    title: { ar: 'أمثلة من شغلنا', en: 'Examples from our repair work' },
    description: {
      ar: 'أعطال حقيقية من بورد محروق وتآكل وصفوف لحام، ونتيجة بعد الإصلاح.',
      en: 'Real faults from burnt and corroded boards to solder repairs, with the result after the fix.',
    },
  },
  contact: {
    eyebrow: { ar: 'تواصل معنا', en: 'Contact' },
    title: { ar: 'ابعت الوحدة أو تعالى بالشاحنة', en: 'Send the unit or bring the truck in' },
    description: {
      ar: 'كلمنا على واتساب أو اتصل مباشرة، وهنحدد لك الفحص.',
      en: 'Message us on WhatsApp or call directly and we will arrange the inspection.',
    },
  },
}

export const services: { icon: ServiceIconKey; title: Bilingual }[] = [
  { icon: 'wrench', title: { ar: 'صيانة وإصلاح جميع أنواع الكنترولات', en: 'Repair of all control unit types' } },
  { icon: 'scan', title: { ar: 'فحص جميع أنواع الشاحنات', en: 'Inspection of all truck types' } },
  { icon: 'gauge', title: { ar: 'فتح سرعة للشاحنات من MP1 حتى MP5', en: 'Speed limiter unlocking for MP1 to MP5 trucks' } },
  { icon: 'settings', title: { ar: 'تعديل سوفت FR', en: 'FR software modification' } },
  { icon: 'cog', title: { ar: 'تعديل سوفت كنترول GS', en: 'GS control unit software modification' } },
  { icon: 'package', title: { ar: 'بيع وشراء قطع الغيار', en: 'Buying, selling and spare parts' } },
]

export const units: { code: string; name: Bilingual; image: string | null }[] = [
  { code: 'MR', name: { ar: 'كنترول المحرك', en: 'Engine control unit' }, image: null },
  { code: 'FR', name: { ar: 'كنترول القيادة', en: 'Driving control unit' }, image: null },
  { code: 'GS', name: { ar: 'كنترول ناقل الحركة', en: 'Transmission control unit' }, image: null },
  { code: 'GM', name: { ar: 'وحدة تحكم', en: 'Control module' }, image: null },
  { code: 'FM / HM', name: { ar: 'وحدة تحكم', en: 'Control module' }, image: null },
  { code: 'MSF', name: { ar: 'وحدة تحكم', en: 'Control module' }, image: null },
]

export const truckGenerations = ['MP1', 'MP2', 'MP3', 'MP4', 'MP5']

export const workshop: {
  equipment: { icon: EquipmentIconKey; title: Bilingual; image: string | null }[]
} = {
  equipment: [
    { icon: 'office', title: { ar: 'مكتب الفحص والإصلاح', en: 'Inspection and repair office' }, image: null },
    { icon: 'cable', title: { ar: 'حائط الوصلات والكلاسترات', en: 'Connector and cluster wall' }, image: null },
    { icon: 'programming', title: { ar: 'برمجة الوحدات بجهاز OBDSTAR', en: 'Unit programming with OBDSTAR' }, image: null },
    { icon: 'workspace', title: { ar: 'مكان الشغل من زاوية تانية', en: 'Workspace from another angle' }, image: null },
  ],
}

export const repairWork: { icon: RepairIconKey; title: Bilingual; image: string | null }[] = [
  { icon: 'zap', title: { ar: 'بورد كلاستر والإضاءة شغالة', en: 'Cluster board with working lighting' }, image: null },
  { icon: 'gauge', title: { ar: 'كلاستر شغال بعد الإصلاح', en: 'Cluster working after repair' }, image: null },
  { icon: 'flame', title: { ar: 'بورد محروق', en: 'Burnt board' }, image: null },
  { icon: 'wrench', title: { ar: 'إصلاح شريط WABCO', en: 'WABCO strip repair' }, image: null },
  { icon: 'droplets', title: { ar: 'تآكل على البورد', en: 'Corrosion on the board' }, image: null },
  { icon: 'cable', title: { ar: 'وحدة عليها صفوف لحام، وبعد إصلاحها', en: 'Unit with solder rows, after repair' }, image: null },
  { icon: 'scan', title: { ar: 'وش كلاستر متضرر', en: 'Damaged cluster face' }, image: null },
  { icon: 'droplet', title: { ar: 'بورد عليه غراء على الكباسيتورز', en: 'Board with glue on the capacitors' }, image: null },
  { icon: 'cpu', title: { ar: 'بورد وحدة Temic', en: 'Temic unit board' }, image: null },
  { icon: 'toggle', title: { ar: 'بورد سويتشات', en: 'Switch board' }, image: null },
]

export const photos: Record<'hero' | 'workshop', { src: string | null; alt: Bilingual }> = {
  hero: {
    src: null,
    alt: {
      ar: 'فني يفحص بورد كنترول شاحنة مرسيدس أكتروس بعدسة مكبرة',
      en: 'Technician inspecting an Actros control board with a magnifier',
    },
  },
  workshop: {
    src: null,
    alt: {
      ar: 'فني يبرمج وحدة تحكم شاحنة من لابتوب في ورشة الصيانة',
      en: 'Technician programming a truck control unit from a laptop in the workshop',
    },
  },
}

export const contacts: { name: Bilingual; phone: string; international: string }[] = [
  { name: { ar: 'م/ محمد سعد', en: 'Eng. Mohamed Saad' }, phone: '01009889914', international: '201009889914' },
  { name: { ar: 'م/ أيمن ياسر', en: 'Eng. Ayman Yasser' }, phone: '01067144339', international: '201067144339' },
]

export const location = {
  address: {
    ar: 'السنبلاوين، طريق الزقازيق، بعد الكوبري الجديد',
    en: 'Sanbalawein, Zagazig Road, after the new bridge',
  },
  mapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('مركز الإخوة السنبلاوين طريق الزقازيق')}`,
}

export const workingHours = {
  hours: { ar: 'من 10 صباحاً لـ 10 مساءً', en: '10:00 AM to 10:00 PM' },
  dayOff: { ar: 'الجمعة إجازة', en: 'Friday closed' },
}
