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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-md rounded-2xl bg-[#0E0E12] border border-[#EF1A24]/50 shadow-2xl overflow-hidden">
        <div className="p-5 border-b border-white/10 flex items-center justify-between bg-gradient-to-r from-[#1A080A] to-[#0E0E12]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-[#EF1A24]/20 text-[#EF1A24]">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">WhatsApp Direct Enrollment</h3>
              <p className="text-xs text-[#B4B4C2]">Chat directly with Ajmal on WhatsApp</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#B4B4C2] hover:text-white hover:bg-white/10"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div className="p-3.5 rounded-xl bg-[#060608] border border-white/10">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-mono uppercase text-[#EF1A24]">Selected Course</p>
                <p className="text-sm font-bold text-white mt-0.5">{course.title}</p>
              </div>
              <div className="text-right shrink-0">
                <span className="text-lg font-extrabold text-white">₹{course.price}</span>
                {course.original_price && (
                  <span className="block text-xs line-through text-[#7A7A8C]">
                    ₹{course.original_price}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-[#B4B4C2] mb-1">
                Your Name (Optional)
              </label>
              <input
                type="text"
                value={buyerName}
                onChange={(e) => setBuyerName(e.target.value)}
                placeholder="e.g. Rahul / Sneha"
                className="ajmal-input w-full px-3.5 py-2.5 rounded-xl text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#B4B4C2] mb-1">
                Any Question? (Optional)
              </label>
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="e.g. Batch timing or syllabus details"
                className="ajmal-input w-full px-3.5 py-2.5 rounded-xl text-sm"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-[#B4B4C2]">
            <CheckCircle2 className="w-4 h-4 text-[#EF1A24] shrink-0" />
            <span>Opens WhatsApp (+91 94976 00131) with your course details pre-filled.</span>
          </div>

          <div className="flex gap-2.5 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="ajmal-btn-secondary flex-1 py-2.5 rounded-xl text-sm font-semibold cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleOpenWhatsApp}
              className="ajmal-btn-primary flex-1 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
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
