import { getCountry } from '@/lib/money';
import { useEffect } from 'react';
import { useParams, Navigate, Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCountry } from '@/contexts/CountryContext';
import Layout from '@/components/Layout';
import { FileText, Shield, RefreshCw, HelpCircle, ChevronLeft, ChevronRight, AlertTriangle, Megaphone, Tag, Cookie } from 'lucide-react';
import { useRef } from 'react';

type PageKey = 'terms' | 'privacy' | 'refund' | 'faq' | 'disclaimer' | 'advertiser' | 'offer' | 'cookies';

const PAGES: Record<PageKey, { icon: any; titleAr: string; titleEn: string }> = {
  terms: { icon: FileText, titleAr: 'الشروط والأحكام', titleEn: 'Terms & Conditions' },
  privacy: { icon: Shield, titleAr: 'سياسة الخصوصية', titleEn: 'Privacy Policy' },
  refund: { icon: RefreshCw, titleAr: 'سياسة الإرجاع والاستبدال', titleEn: 'Refund & Return Policy' },
  faq: { icon: HelpCircle, titleAr: 'الأسئلة الشائعة', titleEn: 'FAQ' },
  disclaimer: { icon: AlertTriangle, titleAr: 'إخلاء المسؤولية عن العلامات التجارية', titleEn: 'Trademark Disclaimer' },
  advertiser: { icon: Megaphone, titleAr: 'هوية المُعلن وبيانات التواصل', titleEn: 'Advertiser Identity & Contact' },
  offer: { icon: Tag, titleAr: 'شروط عرض خصم 50%', titleEn: '50% Offer Terms' },
  cookies: { icon: Cookie, titleAr: 'سياسة الكوكيز والإعلانات', titleEn: 'Cookies & Advertising Policy' },
};

