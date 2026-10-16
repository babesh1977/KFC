import { getCountry } from '@/lib/money';
import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Layout from "@/components/Layout";
import { useLanguage } from "@/contexts/LanguageContext";

const NotFound = () => {
  const location = useLocation();
  const { lang } = useLanguage();
  const isAr = lang === "ar";

  useEffect(() => {
    document.title = isAr
      ? `الصفحة غير موجودة - دجاج كنتاكي ${getCountry().nameAr}`
      : `Page Not Found - KFC ${getCountry().nameEn}`;
  }, [isAr, location.pathname]);

  return (
    <Layout>
      <div className="container mx-auto px-4 py-20 text-center font-cairo">
        <h1 className="mb-3 text-6xl font-extrabold text-primary">404</h1>
        <p className="mb-2 text-xl font-bold text-foreground">
          {isAr ? "الصفحة غير موجودة" : "Page not found"}
        </p>
        <p className="mb-8 text-muted-foreground">
          {isAr
            ? "الرابط الذي فتحته غير صحيح أو تم نقل الصفحة."
            : "The link you opened is invalid or the page has moved."}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="rounded-xl bg-primary px-6 py-3 font-bold text-primary-foreground shadow-md"
          >
            {isAr ? "الرئيسية" : "Home"}
          </Link>
          <Link
            to="/products"
            className="rounded-xl border border-border px-6 py-3 font-bold text-foreground"
          >
            {isAr ? "تصفح القائمة" : "Browse Menu"}
          </Link>
          <Link
            to="/track-order"
            className="rounded-xl border border-border px-6 py-3 font-bold text-foreground"
          >
            {isAr ? "تتبع الطلب" : "Track Order"}
          </Link>
        </div>
      </div>
    </Layout>
  );
};

export default NotFound;
