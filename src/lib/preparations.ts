// نظام خيارات المنتجات (KFC) — يدعم:
// 1) مجموعات اختيار مفرد (single) وإلزامية (required) مثل نوع التتبيلة والمشروب
// 2) مجموعات متعددة الاختيار (multi) مثل الصوصات والإضافات
// الأسعار بالدينار الكويتي وتُحوَّل تلقائياً حسب دولة الزائر عند العرض.

export type PrepIcon =
  | 'scissors' | 'flame' | 'package' | 'snowflake'
  | 'flower' | 'spice' | 'leaf' | 'fish' | 'egg';

export interface PrepOption {
  id: string;
  labelAr: string;
  labelEn: string;
  icon: PrepIcon;
  price: number; // 0 = مجاني
}

export interface PrepGroup {
  id: string;
  titleAr: string;
  titleEn: string;
  noteAr?: string;
  noteEn?: string;
  /** single = خيار واحد فقط، multi = خيارات متعددة (الافتراضي) */
  type?: 'single' | 'multi';
  /** إلزامي: يجب اختيار خيار قبل الإضافة للسلة */
  required?: boolean;
  options: PrepOption[];
}

// ═════════ مجموعات الخيارات ═════════

/** نوع التتبيلة — إلزامي لأي منتج دجاج */
const spiceGroup: PrepGroup = {
  id: 'spice-level',
  titleAr: 'نوع الدجاج',
  titleEn: 'Chicken Flavor',
  noteAr: 'اختيار إلزامي',
  noteEn: 'Required',
  type: 'single',
  required: true,
  options: [
    { id: 'flavor_original', labelAr: 'أصلي', labelEn: 'Original', icon: 'leaf', price: 0 },
    { id: 'flavor_spicy', labelAr: 'حار', labelEn: 'Spicy', icon: 'flame', price: 0 },
    { id: 'flavor_mix', labelAr: 'مشكّل (أصلي + حار)', labelEn: 'Mixed', icon: 'spice', price: 0 },
  ],
};

/** المشروب المرافق للوجبة — إلزامي */
const drinkChoiceGroup: PrepGroup = {
  id: 'meal-drink',
  titleAr: 'اختر المشروب',
  titleEn: 'Choose Your Drink',
  noteAr: 'اختيار إلزامي',
  noteEn: 'Required',
  type: 'single',
  required: true,
  options: [
    { id: 'drink_pepsi', labelAr: 'بيبسي', labelEn: 'Pepsi', icon: 'snowflake', price: 0 },
    { id: 'drink_pepsi_diet', labelAr: 'بيبسي دايت', labelEn: 'Diet Pepsi', icon: 'snowflake', price: 0 },
    { id: 'drink_7up', labelAr: 'سفن أب', labelEn: '7UP', icon: 'snowflake', price: 0 },
    { id: 'drink_mirinda', labelAr: 'ميرندا', labelEn: 'Mirinda', icon: 'snowflake', price: 0 },
    { id: 'drink_water', labelAr: 'ماء', labelEn: 'Water', icon: 'snowflake', price: 0 },
    { id: 'drink_mojito', labelAr: 'موهيتو', labelEn: 'Mojito', icon: 'flower', price: 0.250 },
  ],
};

/** الطبق الجانبي المرافق — إلزامي */
const sideChoiceGroup: PrepGroup = {
  id: 'meal-side',
  titleAr: 'اختر الطبق الجانبي',
  titleEn: 'Choose Your Side',
  noteAr: 'اختيار إلزامي',
  noteEn: 'Required',
  type: 'single',
  required: true,
  options: [
    { id: 'side_fries', labelAr: 'بطاطس مقلية', labelEn: 'French Fries', icon: 'package', price: 0 },
    { id: 'side_coleslaw', labelAr: 'كول سلو', labelEn: 'Coleslaw', icon: 'leaf', price: 0 },
    { id: 'side_rice', labelAr: 'أرز', labelEn: 'Rice', icon: 'package', price: 0.250 },
    { id: 'side_cheesy_fries', labelAr: 'بطاطس بالجبن', labelEn: 'Cheesy Fries', icon: 'package', price: 0.350 },
    { id: 'side_potato_dips', labelAr: 'بوتيتو ديبس', labelEn: 'Potato Dips', icon: 'package', price: 0.250 },
  ],
};

