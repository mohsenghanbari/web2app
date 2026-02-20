import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";

const NAV_LINKS = [
  { id: "hero", title: "خانه" },
  { id: "rezume", title: "نمونه اپ ها" },
  { id: "price", title: "پلن ها" },
  { id: "features", title: "ویژگی ها" },
];

const getOffset = () => (window.innerWidth < 768 ? 140 : 110);

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isFirstHashSync = useRef(true);
  const location = useLocation();
  const isAuthPage = location.pathname === "/signup" || location.pathname === "/login";
  const isLandingPage = location.pathname === "/";

  useEffect(() => {
    const updateOnScroll = () => {
      setScrolled(window.scrollY > 16);
      if (isAuthPage || !isLandingPage) return;
      const offset = getOffset();
      let currentId = "hero";
      for (const item of NAV_LINKS) {
        const section = document.getElementById(item.id);
        if (section && window.scrollY + offset >= section.offsetTop) currentId = item.id;
      }
      setActiveSection(currentId);
      const nextUrl =
        currentId === "hero"
          ? `${window.location.pathname}${window.location.search}`
          : `${window.location.pathname}${window.location.search}#${currentId}`;
      const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      if (currentUrl !== nextUrl) {
        window.history.replaceState(
          window.history.state,
          "",
          nextUrl
        );
      }
    };

    updateOnScroll();
    window.addEventListener("scroll", updateOnScroll);
    window.addEventListener("resize", updateOnScroll);
    return () => {
      window.removeEventListener("scroll", updateOnScroll);
      window.removeEventListener("resize", updateOnScroll);
    };
  }, [isAuthPage, isLandingPage, location.pathname]);

  useEffect(() => {
    if (isFirstHashSync.current) {
      isFirstHashSync.current = false;
      return;
    }
    if (isAuthPage || !isLandingPage || !location.hash) return;
    const sectionId = location.hash.replace("#", "");
    const section = document.getElementById(sectionId);
    if (!section) return;
    setTimeout(() => {
      const top = section.getBoundingClientRect().top + window.scrollY - (getOffset() - 20);
      window.scrollTo({ top, behavior: "smooth" });
      setActiveSection(sectionId);
    }, 50);
  }, [isAuthPage, isLandingPage, location.pathname, location.hash]);

  useEffect(() => {
    const closeOnDesktop = () => {
      if (window.innerWidth >= 768) setMobileMenuOpen(false);
    };
    window.addEventListener("resize", closeOnDesktop);
    return () => window.removeEventListener("resize", closeOnDesktop);
  }, []);

  const handleNavClick = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (!section) return;
    setActiveSection(sectionId);
    setMobileMenuOpen(false);
    const nextUrl =
      sectionId === "hero"
        ? `${window.location.pathname}${window.location.search}`
        : `/#${sectionId}`;
    window.history.replaceState(null, "", nextUrl);
    const top = section.getBoundingClientRect().top + window.scrollY - (getOffset() - 20);
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-100 transition-all duration-300 ${
        scrolled || isAuthPage ? "bg-white/90 backdrop-blur-xl shadow-edge-soft py-2" : "bg-transparent py-3 md:py-4"
      }`}
      dir="rtl"
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-12 relative flex items-center justify-between gap-3 mid-mobile-header-nav">
        {!isAuthPage && isLandingPage && (
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-xl border border-secondary/20 bg-white/90 text-slate-700 shadow-sm order-1 mid-mobile-menu-btn"
            aria-label={mobileMenuOpen ? "بستن منو" : "باز کردن منو"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-menu"
          >
            <span className="relative block h-4 w-5 mid-mobile-menu-icon">
              <span
                className={`absolute left-0 block h-0.5 w-5 rounded bg-current transition-transform duration-300 ${
                  mobileMenuOpen ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 block h-0.5 w-5 rounded bg-current transition-opacity duration-300 ${
                  mobileMenuOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 block h-0.5 w-5 rounded bg-current transition-transform duration-300 ${
                  mobileMenuOpen ? "top-1.5 -rotate-45" : "top-3"
                }`}
              />
            </span>
          </button>
        )}

        <NavLink
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className={`flex items-center gap-2 group shrink-0 mid-mobile-logo-link ${
            isAuthPage ? "order-1" : "order-3 md:order-1"
          }`}
        >
          <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl flex items-center justify-center bg-secondary text-white shadow-lg shadow-secondary/20 group-hover:rotate-6 transition-transform mid-mobile-logo-badge">
            <span className="ir-sans700 text-lg md:text-xl font-bold">M</span>
          </div>
          <span className="hidden md:inline text-base md:text-xl ir-sans700 text-slate-800 tracking-tight">مبدل اپ</span>
        </NavLink>

        {!isAuthPage && isLandingPage && (
          <div className="hidden md:block md:order-2">
            <ul className="flex items-center gap-2 p-1 rounded-2xl bg-white/90 border border-secondary/15 shadow-sm">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={() => handleNavClick(link.id)}
                      className={`px-4 py-2 rounded-xl ir-sans400 text-sm transition-all duration-300 ${
                        isActive ? "bg-primary text-white shadow-md shadow-primary/25" : "text-slate-600 hover:bg-section1"
                      }`}
                    >
                      {link.title}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        <NavLink
          to={isAuthPage ? "/" : "/signup"}
          onClick={() => setMobileMenuOpen(false)}
          className={`px-4 md:px-6 py-2 md:py-2.5 rounded-xl text-xs md:text-sm ir-sans700 transition-all mid-mobile-cta ${
            isAuthPage
              ? "order-3 bg-secondary text-white shadow-secondary/20 hover:scale-105"
              : "bg-secondary text-white shadow-secondary/30 hover:-translate-y-0.5 absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0 md:order-3"
          }`}
        >
          {isAuthPage ? "بازگشت" : "ورود | ثبت نام"}
        </NavLink>
      </nav>

      {!isAuthPage && isLandingPage && (
        <div
          id="mobile-nav-menu"
          className={`md:hidden px-4 overflow-hidden transition-[max-height,opacity,padding] duration-300 mid-mobile-menu-wrap ${
            mobileMenuOpen ? "max-h-80 opacity-100 pt-2 pb-1" : "max-h-0 opacity-0 pt-0 pb-0"
          }`}
        >
          <div className="rounded-2xl bg-white/95 border border-secondary/15 shadow-sm p-2 mid-mobile-menu-panel">
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.id} className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => handleNavClick(link.id)}
                      className={`px-3 py-2 rounded-lg text-sm ir-sans700 transition-colors text-right mid-mobile-menu-item ${
                        isActive ? "bg-primary text-white" : "text-slate-700 hover:bg-section1"
                      }`}
                    >
                      {link.title}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}
