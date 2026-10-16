import { KUWAIT_GOVERNORATES, type Governorate } from './kuwaitGovernorates';
import { KFC_CITIES, type KfcCity } from './kfcBranches';
import { BAHRAIN_GOVERNORATES } from './bahrainGovernorates';
import { BAHRAIN_CITIES } from './bahrainBranches';

export type CountryCode = 'KW' | 'QA' | 'AE' | 'BH';

export interface CountryConfig {
  code: CountryCode;
  nameAr: string;
  nameEn: string;
  flag: string;
  /** Multiplier applied to the base KWD price */
  rateFromKwd: number;
  decimals: number;
  currencyAr: string;
  currencyEn: string;
  phoneCode: string;
  phoneDigits: number;
  /** Delivery fee expressed in local currency */
  deliveryFee: number;
  /** Free-delivery threshold in local currency */
  freeDeliveryOver: number;
  governorates: Governorate[];
  cities: KfcCity[];
}

const QATAR_GOVERNORATES: Governorate[] = [
  {
    en: 'Doha',
    ar: 'الدوحة',
    areas: [
      { en: 'West Bay', ar: 'الخليج الغربي' },
      { en: 'Al Sadd', ar: 'السد' },
      { en: 'Msheireb', ar: 'مشيرب' },
      { en: 'Bin Mahmoud', ar: 'فريج بن محمود' },
      { en: 'Al Hilal', ar: 'الهلال' },
      { en: 'Najma', ar: 'النجمة' },
      { en: 'Old Airport', ar: 'المطار القديم' },
      { en: 'Al Muntazah', ar: 'المنتزه' },
      { en: 'Al Waab', ar: 'الوعب' },
      { en: 'Madinat Khalifa', ar: 'مدينة خليفة' },
      { en: 'Duhail', ar: 'الدحيل' },
      { en: 'Onaiza', ar: 'العنيزة' },
    ],
  },
  {
    en: 'Al Rayyan',
    ar: 'الريان',
    areas: [
      { en: 'Al Rayyan', ar: 'الريان' },
      { en: 'Muaither', ar: 'معيذر' },
      { en: 'Al Gharrafa', ar: 'الغرافة' },
      { en: 'Aspire Zone', ar: 'المدينة الرياضية' },
      { en: 'Education City', ar: 'المدينة التعليمية' },
      { en: 'Al Luqta', ar: 'اللقطة' },
      { en: 'Bani Hajer', ar: 'بني هاجر' },
      { en: 'Al Wakra Road', ar: 'طريق الوكرة' },
    ],
  },
  {
    en: 'Al Wakrah',
    ar: 'الوكرة',
    areas: [
      { en: 'Al Wakrah', ar: 'الوكرة' },
      { en: 'Al Wukair', ar: 'الوكير' },
      { en: 'Mesaieed', ar: 'مسيعيد' },
      { en: 'Barwa City', ar: 'مدينة بروة' },
    ],
  },
  {
    en: 'Umm Salal',
    ar: 'أم صلال',
    areas: [
      { en: 'Umm Salal Ali', ar: 'أم صلال علي' },
      { en: 'Umm Salal Mohammed', ar: 'أم صلال محمد' },
      { en: 'Izghawa', ar: 'إزغوى' },
    ],
  },
  {
    en: 'Al Khor',
    ar: 'الخور',
    areas: [
      { en: 'Al Khor', ar: 'الخور' },
      { en: 'Al Thakhira', ar: 'الذخيرة' },
      { en: 'Ras Laffan', ar: 'راس لفان' },
    ],
  },
  {
    en: 'Al Shamal',
    ar: 'الشمال',
    areas: [
      { en: 'Madinat Al Shamal', ar: 'مدينة الشمال' },
      { en: 'Al Ruwais', ar: 'الرويس' },
    ],
  },
  {
    en: 'Al Daayen',
    ar: 'الضعاين',
    areas: [
      { en: 'Lusail', ar: 'لوسيل' },
      { en: 'Al Kheesa', ar: 'الخيسة' },
      { en: 'Umm Qarn', ar: 'أم قرن' },
    ],
  },
];