/** حجم الوجبة / المشروب */
const drinkSizeGroup: PrepGroup = {
  id: 'drink-size',
  titleAr: 'الحجم',
  titleEn: 'Size',
  noteAr: 'اختيار إلزامي',
  noteEn: 'Required',
  type: 'single',
  required: true,
  options: [
    { id: 'size_small', labelAr: 'صغير', labelEn: 'Small', icon: 'package', price: 0 },
    { id: 'size_medium', labelAr: 'وسط', labelEn: 'Medium', icon: 'package', price: 0.200 },
    { id: 'size_large', labelAr: 'كبير', labelEn: 'Large', icon: 'package', price: 0.400 },
  ],
};

const drinkIceGroup: PrepGroup = {
  id: 'drink-ice',
  titleAr: 'الثلج',
  titleEn: 'Ice',
  type: 'single',
  options: [
    { id: 'ice_normal', labelAr: 'ثلج عادي', labelEn: 'Regular Ice', icon: 'snowflake', price: 0 },
    { id: 'ice_less', labelAr: 'ثلج قليل', labelEn: 'Less Ice', icon: 'snowflake', price: 0 },
    { id: 'ice_none', labelAr: 'بدون ثلج', labelEn: 'No Ice', icon: 'snowflake', price: 0 },
  ],
};

/** حجم الطبق الجانبي */
const sideSizeGroup: PrepGroup = {
  id: 'side-size',
  titleAr: 'الحجم',
  titleEn: 'Size',
  type: 'single',
  required: true,
  noteAr: 'اختيار إلزامي',
  noteEn: 'Required',
  options: [
    { id: 'size_regular', labelAr: 'عادي', labelEn: 'Regular', icon: 'package', price: 0 },
    { id: 'size_large', labelAr: 'كبير', labelEn: 'Large', icon: 'package', price: 0.300 },
  ],
};

/** الصوصات */
const saucesGroup: PrepGroup = {
  id: 'sauces',
  titleAr: 'الصوصات',
  titleEn: 'Sauces & Dips',
  noteAr: 'صوص واحد مجاناً • الإضافي برسوم رمزية',
  noteEn: 'One free dip • extra dips priced',
  options: [
    { id: 'sauce_ketchup', labelAr: 'كاتشب', labelEn: 'Ketchup', icon: 'spice', price: 0 },
    { id: 'sauce_garlic', labelAr: 'صوص ثوم', labelEn: 'Garlic Dip', icon: 'spice', price: 0 },
    { id: 'sauce_chili', labelAr: 'صوص حار', labelEn: 'Chili Sauce', icon: 'flame', price: 0 },
    { id: 'sauce_bbq', labelAr: 'صوص باربكيو', labelEn: 'BBQ Dip', icon: 'spice', price: 0.150 },
    { id: 'sauce_ranch', labelAr: 'صوص رانش', labelEn: 'Ranch Dip', icon: 'spice', price: 0.150 },
    { id: 'sauce_cheese', labelAr: 'صوص جبن', labelEn: 'Cheese Dip', icon: 'spice', price: 0.200 },
  ],
};

/** إضافات على السندويتش/الوجبة */
const extrasGroup: PrepGroup = {
  id: 'extras',
  titleAr: 'إضافات',
  titleEn: 'Add-ons',
  options: [
    { id: 'add_cheese', labelAr: 'جبن إضافي', labelEn: 'Extra Cheese', icon: 'flower', price: 0.250 },
    { id: 'add_patty', labelAr: 'قطعة دجاج إضافية', labelEn: 'Extra Chicken Fillet', icon: 'flame', price: 0.750 },
    { id: 'add_fries', labelAr: 'بطاطس إضافية', labelEn: 'Extra Fries', icon: 'package', price: 0.400 },
    { id: 'add_bread', labelAr: 'خبز إضافي', labelEn: 'Extra Bun', icon: 'package', price: 0.150 },
  ],
};

