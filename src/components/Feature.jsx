function Features() {
  const features = [
    { title: "تبدیل خودکار بدون کدنویسی", desc: "با چند کلیک خروجی اپ می گیری و نیاز به تیم فنی نداری.", points: ["اتصال سریع دامنه", "مدیریت نسخه خروجی"], icon: (<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M8 9l3 3-3 3m5 0h3M5 4h14a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2z" /></svg>) },
    { title: "پوش نوتیفیکیشن هوشمند", desc: "برای کمپین، تخفیف یا خبر فوری در لحظه به کاربر پیام بده.", points: ["ارسال گروهی و هدفمند", "گزارش کلیک اعلان"], icon: (<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M15 17h5l-1.4-1.4A2 2 0 0118 14.2V11a6 6 0 10-12 0v3.2a2 2 0 01-.6 1.4L4 17h5m6 0a3 3 0 11-6 0" /></svg>) },
    { title: "انتشار مستقیم در مارکت", desc: "خروجی استاندارد برای بازار، مایکت و اپ استور آماده است.", points: ["چک لیست انتشار", "پشتیبانی رفع خطا"], icon: (<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M7 16l5 5 5-5M12 4v17" /></svg>) },
    { title: "عملکرد سریع و روان", desc: "بارگذاری سبک و تجربه نزدیک به اپ نیتیو در گوشی.", points: ["بهینه سازی کش", "کاهش زمان لود"], icon: (<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>) },
    { title: "امنیت SSL و رمزنگاری", desc: "تمام ارتباطات بین اپ و وب سایت امن و رمزنگاری شده است.", points: ["توکن امن", "کانال رمزگذاری شده"], icon: (<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 15v2m-6 4h12a2 2 0 002-2v-7a2 2 0 00-2-2h-1V8a5 5 0 10-10 0v2H6a2 2 0 00-2 2v7a2 2 0 002 2z" /></svg>) },
    { title: "پنل مدیریت یکپارچه", desc: "محتوا، نسخه ها و اعلان ها را از یک داشبورد کنترل کن.", points: ["گزارش کاربردی", "مدیریت چند پروژه"], icon: (<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M4 6h16M4 12h10M4 18h16" /></svg>) },
  ];

  return (
    <section id="features" className="py-16 md:py-20" dir="rtl">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8 md:mb-10">
          <div>
            <h2 className="ir-sans700 text-2xl md:text-3xl text-gray-900 mb-2">ویژگی ها</h2>
            <p className="ir-sans400 text-sm md:text-base text-gray-600">طراحی شده برای رشد واقعی کسب وکار شما</p>
          </div>
          <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-secondary/10 text-secondary ir-sans700 text-xs w-fit">نسخه حرفه ای</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {features.map((item, index) => (
            <article key={index} className="bg-white border border-gray-200 rounded-2xl p-4 md:p-5 hover:border-secondary/30 hover:shadow-md transition-all">
              <div className="w-10 h-10 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center mb-4">{item.icon}</div>
              <h3 className="ir-sans700 text-base md:text-lg text-gray-900 mb-2">{item.title}</h3>
              <p className="ir-sans400 text-sm text-gray-600 leading-7 mb-4">{item.desc}</p>
              <div className="space-y-2">
                {item.points.map((point, pointIndex) => (
                  <p key={pointIndex} className="ir-sans400 text-xs text-gray-500 flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-secondary/60"></span>{point}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
