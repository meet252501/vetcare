import { Outlet, useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { BottomNavBar } from "./BottomNavBar";
import { PawIcon } from "./PawIcon";

export function MobileLayout() {
  const { pathname } = useLocation();
  const isConsult = pathname === "/consult";

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  if (isConsult) {
    return <Outlet />;
  }

  return (
    <div className="flex min-h-[100dvh] flex-col bg-canvas font-sans text-body pb-16">
      {/* Mobile Top Bar */}
      <header className="sticky top-0 z-50 flex h-14 items-center justify-center border-b border-line bg-canvas/80 backdrop-blur-md px-4">
        <Link to="/" className="flex items-center gap-2 outline-none">
          <PawIcon size={20} className="text-brand" />
          <span className="font-display text-lg font-bold tracking-tight text-ink">
            VetCare
          </span>
        </Link>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        <Outlet />
      </main>

      {/* Mobile Bottom Navigation */}
      <BottomNavBar />
    </div>
  );
}
