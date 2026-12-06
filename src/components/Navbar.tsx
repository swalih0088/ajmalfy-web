import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Instagram, Menu, X, UserCheck, LogOut, LogIn, Sun, Moon } from 'lucide-react';
import { useData } from '../context/DataContext';
import { useTheme } from '../context/ThemeContext';

interface NavbarProps {
  onOpenViewerAuth: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenViewerAuth }) => {
  const { libraryItems, user, signOut } = useData();
  const { isDark, toggleTheme } = useTheme();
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
      className="sticky top-0 z-50 w-full border-b-2 backdrop-blur-md transition-colors"
      style={{
        backgroundColor: 'var(--nav-bg)',
        borderColor: 'var(--border-ink)',
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link
          to="/"
          className="group flex items-center gap-2.5 shrink-0 focus-visible:outline-none"
          aria-label="Ajmalfy Home"
        >
          <img
            src="/ajmalfy-logo.jpg"
            alt="Ajmalfy"
            className="h-9 w-9 object-cover border-2 border-[var(--border-ink)] shadow-[2px_2px_0px_0px_#EF1A24] group-hover:translate-x-[-1px] group-hover:translate-y-[-1px] transition-transform"
          />
          <div className="flex flex-col leading-none">
            <span className="font-pixel text-xl font-bold tracking-tight text-[var(--text-primary)]">
              Ajmal<span className="text-[#EF1A24]">fy</span>
            </span>
            <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--text-tertiary)]">
              AI • TECH
            </span>
          </div>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden md:flex items-center gap-7 text-sm font-semibold"
        >
          <Link
            to="/"
            className={`transition-colors py-1.5 ${
              isActive('/')
                ? 'text-[#EF1A24] font-bold'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            Home
          </Link>

          <Link
            to="/library"
            className={`transition-colors py-1.5 inline-flex items-center gap-1.5 ${
              isActive('/library')
                ? 'text-[#EF1A24] font-bold'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <span>Library</span>
            <span className="text-[11px] font-mono tabular-nums px-1.5 py-0.5 bg-[#EF1A24] text-white border border-[var(--border-ink)]">
              {publishedCount}
            </span>
          </Link>

          <Link
            to="/courses"
            className={`transition-colors py-1.5 ${
              isActive('/courses')
                ? 'text-[#EF1A24] font-bold'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            Courses
          </Link>
        </nav>

        <div className="flex items-center gap-2.5">
          {/* Light / Dark Mode Toggle Button */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            title={isDark ? 'Light Mode' : 'Dark Mode'}
            className="pixel-btn-secondary px-2.5 py-1.5 text-xs font-mono font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            {isDark ? (
              <>
                <Sun className="w-4 h-4 text-[#EF1A24]" />
                <span className="hidden sm:inline">LIGHT</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-[#EF1A24]" />
                <span className="hidden sm:inline">DARK</span>
              </>
            )}
          </button>

          <div className="hidden md:flex items-center gap-2.5">
            <a
              href="https://www.instagram.com/ajmalfy_/"
              target="_blank"
              rel="noopener noreferrer"
              className="pixel-btn-secondary px-3 py-1.5 text-xs font-bold inline-flex items-center gap-1.5"
            >
              <Instagram className="w-3.5 h-3.5 text-[#EF1A24]" />
              <span>@ajmalfy_</span>
            </a>

            {user ? (
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[var(--surface-card)] border-2 border-[var(--border-ink)] text-xs font-mono text-[var(--text-primary)]">
                  <UserCheck className="w-3.5 h-3.5 text-[#EF1A24]" />
                  <span className="max-w-[120px] truncate">{user.email}</span>
                </span>
                <button
                  type="button"
                  onClick={() => signOut()}
                  title="Sign out"
                  className="pixel-btn-secondary p-1.5 cursor-pointer"
                >
                  <LogOut className="w-4 h-4 text-[#EF1A24]" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={onOpenViewerAuth}
                className="pixel-btn-primary px-3.5 py-1.5 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Sign In</span>
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="md:hidden pixel-btn-secondary p-1.5"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          className="md:hidden border-t-2 px-4 py-4 space-y-3"
          style={{
            backgroundColor: 'var(--surface-card)',
            borderColor: 'var(--border-ink)',
          }}
        >
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-bold text-[var(--text-primary)]"
          >
            Home
          </Link>
          <Link
            to="/library"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-bold text-[var(--text-primary)]"
          >
            Library ({publishedCount})
          </Link>
          <Link
            to="/courses"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-bold text-[var(--text-primary)]"
          >
            Courses
          </Link>
          <div className="pt-2 flex flex-wrap gap-2">
            <a
              href="https://www.instagram.com/ajmalfy_/"
              target="_blank"
              rel="noopener noreferrer"
              className="pixel-btn-secondary px-3 py-2 text-xs font-bold inline-flex items-center gap-1.5"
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
                className="pixel-btn-secondary px-3 py-2 text-xs font-bold"
              >
                Sign Out
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenViewerAuth();
                }}
                className="pixel-btn-primary px-3.5 py-2 text-xs font-bold"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
