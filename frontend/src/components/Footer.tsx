import { Link } from "react-router-dom";
import { PawIcon } from "./PawIcon";

const cols = [
  {
    title: "Product",
    links: [
      { to: "/dashboard", label: "My pets" },
      { to: "/doctors", label: "Find a vet" },
      { to: "/intake", label: "Symptom check" },
      { to: "/pricing", label: "Pricing" },
    ],
  },
  {
    title: "For clinics",
    links: [
      { to: "/admin", label: "Admin panel" },
      { to: "/consult", label: "Consult room" },
      { to: "/pets/milo", label: "Records" },
    ],
  },
  {
    title: "Care",
    links: [
      { to: "/booking", label: "Book a visit" },
      { to: "/pricing", label: "Plans" },
      { to: "/doctors", label: "Specialists" },
    ],
  },
];

export function Footer() {
  return (
    <footer style={{ background: 'var(--forest-dark)', color: 'var(--cream)', marginTop: '0' }}>
      <div className="container" style={{ padding: '64px 0' }}>
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link to="/" className="inline-flex items-center gap-3">
              <span
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50% 50% 50% 16px',
                  background: 'var(--forest)',
                  display: 'grid',
                  placeItems: 'center',
                  color: 'white',
                }}
              >
                <PawIcon size={20} strokeWidth={1.7} />
              </span>
              <span style={{ fontFamily: '"Manrope", sans-serif', fontSize: '20px', fontWeight: 800, letterSpacing: '-0.04em' }}>Vet Care</span>
            </Link>
            <p className="mt-5" style={{ maxWidth: '320px', fontSize: '15px', lineHeight: 1.8, color: 'rgba(248,245,236,0.55)' }}>
              Licensed veterinary telehealth. Video-first consults, records that stay with the household,
              and a clinic desk that does not get in the way.
            </p>
          </div>
          {cols.map((col) => (
            <div key={col.title} className="md:col-span-2">
              <p style={{ fontSize: '11px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.14em', color: 'rgba(248,245,236,0.4)' }}>{col.title}</p>
              <ul className="mt-4 space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      to={l.to}
                      style={{ fontSize: '15px', fontWeight: 600, color: 'rgba(248,245,236,0.65)', transition: 'color 0.2s' }}
                      onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--mint)'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(248,245,236,0.65)'; }}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <div className="container" style={{ padding: '20px 0' }}>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between" style={{ fontSize: '13px', color: 'rgba(248,245,236,0.35)' }}>
            <p>© {new Date().getFullYear()} VetCare. For tele-triage — not a substitute for emergency care.</p>
            <p>Licensed in all 50 states · HIPAA-ready records</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
