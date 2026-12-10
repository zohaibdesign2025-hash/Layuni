import { useState, useEffect, FormEvent } from 'react';
import { User, X, LogOut, ShoppingBag, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AccountProfile {
  name: string;
  email: string;
  city: string;
}

interface AccountModalProps {
  open: boolean;
  cartCount: number;
  onClose: () => void;
  onOpenCart: () => void;
}

const ACCOUNT_STORAGE_KEY = 'layuni_account_v1';

export function AccountModal({
  open,
  cartCount,
  onClose,
  onOpenCart,
}: AccountModalProps) {
  const [profile, setProfile] = useState<AccountProfile | null>(() => {
    try {
      const saved = localStorage.getItem(ACCOUNT_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as AccountProfile) : null;
    } catch {
      return null;
    }
  });

  const [nameInput, setNameInput] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [cityInput, setCityInput] = useState('Manama, Bahrain');

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handleSaveProfile = (e: FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim() || !emailInput.trim()) return;
    const next: AccountProfile = {
      name: nameInput.trim(),
      email: emailInput.trim(),
      city: cityInput.trim() || 'Manama, Bahrain',
    };
    setProfile(next);
    try {
      localStorage.setItem(ACCOUNT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const handleSignOut = () => {
    setProfile(null);
    setNameInput('');
    setEmailInput('');
    try {
      localStorage.removeItem(ACCOUNT_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Layuni customer account"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-[#E9AFBA]/50 overflow-hidden"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-black/8 bg-[#FAF0F2]/70">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#E9AFBA] text-[#1A1A1A] flex items-center justify-center shrink-0">
                  <User className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-[16px] font-semibold text-[#1A1A1A]">
                    {profile ? `Welcome, ${profile.name}` : 'Layuni Account'}
                  </h2>
                  <p className="text-[12px] text-[#666563]">
                    {profile ? profile.email : 'Faster Bahrain & GCC checkout'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close account modal"
                className="w-8 h-8 rounded-full hover:bg-black/5 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4 text-[#1A1A1A]" />
              </button>
            </div>

            <div className="p-6">
              {profile ? (
                <div className="space-y-5">
                  <div className="rounded-xl bg-[#FAF0F2] border border-[#E9AFBA]/50 p-4 space-y-2">
                    <div className="flex items-center gap-2 text-[12px] font-semibold text-[#9F4D60]">
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      <span>Saved Family Profile</span>
                    </div>
                    <p className="text-[14px] font-medium text-[#1A1A1A]">{profile.name}</p>
                    <p className="text-[13px] text-[#52514F]">{profile.email}</p>
                    <p className="text-[13px] text-[#52514F]">{profile.city}</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenCart();
                      }}
                      className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#1A1A1A] text-white text-[11px] font-semibold tracking-[0.14em] uppercase hover:bg-[#E9AFBA] hover:text-[#1A1A1A] transition-colors cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>View Bag ({cartCount})</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="inline-flex items-center justify-center gap-1.5 py-3 px-4 rounded-full border border-black/15 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#52514F] hover:text-[#1A1A1A] hover:border-[#1A1A1A] transition-colors cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSaveProfile} className="space-y-4">
                  <div>
                    <label htmlFor="account-name" className="block text-[11px] font-semibold tracking-[0.14em] uppercase text-[#666563] mb-1.5">
                      Full Name
                    </label>
                    <input
                      id="account-name"
                      type="text"
                      required
                      value={nameInput}
                      onChange={(e) => setNameInput(e.target.value)}
                      placeholder="e.g. Noora Al Khalifa"
                      className="w-full rounded-xl border border-black/15 px-4 py-2.5 text-[14px] text-[#1A1A1A] focus:outline-none focus:border-[#9F4D60]"
                    />
                  </div>
                  <div>
                    <label htmlFor="account-email" className="block text-[11px] font-semibold tracking-[0.14em] uppercase text-[#666563] mb-1.5">
                      Email Address
                    </label>
                    <input
                      id="account-email"
                      type="email"
                      required
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-black/15 px-4 py-2.5 text-[14px] text-[#1A1A1A] focus:outline-none focus:border-[#9F4D60]"
                    />
                  </div>
                  <div>
                    <label htmlFor="account-city" className="block text-[11px] font-semibold tracking-[0.14em] uppercase text-[#666563] mb-1.5">
                      Delivery Area
                    </label>
                    <input
                      id="account-city"
                      type="text"
                      value={cityInput}
                      onChange={(e) => setCityInput(e.target.value)}
                      placeholder="Manama, Bahrain"
                      className="w-full rounded-xl border border-black/15 px-4 py-2.5 text-[14px] text-[#1A1A1A] focus:outline-none focus:border-[#9F4D60]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-full py-3 bg-[#1A1A1A] text-white text-[11px] font-semibold tracking-[0.16em] uppercase hover:bg-[#E9AFBA] hover:text-[#1A1A1A] transition-colors cursor-pointer"
                  >
                    Continue to Account
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