const buildContent = (
  countryNameAr: string,
  countryNameEn: string,
  countryCurrencyAr: string,
  countryCurrencyEn: string,
): Record<PageKey, { ar: { h: string; p: string }[]; en: { h: string; p: string }[] }> => ({
  terms: {
    ar: [
      { h: 'مقدمة', p: `باستخدامك موقع دجاج كنتاكي ${getCountry().nameAr}، فإنك توافق على الالتزام بهذه الشروط والأحكام. يُرجى قراءتها بعناية قبل إجراء أي طلب.` },
      { h: 'الطلبات والدفع', p: `جميع الأسعار بعملة ${countryCurrencyAr} وتشمل ما يطبق من رسوم. نحتفظ بحق رفض أو إلغاء أي طلب لأسباب تتعلق بالتوافر أو التحقق.` },
      { h: 'التوصيل', p: `نوصّل داخل ${countryNameAr} فقط. تختلف أوقات التوصيل حسب المنطقة، ونبذل قصارى جهدنا للالتزام بالأوقات المعلنة.` },
      { h: 'جودة المنتجات', p: 'نضمن جودة جميع وجباتنا وتحضيرها طازجة عند الطلب. في حال وصول وجبة بحالة غير مرضية، يُرجى التواصل معنا خلال ساعتين من الاستلام.' },
      { h: 'المسؤولية', p: `لا يتحمل دجاج كنتاكي ${getCountry().nameAr} مسؤولية أي ضرر غير مباشر ناتج عن تخزين المنتجات أو استخدامها بعد الاستلام بشكل غير صحيح أو خارج التعليمات.` },
      { h: 'تعديل الشروط', p: 'نحتفظ بحق تعديل هذه الشروط في أي وقت. التعديلات تسري فور نشرها على الموقع.' },
    ],
    en: [
      { h: 'Introduction', p: `By using KFC ${getCountry().nameEn}, you agree to comply with these Terms & Conditions. Please read them carefully before placing any order.` },
      { h: 'Orders & Payment', p: `All prices are in ${countryCurrencyEn} and include applicable fees. We reserve the right to reject or cancel any order due to availability or verification issues.` },
      { h: 'Delivery', p: `We deliver only within ${countryNameEn}. Delivery times vary by area, and we do our best to meet the announced schedules.` },
      { h: 'Product Quality', p: 'We guarantee the quality of every meal, prepared fresh to order. If you receive an unsatisfactory item, please contact us within 2 hours of delivery.' },
      { h: 'Liability', p: `KFC ${getCountry().nameEn} is not liable for any indirect damages caused by improper storage or handling of products after delivery.` },
      { h: 'Changes to Terms', p: 'We reserve the right to modify these terms at any time. Changes take effect immediately upon posting.' },
    ],
  },
  privacy: {
    ar: [
      { h: 'البيانات التي نجمعها', p: 'نجمع المعلومات التي تقدمها طوعاً عند الطلب: الاسم، رقم الهاتف، عنوان التوصيل. لا نطلب أو نخزن بيانات بطاقة الدفع كاملة.' },
      { h: 'استخدام البيانات', p: 'نستخدم بياناتك فقط لتنفيذ طلبك، التواصل معك بخصوصه، وتحسين خدماتنا. لن نشاركها مع أي طرف ثالث لأغراض تسويقية.' },
      { h: 'حماية البيانات', p: 'نطبق إجراءات تقنية وتنظيمية لحماية بياناتك من الوصول غير المصرح به. اتصالات الدفع مشفّرة وآمنة.' },
      { h: 'ملفات الارتباط (Cookies)', p: 'نستخدم ملفات ارتباط أساسية لتشغيل الموقع وحفظ تفضيلاتك (كاللغة والسلة). يمكنك تعطيلها من إعدادات متصفحك.' },
      { h: 'حقوقك', p: 'يحق لك طلب الاطلاع على بياناتك أو تعديلها أو حذفها بالتواصل معنا عبر معلومات الاتصال أدناه.' },
      { h: 'تواصل معنا', p: 'لأي استفسار حول الخصوصية: info@kfckuwait.com' },
    ],
    en: [
      { h: 'Data We Collect', p: 'We collect information you voluntarily provide: name, phone number, delivery address. We do not store full card data.' },
      { h: 'Use of Data', p: 'We use your data only to fulfill your order, communicate about it, and improve our services. We do not share it with third parties for marketing.' },
      { h: 'Data Protection', p: 'We apply technical and organizational measures to protect your data. Payment communications are encrypted and secure.' },
      { h: 'Cookies', p: 'We use essential cookies to operate the site and save preferences (language, cart). You can disable them in your browser settings.' },
      { h: 'Your Rights', p: 'You may request access, correction, or deletion of your data by contacting us via the info below.' },
      { h: 'Contact Us', p: 'For privacy inquiries: info@kfckuwait.com' },
    ],
  },
  refund: {
    ar: [
      { h: 'سياستنا العامة', p: 'نظراً لطبيعة المنتجات الغذائية، فإن سياسة الإرجاع تخضع لشروط محددة لضمان جودة وسلامة الغذاء.' },
      { h: 'حالات الاستبدال أو الاسترداد', p: 'يحق لك طلب الاستبدال أو الاسترداد إذا: وصل المنتج تالفاً، أو غير مطابق للوصف، أو منتهي الصلاحية، أو تم تسليم منتج خاطئ.' },
      { h: 'مدة الإبلاغ', p: 'يجب الإبلاغ خلال ساعتين من استلام الطلب مع إرفاق صور توضح المشكلة، عبر الاتصال المباشر.' },
      { h: 'طريقة الاسترداد', p: 'يتم الاسترداد بنفس وسيلة الدفع الأصلية خلال 5-7 أيام عمل، أو يمكن استبدال المنتج في الطلب التالي.' },
      { h: 'حالات لا تقبل الإرجاع', p: 'لا يقبل الإرجاع في حال: فتح/استخدام المنتج، تخزينه بشكل غير صحيح بعد الاستلام، أو الإبلاغ بعد المدة المحددة.' },
    ],
    en: [
      { h: 'General Policy', p: 'Because these are food products, our return policy follows specific conditions to ensure food safety and quality.' },
      { h: 'Eligibility for Refund/Replacement', p: 'You can request a replacement or refund if: the product arrived damaged, not as described, expired, or wrong item delivered.' },
      { h: 'Reporting Window', p: 'Reports must be made within 2 hours of delivery, with photos showing the issue, via phone call.' },
      { h: 'Refund Method', p: 'Refunds are issued via the original payment method within 5-7 business days, or the product can be replaced in your next order.' },
      { h: 'Non-Returnable Cases', p: 'Returns are not accepted if: product was opened/used, stored improperly after receipt, or reported after the time window.' },
    ],
  },
  faq: {
    ar: [
      { h: 'هل تشمل أسعاركم رسوم التوصيل؟', p: 'التوصيل مجاني بالكامل في كافة الدول والمدن والمناطق التي نخدمها (الكويت، قطر، الإمارات، البحرين)، بدون حد أدنى للطلب.' },
      { h: 'ما طرق الدفع المتاحة؟', p: 'نقبل البطاقات الائتمانية ومدى (Visa / Mastercard) في جميع الدول التي نخدمها، بالإضافة إلى K-NET لطلبات الكويت فقط.' },
      { h: 'كم تستغرق مدة التوصيل؟', p: 'عادةً نوصّل خلال 1-3 ساعات داخل مناطق التغطية الرئيسية. الطلبات الكبيرة قد تتطلب وقتاً إضافياً.' },
      { h: 'كيف تحافظون على سخونة الطلب أثناء التوصيل؟', p: 'نحضّر الطلب بعد استلامه مباشرة ونعبّئه في علب حافظة للحرارة، ويصل خلال ٣٠ دقيقة في المتوسط ليبقى مقرمشاً وساخناً.' },
      { h: 'هل يمكنني تعديل أو إلغاء طلبي بعد تأكيده؟', p: 'يمكنك تعديل أو إلغاء الطلب عبر التواصل مع خدمة العملاء طالما لم يخرج الطلب من المستودع للتوصيل.' },
      { h: 'كيف أتواصل مع خدمة العملاء؟', p: 'عبر الهاتف الموضّح في صفحة الاتصال، ونرد على جميع الاستفسارات خلال ساعات العمل.' },
    ],
    en: [
      { h: 'Are delivery fees included?', p: 'Delivery fees are calculated separately based on your area and shown clearly on checkout before payment. Delivery is free on large orders above the threshold shown at checkout.' },
      { h: 'What payment methods do you accept?', p: 'We accept credit and debit cards (Visa / Mastercard) in all served countries, plus K-NET for Kuwait orders only.' },
      { h: 'How long does delivery take?', p: 'Usually 1-3 hours within main coverage areas. Larger orders may require additional time.' },
      { h: 'How do you keep the order hot during delivery?', p: 'We cook after your order is placed and pack it in heat-retaining boxes; it arrives in about 30 minutes, still crispy and hot.' },
      { h: 'Can I edit or cancel my order after it is confirmed?', p: 'You can edit or cancel your order by contacting customer service as long as it has not yet left the warehouse for delivery.' },
      { h: 'How do I contact customer service?', p: 'Via the phone shown on the contact page. We respond to all inquiries during business hours.' },
    ],
  },
  disclaimer: {
    ar: [
      { h: 'طبيعة الموقع', p: 'هذا الموقع نموذج تجريبي مستقل لأغراض العرض والتقييم فقط، وليس متجراً رسمياً ولا مرتبطاً أو معتمداً أو مرخّصاً من قِبل شركة KFC أو Yum! Brands أو أيٍّ من الشركات التابعة لها.' },
      { h: 'العلامات التجارية', p: 'جميع الأسماء والشعارات والعلامات التجارية المذكورة تعود لأصحابها الأصليين، ويُستخدم أي ذكر لها لأغراض وصفية فقط دون ادّعاء أي انتماء أو رعاية.' },
      { h: 'الصور والمحتوى', p: 'الصور المستخدمة إما إنتاج خاص أو مواد متاحة عامة لأغراض العرض، ولا تمثّل بالضرورة المنتج النهائي كما يقدَّم في مطاعم العلامات المذكورة.' },
      { h: 'حقوق أصحاب العلامات', p: 'عند وجود أي طلب من مالك علامة تجارية بإزالة محتوى أو تعديله، يُرجى التواصل معنا وسنستجيب خلال ٤٨ ساعة.' },
    ],
    en: [
      { h: 'Nature of this Site', p: 'This site is an independent demonstration project for review and evaluation purposes only. It is not an official store and is not affiliated with, endorsed by, or licensed by KFC, Yum! Brands, or any of their subsidiaries.' },
      { h: 'Trademarks', p: 'All names, logos, and trademarks referenced belong to their respective owners. Any mention is for descriptive purposes only and does not imply affiliation or sponsorship.' },
      { h: 'Images & Content', p: 'Images are either original or publicly available assets used for display purposes and do not necessarily represent the final product as served by the referenced brands.' },
      { h: 'Rights Owners', p: 'If a trademark owner requests removal or modification of any content, please contact us and we will respond within 48 hours.' },
    ],
  },
  advertiser: {
    ar: [
      { h: 'اسم المُعلن', p: 'يتم تشغيل هذا الموقع من قِبل فريق مستقل. اسم المُعلن الذي يظهر على الحملات الإعلانية هو نفسه المسؤول عن المحتوى والخدمة.' },
      { h: 'الغرض من الإعلان', p: 'إعلاناتنا تهدف إلى الترويج للعروض والوجبات المتاحة عبر هذا الموقع فقط، والصفحة المقصودة تُطابق ما هو معروض في الإعلان.' },
      { h: 'التواصل الرسمي', p: 'البريد: info@kfckuwait.com — الهاتف: 180 9090. نرد على جميع الاستفسارات خلال ساعات العمل.' },
      { h: 'الدول المستهدفة', p: 'الكويت، قطر، الإمارات، البحرين. لا نستهدف قُصّراً دون سن ١٣ عاماً في إعلاناتنا، ولا نعرض محتوى مقيداً.' },
      { h: 'الشكاوى الإعلانية', p: 'لتقديم شكوى بخصوص أي إعلان لنا على سناب شات أو غيرها من المنصات: راسلنا على البريد أعلاه مع رابط أو صورة الإعلان، وسنتعامل معها خلال ٧٢ ساعة.' },
    ],
    en: [
      { h: 'Advertiser Name', p: 'This site is operated by an independent team. The advertiser name displayed on ad campaigns is the same entity responsible for the content and service.' },
      { h: 'Ad Purpose', p: 'Our ads promote offers and meals available on this site only. The landing page matches what is shown in the ad.' },
      { h: 'Official Contact', p: 'Email: info@kfckuwait.com — Phone: 180 9090. We respond to inquiries during business hours.' },
      { h: 'Targeted Countries', p: 'Kuwait, Qatar, UAE, Bahrain. We do not target minors under 13 in our ads and do not display restricted content.' },
      { h: 'Ad Complaints', p: 'To report any ad of ours on Snapchat or other platforms: email us with a link or screenshot of the ad. We respond within 72 hours.' },
    ],
  },
  offer: {
    ar: [
      { h: 'قيمة العرض', p: 'خصم ٥٠٪ يُطبَّق على السعر الأصلي المعلن لكل منتج ضمن قائمة الموقع. السعر بعد الخصم هو السعر النهائي الظاهر في السلة والدفع.' },
      { h: 'مدة السريان', p: 'العرض ساري لفترة محدودة قابلة للتمديد أو الإنهاء دون إشعار مسبق. تاريخ انتهاء العرض يظهر ضمن صفحة العروض عند تحديده.' },
      { h: 'شروط الاستخدام', p: 'العرض متاح للطلبات عبر الموقع فقط، لا يُجمع مع عروض أخرى، ولا يشمل رسوم التوصيل خارج المناطق المجانية.' },
      { h: 'المنتجات المشمولة', p: 'الخصم يشمل جميع المنتجات المعروضة إلا ما يُستثنى صراحةً على صفحة المنتج نفسه.' },
      { h: 'حق التعديل', p: 'نحتفظ بحق تعديل شروط العرض أو إيقافه في أي وقت، ولن يؤثر ذلك على الطلبات المؤكدة سابقاً.' },
    ],
    en: [
      { h: 'Offer Value', p: '50% discount is applied to the original advertised price of each menu item. The discounted price is the final price shown in cart and checkout.' },
      { h: 'Validity Period', p: 'The offer runs for a limited time and may be extended or ended without prior notice. Any hard end date is shown on the offers page when set.' },
      { h: 'Usage Terms', p: 'The offer is valid for online orders only, cannot be combined with other promotions, and does not cover delivery fees outside free-delivery zones.' },
      { h: 'Eligible Products', p: 'The discount applies to all listed products unless explicitly excluded on the product page.' },
      { h: 'Right to Amend', p: 'We reserve the right to modify or end the offer at any time. Previously confirmed orders are not affected.' },
    ],
  },
  cookies: {
    ar: [
      { h: 'ما نستخدمه', p: 'نستخدم ملفات ارتباط ضرورية لتشغيل السلة واللغة والدولة، وملفات قياس مجهولة الهوية لفهم أداء الموقع.' },
      { h: 'إعلانات الطرف الثالث', p: 'قد نستخدم بكسل قياس من منصات مثل Snap Pixel لقياس فاعلية إعلاناتنا. لا يجمع البكسل بيانات دفع ولا كلمات سر.' },
      { h: 'خياراتك', p: 'يمكنك رفض ملفات القياس والإعلان من شريط الموافقة الظاهر عند أول زيارة، أو تعطيلها من إعدادات متصفحك في أي وقت.' },
      { h: 'الاستهداف الإعلاني', p: 'لا نبيع بياناتك الشخصية. الاستهداف يعتمد على مؤشرات عامة مثل الدولة واللغة والاهتمام بالعروض المعروضة على الموقع.' },
      { h: 'حقوق الخصوصية', p: 'لطلب حذف بيانات القياس المرتبطة بجهازك، راسلنا على info@kfckuwait.com وسنعالج الطلب خلال ٧ أيام عمل.' },
    ],
    en: [
      { h: 'What We Use', p: 'We use essential cookies for cart, language, and country, plus anonymous analytics cookies to understand site performance.' },
      { h: 'Third-Party Ads', p: 'We may use measurement pixels such as Snap Pixel to measure ad performance. Pixels do not collect payment data or passwords.' },
      { h: 'Your Choices', p: 'You can decline analytics and advertising cookies from the consent bar on first visit, or disable them in your browser at any time.' },
      { h: 'Ad Targeting', p: 'We do not sell your personal data. Targeting relies on general signals such as country, language, and interest in the offers shown on this site.' },
      { h: 'Privacy Rights', p: 'To request deletion of measurement data associated with your device, email info@kfckuwait.com. We process such requests within 7 business days.' },
    ],
  },
});


