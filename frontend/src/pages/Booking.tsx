import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Button, ButtonLink } from "../components/Button";
import { PawIcon } from "../components/PawIcon";
import { LiveChip } from "../components/StatusChip";
import { doctors, getDoctor } from "../lib/data";
import { usePets } from "../contexts/PetsContext";

const slots = ["Today, 2:15 PM", "Today, 3:40 PM", "Today, 4:05 PM", "Tomorrow, 9:00 AM"];

export function Booking() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { pets } = usePets();
  const doctor = getDoctor(params.get("doctor") || "") ?? doctors[0];
  const pet = pets.find(p => p.id === params.get("pet")) ?? pets[0];
  const [slot, setSlot] = useState(doctor.nextSlot);
  const [done, setDone] = useState(false);

  return (
    <div className="container" style={{ maxWidth: '620px', padding: '60px 0 120px' }}>
      <p className="eyebrow"><span className="eyebrow-dot"></span>Confirm visit</p>
      <h1 className="section-title mt-4" style={{ fontSize: 'clamp(28px, 4vw, 40px)' }}>Booking confirmation</h1>

      <article
        className="mt-10"
        style={{
          background: 'white',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border)',
          boxShadow: 'var(--shadow)',
          overflow: 'hidden',
        }}
      >
        {/* Doctor */}
        <div className="flex items-center gap-5 p-7" style={{ borderBottom: '1px solid var(--border)' }}>
          <img
            src={doctor.photo}
            alt={doctor.name}
            className="h-18 w-18 object-cover object-top"
            style={{ width: '72px', height: '72px', borderRadius: '50% 50% 50% 16px' }}
          />
          <div className="min-w-0 flex-1">
            <h2 style={{ fontFamily: '"Manrope", sans-serif', fontWeight: 800, fontSize: '18px', color: 'var(--ink)', letterSpacing: '-0.03em' }}>{doctor.name}</h2>
            <p style={{ fontSize: '14px', color: 'var(--muted)', fontWeight: 500, marginTop: '4px' }}>
              {doctor.credentials} · {doctor.specialty}
            </p>
          </div>
          {doctor.availableNow && <LiveChip label="Available now" />}
        </div>

        {/* Patient & Fee */}
        <div className="grid grid-cols-2" style={{ borderBottom: '1px solid var(--border)' }}>
          <div className="p-6" style={{ borderRight: '1px solid var(--border)' }}>
            <p style={{ fontSize: '11px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--forest)' }}>Patient</p>
            <div className="mt-3 flex items-center gap-3">
              <img src={pet.photo} alt="" className="h-10 w-10 rounded-full object-cover" />
              <div>
                <p style={{ fontSize: '15px', fontWeight: 700, color: 'var(--ink)' }}>{pet.name}</p>
                <p style={{ fontSize: '13px', color: 'var(--muted)' }}>{pet.breed}</p>
              </div>
            </div>
          </div>
          <div className="p-6">
            <p style={{ fontSize: '11px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--forest)' }}>Fee</p>
            <p className="mt-3" style={{ fontFamily: 'monospace', fontSize: '24px', fontWeight: 700, color: 'var(--ink)' }}>${doctor.fee}.00</p>
            <p style={{ fontSize: '13px', color: 'var(--muted)', fontWeight: 500 }}>Due at confirm</p>
          </div>
        </div>

        {/* Slot Picker */}
        <div className="p-7">
          <p style={{ fontSize: '11px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--forest)' }}>Date & time</p>
          <p className="mt-2" style={{ fontFamily: 'monospace', fontSize: '16px', fontWeight: 700, color: 'var(--ink)' }}>{slot}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            {slots.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSlot(s)}
                className="btn"
                style={{
                  minHeight: '38px',
                  padding: '0 14px',
                  fontFamily: 'monospace',
                  fontSize: '13px',
                  fontWeight: 700,
                  borderRadius: '12px',
                  background: slot === s ? 'var(--mint-light)' : 'transparent',
                  color: slot === s ? 'var(--forest)' : 'var(--muted)',
                  border: slot === s ? '2px solid var(--forest)' : '1px solid var(--border)',
                }}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Confirmation or Actions */}
        {done ? (
          <div className="text-center" style={{ borderTop: '1px solid var(--border)', background: 'var(--mint-light)', padding: '40px 24px' }}>
            <div
              className="mx-auto flex items-center justify-center"
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '50% 50% 50% 16px',
                background: 'var(--forest)',
                color: 'white',
              }}
            >
              <PawIcon size={28} strokeWidth={1.6} />
            </div>
            <h3 className="mt-5" style={{ fontFamily: '"Manrope", sans-serif', fontSize: '22px', fontWeight: 800, color: 'var(--ink)', letterSpacing: '-0.03em' }}>Visit confirmed</h3>
            <p className="mt-2" style={{ fontSize: '15px', color: 'var(--muted)', fontWeight: 500 }}>
              {slot} with {doctor.name.split(" ").slice(0, 2).join(" ")}. Opening the room.
            </p>
            <div className="mt-6">
              <button onClick={() => navigate("/app/consult")} className="btn btn-primary">
                Enter consult
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-end p-7" style={{ borderTop: '1px solid var(--border)' }}>
            <ButtonLink to="/app" className="btn btn-ghost">
              Cancel
            </ButtonLink>
            <Button
              stamp
              onStampDone={() => {
                setDone(true);
              }}
              className="btn btn-primary"
            >
              Confirm & Pay
            </Button>
          </div>
        )}
      </article>

      <p className="mt-6 text-center" style={{ fontSize: '13px', color: 'var(--muted)', fontWeight: 500 }}>
        Card on file ending 4412 · You can cancel up to 15 minutes before the slot.
      </p>
    </div>
  );
}
