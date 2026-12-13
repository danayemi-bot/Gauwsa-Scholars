import { useContext, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import gauwsaLogo from '../../assets/gauwsaLogo.png';
import ThemeToggle from '../ThemeToggle';

interface NavbarProps {
  onMenuToggle: () => void;
  menuOpen: boolean;
}

export default function Navbar({ onMenuToggle, menuOpen }: NavbarProps) {
  const { user, unlockAdmin, switchToStudent, clearStudent } = useContext(AuthContext)!;
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [passcodeError, setPasscodeError] = useState('');

  const handleRoleClick = () => {
    if (user?.role === 'ADMIN') {
      switchToStudent();
      toast.success('Switched back to STUDENT mode');
      return;
    }
    setPasscode('');
    setPasscodeError('');
    setShowAdminModal(true);
  };

  const handleAdminSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!unlockAdmin(passcode)) {
      setPasscodeError('Incorrect admin code.');
      return;
    }
    setShowAdminModal(false);
    setPasscode('');
    toast.success('ADMIN mode enabled');
  };

  return (
    <>
      <nav className="sticky top-0 z-50 border-b border-blue-100 bg-white shadow-md">
        <div className="flex items-center justify-between px-3 py-2 sm:px-6 sm:py-3">
          <div className="flex items-center gap-2 sm:gap-3">
            <Link to="/dashboard" className="flex items-center gap-2 rounded-lg px-1 py-0.5 transition hover:bg-blue-50">
              <span className="flex h-12 w-12 sm:h-24 sm:w-24 items-center justify-center rounded-full bg-white p-0.5 shadow-sm ring-1 ring-blue-100">
                <img
                  src={gauwsaLogo}
                  alt="GAUWSA logo"
                  className="h-full w-full rounded-full object-contain brightness-110 contrast-110 saturate-110 drop-shadow-[0_2px_3px_rgba(30,64,175,0.25)]"
                />
              </span>
              <span className="hidden text-2xl font-extrabold tracking-wide text-blue-800 sm:inline lg:text-3xl">GAUWSA</span>
            </Link>

            <button
              type="button"
              onClick={onMenuToggle}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="group ml-1 flex items-center gap-2 rounded-xl border border-blue-500/30 bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 px-3.5 py-2 sm:px-4 sm:py-2.5 text-xs sm:text-sm font-extrabold tracking-widest text-white shadow-lg shadow-blue-500/25 transition duration-200 hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0"
            >
              <span className="flex flex-col gap-1" aria-hidden="true">
                <span className={`block h-0.5 rounded bg-white transition-all ${menuOpen ? 'w-5 translate-y-[3px] rotate-45' : 'w-5'}`} />
                <span className={`block h-0.5 rounded bg-white transition-all ${menuOpen ? 'opacity-0' : 'w-3'}`} />
                <span className={`block h-0.5 rounded bg-white transition-all ${menuOpen ? 'w-5 -translate-y-[3px] -rotate-45' : 'w-5'}`} />
              </span>
              MENU
            </button>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle />
            <span className="hidden sm:inline text-base text-blue-700 font-semibold">
              @{user?.username}
            </span>
            <button
              type="button"
              onClick={handleRoleClick}
              title={user?.role === 'ADMIN' ? 'Click to switch back to STUDENT' : 'Click to unlock ADMIN mode'}
              className={`hidden sm:inline-flex rounded-md px-2.5 py-1 text-xs font-bold tracking-wide transition cursor-pointer ${
                user?.role === 'ADMIN'
                  ? 'bg-purple-100 text-purple-700 hover:bg-purple-200'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {user?.role || 'STUDENT'}
            </button>
            <button
              type="button"
              onClick={clearStudent}
              className="text-xs sm:text-sm bg-blue-50 text-blue-700 px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-lg hover:bg-blue-100 transition font-semibold cursor-pointer whitespace-nowrap"
            >
              Change Name
            </button>
          </div>
        </div>

        <div className="flex sm:hidden items-center justify-between gap-2 border-t border-blue-100 bg-blue-50 px-3 py-1.5">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="h-2 w-2 rounded-full bg-emerald-500 shrink-0" aria-hidden="true" />
            <span className="text-sm font-bold text-blue-700 truncate">
              @{user?.username || 'member'}
            </span>
          </div>
          <button
            type="button"
            onClick={handleRoleClick}
            title={user?.role === 'ADMIN' ? 'Click to switch back to STUDENT' : 'Click to unlock ADMIN mode'}
            className={`shrink-0 rounded-md px-2.5 py-0.5 text-xs font-bold tracking-wide transition cursor-pointer ${
              user?.role === 'ADMIN'
                ? 'bg-purple-100 text-purple-700 hover:bg-purple-200'
                : 'bg-white text-slate-700 border border-blue-100 hover:bg-slate-100'
            }`}
          >
            {user?.role || 'STUDENT'}
          </button>
        </div>
      </nav>

      {showAdminModal && (
        <div className="fixed inset-0 z-[60] bg-black/50 flex items-center justify-center p-4">
          <form
            onSubmit={handleAdminSubmit}
            className="bg-white rounded-xl p-6 w-full max-w-sm shadow-xl border border-blue-100"
          >
            <h3 className="text-lg font-bold text-gray-800 mb-1">Switch to Admin Mode</h3>
            <p className="text-xs text-gray-500 mb-4">
              Enter the association admin code to manage photos, notifications, and member roles.
            </p>
            {passcodeError && (
              <div className="bg-red-100 text-red-700 p-2 rounded text-xs mb-3">{passcodeError}</div>
            )}
            <input
              type="password"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="Admin code"
              className="w-full px-3 py-2 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
              autoFocus
              required
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAdminModal(false)}
                className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
              >
                Unlock Admin
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}