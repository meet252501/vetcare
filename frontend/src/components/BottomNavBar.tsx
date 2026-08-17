import { Link, useLocation } from "react-router-dom";
import { Home, Stethoscope, Video, LayoutDashboard } from "lucide-react";

export function BottomNavBar() {
  const { pathname } = useLocation();

  const navItems = [
    { label: "Home", path: "/", icon: Home },
    { label: "Vets", path: "/doctors", icon: Stethoscope },
    { label: "Consult", path: "/intake", icon: Video },
    { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex h-16 items-center justify-around border-t border-line bg-canvas/80 px-2 pb-[env(safe-area-inset-bottom)] pt-2 backdrop-blur-md pb-1">
      {navItems.map((item) => {
        const isActive = pathname === item.path;
        return (
          <Link
            key={item.path}
            to={item.path}
            className={`flex flex-col items-center justify-center gap-1 w-16 transition-colors ${
              isActive ? "text-brand font-semibold" : "text-muted hover:text-ink"
            }`}
          >
            <item.icon size={24} strokeWidth={isActive ? 2.5 : 2} />
            <span className="text-[10px] leading-none">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