const QATAR_CITIES: KfcCity[] = [
  {
    ar: 'الدوحة',
    en: 'Doha',
    branches: [
      { id: 'qa-citycenter', ar: 'فرع سيتي سنتر', en: 'City Center Branch', addrAr: 'مجمع سيتي سنتر، الخليج الغربي', addrEn: 'City Center Mall, West Bay', hoursAr: '١٠:٠٠ ص - ١٢:٠٠ م', hoursEn: '10:00 - 00:00' },
      { id: 'qa-villaggio', ar: 'فرع فيلاجيو', en: 'Villaggio Branch', addrAr: 'مجمع فيلاجيو، الوعب', addrEn: 'Villaggio Mall, Al Waab', hoursAr: '١٠:٠٠ ص - ١٢:٠٠ م', hoursEn: '10:00 - 00:00' },
      { id: 'qa-sadd', ar: 'فرع السد', en: 'Al Sadd Branch', addrAr: 'شارع السد، الدوحة', addrEn: 'Al Sadd St, Doha', hoursAr: '١٠:٠٠ ص - ١:٠٠ م', hoursEn: '10:00 - 01:00' },
    ],
  },
  {
    ar: 'الريان',
    en: 'Al Rayyan',
    branches: [
      { id: 'qa-mallqatar', ar: 'فرع مول قطر', en: 'Mall of Qatar Branch', addrAr: 'مول قطر، الريان', addrEn: 'Mall of Qatar, Al Rayyan', hoursAr: '١٠:٠٠ ص - ١٢:٠٠ م', hoursEn: '10:00 - 00:00' },
      { id: 'qa-gharrafa', ar: 'فرع الغرافة', en: 'Al Gharrafa Branch', addrAr: 'شارع الغرافة، الريان', addrEn: 'Al Gharrafa St, Al Rayyan', hoursAr: '١٠:٠٠ ص - ١٢:٠٠ م', hoursEn: '10:00 - 00:00' },
    ],
  },
  {
    ar: 'الوكرة',
    en: 'Al Wakrah',
    branches: [
      { id: 'qa-wakra', ar: 'فرع الوكرة', en: 'Al Wakrah Branch', addrAr: 'شارع الوكرة الرئيسي', addrEn: 'Al Wakrah Main St', hoursAr: '١٠:٠٠ ص - ١٢:٠٠ م', hoursEn: '10:00 - 00:00' },
    ],
  },
  {
    ar: 'لوسيل',
    en: 'Lusail',
    branches: [
      { id: 'qa-lusail', ar: 'فرع لوسيل بلازا', en: 'Lusail Plaza Branch', addrAr: 'لوسيل بلازا، لوسيل', addrEn: 'Lusail Plaza, Lusail', hoursAr: '١٠:٠٠ ص - ١٢:٠٠ م', hoursEn: '10:00 - 00:00' },
    ],
  },
];

