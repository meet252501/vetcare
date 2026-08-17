import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import React, { useEffect } from "react";

interface BottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  title?: React.ReactNode;
  children: React.ReactNode;
}

export function BottomSheet({ isOpen, onClose, title, children }: BottomSheetProps) {
  // Prevent scrolling on body when sheet is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100]"
            onClick={onClose}
          />
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            drag="y"
            dragConstraints={{ top: 0 }}
            dragElastic={0.1}
            onDragEnd={(_, info) => {
              if (info.offset.y > 100 || info.velocity.y > 500) {
                onClose();
              }
            }}
            className="fixed bottom-0 left-0 right-0 md:left-1/2 md:-translate-x-1/2 md:max-w-lg md:w-full z-[101] bg-white/80 backdrop-blur-[40px] saturate-[2.0] rounded-t-[32px] overflow-hidden flex flex-col max-h-[90vh] border-t border-hairline/50"
            style={{ 
              boxShadow: "0 -8px 40px rgba(0,0,0,0.1)",
              paddingBottom: "env(safe-area-inset-bottom)"
            }}
          >
            {/* Drag Handle */}
            <div className="w-full flex justify-center pt-4 pb-2 cursor-grab active:cursor-grabbing">
              <div className="w-12 h-1.5 bg-line rounded-full" />
            </div>

            <div className="px-6 flex items-center justify-between pb-4">
              <div className="font-display text-xl font-bold text-ink">
                {title}
              </div>
              <button 
                onClick={onClose}
                className="p-2 -mr-2 bg-canvas rounded-full text-muted hover:text-ink hover:bg-line transition-colors active:scale-95"
              >
                <X size={20} />
              </button>
            </div>

            <div className="overflow-y-auto px-6 pb-6 hide-scrollbar flex-1">
              {children}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
