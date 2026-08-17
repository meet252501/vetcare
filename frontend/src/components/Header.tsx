import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, LogOut, User } from "lucide-react";
import { PawIcon } from "./PawIcon";
import { ButtonLink } from "./Button";
import { useAuth } from "../contexts/AuthContext";
import { SignInModal } from "./SignInModal";

export function Header() {
  const [open, setOpen] = useState(false);
  const [showSignIn, setShowSignIn] = useState(false);
  const location = useLocation();
  const { isAuthenticated, role, signOut } = useAuth();

  // Filter links based on auth state
  const links = [
    { to: "/doctors", label: "Find a vet", show: true },
    { to: "/intake", label: "Symptom check", show: true },
    { to: "/pricing", label: "Pricing", show: true },
    { to: "/dashboard", label: "My pets", show: isAuthenticated && role === 'user' },
    { to: "/admin", label: "Clinics", show: isAuthenticated && role === 'admin' },
  ].filter(link => link.show);

  return (
    <>
      <header className="header" style={{ position: 'sticky', top: '20px', zIndex: 1000, marginBottom: '40px' }}>
        <div className="header-inner">
          <Link to="/" className="brand" onClick={() => setOpen(false)}>
            <span className="brand-mark"><PawIcon size={18} strokeWidth={2} /></span>
            <span className="brand-name" style={{ fontFamily: 'var(--font-display)', fontWeight: 800, color: 'var(--forest)', fontSize: '18px', letterSpacing: '-0.03em' }}>Vet Care</span>
          </Link>

          <nav className="nav hidden md:flex" style={{ display: 'flex', gap: '32px' }}>
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `nav-link ${isActive ? "text-brand font-bold" : ""}`
                }
                style={{ color: 'var(--ink)', fontSize: '15px', fontWeight: 600, textDecoration: 'none' }}
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions hidden md:flex" style={{ display: 'flex', gap: '12px' }}>
            {!isAuthenticated ? (
              <button
                onClick={() => setShowSignIn(true)}
                className="btn btn-primary"
              >
                <User size={18} /> Log in
              </button>
            ) : (
              <button
                onClick={signOut}
                className="btn btn-primary"
                style={{ background: 'var(--coral)', color: 'white' }}
              >
                <LogOut size={18} /> Sign out
              </button>
            )}
          </div>

          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-forest md:hidden shadow-sm"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {open && (
          <div className="mt-4 rounded-3xl border border-hairline bg-surface/95 px-5 py-6 shadow-xl backdrop-blur-xl md:hidden mx-5">
            <div className="flex flex-col gap-2">
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className={`rounded-full px-4 py-3 text-base font-bold ${
                    location.pathname === l.to ? "bg-brand-mist text-brand" : "text-ink"
                  }`}
                >
                  {l.label}
                </Link>
              ))}
              
              <div className="my-2 border-t border-hairline pt-4">
                {!isAuthenticated ? (
                  <button
                    onClick={() => { setShowSignIn(true); setOpen(false); }}
                    className="w-full text-left rounded-full px-4 py-3 text-base font-bold text-brand bg-brand-mist"
                  >
                    Sign in
                  </button>
                ) : (
                  <button
                    onClick={() => { signOut(); setOpen(false); }}
                    className="w-full flex items-center gap-2 text-left rounded-full px-4 py-3 text-base font-bold text-white bg-coral"
                  >
                    <LogOut size={18} /> Sign out
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      <SignInModal open={showSignIn} onClose={() => setShowSignIn(false)} />
    </>
  );
}
