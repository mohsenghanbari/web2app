import { Form, Link, redirect, useActionData } from "react-router-dom";
import sigunpimg from "../assets/signup-hero.svg";

export default function Signup() {
  const actionData = useActionData();

  return (
    <div className="min-h-screen w-full flex items-center justify-center px-4 lg:px-8 bg-[radial-gradient(circle_at_8%_12%,rgb(var(--rgb-brand-primary)/0.12),transparent_30%),radial-gradient(circle_at_88%_86%,rgb(var(--rgb-brand-accent)/0.14),transparent_34%),linear-gradient(160deg,var(--color-surface-soft)_0%,var(--color-surface-muted)_52%,var(--color-surface-warm)_100%)]" style={{ paddingTop: "92px", paddingBottom: "24px" }} dir="rtl">
      <div className="max-w-5xl w-full bg-white rounded-3xl md:rounded-[2.5rem] shadow-2xl shadow-secondary/10 overflow-hidden border border-secondary/15 flex flex-col md:flex-row">
        <div className="w-full md:w-1/2 p-6 sm:p-8 lg:p-14">
          <div className="mb-8 md:mb-10 text-right">
            <h1 className="ir-sans700 text-2xl md:text-3xl text-secondary mb-2">ایجاد حساب کاربری</h1>
            <p className="ir-sans400 text-sm text-gray-500">برای شروع تبدیل وب سایتت به اپ، ثبت نام را کامل کن.</p>
          </div>

          <Form action={'/signup'} method="post" className="space-y-4">
            <div className="space-y-1 text-right">
              <label className="ir-sans700 text-[11px] text-gray-500 pr-2">شماره موبایل</label>
              <input type="tel" name="phone-number" placeholder="09..." className="w-full bg-section1/40 border border-gray-200 focus:border-secondary/40 focus:bg-white px-4 md:px-5 py-3.5 rounded-2xl outline-none transition-all ir-sans400 text-sm" />
              {actionData?.errors?.mobile?.map((error, idx) => (
                <div className="pt-1 space-y-1">
                  <p key={`mobile-${idx}`} className="ir-sans400 text-xs text-rose-600 pr-2">{error}</p>
                </div>
              ))}
            </div>

            <div className="space-y-1 text-right">
              <label className="ir-sans700 text-[11px] text-gray-500 pr-2">ایمیل</label>
              <input type="email" name="email" placeholder="mail@example.com" className="w-full bg-section1/40 border border-gray-200 focus:border-secondary/40 focus:bg-white px-4 md:px-5 py-3.5 rounded-2xl outline-none transition-all ir-sans400 text-sm" />
              {actionData?.errors?.email?.map((error, idx) => (
                <div className="pt-1 space-y-1">
                  <p key={`email-${idx}`} className="ir-sans400 text-xs text-rose-600 pr-2">{error}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1 text-right">
                <label className="ir-sans700 text-[11px] text-gray-500 pr-2">رمز عبور</label>
                <input type="password" name="password" className="w-full bg-section1/40 border border-gray-200 focus:border-secondary/40 focus:bg-white px-4 md:px-5 py-3.5 rounded-2xl outline-none transition-all ir-sans400 text-sm" />
                {actionData?.errors?.password?.map((error, idx) => (
                  <div className="pt-1 space-y-1">
                    <p key={`password-${idx}`} className="ir-sans400 text-xs text-rose-600 pr-2">{error}</p>
                  </div>
                ))}
              </div>
              <div className="space-y-1 text-right">
                <label className="ir-sans700 text-[11px] text-gray-500 pr-2">تکرار رمز</label>
                <input type="password" name="confirm-password" className="w-full bg-section1/40 border border-gray-200 focus:border-secondary/40 focus:bg-white px-4 md:px-5 py-3.5 rounded-2xl outline-none transition-all ir-sans400 text-sm" />
              </div>
            </div>

            <button className="w-full bg-secondary text-white py-3.5 md:py-4 rounded-2xl ir-sans700 mt-4 shadow-lg shadow-secondary/20 hover:bg-secondary/90 transition-all">ثبت نام و شروع</button>
          </Form>

          <div className="mt-7 md:mt-8 pt-6 border-t border-gray-100 text-center">
            <p className="ir-sans400 text-xs text-gray-500">حساب داری؟<Link to="/login" className="text-primary font-bold mr-1 hover:text-primary/80 transition-colors">وارد شو</Link></p>
          </div>
        </div>

        <div className="hidden md:flex w-1/2 bg-secondary relative items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-linear-to-br from-secondary via-secondary to-primary/30 opacity-70"></div>
          <div className="relative z-10 w-full h-full">
            <img src={sigunpimg} alt="Signup illustration" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </div>
  );
}

export async function action({request}) {
  const formData = await request.formData();
  const phoneNumber = formData.get('phone-number');
  const email = formData.get('email');
  const password = formData.get('password');
  const confirmPassword = formData.get('confirm-password');

  await fetch('http://127.0.0.1:8000/sanctum/csrf-cookie', {
    credentials: 'include',
  });

  const response = await fetch('http://127.0.0.1:8000/api/signup', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
    body: JSON.stringify({
      phoneNumber,
      email,
      password,
      confirmPassword
    }),
  });

  const data = await response.json();
  if (!response.ok) {
    return { errors: data.errors || { general: 'مشکلی پیش آمده' } };
  }

  return redirect('/');
}
