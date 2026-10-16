import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Flame, Clock } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const KEY = "flash_sale_deadline";

function getDeadline(): number {
  try {
    const saved = Number(localStorage.getItem(KEY));
    if (saved && saved > Date.now()) return saved;
  } catch {}
  // Random duration between 4 and 24 hours
  const ms = (4 + Math.random() * 20) * 60 * 60 * 1000;
  const deadline = Date.now() + ms;
  try {
    localStorage.setItem(KEY, String(deadline));
  } catch {}
  return deadline;
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

const FlashSaleCountdown = () => {
  const { lang } = useLanguage();
  const isAr = lang === "ar";
  const [deadline] = useState(getDeadline);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const remaining = Math.max(0, deadline - now);
  const hours = Math.floor(remaining / 3600000);
  const minutes = Math.floor((remaining % 3600000) / 60000);
  const seconds = Math.floor((remaining % 60000) / 1000);

  if (remaining <= 0) return null;

  const cells = [
    { value: pad(hours), label: isAr ? "ساعة" : "HRS" },
    { value: pad(minutes), label: isAr ? "دقيقة" : "MIN" },
    { value: pad(seconds), label: isAr ? "ثانية" : "SEC" },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-red-700 via-red-600 to-red-700 text-white">
      <div className="pointer-events-none absolute inset-0 opacity-10 bg-[repeating-linear-gradient(45deg,transparent,transparent_12px,rgba(255,255,255,0.4)_12px,rgba(255,255,255,0.4)_24px)]" />
      <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-8 text-center sm:flex-row sm:justify-between sm:text-start">
        <div className="flex items-center gap-3">
          <Flame className="h-10 w-10 shrink-0 animate-pulse text-yellow-300" />
          <div>
            <p className="text-2xl font-extrabold sm:text-3xl">
              {isAr ? "خصم 50% — ليوم واحد فقط!" : "50% OFF — One Day Only!"}
            </p>
            <p className="mt-1 text-sm text-red-100 sm:text-base">
              {isAr
                ? "العرض ينتهي قريباً… اطلب الآن قبل انتهاء الوقت!"
                : "Offer ends soon… order now before time runs out!"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Clock className="h-6 w-6 text-yellow-300" />
          <div className="flex items-center gap-2" dir="ltr">
            {cells.map((c, i) => (
              <div key={i} className="flex flex-col items-center">
                <span className="min-w-[3.25rem] rounded-lg bg-black/30 px-3 py-2 font-mono text-2xl font-bold tabular-nums shadow-inner">
                  {c.value}
                </span>
                <span className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-red-100">
                  {c.label}
                </span>
              </div>
            ))}
          </div>
          <Link
            to="/products"
            className="ms-2 hidden rounded-full bg-yellow-400 px-5 py-2.5 text-sm font-extrabold text-red-800 shadow-lg transition hover:bg-yellow-300 sm:inline-block"
          >
            {isAr ? "اطلب الآن" : "Order Now"}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FlashSaleCountdown;
