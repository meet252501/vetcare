import { useId, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { Button } from './Button';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

export function SignInModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const labelId = useId();
  const { signIn } = useAuth();
  const navigate = useNavigate();

  if (!open) return null;

  const handleLogin = (role: 'user') => {
    signIn(role);
    onClose();
    navigate('/app');
  };

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ animation: 'fadeIn 0.2s ease-out' }}>
      <button 
        type="button" 
        className="absolute inset-0 bg-night/30 backdrop-blur-sm transition-opacity" 
        aria-label="Close dialog" 
        onClick={onClose} 
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelId}
        className="relative z-10 w-full max-w-[400px] overflow-hidden bg-surface shadow-2xl"
        style={{ 
          borderRadius: '32px 8px 32px 32px',
          animation: 'slideUp 0.35s cubic-bezier(0.16, 1, 0.3, 1)'
        }}
      >
        <div className="flex items-start justify-between px-8 pb-4 pt-8">
          <div>
            <h2 id={labelId} className="font-display text-3xl font-extrabold tracking-tight text-ink">
              Welcome back
            </h2>
            <p className="mt-2 text-sm font-medium text-body">
              Sign in to manage your pet's health.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid h-10 w-10 place-items-center rounded-full text-muted hover:bg-canvas hover:text-ink transition-colors"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>
        <div className="px-8 pb-8">
          <div className="mt-4 flex flex-col gap-3">
            <Button onClick={() => handleLogin('user')} className="w-full py-4 text-base font-bold">
              Enter Pet Parent Portal
            </Button>
            <p className="text-center text-xs text-muted mt-4">
              * The Veterinarian and Clinic Admin portals are temporarily disabled while we upgrade the user experience.
            </p>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px) scale(0.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </div>,
    document.body,
  );
}
