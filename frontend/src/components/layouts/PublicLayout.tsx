import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Header } from "../Header";
import { Footer } from "../Footer";
import { PWAInstallPrompt } from "../PWAInstallPrompt";

export function PublicLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-canvas font-sans text-body">
      {pathname !== '/' && <Header />}
      <main className="flex-1">
        <Outlet />
      </main>
      {pathname !== '/' && <Footer />}
      <PWAInstallPrompt />
    </div>
  );
}
