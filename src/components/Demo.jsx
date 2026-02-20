import { Link } from "react-router-dom";
import demoShop from "../assets/demo/showcase-shop.svg";
import demoDashboard from "../assets/demo/showcase-dashboard.svg";
import demoNews from "../assets/demo/showcase-news.svg";

const DEMOS = [
  {
    id: 1,
    title: "اپ فروشگاه پوشاک",
    category: "E-commerce",
    description: "تبدیل سایت فروشگاهی به اپ با تجربه خرید سریع، پوش نوتیفیکیشن کمپین و نرخ بازگشت بالاتر.",
    result: "+38% افزایش نرخ خرید",
    tags: ["Checkout Fast", "Push Campaign", "Realtime Sync"],
    image: demoShop,
    downloadName: "demo-shop-showcase.svg",
    tone: "from-sky-100/85 via-white to-cyan-100/70",
  },
  {
    id: 2,
    title: "اپ پنل مدیریتی",
    category: "Dashboard",
    description: "نسخه موبایلی پنل با گزارش لحظه ای، وضعیت سفارشات و ابزارهای مدیریت تیم.",
    result: "42% کاهش زمان پاسخ",
    tags: ["KPI Live", "Team Access", "Alert Center"],
    image: demoDashboard,
    downloadName: "demo-dashboard-showcase.svg",
    tone: "from-amber-50/90 via-white to-sky-50/70",
  },
  {
    id: 3,
    title: "اپ رسانه خبری",
    category: "Media",
    description: "اپ خبر با بارگذاری سریع، دسته بندی حرفه ای محتوا و اعلان فوری اخبار داغ.",
    result: "2.4x بازگشت کاربر",
    tags: ["Breaking News", "Light Feed", "Retention"],
    image: demoNews,
    downloadName: "demo-news-showcase.svg",
    tone: "from-cyan-50/90 via-white to-blue-50/80",
  },
];

function Demo() {
  return (
    <section id="rezume" className="relative overflow-hidden py-[4.75rem] md:py-24" dir="rtl">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_18%,rgb(var(--rgb-brand-primary)/0.16),transparent_36%),radial-gradient(circle_at_84%_24%,rgb(var(--rgb-brand-accent)/0.14),transparent_34%),radial-gradient(circle_at_70%_86%,rgb(var(--rgb-info)/0.12),transparent_34%)]" />
        <div className="absolute inset-0 opacity-75 bg-[linear-gradient(to_right,rgb(var(--rgb-info)/0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgb(var(--rgb-info)/0.07)_1px,transparent_1px)] bg-[length:34px_34px] [mask-image:radial-gradient(circle_at_56%_44%,black_36%,transparent_84%)]" />
        <div className="absolute -top-14 left-[12%] h-52 w-52 rounded-full bg-secondary/16 blur-3xl motion-safe:animate-[demoOrbit_11s_ease-in-out_infinite] motion-reduce:animate-none" />
        <div className="absolute bottom-6 right-[8%] h-60 w-60 rounded-full bg-primary/18 blur-3xl motion-safe:animate-[demoOrbitReverse_14s_ease-in-out_infinite] motion-reduce:animate-none" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-5 lg:px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-8 md:mb-10">
          <div className="text-right">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-secondary/20 bg-white/75 text-secondary ir-sans700 text-xs shadow-brand-md">
              <span className="w-2 h-2 rounded-full bg-primary"></span>
              دموهای واقعی مشتریان
            </span>
            <h2 className="mt-4 ir-sans700 text-2xl md:text-4xl text-slate-900">نمونه خروجی هایی که وایرال می شوند</h2>
            <p className="mt-3 ir-sans400 text-sm md:text-base text-slate-600 max-w-2xl leading-7 md:leading-8">
              این فقط یک گالری نیست. هر کارت، یک کیس واقعی از تبدیل وب به اپ است که روی نرخ فروش، سرعت تیم یا تعامل کاربر اثر گذاشته.
            </p>
          </div>

          <Link
            to="/signup"
            className="w-full md:w-auto text-center px-6 py-3 rounded-xl bg-secondary text-white ir-sans700 shadow-brand-lg hover:bg-secondary/90 transition-all"
          >
            همین حالا شروع کن!
          </Link>
        </div>

        <div className="mb-3 flex items-center justify-between text-[11px] ir-sans700 text-secondary md:hidden">
          <span>برای دیدن کیس های بعدی اسکرول کن</span>
          <span className="inline-flex items-center gap-1 motion-safe:animate-[demoPulseText_1.8s_ease-in-out_infinite] motion-reduce:animate-none">
            <span>←</span>
            <span>→</span>
          </span>
        </div>

        <div className="overflow-x-auto md:overflow-visible no-scrollbar snap-x snap-mandatory md:snap-none scroll-px-2 pb-2">
          <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 min-w-max md:min-w-0">
            {DEMOS.map((item) => (
              <article
                key={item.id}
                className="group snap-start w-[84vw] sm:w-[30rem] md:w-auto relative overflow-hidden rounded-3xl border border-secondary/20 bg-white/88 shadow-brand-lg"
              >
                <div className={`absolute inset-0 bg-linear-to-br ${item.tone}`} />
                <div className="relative p-4 sm:p-5">
                  <div className="relative rounded-2xl overflow-hidden border border-white/70 bg-white/85 aspect-[16/10] p-2">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                    />
                  </div>

                  <div className="mt-4 text-right">
                    <span className="inline-flex px-3 py-1 rounded-full bg-secondary/10 text-secondary text-[11px] ir-sans700">{item.category}</span>
                    <h3 className="mt-3 ir-sans700 text-lg sm:text-xl text-slate-900">{item.title}</h3>
                    <p className="mt-3 ir-sans400 text-sm text-slate-600 leading-7">{item.description}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span key={tag} className="px-2.5 py-1 rounded-full bg-white/80 border border-slate-200 text-[11px] text-slate-600 ir-sans700">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="mt-5 flex items-center justify-between gap-3">
                      <p className="ir-sans700 text-secondary text-sm">{item.result}</p>
                      <a
                        href={item.image}
                        download={item.downloadName}
                        className="px-4 py-2 rounded-xl bg-secondary text-white text-xs ir-sans700 hover:bg-secondary/90 transition-colors"
                      >
                        دانلود فایل دمو
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Demo;