/** استثناءات المكونات للسندويتشات والرابس */
const removeGroup: PrepGroup = {
  id: 'remove-items',
  titleAr: 'بدون',
  titleEn: 'Remove Ingredients',
  options: [
    { id: 'no_lettuce', labelAr: 'بدون خس', labelEn: 'No Lettuce', icon: 'leaf', price: 0 },
    { id: 'no_mayo', labelAr: 'بدون مايونيز', labelEn: 'No Mayo', icon: 'egg', price: 0 },
    { id: 'no_pickles', labelAr: 'بدون مخلل', labelEn: 'No Pickles', icon: 'leaf', price: 0 },
    { id: 'no_cheese', labelAr: 'بدون جبن', labelEn: 'No Cheese', icon: 'flower', price: 0 },
    { id: 'no_sauce', labelAr: 'بدون صوص', labelEn: 'No Sauce', icon: 'spice', price: 0 },
  ],
};

/** عدد القطع للدلاء والوجبات العائلية */
const bucketPiecesGroup: PrepGroup = {
  id: 'bucket-pieces',
  titleAr: 'توزيع القطع',
  titleEn: 'Pieces Mix',
  type: 'single',
  required: true,
  noteAr: 'اختيار إلزامي',
  noteEn: 'Required',
  options: [
    { id: 'mix_all_original', labelAr: 'كل القطع أصلي', labelEn: 'All Original', icon: 'leaf', price: 0 },
    { id: 'mix_all_spicy', labelAr: 'كل القطع حار', labelEn: 'All Spicy', icon: 'flame', price: 0 },
    { id: 'mix_half', labelAr: 'نص ونص', labelEn: 'Half & Half', icon: 'spice', price: 0 },
  ],
};

/** خيارات الحلويات */
const dessertGroup: PrepGroup = {
  id: 'dessert-options',
  titleAr: 'خيارات التقديم',
  titleEn: 'Serving Options',
  options: [
    { id: 'dessert_warm', labelAr: 'تسخين قبل التقديم', labelEn: 'Served Warm', icon: 'flame', price: 0 },
    { id: 'dessert_ice_cream', labelAr: 'إضافة آيس كريم', labelEn: 'Add Ice Cream', icon: 'snowflake', price: 0.400 },
    { id: 'dessert_extra_sauce', labelAr: 'صوص شوكولاتة إضافي', labelEn: 'Extra Chocolate Sauce', icon: 'spice', price: 0.200 },
  ],
};

/** أدوات الطعام — لكل الطلبات */
const cutleryGroup: PrepGroup = {
  id: 'cutlery',
  titleAr: 'مع الطلب',
  titleEn: 'With Your Order',
  options: [
    { id: 'cutlery_yes', labelAr: 'أدوات طعام', labelEn: 'Cutlery', icon: 'package', price: 0 },
    { id: 'napkins_extra', labelAr: 'مناديل إضافية', labelEn: 'Extra Napkins', icon: 'package', price: 0 },
    { id: 'gift_pack', labelAr: 'تغليف هدية', labelEn: 'Gift Wrapping', icon: 'flower', price: 0.500 },
  ],
};

// ═════════ خرائط الفئات ═════════

const CATEGORY_GROUPS: Record<string, PrepGroup[]> = {
  boxes: [spiceGroup, sideChoiceGroup, drinkChoiceGroup, saucesGroup, extrasGroup, cutleryGroup],
  offers: [spiceGroup, sideChoiceGroup, drinkChoiceGroup, saucesGroup, cutleryGroup],
  buckets: [bucketPiecesGroup, sideChoiceGroup, saucesGroup, extrasGroup, cutleryGroup],
  sandwiches: [spiceGroup, removeGroup, saucesGroup, extrasGroup, cutleryGroup],
  twisters: [spiceGroup, removeGroup, saucesGroup, extrasGroup, cutleryGroup],
  rice: [spiceGroup, saucesGroup, extrasGroup, cutleryGroup],
  desserts: [dessertGroup, cutleryGroup],
  sides: [sideSizeGroup, saucesGroup, cutleryGroup],
};

