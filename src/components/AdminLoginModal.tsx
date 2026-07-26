import React, { useState } from 'react';
import { Shield, Lock, Mail, CheckCircle2, AlertCircle, X, Key } from 'lucide-react';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  isAdmin: boolean;
  onLoginSuccess: (token: string) => void;
  onLogout: () => void;
  onOpenAdminPanel?: () => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  isOpen,
  onClose,
  isAdmin,
  onLoginSuccess,
  onLogout,
  onOpenAdminPanel,
}) => {
  const [email, setEmail] = useState('admin@econex.dz');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok && data.success && data.token) {
        setIsLoading(false);
        onLoginSuccess(data.token);
        onClose();
      } else {
        setIsLoading(false);
        setError(data.error || 'Invalid credentials. Please try again.');
      }
    } catch (err) {
      setIsLoading(false);
      setError('Connection error. Could not connect to authentication server.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white text-slate-900 rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative text-left">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Icon & Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-[#133A66] flex items-center justify-center text-white shadow-md">
            <Shield className="w-6 h-6 text-[#FF4A11]" />
          </div>
          <div>
            <h3 className="text-xl font-extrabold text-[#133A66]">
              {isAdmin ? 'Admin Authenticated' : 'Admin Portal Login'}
            </h3>
            <p className="text-xs text-gray-500">
              {isAdmin
                ? 'Econex Club Management Panel Active'
                : 'Access restricted to authorized club officers'}
            </p>
          </div>
        </div>

        {isAdmin ? (
          <div className="space-y-6">
            <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 flex items-start gap-3 text-emerald-800 text-xs font-semibold">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-sm text-emerald-900">You are logged in as Admin</p>
                <p className="text-emerald-700 mt-1">
                  You can now create, edit, delete news articles and review student join submissions.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <button
                onClick={() => {
                  onClose();
                  if (onOpenAdminPanel) onOpenAdminPanel();
                }}
                className="w-full bg-[#133A66] hover:bg-[#0e2a4a] text-white py-3 rounded-xl font-bold text-sm shadow-md transition-all cursor-pointer"
              >
                Go to Control Panel
              </button>
              <button
                onClick={onLogout}
                className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-2.5 rounded-xl font-semibold text-xs transition-all cursor-pointer"
              >
                Sign Out Admin Session
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Demo Hint Banner */}
            <div className="p-3 bg-[#133A66]/5 rounded-2xl border border-[#133A66]/10 flex items-start gap-2.5 text-xs text-[#133A66]">
              <Key className="w-4 h-4 text-[#FF4A11] shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">Demo Admin Credentials:</span>
                <p className="font-mono text-[11px] text-gray-600 mt-0.5">
                  Email: <strong className="text-[#133A66]">admin@econex.dz</strong> | Pass: <strong className="text-[#133A66]">econex2026</strong>
                </p>
              </div>
            </div>

            {error && (
              <div className="p-3 bg-red-50 text-red-700 text-xs font-semibold rounded-xl border border-red-200 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                <span>{error}</span>
              </div>
            )}

            {/* Email Field */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-700">Admin Email</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError('');
                  }}
                  placeholder="admin@econex.dz"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 text-xs placeholder:text-slate-400 focus:outline-none focus:border-[#133A66] focus:ring-1 focus:ring-[#133A66]"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError('');
                  }}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 text-xs placeholder:text-slate-400 focus:outline-none focus:border-[#133A66] focus:ring-1 focus:ring-[#133A66]"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full mt-2 bg-[#FF4A11] hover:bg-[#e03e09] disabled:opacity-50 text-white py-3 rounded-xl font-bold text-sm shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <span>Authenticating...</span>
              ) : (
                <>
                  <Shield className="w-4 h-4" />
                  <span>Log In to Admin Panel</span>
                </>
              )}
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
