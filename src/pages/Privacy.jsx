import { Link } from "react-router-dom";

function Privacy() {
  return (
    <main
      className="min-h-screen w-full px-4 lg:px-8 bg-[radial-gradient(circle_at_12%_20%,rgb(var(--rgb-brand-primary)/0.12),transparent_30%),radial-gradient(circle_at_90%_90%,rgb(var(--rgb-brand-accent)/0.12),transparent_32%),linear-gradient(160deg,var(--color-surface-soft)_0%,var(--color-surface-muted)_52%,var(--color-surface-warm)_100%)]"
      style={{ paddingTop: "110px", paddingBottom: "40px" }}
      dir="rtl"
    >
      <section className="max-w-4xl mx-auto bg-white border border-secondary/15 rounded-3xl shadow-xl shadow-secondary/10 p-5 sm:p-7 md:p-10">
        <header className="mb-7 border-b border-gray-100 pb-5">
          <h1 className="ir-sans700 text-2xl md:text-3xl text-secondary mb-2">حریم خصوصی کاربران</h1>
          <p className="ir-sans400 text-sm text-gray-500 leading-7">آخرین به روزرسانی: 20 فوریه 2026</p>
        </header>

        <div className="space-y-6 text-gray-700 leading-8">
          <section>
            <h2 className="ir-sans700 text-lg text-gray-900 mb-2">1. اطلاعاتی که جمع آوری می کنیم</h2>
            <ul className="ir-sans400 text-sm md:text-base list-disc pr-5 space-y-1">
              <li>اطلاعات هویتی مانند نام، ایمیل، شماره موبایل.</li>
              <li>اطلاعات فنی شامل آی پی، نوع مرورگر، دستگاه و گزارش خطا.</li>
              <li>اطلاعات مربوط به پروژه و تنظیماتی که برای تبدیل اپ ثبت می کنید.</li>
            </ul>
          </section>

          <section>
            <h2 className="ir-sans700 text-lg text-gray-900 mb-2">2. هدف استفاده از اطلاعات</h2>
            <ul className="ir-sans400 text-sm md:text-base list-disc pr-5 space-y-1">
              <li>ارائه، نگهداری و بهبود کیفیت خدمات.</li>
              <li>پشتیبانی فنی، پاسخگویی و اطلاع رسانی های ضروری حساب.</li>
              <li>افزایش امنیت، جلوگیری از تقلب و تحلیل عملکرد سرویس.</li>
            </ul>
          </section>

          <section>
            <h2 className="ir-sans700 text-lg text-gray-900 mb-2">3. اشتراک گذاری اطلاعات</h2>
            <p className="ir-sans400 text-sm md:text-base">
              اطلاعات شخصی شما به فروش نمی رسد. اشتراک گذاری اطلاعات فقط در موارد ضروری شامل ارائه خدمات توسط سرویس دهندگان
              همکار، الزام قانونی، یا با رضایت صریح شما انجام می شود.
            </p>
          </section>

          <section>
            <h2 className="ir-sans700 text-lg text-gray-900 mb-2">4. کوکی ها و داده های تحلیلی</h2>
            <p className="ir-sans400 text-sm md:text-base">
              برای بهبود تجربه کاربری ممکن است از کوکی ها یا فناوری های مشابه استفاده شود. می توانید تنظیمات مرورگر را برای
              محدودسازی کوکی ها تغییر دهید، هرچند ممکن است برخی قابلیت ها محدود شوند.
            </p>
          </section>

          <section>
            <h2 className="ir-sans700 text-lg text-gray-900 mb-2">5. نگهداری و امنیت داده ها</h2>
            <p className="ir-sans400 text-sm md:text-base">
              از روش های متعارف فنی و سازمانی برای حفاظت از اطلاعات استفاده می کنیم. با این حال هیچ روش انتقال یا ذخیره سازی
              در اینترنت صد در صد بدون ریسک نیست.
            </p>
          </section>

          <section>
            <h2 className="ir-sans700 text-lg text-gray-900 mb-2">6. حقوق کاربران</h2>
            <ul className="ir-sans400 text-sm md:text-base list-disc pr-5 space-y-1">
              <li>درخواست مشاهده، اصلاح یا حذف اطلاعات شخصی در چارچوب قوانین.</li>
              <li>درخواست محدودسازی برخی پردازش های غیرضروری داده.</li>
              <li>لغو دریافت پیام های تبلیغاتی از طریق تنظیمات حساب یا لینک لغو.</li>
            </ul>
          </section>

          <section>
            <h2 className="ir-sans700 text-lg text-gray-900 mb-2">7. لینک به سرویس های ثالث</h2>
            <p className="ir-sans400 text-sm md:text-base">
              ممکن است در سرویس ما لینک هایی به سایت ها یا ابزارهای ثالث وجود داشته باشد. مسئولیت سیاست های حریم خصوصی آن
              سرویس ها بر عهده خودشان است.
            </p>
          </section>

          <section>
            <h2 className="ir-sans700 text-lg text-gray-900 mb-2">8. تغییرات این سیاست</h2>
            <p className="ir-sans400 text-sm md:text-base">
              در صورت تغییر سیاست حریم خصوصی، نسخه جدید در همین صفحه منتشر می شود و از زمان انتشار معتبر خواهد بود.
            </p>
          </section>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-100 flex flex-wrap gap-3">
          <Link to="/terms" className="px-4 py-2 rounded-xl border border-secondary/25 text-secondary ir-sans700 text-sm hover:bg-secondary/10 transition-colors">
            مشاهده قوانین استفاده
          </Link>
          <Link to="/" className="px-4 py-2 rounded-xl bg-secondary text-white ir-sans700 text-sm hover:bg-secondary/90 transition-colors">
            بازگشت به خانه
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Privacy;
