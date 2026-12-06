import React, { useState } from 'react';
import { X, UserPlus, LogIn, Loader2 } from 'lucide-react';
import { useData } from '../context/DataContext';

interface ViewerAuthModalProps {
  open: boolean;
  onClose: () => void;
}

export const ViewerAuthModal: React.FC<ViewerAuthModalProps> = ({ open, onClose }) => {
  const { signInWithPassword, signUpViewer } = useData();
  const [mode, setMode] = useState<'signin' | 'signup'>('signup');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    setLoading(true);

    if (mode === 'signin') {
      const res = await signInWithPassword(email, password);
      setLoading(false);
      if (res.error) {
        setError(res.error);
      } else {
        onClose();
      }
    } else {
      const res = await signUpViewer(email, password, fullName);
      setLoading(false);
      if (res.error) {
        setError(res.error);
      } else if (res.needsEmailConfirm) {
        setSuccessMsg('Account created! Check your email inbox to confirm your account.');
      } else {
        onClose();
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
    >
      <div className="pixel-panel w-full max-w-md overflow-hidden">
        <div
          className="p-5 border-b-2 flex items-center justify-between"
          style={{ borderColor: 'var(--border-ink)' }}
        >
          <div className="flex items-center gap-2.5">
            <img
              src="/ajmalfy-logo.jpg"
              alt="Ajmalfy"
              className="w-8 h-8 object-cover border-2 border-[var(--border-ink)]"
            />
            <div>
              <h3 className="font-pixel text-lg font-bold text-[var(--text-primary)]">
                {mode === 'signup' ? 'Create Viewer Account' : 'Sign In to Ajmalfy'}
              </h3>
              <p className="text-xs text-[var(--text-secondary)]">
                Access AI tools, workflows & updates
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="pixel-btn-secondary p-1.5 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setMode('signup');
                setError(null);
              }}
              className={`py-2 text-xs font-bold border-2 border-[var(--border-ink)] cursor-pointer ${
                mode === 'signup'
                  ? 'bg-[#EF1A24] text-white'
                  : 'bg-[var(--surface-muted)] text-[var(--text-secondary)]'
              }`}
            >
              New Account
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('signin');
                setError(null);
              }}
              className={`py-2 text-xs font-bold border-2 border-[var(--border-ink)] cursor-pointer ${
                mode === 'signin'
                  ? 'bg-[#EF1A24] text-white'
                  : 'bg-[var(--surface-muted)] text-[var(--text-secondary)]'
              }`}
            >
              Sign In
            </button>
          </div>

          {mode === 'signup' && (
            <div>
              <label className="block text-xs font-mono font-bold text-[var(--text-secondary)] mb-1">
                Full Name
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your name"
                className="pixel-input w-full px-3.5 py-2.5 text-sm"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-mono font-bold text-[var(--text-secondary)] mb-1">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="pixel-input w-full px-3.5 py-2.5 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-mono font-bold text-[var(--text-secondary)] mb-1">
              Password
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Min 6 characters"
              className="pixel-input w-full px-3.5 py-2.5 text-sm"
            />
          </div>

          {error && (
            <div className="p-3 border-2 border-[#EF1A24] bg-[#EF1A24]/10 text-xs font-semibold text-[#EF1A24]">
              {error}
            </div>
          )}

          {successMsg && (
            <div className="p-3 border-2 border-emerald-600 bg-emerald-500/10 text-xs font-semibold text-emerald-600 dark:text-emerald-300">
              {successMsg}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="pixel-btn-primary w-full py-2.5 text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : mode === 'signup' ? (
              <UserPlus className="w-4 h-4" />
            ) : (
              <LogIn className="w-4 h-4" />
            )}
            <span>{mode === 'signup' ? 'Create Free Account' : 'Sign In'}</span>
          </button>
        </form>
      </div>
    </div>
  );
};
