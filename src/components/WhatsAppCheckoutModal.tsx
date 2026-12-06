import React, { useState } from 'react';
import { MessageCircle, X, CheckCircle2, ArrowUpRight } from 'lucide-react';
import type { CourseItem } from '../types';
import { WHATSAPP_NUMBER } from '../lib/supabase';

interface WhatsAppCheckoutModalProps {
  course: CourseItem | null;
  onClose: () => void;
}

export const WhatsAppCheckoutModal: React.FC<WhatsAppCheckoutModalProps> = ({
  course,
  onClose,
}) => {
  const [buyerName, setBuyerName] = useState('');
  const [note, setNote] = useState('');

  if (!course) return null;

  const messageLines = [
    `Hi Ajmal! I want to enroll in the course:`,
    `*${course.title}*`,
    `Price: ₹${course.price}`,
    buyerName.trim() ? `Name: ${buyerName.trim()}` : '',
    note.trim() ? `Note: ${note.trim()}` : '',
    `Please share the payment & onboarding details.`,
  ].filter(Boolean);

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    messageLines.join('\n')
  )}`;

  const handleOpenWhatsApp = () => {
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    onClose();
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
          style={{
            backgroundColor: 'var(--band-tint)',
            borderColor: 'var(--border-ink)',
          }}
        >
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-[#EF1A24] text-white border-2 border-[var(--border-ink)]">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-pixel text-lg font-bold text-[var(--text-primary)]">
                WhatsApp Direct Enrollment
              </h3>
              <p className="text-xs text-[var(--text-secondary)]">
                Chat directly with Ajmal on WhatsApp
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="pixel-btn-secondary p-1.5 cursor-pointer"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div
            className="p-3.5 border-2"
            style={{
              backgroundColor: 'var(--surface-muted)',
              borderColor: 'var(--border-ink)',
            }}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-mono font-bold uppercase text-[#EF1A24]">
                  Selected Course
                </p>
                <p className="text-sm font-bold text-[var(--text-primary)] mt-0.5">
                  {course.title}
                </p>
              </div>
              <div className="text-right shrink-0">
                <span className="font-pixel text-xl font-bold text-[var(--text-primary)]">
                  ₹{course.price}
                </span>
                {course.original_price && (
                  <span className="block text-xs line-through text-[var(--text-tertiary)]">
                    ₹{course.original_price}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-mono font-bold text-[var(--text-secondary)] mb-1">
                Your Name (Optional)
              </label>
              <input
                type="text"
                value={buyerName}
                onChange={(e) => setBuyerName(e.target.value)}
                placeholder="e.g. Rahul / Sneha"
                className="pixel-input w-full px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-mono font-bold text-[var(--text-secondary)] mb-1">
                Any Question? (Optional)
              </label>
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="e.g. Batch timing or syllabus details"
                className="pixel-input w-full px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
            <CheckCircle2 className="w-4 h-4 text-[#EF1A24] shrink-0" />
            <span>Opens WhatsApp (+91 94976 00131) with your course details pre-filled.</span>
          </div>

          <div className="flex gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="pixel-btn-secondary flex-1 py-2.5 text-sm font-bold cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleOpenWhatsApp}
              className="pixel-btn-primary flex-1 py-2.5 text-sm font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>Open WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
