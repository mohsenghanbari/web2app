import { Link } from "react-router-dom";
import HeroArtwork from "../assets/hero-singularity.svg";

const HERO_STATS = [
  { value: "5 دقیقه", label: "زمان راه اندازی اولیه" },
  { value: "24/7", label: "پنل مدیریت همیشه در دسترس" },
];

const HERO_TAGS = [
  "Push Notification",
  "WebView + Native Shell",
  "انتشار سریع نسخه",
  "پشتیبانی فارسی",
];

function HeroSection() {
  return (
    <section id="hero" className="relative isolate overflow-hidden pt-24 md:pt-[7.8rem] pb-[4.5rem] md:pb-24" dir="rtl">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-[86%] bg-[radial-gradient(circle_at_18%_22%,rgb(var(--rgb-brand-primary)/0.17),transparent_38%),radial-gradient(circle_at_84%_18%,rgb(var(--rgb-sky-400)/0.2),transparent_42%),radial-gradient(circle_at_62%_86%,rgb(var(--rgb-brand-accent)/0.16),transparent_38%)]" />
        <div className="absolute inset-0 opacity-75 bg-[linear-gradient(to_right,rgb(var(--rgb-sky-400)/0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgb(var(--rgb-sky-400)/0.08)_1px,transparent_1px)] bg-[length:38px_38px] [mask-image:radial-gradient(circle_at_54%_45%,black_38%,transparent_82%)]" />
        <div className="absolute -top-14 right-[6%] h-64 w-64 rounded-full bg-secondary/15 blur-3xl motion-safe:animate-[heroOrbitSlow_10s_ease-in-out_infinite] motion-reduce:animate-none" />
        <div className="absolute bottom-2 left-[4%] h-72 w-72 rounded-full bg-primary/20 blur-3xl motion-safe:animate-[heroOrbitSlower_14s_ease-in-out_infinite] motion-reduce:animate-none" />
      </div>

      <div className="container relative z-10 mx-auto w-[92%] lg:w-4/5 grid grid-cols-1 md:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] gap-10 lg:gap-6 items-center">
        <div className="order-2 md:order-1 text-right">
          <span className="inline-flex items-center gap-2 rounded-full border border-secondary/20 bg-white/70 px-3.5 py-1.5 text-[11px] md:text-xs text-secondary ir-sans700 shadow-brand-md">
            <span className="h-2 w-2 rounded-full bg-primary" />
            تبدیل وب سایت به اپلیکیشن حرفه ای
          </span>

          <h1 className="mt-5 ir-sans700 text-[1.95rem] sm:text-[2.3rem] lg:text-[3.35rem] leading-[1.28] text-slate-900">
            از سایتت یک تجربه موبایلی
            <span className="block bg-linear-to-r from-slate-700 to-secondary bg-clip-text text-transparent">
              متمایز و قابل انتشار بساز
            </span>
          </h1>

          <p className="mt-5 max-w-xl ir-sans400 text-sm md:text-base leading-7 md:leading-8 text-slate-600">
            با چند کلیک اپ اختصاصی خودت را بگیر، نوتیفیکیشن بفرست، و بدون درگیری فنی نسخه اپت را همیشه به روز نگه دار.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
            <Link
              to="/signup"
              className="w-full sm:w-auto rounded-xl bg-secondary px-7 py-3 text-center text-white ir-sans700 shadow-brand-lg transition-all hover:-translate-y-0.5 hover:bg-secondary/90"
            >
              شروع رایگان!
            </Link>
            <Link
              to="/#rezume"
              className="w-full sm:w-auto rounded-xl border border-slate-200 bg-white/85 px-7 py-3 text-center text-slate-700 ir-sans700 transition-colors hover:border-secondary/40"
            >
              مشاهده نمونه ها
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl">
            {HERO_STATS.map((item) => (
              <div key={item.label} className="rounded-2xl border border-secondary/15 bg-white/80 px-4 py-3 shadow-brand-sm">
                <p className="ir-sans700 text-lg text-secondary">{item.value}</p>
                <p className="ir-sans400 text-xs text-slate-600 mt-1 leading-6">{item.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {HERO_TAGS.map((tag) => (
              <span key={tag} className="rounded-full border border-slate-200 bg-white/80 px-3 py-1.5 text-[11px] text-slate-600 ir-sans700">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="order-1 md:order-2 relative">
          <div className="relative mx-auto w-full max-w-[900px] md:max-w-none">
            <div className="pointer-events-none absolute -inset-x-8 top-[18%] h-[56%] rounded-[56px] bg-linear-to-r from-secondary/20 via-sky-300/24 to-primary/20 blur-3xl motion-safe:animate-[heroOrbitSlow_10s_ease-in-out_infinite] motion-reduce:animate-none" />

            <img
              src={HeroArtwork}
              alt="نمای ویژه تبدیل وب سایت به اپلیکیشن"
              className="relative mx-auto w-full h-auto object-contain md:w-[128%] lg:w-[142%] md:max-w-none motion-safe:animate-[heroFloat_7s_ease-in-out_infinite] motion-reduce:animate-none drop-shadow-[0_24px_48px_rgb(2_35_56_/_0.22)]"
            />

          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;