const UAE_GOVERNORATES: Governorate[] = [
  {
    en: 'Dubai',
    ar: 'دبي',
    areas: [
      { en: 'Deira', ar: 'ديرة' },
      { en: 'Bur Dubai', ar: 'بر دبي' },
      { en: 'Downtown Dubai', ar: 'وسط مدينة دبي' },
      { en: 'Business Bay', ar: 'الخليج التجاري' },
      { en: 'Dubai Marina', ar: 'مرسى دبي' },
      { en: 'JLT', ar: 'أبراج بحيرات جميرا' },
      { en: 'Al Barsha', ar: 'البرشاء' },
      { en: 'Jumeirah', ar: 'جميرا' },
      { en: 'Al Qusais', ar: 'القصيص' },
      { en: 'Mirdif', ar: 'مردف' },
      { en: 'Motor City', ar: 'موتور سيتي' },
      { en: 'Silicon Oasis', ar: 'واحة السيليكون' },
    ],
  },
  {
    en: 'Abu Dhabi',
    ar: 'أبوظبي',
    areas: [
      { en: 'Abu Dhabi City', ar: 'مدينة أبوظبي' },
      { en: 'Al Reem Island', ar: 'جزيرة الريم' },
      { en: 'Yas Island', ar: 'جزيرة ياس' },
      { en: 'Khalifa City', ar: 'مدينة خليفة' },
      { en: 'Mussafah', ar: 'مصفح' },
      { en: 'Al Bateen', ar: 'البطين' },
      { en: 'Al Ain', ar: 'العين' },
    ],
  },
  {
    en: 'Sharjah',
    ar: 'الشارقة',
    areas: [
      { en: 'Al Majaz', ar: 'المجاز' },
      { en: 'Al Nahda', ar: 'النهدة' },
      { en: 'Al Khan', ar: 'الخان' },
      { en: 'Muweilah', ar: 'مويلح' },
      { en: 'Al Qasimia', ar: 'القاسمية' },
    ],
  },
  {
    en: 'Ajman',
    ar: 'عجمان',
    areas: [
      { en: 'Al Rashidiya', ar: 'الراشدية' },
      { en: 'Al Nuaimiya', ar: 'النعيمية' },
      { en: 'Ajman Corniche', ar: 'كورنيش عجمان' },
    ],
  },
  {
    en: 'Ras Al Khaimah',
    ar: 'رأس الخيمة',
    areas: [
      { en: 'Al Nakheel', ar: 'النخيل' },
      { en: 'Al Hamra', ar: 'الحمرا' },
      { en: 'Al Dhait', ar: 'الظيت' },
    ],
  },
  {
    en: 'Fujairah',
    ar: 'الفجيرة',
    areas: [
      { en: 'Fujairah City', ar: 'مدينة الفجيرة' },
      { en: 'Dibba', ar: 'دبا' },
    ],
  },
  {
    en: 'Umm Al Quwain',
    ar: 'أم القيوين',
    areas: [{ en: 'Umm Al Quwain City', ar: 'مدينة أم القيوين' }],
  },
];

const UAE_CITIES: KfcCity[] = [
  {
    ar: 'دبي',
    en: 'Dubai',
    branches: [
      { id: 'ae-dubaimall', ar: 'فرع دبي مول', en: 'Dubai Mall Branch', addrAr: 'دبي مول، وسط المدينة', addrEn: 'Dubai Mall, Downtown', hoursAr: '١٠:٠٠ ص - ١٢:٠٠ م', hoursEn: '10:00 - 00:00' },
      { id: 'ae-mallemirates', ar: 'فرع مول الإمارات', en: 'Mall of the Emirates Branch', addrAr: 'مول الإمارات، البرشاء', addrEn: 'Mall of the Emirates, Al Barsha', hoursAr: '١٠:٠٠ ص - ١٢:٠٠ م', hoursEn: '10:00 - 00:00' },
      { id: 'ae-deira', ar: 'فرع ديرة سيتي سنتر', en: 'Deira City Centre Branch', addrAr: 'ديرة سيتي سنتر، ديرة', addrEn: 'Deira City Centre, Deira', hoursAr: '١٠:٠٠ ص - ١٢:٠٠ م', hoursEn: '10:00 - 00:00' },
    ],
  },
  {
    ar: 'أبوظبي',
    en: 'Abu Dhabi',
    branches: [
      { id: 'ae-marina', ar: 'فرع مارينا مول', en: 'Marina Mall Branch', addrAr: 'مارينا مول، الكورنيش', addrEn: 'Marina Mall, Corniche', hoursAr: '١٠:٠٠ ص - ١٢:٠٠ م', hoursEn: '10:00 - 00:00' },
      { id: 'ae-yas', ar: 'فرع ياس مول', en: 'Yas Mall Branch', addrAr: 'ياس مول، جزيرة ياس', addrEn: 'Yas Mall, Yas Island', hoursAr: '١٠:٠٠ ص - ١٢:٠٠ م', hoursEn: '10:00 - 00:00' },
    ],
  },
  {
    ar: 'الشارقة',
    en: 'Sharjah',
    branches: [
      { id: 'ae-sahara', ar: 'فرع صحارى سنتر', en: 'Sahara Centre Branch', addrAr: 'صحارى سنتر، النهدة', addrEn: 'Sahara Centre, Al Nahda', hoursAr: '١٠:٠٠ ص - ١٢:٠٠ م', hoursEn: '10:00 - 00:00' },
      { id: 'ae-alkhan', ar: 'فرع الخان', en: 'Al Khan Branch', addrAr: 'شارع الخان، الشارقة', addrEn: 'Al Khan St, Sharjah', hoursAr: '١٠:٠٠ ص - ١٢:٠٠ م', hoursEn: '10:00 - 00:00' },
    ],
  },
  {
    ar: 'عجمان',
    en: 'Ajman',
    branches: [
      { id: 'ae-ajman', ar: 'فرع سيتي سنتر عجمان', en: 'City Centre Ajman Branch', addrAr: 'سيتي سنتر عجمان', addrEn: 'City Centre Ajman', hoursAr: '١٠:٠٠ ص - ١٢:٠٠ م', hoursEn: '10:00 - 00:00' },
    ],
  },
];

