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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-md rounded-2xl bg-[#0E0E12] border border-[#EF1A24]/40 shadow-2xl overflow-hidden">
        <div className="p-5 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img
              src="/ajmalfy-logo.jpg"
              alt="Ajmalfy"
              className="w-8 h-8 rounded-lg object-cover border border-[#EF1A24]/50"
            />
            <div>
              <h3 className="text-base font-bold text-white">
                {mode === 'signup' ? 'Create Viewer Account' : 'Sign In to Ajmalfy'}
              </h3>
              <p className="text-xs text-[#B4B4C2]">Access AI tools, workflows & updates</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#B4B4C2] hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#060608] border border-white/10">
            <button
              type="button"
              onClick={() => {
                setMode('signup');
                setError(null);
              }}
              className={`py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                mode === 'signup' ? 'bg-[#EF1A24] text-white' : 'text-[#B4B4C2] hover:text-white'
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
              className={`py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                mode === 'signin' ? 'bg-[#EF1A24] text-white' : 'text-[#B4B4C2] hover:text-white'
              }`}
            >
              Sign In
            </button>
          </div>

          {mode === 'signup' && (
            <div>
              <label className="block text-xs font-medium text-[#B4B4C2] mb-1">Full Name</label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your name"
                className="ajmal-input w-full px-3.5 py-2.5 rounded-xl text-sm"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-[#B4B4C2] mb-1">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="ajmal-input w-full px-3.5 py-2.5 rounded-xl text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#B4B4C2] mb-1">Password</label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Min 6 characters"
              className="ajmal-input w-full px-3.5 py-2.5 rounded-xl text-sm"
            />
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-red-950/60 border border-red-500/40 text-xs text-red-200">
              {error}
            </div>
          )}

          {successMsg && (
            <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-xs text-emerald-200">
              {successMsg}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="ajmal-btn-primary w-full py-2.5 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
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
