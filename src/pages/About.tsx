import { getCountry } from '@/lib/money';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Flame, Award, Truck, Heart, Leaf, Users, ShieldCheck, ArrowLeft, ArrowRight } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useLanguage } from '@/contexts/LanguageContext';
import logoLight from '@/assets/kfc-logo-red.svg';
import logoDark from '@/assets/kfc-logo-white.svg';

const About = () => {
  const { lang } = useLanguage();
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  useEffect(() => {
    document.title = lang === 'ar' ? `من نحن - دجاج كنتاكي ${getCountry().nameAr}` : `About Us - KFC ${getCountry().nameEn}`;
  }, [lang]);

  const values = [
    {
      icon: Flame,
      titleAr: 'الوصفة السرية',
      titleEn: 'The Secret Recipe',
      descAr: 'دجاج طازج متبّل بخلطة ١١ عشبة وبهار ويُحضّر طازجاً في المطعم كل يوم.',
      descEn: 'Fresh chicken seasoned with 11 herbs & spices and prepared fresh in-store every day.',
    },
    {
      icon: Truck,
      titleAr: 'توصيل خلال ٣٠ دقيقة',
      titleEn: 'Delivery in 30 Minutes',
      descAr: 'نوصل طلبك ساخناً إلى باب بيتك أو إلى سيارتك بخدمة الاستلام من السيارة.',
      descEn: 'We deliver your order hot to your door, or straight to your car with drive-thru pickup.',
    },
    {
      icon: Award,
      titleAr: 'جودة ثابتة',
      titleEn: 'Consistent Quality',
      descAr: 'معايير تحضير وتشغيل موحدة في كل فروعنا لتحصل على نفس الطعم في كل مرة.',
      descEn: 'Unified preparation and operating standards across all branches for the same taste every time.',
    },
    {
      icon: Leaf,
      titleAr: 'مكونات طازجة',
      titleEn: 'Fresh Ingredients',
      descAr: `دجاج طازج غير مجمد وخضار يومية من موردين معتمدين في ${getCountry().nameAr}.`,
      descEn: `Fresh, never-frozen chicken and daily vegetables from approved suppliers in ${getCountry().nameEn}.`,
    },
    {
      icon: Heart,
      titleAr: 'خدمة عملاء استثنائية',
      titleEn: 'Exceptional Service',
      descAr: 'فريقنا متاح دائماً للإجابة على استفساراتك ومتابعة طلبك حتى وصوله.',
      descEn: 'Our team is always available to answer your questions and follow your order until it arrives.',
    },
    {
      icon: Users,
      titleAr: 'وجبات العائلة والحفلات',
      titleEn: 'Family & Party Meals',
      descAr: 'دلاء عائلية وبوكسات وباقات حفلات تكفي من ٢٠ إلى ١٠٠ شخص.',
      descEn: 'Family buckets, boxes and party packages serving from 20 up to 100 guests.',
    },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-br from-primary/10 via-background to-accent/10 py-12 sm:py-16">
          <div className="container mx-auto px-4 text-center">
            <img src={logoLight} alt={`KFC ${getCountry().nameEn}`} className="h-12 sm:h-14 md:h-16 w-auto mx-auto mb-4 object-contain dark:hidden" />
            <img src={logoDark} alt={`KFC ${getCountry().nameEn}`} className="h-12 sm:h-14 md:h-16 w-auto mx-auto mb-4 object-contain hidden dark:block" />
            <h1 className="text-3xl sm:text-4xl font-cairo font-bold text-foreground mb-3">
              {lang === 'ar' ? 'من نحن' : 'About Us'}
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground font-cairo max-w-2xl mx-auto">
              {lang === 'ar'
                ? 'دجاج كنتاكي الكويت — دجاج مقرمش بالوصفة السرية ١١ عشبة وبهار، في مطاعمنا وعلى باب بيتك.'
                : 'KFC Kuwait — crispy chicken with the secret 11 herbs & spices, in our restaurants and at your door.'}
            </p>
          </div>
        </section>

        {/* Story */}
        <section className="py-10 sm:py-14">
          <div className="container mx-auto px-4 max-w-3xl">
            <h2 className="text-2xl font-cairo font-bold text-foreground mb-4 text-center">
              {lang === 'ar' ? 'قصتنا' : 'Our Story'}
            </h2>
            <div className="space-y-4 text-muted-foreground font-cairo leading-relaxed text-sm sm:text-base">
              {lang === 'ar' ? (
                <>
                  <p>
                    بدأت قصة <strong className="text-foreground">دجاج كنتاكي</strong> عام ١٩٣٠ بوصفة سرية من ١١ عشبة
                    وبهار، وما زالت نفس الوصفة هي سر الطعم الذي لا يقاوم حتى اليوم.
                  </p>
                  <p>
                    في الكويت نقدّم لك القائمة كاملة: السندويتشات والتويستر والرابس، وجبات البوكس، الدلاء العائلية،
                    أطباق الأرز، الإضافات والمشروبات والحلويات — محضّرة طازجة عند الطلب.
                  </p>
                  <p>
                    اطلب أونلاين واستلم طلبك ساخناً على باب بيتك خلال ٣٠ دقيقة، أو استلمه من سيارتك بدون نزول، أو
                    زُر أقرب فرع إليك.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    The <strong className="text-foreground">KFC</strong> story began in 1930 with a secret recipe of
                    11 herbs and spices — and that same recipe is still the secret behind the taste today.
                  </p>
                  <p>
                    In Kuwait we serve the full menu: sandwiches, twisters and wraps, box meals, family buckets,
                    rice dishes, sides, drinks and desserts — all prepared fresh to order.
                  </p>
                  <p>
                    Order online and get it hot at your door within 30 minutes, pick it up from your car without
                    stepping out, or visit your nearest branch.
                  </p>
                </>
              )}
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-10 sm:py-14 bg-muted/30">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-cairo font-bold text-foreground mb-8 text-center">
              {lang === 'ar' ? 'قيمنا' : 'Our Values'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
              {values.map((v, i) => {
                const Icon = v.icon;
                return (
                  <div key={i} className="bg-card border border-border rounded-2xl p-5 hover:shadow-md transition-shadow">
                    <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-3">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="font-cairo font-bold text-foreground mb-1.5">
                      {lang === 'ar' ? v.titleAr : v.titleEn}
                    </h3>
                    <p className="text-sm text-muted-foreground font-cairo leading-relaxed">
                      {lang === 'ar' ? v.descAr : v.descEn}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Quality Guarantee CTA (single source of truth on /quality-guarantee) */}
        <section className="py-10 sm:py-14 bg-gradient-to-br from-primary/5 via-background to-primary/5">
          <div className="container mx-auto px-4 max-w-3xl">
            <div className="bg-card border-2 border-primary/20 rounded-2xl p-6 sm:p-8 text-center">
              <ShieldCheck className="w-12 h-12 text-primary mx-auto mb-3" />
              <h2 className="text-xl sm:text-2xl font-cairo font-extrabold text-foreground mb-2">
                {lang === 'ar' ? 'ضمان الجودة والاستبدال' : 'Quality Guarantee & Returns'}
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground font-cairo leading-relaxed max-w-2xl mx-auto mb-5">
                {lang === 'ar'
                  ? 'إن لم يصل المنتج مطابقاً لما تراه على موقعنا بالجودة والوزن — نستبدله مجاناً أو نعيد لك مبلغك بالكامل خلال 24 ساعة.'
                  : "If the product doesn't arrive matching what you see on our site in quality and weight — we replace it free or refund you in full within 24 hours."}
              </p>
              <Link
                to="/quality-guarantee"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground font-cairo font-bold rounded-2xl hover:bg-primary/90 transition-all duration-300 shadow-lg shadow-primary/20 hover:-translate-y-0.5 active:scale-95"
              >
                {lang === 'ar' ? 'اقرأ تفاصيل الضمان' : 'Read the full guarantee'}
                <ArrowIcon className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-10 sm:py-14">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto text-center">
              {[
                { value: '10K+', labelAr: 'عميل سعيد', labelEn: 'Happy Customers' },
                { value: '600+', labelAr: 'منتج متنوع', labelEn: 'Products' },
                { value: '24/7', labelAr: 'خدمة عملاء', labelEn: 'Support' },
                { value: '5★', labelAr: 'تقييم العملاء', labelEn: 'Customer Rating' },
              ].map((s, i) => (
                <div key={i} className="bg-card border border-border rounded-2xl p-4">
                  <div className="text-2xl sm:text-3xl font-cairo font-bold text-primary mb-1">{s.value}</div>
                  <div className="text-xs sm:text-sm text-muted-foreground font-cairo">
                    {lang === 'ar' ? s.labelAr : s.labelEn}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
