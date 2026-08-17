import { NavLink, useLocation } from "react-router-dom";
import { Home, CalendarClock, PlusCircle, Settings, Stethoscope } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { usePets } from "../contexts/PetsContext";

export function MobileTabBar() {
  const location = useLocation();
  const { pets } = usePets();
  
  // Calculate if there are active consults to show a badge
  const hasActiveConsult = pets.some(p => p.activeConsult);

  const tabs = [
    { to: "/app", icon: Home, label: "Home", exact: true },
    { to: "/app/appointments", icon: CalendarClock, label: "Visits" },
    { 
      to: "/app/intake", 
      icon: PlusCircle, 
      label: "Consult", 
      special: true,
      badge: hasActiveConsult
    },
    { to: "/app/pets", icon: Stethoscope, label: "Pets" },
    { to: "/app/settings", icon: Settings, label: "Settings" }
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-[24px] saturate-[1.8] border-t border-hairline/50 pb-[env(safe-area-inset-bottom)]" style={{ boxShadow: '0 -4px 24px rgba(0,0,0,0.04)' }}>
      <div className="flex items-center justify-around px-2 py-2">
        {tabs.map((tab) => {
          const isActive = tab.exact ? location.pathname === tab.to : location.pathname.startsWith(tab.to);
          const Icon = tab.icon;

          if (tab.special) {
            return (
              <NavLink 
                key={tab.to}
                to={tab.to}
                className="relative -mt-6 flex flex-col items-center justify-center active:scale-95 transition-transform"
                style={{ WebkitTapHighlightColor: 'transparent' }}
              >
                <div className="relative">
                  <div className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg shadow-brand/20 border-[3px] border-white ${isActive ? 'bg-brand text-white' : 'bg-brand text-white'}`}>
                    <Icon size={28} />
                  </div>
                  {tab.badge && (
                    <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-coral rounded-full border-2 border-white animate-pulse" />
                  )}
                </div>
                <span className="text-[10px] font-bold mt-1 text-ink">{tab.label}</span>
              </NavLink>
            );
          }

          return (
            <NavLink
              key={tab.to}
              to={tab.to}
              style={{ WebkitTapHighlightColor: 'transparent' }}
              className={`flex flex-col items-center justify-center w-16 h-12 active:scale-90 transition-transform ${
                isActive ? "text-brand" : "text-muted"
              }`}
            >
              <div className="relative">
                <Icon size={24} strokeWidth={isActive ? 2.5 : 2} className="mb-1" />
                <AnimatePresence>
                  {isActive && (
                    <motion.span
                      layoutId="tab-indicator"
                      className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-brand rounded-full"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0 }}
                    />
                  )}
                </AnimatePresence>
              </div>
              <span className={`text-[10px] mt-0.5 ${isActive ? "font-bold" : "font-medium"}`}>
                {tab.label}
              </span>
            </NavLink>
          );
        })}
      </div>
    </div>
  );
}
