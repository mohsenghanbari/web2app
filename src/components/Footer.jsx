import { Link } from "react-router-dom";
import enamadImage from "../assets/E-namad.webp";
import instagramIcon from "../assets/instagram.png";
import telegramIcon from "../assets/telegram.png";
import whatsappIcon from "../assets/whatsapp.png";

function Footer() {
  const socialLinks = [
    { id: "instagram", label: "Instagram", href: "https://instagram.com", icon: instagramIcon },
    { id: "telegram", label: "Telegram", href: "https://t.me", icon: telegramIcon },
    { id: "whatsapp", label: "WhatsApp", href: "https://wa.me", icon: whatsappIcon },
  ];

  return (
    <footer id="contact" className="pt-10 md:pt-12 pb-7 border-t border-gray-200 bg-white" dir="rtl">
      <div className="container mx-auto px-4 sm:px-6 lg:px-10">
        <div className="footer-showcase rounded-3xl border border-secondary/20 px-4 py-5 sm:px-6 sm:py-6">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
            <div className="space-y-3">
              <h3 className="ir-sans700 text-gray-900 text-lg">مبدل اپ</h3>
              <p className="ir-sans400 text-sm text-gray-600 leading-7 max-w-xl">
                تبدیل وب سایت به اپلیکیشن با خروجی استاندارد، سرعت بالا و پشتیبانی حرفه ای.
              </p>
              <div className="footer-quick-links ir-sans400 text-sm text-gray-600">
                <Link to="/#features" className="footer-quick-link">ویژگی ها</Link>
                <Link to="/#price" className="footer-quick-link">پلن ها</Link>
                <Link to="/#rezume" className="footer-quick-link">نمونه ها</Link>
                <Link to="/signup" className="footer-quick-link">ثبت نام</Link>
              </div>
            </div>

            <div className="flex flex-col items-start sm:items-center gap-3 sm:gap-4">
              <a
                href="https://enamad.ir"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="نماد اعتماد الکترونیکی"
                className="inline-flex"
              >
                <img
                  src={enamadImage}
                  alt="نماد اعتماد الکترونیکی"
                  className="h-[4.95rem] w-auto object-contain"
                  loading="lazy"
                />
              </a>

              <div className="flex items-center gap-2" aria-label="شبکه های اجتماعی">
                {socialLinks.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    className="footer-social-pill"
                  >
                    <img src={item.icon} alt="" className="w-[1.14rem] h-[1.14rem] object-contain" loading="lazy" />
                    <span className="sr-only">{item.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-center lg:justify-between gap-3">
            <p className="ir-sans400 text-xs text-gray-500 text-center">© 2026 تمامی حقوق محفوظ است.</p>
            <div className="hidden lg:flex items-center gap-5 ir-sans400 text-xs text-gray-500">
              <Link to="/terms" className="hover:text-secondary transition-colors">قوانین</Link>
              <Link to="/privacy" className="hover:text-secondary transition-colors">حریم خصوصی</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