const LegalPages = () => {
  const { page } = useParams<{ page: string }>();
  const { lang, dir } = useLanguage();
  const navigate = useNavigate();
  const railRef = useRef<HTMLDivElement>(null);
  const { country } = useCountry();
  const content = buildContent(country.nameAr, country.nameEn, country.currencyAr, country.currencyEn);

  const valid = !!page && page in PAGES;
  const key = (valid ? page : 'terms') as PageKey;
  const meta = PAGES[key];
  const title = lang === 'ar' ? meta.titleAr : meta.titleEn;

  useEffect(() => {
    if (valid) {
      document.title = `${title} - ${lang === 'ar' ? `دجاج كنتاكي ${country.nameAr}` : `KFC ${country.nameEn}`}`;
    }
  }, [title, lang, valid, country]);

  if (!valid) {
    return <Navigate to="/" replace />;
  }

  const Icon = meta.icon;
  const sections = content[key][lang];
  const tabs: PageKey[] = ['terms', 'privacy', 'cookies', 'refund', 'faq', 'offer', 'advertiser', 'disclaimer'];
  const isAr = lang === 'ar';
  const currentIdx = tabs.indexOf(key);
  const prevTab = currentIdx > 0 ? tabs[currentIdx - 1] : null;
  const nextTab = currentIdx < tabs.length - 1 ? tabs[currentIdx + 1] : null;

  const scrollRail = (dir: 'prev' | 'next') => {
    const el = railRef.current;
    if (!el) return;
    const delta = el.clientWidth * 0.8;
    // In RTL, "prev" visually means scroll to start (positive scrollLeft toward 0)
    const sign = isAr ? -1 : 1;
    el.scrollBy({ left: (dir === 'next' ? 1 : -1) * sign * delta, behavior: 'smooth' });
  };

  return (
    <Layout>
      <div className="section-x section-y max-w-4xl" dir={dir}>
        {/* Compact geometric header */}
        <div className="relative overflow-hidden rounded-xl border border-border bg-gradient-to-br from-primary/10 via-background to-background p-3 sm:p-4 mb-3">
          <div className="absolute -top-10 -end-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative flex items-center gap-2.5">
            <span className="w-1 h-8 rounded-sm bg-primary shrink-0" />
            <div className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-primary/10 text-primary shrink-0">
              <Icon className="w-4 h-4" />
            </div>
            <div className="min-w-0 flex-1">
              <h1 className="text-sm sm:text-base font-extrabold font-cairo text-foreground truncate leading-tight">
                {title}
              </h1>
              <p className="text-[10px] text-muted-foreground font-cairo">
                {lang === 'ar' ? 'آخر تحديث: 2026' : 'Last updated: 2026'}
              </p>
            </div>
          </div>
        </div>

        {/* Tabs - horizontal slider with prev/next controls */}
        <div className="relative flex items-center gap-1.5 mb-3">
          <button
            type="button"
            onClick={() => {
              scrollRail('prev');
              if (prevTab) navigate(`/legal/${prevTab}`);
            }}
            disabled={!prevTab}
            aria-label={isAr ? 'السابق' : 'Previous'}
            className="shrink-0 inline-flex items-center justify-center w-7 h-7 rounded-md border border-border bg-card text-foreground/80 hover:border-primary/40 hover:text-primary transition-colors disabled:opacity-40 disabled:pointer-events-none"
          >
            {isAr ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
          </button>

          <div ref={railRef} className="flex-1 overflow-x-auto scrollbar-hide">
            <div className="flex gap-1.5 snap-x snap-mandatory pb-1">
              {tabs.map(t => {
                const active = t === key;
                const TabIcon = PAGES[t].icon;
                return (
                  <Link
                    key={t}
                    to={`/legal/${t}`}
                    className={`snap-start flex-shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[11px] font-cairo font-bold border transition-colors ${
                      active
                        ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                        : 'bg-card text-foreground/80 border-border hover:border-primary/40'
                    }`}
                  >
                    <TabIcon className="w-3 h-3" />
                    {lang === 'ar' ? PAGES[t].titleAr : PAGES[t].titleEn}
                  </Link>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              scrollRail('next');
              if (nextTab) navigate(`/legal/${nextTab}`);
            }}
            disabled={!nextTab}
            aria-label={isAr ? 'التالي' : 'Next'}
            className="shrink-0 inline-flex items-center justify-center w-7 h-7 rounded-md border border-border bg-card text-foreground/80 hover:border-primary/40 hover:text-primary transition-colors disabled:opacity-40 disabled:pointer-events-none"
          >
            {isAr ? <ChevronLeft className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* Content - compact geometric grid of cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {sections.map((s, i) => (
            <section
              key={i}
              className="relative geo-card p-2.5 hover:border-primary/40 transition-colors"
            >
              <div className="absolute top-0 start-0 w-0.5 h-full bg-primary/70 rounded-s-xl" />
              <div className="ps-2">
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="inline-flex items-center justify-center w-4 h-4 rounded-sm bg-primary/15 text-primary text-[9px] font-bold font-cairo tabular-nums">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h2 className="text-[12px] font-extrabold font-cairo text-foreground leading-tight truncate">
                    {s.h}
                  </h2>
                </div>
                <p className="text-[11px] text-muted-foreground font-cairo leading-snug">
                  {s.p}
                </p>
              </div>
            </section>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="mt-3 text-center text-[10px] text-muted-foreground font-cairo">
          {lang === 'ar'
            ? 'لأي استفسار، تواصل معنا عبر info@kfckuwait.com'
            : 'For any inquiry, contact us at info@kfckuwait.com'}
        </div>
      </div>
    </Layout>
  );
};

export default LegalPages;
