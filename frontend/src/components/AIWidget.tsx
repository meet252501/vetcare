import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send } from 'lucide-react';
import { Link } from 'react-router-dom';

export function AIWidget() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="fixed bottom-24 md:bottom-6 right-6 z-50">
        <button
          onClick={() => setIsOpen(true)}
          className={`h-14 w-14 rounded-full bg-brand text-white shadow-xl flex items-center justify-center hover:scale-110 active:scale-95 transition-transform ${isOpen ? 'hidden' : 'block'}`}
          style={{ boxShadow: '0 8px 32px rgba(230,123,104,0.4)' }}
        >
          <MessageCircle size={26} />
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-24 md:bottom-6 right-6 z-50 w-full max-w-[360px] bg-white/70 backdrop-blur-[24px] saturate-[1.8] border border-hairline/50 rounded-[32px] shadow-2xl overflow-hidden flex flex-col"
            style={{ height: '480px', boxShadow: '0 24px 64px rgba(0,0,0,0.1)' }}
          >
            <div className="px-5 py-4 bg-brand text-white flex justify-between items-center relative overflow-hidden">
              <div className="absolute -right-10 -top-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
              <div className="font-bold font-display tracking-tight text-lg relative z-10 flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white"></span>
                </span>
                AI Vet Assistant
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-1.5 rounded-full transition-colors relative z-10">
                <X size={18} />
              </button>
            </div>
            
            <div className="flex-1 p-5 overflow-y-auto bg-canvas/30 space-y-4">
              <div className="bg-white p-3.5 rounded-2xl rounded-tl-sm border border-hairline/50 text-[15px] text-ink max-w-[85%] shadow-sm leading-relaxed">
                Hi! I'm your AI Vet Assistant. Do you want to start a formal triage for one of your pets?
              </div>
            </div>
            
            <div className="p-4 bg-white/80 backdrop-blur-md border-t border-hairline/50">
               <Link to="/app/intake" onClick={() => setIsOpen(false)} className="w-full btn btn-primary py-3 text-sm justify-center mb-3 shadow-md" style={{ borderRadius: '100px' }}>
                 Start Triage Consult
               </Link>
               <div className="relative">
                 <input type="text" placeholder="Or type a quick question..." className="w-full bg-canvas/80 border border-line rounded-full pl-5 pr-10 py-3 text-sm focus:outline-none focus:border-brand/50 focus:bg-white transition-all shadow-inner" />
                 <button className="absolute right-3 top-1/2 -translate-y-1/2 text-brand hover:scale-110 transition-transform"><Send size={18} /></button>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
