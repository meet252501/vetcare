import { X, Download } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePWA } from '../hooks/usePWA';
import { PawIcon } from './PawIcon';

export function PWAInstallPrompt() {
  const { isInstallable, install } = usePWA();
  const [dismissed, setDismissed] = useState(false);

  return (
    <AnimatePresence>
      {isInstallable && !dismissed && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", damping: 20, stiffness: 200 }}
          className="fixed bottom-20 left-4 right-4 z-[60] flex items-center justify-between rounded-3xl glass-panel-dark text-white p-4 shadow-2xl sm:bottom-6 sm:left-auto sm:right-6 sm:w-96 border border-white/10"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-brand text-white shadow-inner relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              <PawIcon size={22} className="text-white relative z-10" />
            </div>
            <div>
              <p className="font-display font-extrabold tracking-tight text-base leading-tight">Install VetCare</p>
              <p className="text-[13px] text-white/60 font-medium">Add to home screen</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={install}
              className="cat-ear-btn bg-brand hover:bg-brand-hover hover:scale-105 active:scale-95 transition-all px-4 py-2 text-sm font-bold tracking-wide text-white shadow-lg"
            >
              Get App
            </button>
            <button
              onClick={() => setDismissed(true)}
              className="rounded-full p-2 text-white/60 hover:bg-white/10 hover:text-white transition-colors"
            >
              <X size={16} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
