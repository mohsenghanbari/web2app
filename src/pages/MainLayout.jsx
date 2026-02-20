import { useEffect, useLayoutEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from '../components/Header'
import Footer from "../components/Footer";
function MainLayout() {
  const location = useLocation();

  useLayoutEffect(() => {
    if (location.pathname !== "/") return;

    if (location.hash) {
      window.history.replaceState(
        window.history.state,
        "",
        `${location.pathname}${location.search}`
      );
    }

    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [location.pathname]);

  return (
    <>
        <Header />
    <div className=" m-auto bg-section1 ">
        <Outlet />
    </div>
    <Footer />
    </>
  );
}

export default MainLayout;
