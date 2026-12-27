import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import TextBanner from "./TextBanner";
import Footer from "./Footer";

export default function Layout() {
  const { pathname } = useLocation();
  const showBanner = pathname === "/" || pathname === "/cart";

  return (
    <div className="app">
      <Navbar />
      {showBanner && <TextBanner />}
      <main className="main">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
