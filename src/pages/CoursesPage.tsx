import React, { useState } from 'react';
import { CheckCircle2, Clock, GraduationCap, MessageCircle, ShieldCheck } from 'lucide-react';
import { useData } from '../context/DataContext';
import type { CourseItem } from '../types';
import { WhatsAppCheckoutModal } from '../components/WhatsAppCheckoutModal';

export const CoursesPage: React.FC = () => {
  const { courses, loadingData } = useData();
  const [selectedCourse, setSelectedCourse] = useState<CourseItem | null>(null);

  const publishedCourses = courses.filter((c) => c.published);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#EF1A24] text-white border-2 border-[var(--border-ink)] shadow-[3px_3px_0px_0px_var(--pixel-shadow)] text-xs font-mono font-bold">
          <GraduationCap className="w-3.5 h-3.5" />
          <span>AJMALFY ACADEMY</span>
        </div>
        <h1 className="font-pixel text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
          Practical AI & Smart Workflow Courses
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl">
          Learn step-by-step in Malayalam. Click Enroll on any course to connect directly on
          WhatsApp for instant onboarding.
        </p>
      </div>

      {loadingData ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2].map((n) => (
            <div key={n} className="pixel-panel h-60 animate-pulse opacity-60" />
          ))}
        </div>
      ) : publishedCourses.length === 0 ? (
        <div className="pixel-panel p-12 text-center space-y-2">
          <p className="font-pixel text-xl font-bold text-[var(--text-primary)]">
            No courses published yet
          </p>
          <p className="text-sm text-[var(--text-secondary)]">
            Add courses from the Admin Panel to display them here with direct WhatsApp checkout.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {publishedCourses.map((course) => (
            <div
              key={course.id}
              className="pixel-card p-6 sm:p-7 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 bg-[#EF1A24] text-white border border-[var(--border-ink)] text-[11px] font-mono font-bold uppercase">
                    {course.badge || 'COURSE'}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--text-tertiary)]">
                    <Clock className="w-3.5 h-3.5 text-[#EF1A24]" />
                    {course.duration || 'Self-Paced'}
                  </span>
                </div>

                <div>
                  <h2 className="font-pixel text-2xl font-bold text-[var(--text-primary)]">
                    {course.title}
                  </h2>
                  <p className="text-sm text-[var(--text-secondary)] mt-2 leading-relaxed">
                    {course.description}
                  </p>
                </div>

                {course.modules.length > 0 && (
                  <div
                    className="p-4 border-2 border-[var(--border-ink)] space-y-2"
                    style={{ backgroundColor: 'var(--surface-muted)' }}
                  >
                    <p className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                      What you will learn
                    </p>
                    <ul className="space-y-2">
                      {course.modules.map((mod) => (
                        <li
                          key={mod}
                          className="text-xs sm:text-sm text-[var(--text-primary)] flex items-start gap-2"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#EF1A24] shrink-0 mt-0.5" />
                          <span>{mod}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-pixel text-3xl font-bold text-[var(--text-primary)]">
                      ₹{course.price}
                    </span>
                    {course.original_price && (
                      <span className="text-sm line-through text-[var(--text-tertiary)]">
                        ₹{course.original_price}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-[var(--text-tertiary)] inline-flex items-center gap-1 mt-0.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#EF1A24]" />
                    <span>Direct WhatsApp Enrollment</span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCourse(course)}
                  className="pixel-btn-primary px-5 py-3 text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Buy on WhatsApp</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <WhatsAppCheckoutModal
        course={selectedCourse}
        onClose={() => setSelectedCourse(null)}
      />
    </div>
  );
};