// كلمات دلالية لتحديد نوع المنتج داخل الفئة
const DRINK_WORDS = ['بيبسي', 'pepsi', 'سفن', '7up', 'ميرندا', 'mirinda', 'مشروب', 'drink', 'عصير', 'juice', 'ماء', 'water', 'كولا', 'cola', 'موهيتو', 'mojito', 'شاي', 'tea', 'قهوة', 'coffee', 'ميلك شيك', 'milkshake', 'شيك', 'shake', 'مياه'];
const DESSERT_WORDS = ['حلى', 'حلوى', 'كيك', 'cake', 'براوني', 'brownie', 'آيس', 'ice cream', 'ايس كريم', 'سنداي', 'sundae', 'كوكيز', 'cookie', 'دونات', 'donut', 'تشيز كيك', 'cheesecake', 'كرات', 'pudding'];
const CHICKEN_WORDS = ['دجاج', 'chicken', 'زنجر', 'zinger', 'تويستر', 'twister', 'ستربس', 'strips', 'أجنحة', 'اجنحة', 'wings', 'ناجت', 'nugget', 'بوبكورن', 'popcorn', 'فيليه', 'fillet', 'برجر', 'burger', 'رابر', 'wrap', 'بوكس', 'box', 'دلو', 'bucket', 'وجبة', 'meal'];

const has = (text: string, words: string[]) => words.some((w) => text.includes(w));

/** الخيارات حسب الفئة فقط (احتياطي) */
export function getPrepGroups(slug?: string | null, parentSlug?: string | null): PrepGroup[] {
  if (slug && CATEGORY_GROUPS[slug]) return CATEGORY_GROUPS[slug];
  if (parentSlug && CATEGORY_GROUPS[parentSlug]) return CATEGORY_GROUPS[parentSlug];
  return [];
}

/**
 * الخيارات الدقيقة حسب المنتج نفسه — تميّز المشروبات والحلويات داخل فئة
 * «الإضافات والمشروبات»، وتحذف خيار نوع الدجاج عن المنتجات غير الدجاج.
 */
export function getPrepGroupsForProduct(
  product: { name_ar?: string | null; name_en?: string | null } | null | undefined,
  slug?: string | null,
  parentSlug?: string | null,
): PrepGroup[] {
  const text = `${product?.name_ar || ''} ${(product?.name_en || '').toLowerCase()}`;

  if (has(text, DRINK_WORDS)) return [drinkSizeGroup, drinkIceGroup, cutleryGroup];
  if (has(text, DESSERT_WORDS)) return [dessertGroup, cutleryGroup];

  let groups = getPrepGroups(slug, parentSlug);
  if (!has(text, CHICKEN_WORDS)) {
    groups = groups.filter((g) => g.id !== spiceGroup.id && g.id !== bucketPiecesGroup.id);
  }
  return groups;
}

/** المجموعات الإلزامية التي لم يُختر منها شيء بعد */
export function getMissingRequiredGroups(groups: PrepGroup[], selected: string[]): PrepGroup[] {
  return groups.filter((g) => g.required && !g.options.some((o) => selected.includes(o.id)));
}

// ═════════ بحث سريع للأسعار/التسميات (للسلة والفاتورة) ═════════
const ALL_OPTIONS: Record<string, PrepOption> = {};
[
  spiceGroup, drinkChoiceGroup, sideChoiceGroup, drinkSizeGroup, drinkIceGroup,
  sideSizeGroup, saucesGroup, extrasGroup, removeGroup, bucketPiecesGroup,
  dessertGroup, cutleryGroup,
].forEach((g) => g.options.forEach((o) => { ALL_OPTIONS[o.id] = o; }));

export const PREP_PRICES: Record<string, number> = Object.fromEntries(
  Object.entries(ALL_OPTIONS).map(([id, o]) => [id, o.price])
);

export const PREP_LABELS: Record<string, { ar: string; en: string }> = Object.fromEntries(
  Object.entries(ALL_OPTIONS).map(([id, o]) => [id, { ar: o.labelAr, en: o.labelEn }])
);

export const getPrepFeesForItem = (preparations?: string[], quantity = 1): number => {
  if (!preparations || preparations.length === 0) return 0;
  const perUnit = preparations.reduce((sum, id) => sum + (PREP_PRICES[id] ?? 0), 0);
  return perUnit * quantity;
};
