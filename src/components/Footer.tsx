import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, MessageCircle, Zap } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../lib/supabase';

export const Footer: React.FC = () => {
  return (
    <footer
      className="border-t-2 mt-16 transition-colors"
      style={{
        backgroundColor: 'var(--footer-bg)',
        borderColor: 'var(--border-ink)',
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          <div className="space-y-3">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <img
                src="/ajmalfy-logo.jpg"
                alt="Ajmalfy"
                className="h-9 w-9 object-cover border-2 border-[var(--border-ink)] shadow-[2px_2px_0px_0px_#EF1A24]"
              />
              <span className="font-pixel text-xl font-bold text-[var(--text-primary)]">
                Ajmal<span className="text-[#EF1A24]">fy</span>
              </span>
            </Link>
            <p className="text-sm text-[var(--text-secondary)] max-w-xs leading-relaxed">
              Decoding AI tools & future tech in Malayalam. Learn faster. Build smarter.
            </p>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm font-semibold text-[var(--text-secondary)]">
              <li>
                <Link to="/" className="hover:text-[#EF1A24] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/library" className="hover:text-[#EF1A24] transition-colors">
                  AI Library
                </Link>
              </li>
              <li>
                <Link to="/courses" className="hover:text-[#EF1A24] transition-colors">
                  Courses
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
              Connect
            </h3>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://www.instagram.com/ajmalfy_/"
                target="_blank"
                rel="noopener noreferrer"
                className="pixel-btn-secondary px-3.5 py-2 text-xs font-bold inline-flex items-center gap-1.5"
              >
                <Instagram className="w-4 h-4 text-[#EF1A24]" />
                <span>Instagram</span>
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  'Hi Ajmal! I visited Ajmalfy website and want to connect.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="pixel-btn-primary px-3.5 py-2 text-xs font-bold inline-flex items-center gap-1.5"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        <div
          className="mt-10 pt-6 border-t-2 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[var(--text-tertiary)]"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <p>© {new Date().getFullYear()} AJMALFY. ALL RIGHTS RESERVED.</p>
          <p className="inline-flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-[#EF1A24]" />
            <span>AI • TECH • SMART WORKFLOWS</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
