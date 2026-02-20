const PRICING_DATA = [
  {
    id: 1,
    name: "تبدیل سایت به اندروید",
    price: "۵۰۰,۰۰۰",
    desc: "خروجی اختصاصی Android برای کسب وکارهای کوچک و متوسط",
    deliverTime: "تحویل: 3 تا 5 روز کاری",
    features: [
      "خروجی Android (APK)",
      "اتصال خودکار به وب سایت",
      "آپدیت خودکار محتوا",
      "پشتیبانی 12 ماهه",
      "وب ویو بهینه شده",
      "راهنمای انتشار اولیه",
    ],
    tier: "blue",
  },
  {
    id: 2,
    name: "تبدیل سایت به اندروید و iOS",
    price: "۸۰۰,۰۰۰",
    desc: "خروجی همزمان Android و iOS با تنظیمات آماده انتشار",
    deliverTime: "تحویل: 2 تا 4 روز کاری",
    features: [
      "خروجی دو پلتفرم (Android و iOS)",
      "پوش نوتیفیکیشن نامحدود",
      "پشتیبانی VIP سریع",
      "پنل مدیریت پیشرفته",
      "دیپ لینک و اشتراک گذاری",
      "آنالیتیکس رفتار کاربران",
      "بهینه سازی سرعت و کش",
      "حذف برندینگ پیش فرض",
    ],
    tier: "gold",
  },
  {
    id: 3,
    name: "تبدیل سایت به ios",
    price: "۵۰۰,۰۰۰",
    desc: "خروجی اختصاصی iOS با تنظیمات مناسب انتشار",
    deliverTime: "تحویل: 3 تا 5 روز کاری",
    features: [
      "خروجی iOS",
      "اتصال خودکار به وب سایت",
      "آپدیت خودکار محتوا",
      "پشتیبانی 12 ماهه",
      "بهینه سازی بارگذاری",
      "راهنمای انتشار اولیه",
    ],
    tier: "blue",
  },
];

function getOrderClass(planId) {
  if (planId === 1) return "order-1";
  if (planId === 3) return "order-2 lg:order-3";
  return "order-3 lg:order-2";
}

function getSpanClass(planId) {
  if (planId === 2) return "md:col-span-2 lg:col-span-1";
  return "md:col-span-1";
}

function Pricing() {
  return (
    <section id="price" className="py-16 md:py-20" dir="rtl">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-8 md:mb-10">
          <h2 className="ir-sans700 text-2xl md:text-3xl text-gray-900 mb-2">پلن ها</h2>
          <p className="ir-sans400 text-sm md:text-base text-gray-600">هر پلن برای مرحله متفاوتی از رشد کسب وکار طراحی شده</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 items-start justify-items-center">
          {PRICING_DATA.map((plan) => {
            const isGold = plan.tier === "gold";

            return (
              <div
                key={plan.id}
                className={`w-full max-w-[420px] lg:max-w-none relative rounded-2xl p-5 md:p-6 border transition-all duration-300 flex flex-col ${getOrderClass(plan.id)} ${getSpanClass(plan.id)} ${
                  plan.id === 2 ? "md:mx-auto" : ""
                } ${
                  isGold
                    ? "border-primary/40 bg-gradient-to-b from-amber-50 to-white shadow-lg shadow-amber-100"
                    : "border-secondary/25 bg-white shadow-sm hover:border-secondary/40"
                }`}
              >
                {isGold && (
                  <span className="absolute -top-3 right-5 md:right-6 px-3 py-1 rounded-full text-[11px] bg-primary text-white ir-sans700">
                    پلن حرفه ای
                  </span>
                )}

                <h3 className="ir-sans700 text-lg md:text-xl text-gray-900 mb-1">{plan.name}</h3>
                <p className="ir-sans400 text-xs text-gray-500 mb-4">{plan.desc}</p>

                <div className="mb-1">
                  <span className={`ir-sans700 text-2xl md:text-3xl ${isGold ? "text-primary" : "text-secondary"}`}>{plan.price}</span>
                  {plan.price !== "تماس بگیرید" && <span className="ir-sans400 text-xs text-gray-400 mr-1">تومان</span>}
                </div>

                <p className="ir-sans400 text-xs text-gray-500 mb-5">{plan.deliverTime}</p>

                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span
                        className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                          isGold ? "bg-primary/15 text-primary" : "bg-secondary/10 text-secondary"
                        }`}
                      >
                        ✓
                      </span>
                      <span className="ir-sans400 text-sm text-gray-600 leading-6">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-3 rounded-xl ir-sans700 transition-colors cursor-pointer ${
                    isGold ? "bg-primary text-white hover:bg-primary/90" : "bg-secondary text-white hover:bg-secondary/90"
                  }`}
                >
                  انتخاب پلن
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-6 md:mt-8 bg-section1 border border-secondary/20 rounded-2xl p-4 text-center">
          <p className="ir-sans400 text-xs sm:text-sm text-gray-600 leading-7">
            تمام پلن ها شامل به روزرسانی امنیتی و راهنمای انتشار هستند. برای مقایسه دقیق تر پلن ها، مشاوره رایگان بگیر.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Pricing;

