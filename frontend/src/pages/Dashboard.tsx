import { Link } from "react-router-dom";
import { ButtonLink } from "../components/Button";
import { EkgLine } from "../components/EkgLine";
import { PawDot, PawWatermark } from "../components/PawIcon";
import { AttentionChip, HealthyChip } from "../components/StatusChip";
import { ownerName, organicRadius, visits } from "../lib/data";
import { usePets } from "../contexts/PetsContext";
import { Stethoscope } from 'lucide-react';
import { MagneticButton } from "../components/ui/MagneticButton";
import { TiltCard } from "../components/ui/TiltCard";
import { PetAvatar } from "../components/PetAvatar";
import { Reminders } from "../components/Reminders";
import { ActivityTracker } from "../components/ActivityTracker";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } }
};

export function Dashboard() {
  const { pets } = usePets();
  const live = pets.filter((p) => p.activeConsult).length;
  const attention = pets.filter((p) => p.status === "attention").length;

  return (
    <motion.div 
      className="container" 
      style={{ padding: '40px 0 120px', maxWidth: '1200px' }}
      variants={containerVariants}
      initial="hidden"
      animate="show"
    >
      <motion.div variants={itemVariants} className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between mb-12 relative">
        {/* Soft decorative glow */}
        <div className="absolute -z-10 -top-20 -left-20 w-64 h-64 bg-mint/30 rounded-full blur-3xl" />
        
        <div>
          <p className="eyebrow" style={{ background: 'var(--white)', border: '1px solid var(--hairline)' }}>
            <span className="eyebrow-dot bg-brand"></span>
            {new Date().getHours() < 12 ? 'Good morning' : new Date().getHours() < 18 ? 'Good afternoon' : 'Good evening'}
          </p>
          <h1 className="section-title mt-4 font-display" style={{ fontSize: 'clamp(32px, 5vw, 44px)', letterSpacing: '-0.03em' }}>{ownerName}</h1>
          <p className="section-copy mt-2 text-muted max-w-md">
            {pets.length} pets in the household
            {live > 0 && ` · ${live} active consult${live > 1 ? "s" : ""}`}
            {attention > 0 && ` · ${attention} need a look`}
          </p>
        </div>
        <div className="flex gap-4">
          <ButtonLink to="/app/pets/add" className="btn" style={{ background: 'var(--white)', color: 'var(--ink)', border: '1px solid var(--hairline)', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}>
            + Add pet
          </ButtonLink>
          <MagneticButton>
            <ButtonLink to="/app/intake" className="btn btn-primary" style={{ boxShadow: '0 8px 24px rgba(230,123,104,0.3)' }}>
              Start a consult
            </ButtonLink>
          </MagneticButton>
        </div>
      </motion.div>

      {pets.length === 0 ? (
        <motion.div variants={itemVariants} className="mt-8 flex flex-col items-center justify-center p-16 border-2 border-dashed border-mint/40 rounded-[2rem] bg-gradient-to-b from-surface/50 to-mint-soft/20 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand to-transparent opacity-20"></div>
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.2 }}
            className="h-32 w-32 rounded-full bg-white shadow-lg border border-hairline flex items-center justify-center mb-8 relative z-10"
          >
            <div className="absolute inset-0 bg-brand/5 rounded-full animate-ping opacity-20"></div>
            <PawWatermark className="text-brand opacity-60 w-16 h-16" />
          </motion.div>
          <h2 className="text-3xl font-display font-extrabold text-ink tracking-tight mb-3">No pets added yet</h2>
          <p className="text-body text-center max-w-md mb-8 text-lg">Your household is looking a little empty. Add your first furry friend to start tracking their health and wellness journey.</p>
          <MagneticButton>
            <ButtonLink to="/app/pets/add" className="px-8 py-4 text-lg shadow-xl shadow-brand/20 transition-transform hover:scale-105" icon>Add your first pet</ButtonLink>
          </MagneticButton>
        </motion.div>
      ) : (
        <motion.div variants={itemVariants} className="mt-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold tracking-tight text-ink font-display">My Pets</h2>
          </div>
          <div className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar gap-4 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6 pb-4 -mx-5 px-5 md:mx-0 md:px-0 md:pb-0">
            {pets.map((pet, i) => (
              <div key={pet.id} className="min-w-[85vw] md:min-w-0 snap-center">
                <TiltCard>
                  <Link
                    to={`/app/pets/${pet.id}`}
                    className={`perk-up group relative block h-full overflow-hidden bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl`}
                    style={{ borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow)', border: '1px solid var(--border)' }}
                  >
                    <div className="relative h-48 overflow-hidden">
                      <PetAvatar photo={pet.photo} species={pet.breed?.toLowerCase().includes('cat') ? 'cat' : 'dog'} name={pet.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      {pet.activeConsult && (
                        <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 backdrop-blur-md px-3 py-1.5 text-xs font-bold text-forest shadow-sm ring-1 ring-black/5">
                          <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-forest opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-forest"></span>
                          </span>
                          In consult
                        </span>
                      )}
                    </div>
                    <div className="p-5 relative bg-white z-10 rounded-t-3xl -mt-5">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h2 className="text-xl font-bold tracking-tight text-ink font-display">{pet.name}</h2>
                          <p className="mt-1 text-sm text-body">
                            {pet.breed} · {pet.age}
                          </p>
                        </div>
                        {pet.status === "healthy" ? <HealthyChip /> : <AttentionChip />}
                      </div>
                      <div className="mt-4 flex items-center justify-between text-sm text-muted">
                        <span>
                          {pet.sex} · {pet.weight}
                        </span>
                        <span className="font-medium text-brand">Open record</span>
                      </div>
                    </div>
                  </Link>
                </TiltCard>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      <motion.div variants={itemVariants} className="mt-8 grid gap-6 lg:grid-cols-12">
        {/* Next Up & Reminders Column */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <motion.aside 
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="relative overflow-hidden flex flex-col justify-between h-auto" 
            style={{ 
              background: 'linear-gradient(135deg, var(--forest-dark) 0%, #1a423d 100%)', 
              borderRadius: 'var(--radius-lg)', 
              padding: '32px', 
              color: 'var(--cream)', 
              boxShadow: '0 24px 48px rgba(16,47,43,0.2), inset 0 1px 0 rgba(255,255,255,0.1)' 
            }}
          >
            {/* Animated background blobs */}
            <motion.div 
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.1, 0.15, 0.1]
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-0 right-0 w-64 h-64 bg-mint rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" 
            />
            <motion.div 
              animate={{ 
                scale: [1, 1.5, 1],
                opacity: [0.05, 0.1, 0.05]
              }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute bottom-0 left-0 w-48 h-48 bg-brand rounded-full blur-3xl translate-y-1/3 -translate-x-1/3" 
            />
            
            <PawWatermark className="absolute -bottom-6 -right-4 opacity-10 text-mint" />
            
            <div className="relative z-10">
              <p className="eyebrow" style={{ background: 'rgba(255,255,255,0.1)', color: 'var(--mint)', border: '1px solid rgba(255,255,255,0.1)', backdropFilter: 'blur(12px)' }}>
                <span className="w-1.5 h-1.5 rounded-full bg-mint animate-pulse inline-block mr-2" />
                Next up
              </p>
              <h2 className="mt-6 text-3xl font-extrabold tracking-tight font-display text-white">Milo · Dermatology</h2>
              <p className="mt-3 text-base text-cream/90 leading-relaxed max-w-[280px]">
                Dr. Amara Singh is in the room. Notes are open on the clinic side.
              </p>
            </div>
            
            <div className="mt-8 flex flex-col gap-3 relative z-10">
              <MagneticButton>
                <ButtonLink to="/app/consult" className="btn w-full justify-center py-4 text-forest-dark font-bold hover:shadow-lg hover:shadow-mint/20 transition-all duration-300" style={{ background: 'var(--mint)', border: 'none' }}>
                  Rejoin consult room
                </ButtonLink>
              </MagneticButton>
            </div>
          </motion.aside>

          <div className="flex-1">
            <Reminders />
          </div>
        </div>

        {/* Activity Tracker Column */}
        <div className="lg:col-span-4">
          <ActivityTracker />
        </div>

        {/* Recent Visits Column */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="bg-white/70 backdrop-blur-xl p-8 h-full" style={{ borderRadius: 'var(--radius-lg)', boxShadow: '0 8px 32px rgba(0,0,0,0.02)', border: '1px solid rgba(255,255,255,0.5)' }}>
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold tracking-tight text-ink font-display">Medical Timeline</h2>
              <span className="eyebrow bg-white" style={{ padding: '4px 10px', border: '1px solid var(--hairline)' }}>History</span>
            </div>
            
            {visits.length === 0 ? (
              <div className="mt-8 flex flex-col items-center justify-center p-8 bg-mint-light/50 rounded-2xl border border-mint/20 h-[250px]">
                <p className="text-base font-bold text-ink mb-1">No recent visits</p>
                <p className="text-sm text-body text-center max-w-[200px]">When your pets see a vet, the history will appear here.</p>
              </div>
            ) : (
              <div className="mt-6 relative">
                <div className="absolute top-4 bottom-4 left-5 w-px bg-hairline"></div>
                <ul className="space-y-6 relative">
                  {visits.slice(0, 3).map((v, i) => (
                    <motion.li 
                      key={v.id} 
                      whileHover={{ x: 4 }}
                      className="group flex items-start gap-4 p-2 -ml-2 rounded-xl hover:bg-canvas/50 transition-all cursor-pointer"
                    >
                      <div className={`shrink-0 h-10 w-10 rounded-full flex items-center justify-center relative z-10 transition-transform group-hover:scale-110 ${i === 0 ? 'bg-brand text-white shadow-lg shadow-brand/20' : 'bg-canvas text-muted border border-hairline group-hover:border-brand/30 group-hover:text-brand'}`}>
                        <Stethoscope size={18} strokeWidth={i === 0 ? 3 : 2} />
                      </div>
                      <div className="pt-2">
                        <p className="text-sm font-bold text-ink group-hover:text-brand transition-colors">
                          {pets.find((p) => p.id === v.petId)?.name} <span className="font-normal text-muted px-1">·</span> {v.type}
                        </p>
                        <p className="mt-1 text-xs text-muted font-medium">
                          {v.doctor} <span className="px-1">·</span> {v.date}
                        </p>
                        <span className="inline-block mt-2 text-xs font-bold text-forest bg-mint-light px-3 py-1 rounded-full border border-mint/30 shadow-sm">{v.outcome}</span>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
