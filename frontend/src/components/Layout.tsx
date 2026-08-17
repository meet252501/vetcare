import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { useIsMobile } from "../hooks/useIsMobile";
import { MobileLayout } from "./MobileLayout";

function DesktopLayout() {
  const { pathname } = useLocation();
  const isConsult = pathname === "/consult";

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  if (isConsult) {
    return <Outlet />;
  }

  return (
    <div className="flex min-h-screen flex-col bg-canvas font-sans text-body">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export function Layout() {
  const isMobile = useIsMobile();
  return isMobile ? <MobileLayout /> : <DesktopLayout />;
}
