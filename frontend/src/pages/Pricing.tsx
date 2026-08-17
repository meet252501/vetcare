import { ButtonLink } from "../components/Button";
import { PawIcon } from "../components/PawIcon";
import { plans } from "../lib/data";

export function Pricing() {
  return (
    <div className="container" style={{ padding: '80px 0 120px' }}>
      {/* Header */}
      <div className="text-center mb-16">
        <p className="eyebrow" style={{ margin: '0 auto' }}><span className="eyebrow-dot"></span>Plans</p>
        <h1 className="section-title mt-5" style={{ fontSize: 'clamp(36px, 5vw, 64px)', margin: '20px auto 0', textAlign: 'center' }}>
          Straightforward coverage.
        </h1>
        <p className="section-copy mt-4" style={{ margin: '20px auto 0', textAlign: 'center', maxWidth: '520px' }}>
          Households pay monthly. Clinics pay per clinician. No per-minute clock on video.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="grid items-stretch gap-8 lg:grid-cols-3">
        {plans.map((p) => {
          const popular = p.popular;
          return (
            <article
              key={p.id}
              className="group relative flex flex-col"
              style={{
                background: popular
                  ? 'linear-gradient(180deg, var(--mint-light) 0%, white 100%)'
                  : 'white',
                borderRadius: 'var(--radius-lg)',
                border: popular ? '2px solid var(--forest)' : '1px solid var(--border)',
                boxShadow: popular ? '0 32px 80px rgba(17,54,44,0.16)' : 'var(--shadow)',
                padding: '36px',
                transform: popular ? 'scale(1.04)' : 'scale(1)',
                transition: 'transform 0.35s ease, box-shadow 0.35s ease',
                zIndex: popular ? 2 : 1,
              }}
              onMouseEnter={(e) => { if (!popular) { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 32px 80px rgba(17,54,44,0.16)'; } }}
              onMouseLeave={(e) => { if (!popular) { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = 'var(--shadow)'; } }}
            >
              {popular && (
                <span
                  className="absolute -top-4 left-1/2 -translate-x-1/2"
                  style={{
                    background: 'var(--forest)',
                    color: 'white',
                    padding: '6px 16px',
                    borderRadius: '999px',
                    fontSize: '12px',
                    fontWeight: 800,
                    letterSpacing: '0.04em',
                    whiteSpace: 'nowrap',
                  }}
                >
                  Most popular
                </span>
              )}
              <p style={{ fontSize: '16px', fontWeight: 800, color: 'var(--ink)', fontFamily: '"Manrope", sans-serif' }}>{p.name}</p>
              <div className="mt-4 flex items-end gap-2">
                <span style={{ fontSize: '48px', fontFamily: '"Manrope", sans-serif', fontWeight: 800, letterSpacing: '-0.05em', color: 'var(--ink)', lineHeight: 1 }}>${p.price}</span>
                <span style={{ fontSize: '14px', color: 'var(--muted)', fontWeight: 600, marginBottom: '6px' }}>{p.cadence}</span>
              </div>
              <p className="mt-4" style={{ fontSize: '15px', lineHeight: 1.7, color: 'var(--muted)' }}>{p.blurb}</p>
              <ul className="mt-8 flex-1 space-y-4">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3" style={{ fontSize: '15px', color: 'var(--ink)', fontWeight: 500 }}>
                    <PawIcon size={16} className="mt-0.5 shrink-0" style={{ color: 'var(--forest)' }} />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-10">
                <ButtonLink
                  to={p.id === "clinic" ? "/admin" : "/intake"}
                  className={`btn w-full ${popular ? 'btn-primary' : 'btn-ghost'}`}
                  style={!popular ? { border: '1px solid var(--border)', background: 'rgba(255,255,255,0.72)' } : {}}
                >
                  {p.cta}
                </ButtonLink>
              </div>
            </article>
          );
        })}
      </div>

      <p className="mt-12 text-center" style={{ maxWidth: '520px', margin: '48px auto 0', fontSize: '14px', color: 'var(--muted)', lineHeight: 1.8 }}>
        Emergency departments remain the right place for collapse, seizures, or unstoppable bleeding. VetCare
        is licensed telehealth — not an ER.
      </p>
    </div>
  );
}