export const COUNTRIES: Record<CountryCode, CountryConfig> = {
  KW: {
    code: 'KW',
    nameAr: 'الكويت',
    nameEn: 'Kuwait',
    flag: '🇰🇼',
    rateFromKwd: 1,
    decimals: 3,
    currencyAr: 'د.ك',
    currencyEn: 'KWD',
    phoneCode: '+965',
    phoneDigits: 8,
    deliveryFee: 0,
    freeDeliveryOver: 0,
    governorates: KUWAIT_GOVERNORATES,
    cities: KFC_CITIES,
  },
  QA: {
    code: 'QA',
    nameAr: 'قطر',
    nameEn: 'Qatar',
    flag: '🇶🇦',
    rateFromKwd: 11.9,
    decimals: 2,
    currencyAr: 'ر.ق',
    currencyEn: 'QAR',
    phoneCode: '+974',
    phoneDigits: 8,
    deliveryFee: 0,
    freeDeliveryOver: 0,
    governorates: QATAR_GOVERNORATES,
    cities: QATAR_CITIES,
  },
  AE: {
    code: 'AE',
    nameAr: 'الإمارات',
    nameEn: 'UAE',
    flag: '🇦🇪',
    rateFromKwd: 12,
    decimals: 2,
    currencyAr: 'د.إ',
    currencyEn: 'AED',
    phoneCode: '+971',
    phoneDigits: 9,
    deliveryFee: 0,
    freeDeliveryOver: 0,
    governorates: UAE_GOVERNORATES,
    cities: UAE_CITIES,
  },
  BH: {
    code: 'BH',
    nameAr: 'البحرين',
    nameEn: 'Bahrain',
    flag: '🇧🇭',
    rateFromKwd: 1.23,
    decimals: 3,
    currencyAr: 'د.ب',
    currencyEn: 'BHD',
    phoneCode: '+973',
    phoneDigits: 8,
    deliveryFee: 0,
    freeDeliveryOver: 0,
    governorates: BAHRAIN_GOVERNORATES,
    cities: BAHRAIN_CITIES,
  },
};

export const COUNTRY_LIST = [COUNTRIES.KW, COUNTRIES.QA, COUNTRIES.AE, COUNTRIES.BH];

export const DEFAULT_COUNTRY: CountryCode = 'KW';
