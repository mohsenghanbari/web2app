import { Link } from "react-router-dom";
import loginimg from "../assets/login-hero.svg";
function Login() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center px-4 lg:px-8 bg-[radial-gradient(circle_at_12%_20%,rgb(var(--rgb-brand-primary)/0.12),transparent_30%),radial-gradient(circle_at_90%_90%,rgb(var(--rgb-brand-accent)/0.12),transparent_32%),linear-gradient(160deg,var(--color-surface-soft)_0%,var(--color-surface-muted)_52%,var(--color-surface-warm)_100%)]" style={{ paddingTop: "92px", paddingBottom: "24px" }} dir="rtl">
      <div className="max-w-5xl w-full bg-white rounded-3xl md:rounded-[2.5rem] shadow-2xl shadow-secondary/10 overflow-hidden border border-secondary/15 flex flex-col md:flex-row">
        <div className="w-full md:w-1/2 p-6 sm:p-8 lg:p-14">
          <div className="mb-8 md:mb-10 text-right">
            <h1 className="ir-sans700 text-2xl md:text-3xl text-secondary mb-2">ورود به حساب کاربری</h1>
            <p className="ir-sans400 text-sm text-gray-500">حساب کاربری خودت را وارد کن و پروژه ها را مدیریت کن.</p>
          </div>

          <form className="space-y-4">
            <div className="space-y-1 text-right">
              <label className="ir-sans700 text-[11px] text-gray-500 pr-2">شماره موبایل یا ایمیل</label>
              <input type="text" placeholder="09... یا mail@example.com" className="w-full bg-section1/40 border border-gray-200 focus:border-secondary/40 focus:bg-white px-4 md:px-5 py-3.5 rounded-2xl outline-none transition-all ir-sans400 text-sm" />
            </div>

            <div className="space-y-1 text-right">
              <label className="ir-sans700 text-[11px] text-gray-500 pr-2">رمز عبور</label>
              <input type="password" placeholder="********" className="w-full bg-section1/40 border border-gray-200 focus:border-secondary/40 focus:bg-white px-4 md:px-5 py-3.5 rounded-2xl outline-none transition-all ir-sans400 text-sm" />
            </div>

            <div className="flex items-center justify-between pt-1 gap-3">
              <Link to="/" className="ir-sans400 text-xs text-gray-500 hover:text-secondary transition-colors">بازگشت به صفحه اصلی</Link>
              <button type="button" className="ir-sans400 text-xs text-primary hover:text-primary/80 transition-colors">فراموشی رمز</button>
            </div>

            <button className="w-full bg-secondary text-white py-3.5 md:py-4 rounded-2xl ir-sans700 mt-4 shadow-lg shadow-secondary/20 hover:bg-secondary/90 transition-all">ورود به حساب</button>
          </form>

          <div className="mt-7 md:mt-8 pt-6 border-t border-gray-100 text-center">
            <p className="ir-sans400 text-xs text-gray-500">حساب نداری؟<Link to="/signup" className="text-primary font-bold mr-1 hover:text-primary/80 transition-colors">ثبت نام کن</Link></p>
          </div>
        </div>

        <div className="hidden md:flex w-1/2 bg-secondary relative items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-linear-to-br from-secondary via-secondary to-primary/30 opacity-70"></div>
          <div className="relative z-10 w-full h-full">
            <img src={loginimg} alt="Login illustration" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;

