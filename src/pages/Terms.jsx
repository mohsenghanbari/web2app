import { Link } from "react-router-dom";

function Terms() {
  return (
    <main
      className="min-h-screen w-full px-4 lg:px-8 bg-[radial-gradient(circle_at_12%_20%,rgb(var(--rgb-brand-primary)/0.12),transparent_30%),radial-gradient(circle_at_90%_90%,rgb(var(--rgb-brand-accent)/0.12),transparent_32%),linear-gradient(160deg,var(--color-surface-soft)_0%,var(--color-surface-muted)_52%,var(--color-surface-warm)_100%)]"
      style={{ paddingTop: "110px", paddingBottom: "40px" }}
      dir="rtl"
    >
      <section className="max-w-4xl mx-auto bg-white border border-secondary/15 rounded-3xl shadow-xl shadow-secondary/10 p-5 sm:p-7 md:p-10">
        <header className="mb-7 border-b border-gray-100 pb-5">
          <h1 className="ir-sans700 text-2xl md:text-3xl text-secondary mb-2">قوانین و شرایط استفاده</h1>
          <p className="ir-sans400 text-sm text-gray-500 leading-7">آخرین به روزرسانی: 20 فوریه 2026</p>
        </header>

        <div className="space-y-6 text-gray-700 leading-8">
          <section>
            <h2 className="ir-sans700 text-lg text-gray-900 mb-2">1. پذیرش شرایط</h2>
            <p className="ir-sans400 text-sm md:text-base">
              با ثبت نام، ورود یا استفاده از خدمات مبدل اپ، شما تأیید می کنید که این قوانین را مطالعه کرده اید و با آن موافق هستید.
              در صورت عدم موافقت، لطفاً از خدمات استفاده نکنید.
            </p>
          </section>

          <section>
            <h2 className="ir-sans700 text-lg text-gray-900 mb-2">2. شرح خدمات</h2>
            <p className="ir-sans400 text-sm md:text-base">
              مبدل اپ بستری برای تبدیل وب سایت به اپلیکیشن موبایل و ارائه ابزارهای مدیریتی مرتبط است. کیفیت خروجی نهایی می تواند
              بر اساس کیفیت سایت مبدا، تنظیمات کاربر و الزامات مارکت ها متفاوت باشد.
            </p>
          </section>

          <section>
            <h2 className="ir-sans700 text-lg text-gray-900 mb-2">3. تعهدات کاربر</h2>
            <ul className="ir-sans400 text-sm md:text-base list-disc pr-5 space-y-1">
              <li>ارائه اطلاعات صحیح و به روز هنگام ثبت نام.</li>
              <li>رعایت حقوق مالکیت معنوی، قوانین کپی رایت و مقررات کشور.</li>
              <li>عدم استفاده از خدمات برای انتشار محتوای غیرقانونی، مخرب یا فریبنده.</li>
              <li>حفظ محرمانگی اطلاعات حساب کاربری و مسئولیت کامل فعالیت های حساب.</li>
            </ul>
          </section>

          <section>
            <h2 className="ir-sans700 text-lg text-gray-900 mb-2">4. هزینه ها و پرداخت</h2>
            <p className="ir-sans400 text-sm md:text-base">
              هزینه هر پلن طبق تعرفه اعلام شده در زمان خرید محاسبه می شود. فعال سازی خدمات بعد از تأیید پرداخت انجام می شود.
              بازگشت وجه فقط در چارچوب سیاست بازگشت وجه اعلامی در پنل یا قرارداد جداگانه امکان پذیر است.
            </p>
          </section>

          <section>
            <h2 className="ir-sans700 text-lg text-gray-900 mb-2">5. مالکیت محتوا و کد</h2>
            <p className="ir-sans400 text-sm md:text-base">
              مالکیت محتوای بارگذاری شده توسط کاربر متعلق به خود کاربر است. نرم افزار، زیرساخت، طراحی سامانه و اجزای اختصاصی
              مبدل اپ متعلق به مبدل اپ بوده و استفاده خارج از مجوز ممنوع است.
            </p>
          </section>

          <section>
            <h2 className="ir-sans700 text-lg text-gray-900 mb-2">6. محدودیت مسئولیت</h2>
            <p className="ir-sans400 text-sm md:text-base">
              مبدل اپ تلاش می کند خدمات پایدار و ایمن ارائه دهد، اما درباره توقف سرویس ناشی از عوامل خارج از کنترل، تغییرات
              پلتفرم های ثالث، یا رد شدن اپلیکیشن در مارکت ها مسئولیت مستقیم نمی پذیرد.
            </p>
          </section>

          <section>
            <h2 className="ir-sans700 text-lg text-gray-900 mb-2">7. تعلیق یا خاتمه حساب</h2>
            <p className="ir-sans400 text-sm md:text-base">
              در صورت نقض قوانین، ارائه اطلاعات خلاف واقع، یا استفاده سوء از خدمات، مبدل اپ می تواند دسترسی حساب را به صورت
              موقت یا دائم محدود کند.
            </p>
          </section>

          <section>
            <h2 className="ir-sans700 text-lg text-gray-900 mb-2">8. تغییرات قوانین</h2>
            <p className="ir-sans400 text-sm md:text-base">
              امکان به روزرسانی این قوانین در هر زمان وجود دارد. نسخه جدید از تاریخ انتشار معتبر است و ادامه استفاده از سرویس
              به معنای پذیرش آن خواهد بود.
            </p>
          </section>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-100 flex flex-wrap gap-3">
          <Link to="/privacy" className="px-4 py-2 rounded-xl border border-secondary/25 text-secondary ir-sans700 text-sm hover:bg-secondary/10 transition-colors">
            مشاهده حریم خصوصی
          </Link>
          <Link to="/" className="px-4 py-2 rounded-xl bg-secondary text-white ir-sans700 text-sm hover:bg-secondary/90 transition-colors">
            بازگشت به خانه
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Terms;
