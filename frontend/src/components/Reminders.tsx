import { CheckCircle2, Circle, Clock, Syringe, Pill } from 'lucide-react';
import { useState } from 'react';

export function Reminders() {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Annual Rabies Vaccine', date: 'Tomorrow', icon: <Syringe size={16} />, done: false, pet: 'Milo', type: 'urgent' },
    { id: 2, title: 'Flea & Tick Medication', date: 'In 3 days', icon: <Pill size={16} />, done: false, pet: 'Luna', type: 'normal' }
  ]);

  const toggleTask = (id: number) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  return (
    <div className="bg-white/70 backdrop-blur-xl p-8 h-full flex flex-col justify-between relative overflow-hidden" style={{ borderRadius: 'var(--radius-lg)', boxShadow: '0 8px 32px rgba(0,0,0,0.02)', border: '1px solid rgba(255,255,255,0.5)' }}>
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-yellow-soft/50 rounded-full blur-2xl"></div>
      
      <div className="flex items-center justify-between mb-6 relative z-10">
        <h2 className="text-xl font-bold tracking-tight text-ink font-display">Upcoming Action Items</h2>
        <span className="eyebrow bg-white" style={{ padding: '4px 10px', border: '1px solid var(--hairline)' }}>{tasks.filter(t => !t.done).length} tasks</span>
      </div>

      <div className="space-y-3 flex-1 relative z-10">
        {tasks.map(task => (
          <div 
            key={task.id} 
            onClick={() => toggleTask(task.id)}
            className={`group cursor-pointer flex items-start gap-4 p-4 rounded-2xl border transition-all ${task.done ? 'bg-canvas/50 border-transparent opacity-60' : 'bg-white border-hairline/50 shadow-sm hover:border-brand/30 hover:scale-[1.02]'}`}
          >
            <button className={`mt-0.5 shrink-0 transition-colors ${task.done ? 'text-brand' : 'text-muted group-hover:text-brand/70'}`}>
              {task.done ? <CheckCircle2 size={22} /> : <Circle size={22} />}
            </button>
            <div className="flex-1">
              <p className={`text-[15px] font-bold transition-colors ${task.done ? 'text-muted line-through' : 'text-ink'}`}>
                {task.title}
              </p>
              <div className="flex items-center gap-3 mt-1.5">
                <span className="text-[13px] font-semibold text-brand/80">{task.pet}</span>
                <span className="flex items-center gap-1 text-[12px] font-semibold text-muted">
                  <Clock size={12} /> {task.date}
                </span>
              </div>
            </div>
            <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${task.type === 'urgent' && !task.done ? 'bg-coral-soft text-coral' : 'bg-canvas text-muted'}`}>
              {task.icon}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
