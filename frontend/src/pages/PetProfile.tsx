import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { PawWatermark } from '../components/PawIcon';
import { PetAvatar } from '../components/PetAvatar';
import { ArrowLeftIcon, Activity, Heart, Moon, AlertCircle } from "lucide-react";
import { visits } from "../lib/data";
import { usePets } from "../contexts/PetsContext";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export function PetProfile() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { pets, deletePet } = usePets();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const pet = pets.find((p) => p.id === id);
  if (!pet) {
    return <div className="container py-20 text-center"><h2 className="text-2xl font-bold">Pet not found</h2></div>;
  }

  const petVisits = visits.filter((v) => v.petId === pet.id);

  const confirmDelete = () => {
    deletePet(pet.id);
    toast.success(`${pet.name} was removed from your household.`);
    navigate("/app/pets", { replace: true });
  };

  return (
    <div className="container" style={{ padding: '40px 0 120px' }}>
      {/* Back */}
      <Link
        to="/app"
        className="inline-flex items-center gap-2 mb-8"
        style={{ fontSize: '14px', fontWeight: 700, color: 'var(--muted)', transition: 'color 0.2s' }}
        onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--forest)'; }}
        onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--muted)'; }}
      >
        <ArrowLeftIcon size={18} />
        Back to Dashboard
      </Link>

      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-end justify-between mb-12">
        <div className="flex items-center gap-6">
          <div
            style={{
              width: '96px',
              height: '96px',
              borderRadius: '50% 50% 50% 16px',
              overflow: 'hidden',
              border: '4px solid white',
              boxShadow: 'var(--shadow)',
            }}
          >
            <PetAvatar photo={pet.photo} species={pet.breed?.toLowerCase().includes('cat') ? 'cat' : 'dog'} name={pet.name} className="h-full w-full object-cover" />
          </div>
          <div>
            <h1 style={{ fontFamily: '"Manrope", sans-serif', fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 800, letterSpacing: '-0.04em', color: 'var(--ink)' }}>{pet.name}</h1>
            <p className="mt-1" style={{ fontSize: '15px', color: 'var(--muted)', fontWeight: 500 }}>
              {pet.breed} · {pet.age} · {pet.sex} · {pet.weight}
            </p>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-8 pt-8 border-t border-hairline/50 relative">
          
          <AnimatePresence>
            {showDeleteConfirm && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="absolute -top-4 left-0 right-0 sm:-top-20 z-20 bg-white border border-coral p-4 rounded-xl shadow-xl flex flex-col sm:flex-row items-center gap-4 justify-between"
              >
                <div className="flex items-center gap-3">
                  <AlertCircle className="text-coral shrink-0" size={24} />
                  <p className="text-sm font-bold text-ink">Remove {pet.name} from your household?</p>
                </div>
                <div className="flex gap-2 w-full sm:w-auto">
                  <button onClick={() => setShowDeleteConfirm(false)} className="btn btn-ghost border border-hairline flex-1 sm:flex-none justify-center">Cancel</button>
                  <button onClick={confirmDelete} className="btn bg-coral text-white border-coral flex-1 sm:flex-none justify-center">Yes, delete</button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <button onClick={() => setShowDeleteConfirm(true)} className="btn btn-ghost text-coral hover:bg-coral-soft/50 hover:text-coral-dark w-full sm:w-auto" style={{ border: '1px solid var(--border)', background: 'rgba(255,255,255,0.72)' }}>
            Delete Pet
          </button>
          <Link to={`/app/pets/${pet.id}/edit`} className="btn btn-ghost w-full sm:w-auto text-center justify-center" style={{ border: '1px solid var(--border)', background: 'rgba(255,255,255,0.72)' }}>
            Edit Details
          </Link>
          <Link to="/app/intake" className="btn btn-primary w-full sm:w-auto text-center justify-center">
            Start Consult
          </Link>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Left Column: Medical Summary */}
        <div className="lg:col-span-1 space-y-8">
          <section
            style={{
              background: 'white',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border)',
              boxShadow: 'var(--shadow)',
              padding: '28px',
            }}
          >
            <h3 style={{ fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--forest)', marginBottom: '20px' }}>Medical Summary</h3>
            <div className="space-y-5">
              {[
                { label: "Status", value: pet.status, isStatus: true },
                { label: "Allergies", value: "None recorded" },
                { label: "Microchip ID", value: "981020000394857", isMono: true },
                { label: "Primary Vet", value: "Dr. Amara Singh" },
              ].map((item) => (
                <div key={item.label}>
                  <p style={{ fontSize: '12px', color: 'var(--muted)', fontWeight: 600, marginBottom: '4px' }}>{item.label}</p>
                  <p style={{
                    fontSize: '14px',
                    fontWeight: 700,
                    color: item.isStatus ? 'var(--forest)' : 'var(--ink)',
                    textTransform: item.isStatus ? 'capitalize' : 'none',
                    ...(item.isMono ? {
                      fontFamily: 'monospace',
                      background: 'var(--cream)',
                      display: 'inline-block',
                      padding: '4px 10px',
                      borderRadius: '8px',
                      fontSize: '13px',
                    } : {}),
                  }}>{item.value}</p>
                </div>
              ))}
            </div>
          </section>
          
          <section
            style={{
              background: 'var(--forest-dark)',
              borderRadius: 'var(--radius-lg)',
              padding: '28px',
              color: 'var(--cream)',
            }}
          >
            <h3 style={{ fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--lime)', marginBottom: '20px' }}>Active Prescriptions</h3>
            <div
              style={{
                background: 'rgba(255,255,255,0.06)',
                borderRadius: 'var(--radius-md)',
                padding: '16px',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <p style={{ fontSize: '15px', fontWeight: 700 }}>Apoquel 16mg</p>
              <p style={{ fontSize: '13px', color: 'rgba(248,245,236,0.55)', marginTop: '4px' }}>1 tablet daily</p>
              <div className="mt-3" style={{ fontSize: '13px', fontWeight: 700, color: 'var(--lime)' }}>Refill in 12 days</div>
            </div>
          </section>

          {/* Smart Collar Metrics */}
          <section
            style={{
              background: 'white',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border)',
              boxShadow: 'var(--shadow)',
              padding: '28px',
              marginTop: '32px'
            }}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 style={{ fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--forest)' }}>Smart Collar Metrics</h3>
              <span className="flex items-center gap-1.5 text-xs font-bold text-mint-dark bg-mint-soft px-2 py-1 rounded-md"><Activity size={12} /> Syncing</span>
            </div>
            
            <div className="space-y-6">
              <div>
                <div className="flex justify-between items-end mb-2">
                  <span className="text-sm font-bold text-ink flex items-center gap-2"><Activity size={16} className="text-coral" /> Daily Activity</span>
                  <span className="text-sm font-bold text-coral">2.4 mi</span>
                </div>
                <div className="h-16 flex items-end gap-1">
                  {[40, 70, 45, 90, 60, 85, 50].map((h, i) => (
                    <div key={i} className="flex-1 bg-coral-soft rounded-t-sm relative group">
                      <div 
                        className="absolute bottom-0 left-0 right-0 bg-coral rounded-t-sm transition-all duration-500" 
                        style={{ height: `${h}%` }}
                      ></div>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between mt-2 text-xs text-muted font-semibold">
                  <span>Mon</span>
                  <span>Sun</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-canvas/50 p-4 rounded-xl border border-line">
                  <Moon size={18} className="text-indigo-400 mb-2" />
                  <p className="text-xs font-bold text-muted uppercase tracking-wider mb-1">Deep Sleep</p>
                  <p className="text-xl font-bold text-ink">11<span className="text-sm text-muted">h</span> 20<span className="text-sm text-muted">m</span></p>
                </div>
                <div className="bg-canvas/50 p-4 rounded-xl border border-line">
                  <Heart size={18} className="text-rose-400 mb-2" />
                  <p className="text-xs font-bold text-muted uppercase tracking-wider mb-1">Avg Resting HR</p>
                  <p className="text-xl font-bold text-ink">72 <span className="text-sm text-muted font-semibold">bpm</span></p>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: Visit History */}
        <div className="lg:col-span-2">
          <section
            style={{
              background: 'white',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border)',
              boxShadow: 'var(--shadow)',
              padding: '32px',
              minHeight: '100%',
            }}
          >
            <h3 style={{ fontFamily: '"Manrope", sans-serif', fontSize: '20px', fontWeight: 800, color: 'var(--ink)', letterSpacing: '-0.03em', marginBottom: '28px' }}>Consultation History</h3>
            
            {petVisits.length === 0 ? (
              <div className="py-16 flex flex-col items-center justify-center text-center">
                <div
                  style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '50% 50% 50% 16px',
                    background: 'var(--cream)',
                    display: 'grid',
                    placeItems: 'center',
                    marginBottom: '16px',
                  }}
                >
                  <span style={{ fontSize: '24px' }}>📝</span>
                </div>
                <h4 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--ink)' }}>No history yet</h4>
                <p className="mt-2" style={{ fontSize: '14px', color: 'var(--muted)', maxWidth: '320px', fontWeight: 500 }}>When {pet.name} has a consultation, the clinical notes and outcomes will appear here.</p>
              </div>
            ) : (
              <div className="space-y-6">
                {petVisits.map((visit, index) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    key={visit.id}
                    style={{
                      padding: '20px',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid var(--border)',
                      background: 'white',
                      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                    }}
                    onMouseEnter={(e: React.MouseEvent<HTMLDivElement>) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 30px rgba(17,54,44,0.1)'; }}
                    onMouseLeave={(e: React.MouseEvent<HTMLDivElement>) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span style={{
                        fontSize: '12px',
                        fontWeight: 800,
                        color: 'var(--forest)',
                        background: 'var(--mint-light)',
                        padding: '4px 12px',
                        borderRadius: '999px',
                      }}>{visit.type}</span>
                      <span style={{ fontSize: '13px', color: 'var(--muted)', fontWeight: 500 }}>{visit.date}</span>
                    </div>
                    <h4 style={{ fontWeight: 700, color: 'var(--ink)', fontSize: '15px' }}>{visit.doctor}</h4>
                    <p className="mt-2" style={{ fontSize: '14px', color: 'var(--muted)' }}>
                      Outcome: <span style={{ fontWeight: 700, color: 'var(--ink)' }}>{visit.outcome}</span>
                    </p>
                    <button style={{ color: 'var(--forest)', fontSize: '13px', fontWeight: 700, marginTop: '12px', background: 'none', border: 'none', cursor: 'pointer' }}>Read full clinical notes →</button>
                  </motion.div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
