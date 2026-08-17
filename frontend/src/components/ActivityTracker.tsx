import { Moon, Heart, Activity, ChevronDown, SmartphoneNfc } from 'lucide-react';
import { useState } from 'react';
import { usePets } from '../contexts/PetsContext';

export function ActivityTracker() {
  const { pets } = usePets();
  const [selectedPetId, setSelectedPetId] = useState(pets[0]?.id || '');

  const selectedPet = pets.find(p => p.id === selectedPetId) || pets[0];

  // Mock data variations based on pet ID
  const isDog = selectedPet?.breed?.toLowerCase().includes('dog') || true; // Default to dog-like stats
  
  // Create deterministic pseudo-random stats based on pet ID string length/characters
  const seed = selectedPet?.id.length || 5;
  const activityGoal = isDog ? 3.0 : 1.5;
  const currentActivity = Math.min((seed * 0.4) % activityGoal + 0.5, activityGoal).toFixed(1);
  const progressPercent = Math.min(100, Math.round((Number(currentActivity) / activityGoal) * 100));
  
  const deepSleepH = 8 + (seed % 6);
  const deepSleepM = (seed * 15) % 60;
  const restingHR = 65 + (seed % 25);

  return (
    <div className="bg-white/70 backdrop-blur-xl p-8 h-full flex flex-col gap-8" style={{ borderRadius: 'var(--radius-lg)', boxShadow: '0 8px 32px rgba(0,0,0,0.02)', border: '1px solid rgba(255,255,255,0.5)' }}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <img src={selectedPet?.photo} alt={selectedPet?.name} className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm" />
            <div className="absolute -bottom-1 -right-1 bg-mint-dark text-white rounded-full p-0.5 border-2 border-white">
              <SmartphoneNfc size={10} />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1">
              <select 
                className="appearance-none bg-transparent text-lg font-bold tracking-tight text-ink font-display cursor-pointer pr-4 focus:outline-none"
                value={selectedPetId}
                onChange={(e) => setSelectedPetId(e.target.value)}
              >
                {pets.map(p => (
                  <option key={p.id} value={p.id}>{p.name}'s Activity</option>
                ))}
              </select>
              <ChevronDown size={16} className="text-muted -ml-3 pointer-events-none" />
            </div>
            <p className="text-[11px] font-bold text-muted uppercase tracking-wider flex items-center gap-1">
              Smart Collar Sync
            </p>
          </div>
        </div>
        <span className="flex items-center gap-1.5 text-xs font-bold text-mint-dark bg-mint-soft px-3 py-1.5 rounded-full shadow-sm border border-mint-dark/10"><Activity size={12} className="animate-pulse" /> Live</span>
      </div>
      
      <div className="flex-1 flex items-center justify-center py-4">
        <div className="relative w-32 h-32 flex items-center justify-center">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="40" stroke="var(--mint-soft)" strokeWidth="12" fill="none" />
            <circle cx="50" cy="50" r="40" stroke="var(--brand)" strokeWidth="12" fill="none" strokeDasharray="251.2" strokeDashoffset={251.2 - (251.2 * progressPercent) / 100} className="transition-all duration-1000 ease-out" />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-bold text-brand">{progressPercent}%</span>
            <span className="text-[10px] uppercase tracking-wider font-bold text-muted mt-1">Goal</span>
          </div>
        </div>
      </div>
      
      <div className="space-y-6">
        <div>
          <div className="flex justify-between items-end mb-3">
            <span className="text-sm font-bold text-ink flex items-center gap-2"><Activity size={16} className="text-coral" /> Daily Activity</span>
            <span className="text-sm font-bold text-coral">{currentActivity} mi / {activityGoal.toFixed(1)} mi</span>
          </div>
          <div className="h-2 w-full bg-coral-soft rounded-full overflow-hidden">
             <div className="h-full bg-coral rounded-full transition-all duration-1000" style={{ width: `${progressPercent}%` }}></div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white/50 p-4 rounded-2xl border border-white shadow-sm hover:scale-[1.02] transition-transform">
            <Moon size={18} className="text-indigo-400 mb-2" />
            <p className="text-[11px] font-bold text-muted uppercase tracking-wider mb-1">Deep Sleep</p>
            <p className="text-xl font-bold text-ink">{deepSleepH}<span className="text-sm text-muted">h</span> {deepSleepM}<span className="text-sm text-muted">m</span></p>
          </div>
          <div className="bg-white/50 p-4 rounded-2xl border border-white shadow-sm hover:scale-[1.02] transition-transform">
            <Heart size={18} className="text-rose-400 mb-2" />
            <p className="text-[11px] font-bold text-muted uppercase tracking-wider mb-1">Resting HR</p>
            <p className="text-xl font-bold text-ink">{restingHR} <span className="text-sm text-muted font-semibold">bpm</span></p>
          </div>
        </div>
      </div>
    </div>
  );
}
