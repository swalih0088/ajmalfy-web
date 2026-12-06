import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Instagram, Menu, X, UserCheck, LogOut, LogIn } from 'lucide-react';
import { useData } from '../context/DataContext';

interface NavbarProps {
  onOpenViewerAuth: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenViewerAuth }) => {
  const { libraryItems, user, signOut } = useData();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const publishedCount = libraryItems.filter((i) => i.published).length;

  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header
      className="sticky top-0 z-50 w-full border-b hairline-border backdrop-blur-md"
      style={{
        backgroundColor: 'var(--nav-bg)',
        boxShadow: '0 10px 30px -12px rgba(239, 26, 36, 0.16)',
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        <Link
          to="/"
          className="group flex items-center gap-2.5 shrink-0 focus-visible:outline-none"
          aria-label="Ajmalfy Home"
        >
          <img
            src="/ajmalfy-logo.jpg"
            alt="Ajmalfy"
            className="h-9 w-9 rounded-lg object-cover border border-[#EF1A24]/50 shadow-sm group-hover:scale-105 transition-transform"
          />
          <div className="flex flex-col leading-none">
            <span className="text-lg font-extrabold tracking-tight text-white">
              Ajmal<span className="text-[#EF1A24]">fy</span>
            </span>
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#7A7A8C]">
              AI • Tech
            </span>
          </div>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          <Link
            to="/"
            className={`transition-colors py-1.5 ${
              isActive('/') ? 'text-white font-semibold' : 'text-[#B4B4C2] hover:text-white'
            }`}
          >
            Home
          </Link>

          <Link
            to="/library"
            className={`transition-colors py-1.5 inline-flex items-center gap-1.5 ${
              isActive('/library')
                ? 'text-white font-semibold'
                : 'text-[#B4B4C2] hover:text-white'
            }`}
          >
            <span>Library</span>
            <span className="text-[11px] font-mono tabular-nums px-1.5 py-0.5 rounded bg-[#EF1A24]/15 text-[#FF4D55] border border-[#EF1A24]/30">
              {publishedCount}
            </span>
          </Link>

          <Link
            to="/courses"
            className={`transition-colors py-1.5 ${
              isActive('/courses')
                ? 'text-white font-semibold'
                : 'text-[#B4B4C2] hover:text-white'
            }`}
          >
            Courses
          </Link>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="https://www.instagram.com/ajmalfy_/"
            target="_blank"
            rel="noopener noreferrer"
            className="ajmal-btn-secondary px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5"
          >
            <Instagram className="w-3.5 h-3.5 text-[#EF1A24]" />
            <span>@ajmalfy_</span>
          </a>

          {user ? (
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141419] border border-white/15 text-xs text-[#F8F8FA]">
                <UserCheck className="w-3.5 h-3.5 text-[#EF1A24]" />
                <span className="max-w-[130px] truncate">{user.email}</span>
              </span>
              <button
                type="button"
                onClick={() => signOut()}
                title="Sign out"
                className="p-2 rounded-lg border border-white/10 hover:border-[#EF1A24] text-[#B4B4C2] hover:text-white transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onOpenViewerAuth}
              className="ajmal-btn-primary px-3.5 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Join / Sign In</span>
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          className="md:hidden p-2 rounded-lg border border-white/15 text-white"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t hairline-border bg-[#09090D] px-4 py-4 space-y-3">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-medium text-white"
          >
            Home
          </Link>
          <Link
            to="/library"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-medium text-white"
          >
            Library ({publishedCount})
          </Link>
          <Link
            to="/courses"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-medium text-white"
          >
            Courses
          </Link>
          <div className="pt-2 flex flex-wrap gap-2">
            <a
              href="https://www.instagram.com/ajmalfy_/"
              target="_blank"
              rel="noopener noreferrer"
              className="ajmal-btn-secondary px-3 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5"
            >
              <Instagram className="w-3.5 h-3.5 text-[#EF1A24]" />
              <span>@ajmalfy_</span>
            </a>
            {user ? (
              <button
                type="button"
                onClick={() => {
                  signOut();
                  setMobileMenuOpen(false);
                }}
                className="ajmal-btn-secondary px-3 py-2 rounded-lg text-xs font-semibold"
              >
                Sign Out ({user.email})
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenViewerAuth();
                }}
                className="ajmal-btn-primary px-3.5 py-2 rounded-lg text-xs font-semibold"
              >
                Join / Sign In
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
