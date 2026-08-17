import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Header } from "../Header";
import { Footer } from "../Footer";
import { useIsMobile } from "../../hooks/useIsMobile";
import { MobileLayout } from "../MobileLayout";
import { PWAInstallPrompt } from "../PWAInstallPrompt";
import { AIWidget } from "../AIWidget";

export function UserLayout() {
  const { pathname } = useLocation();
  const isMobile = useIsMobile();
  const isConsult = pathname === "/consult";

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  if (isConsult) {
    return <Outlet />;
  }

  if (isMobile) {
    return (
      <>
        <MobileLayout />
        <AIWidget />
        <PWAInstallPrompt />
      </>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-canvas font-sans text-body">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <AIWidget />
      <PWAInstallPrompt />
    </div>
  );
}
