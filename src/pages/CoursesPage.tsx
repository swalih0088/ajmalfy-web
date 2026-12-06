import React, { useState } from 'react';
import { CheckCircle2, Clock, GraduationCap, MessageCircle, ShieldCheck } from 'lucide-react';
import { useData } from '../context/DataContext';
import type { CourseItem } from '../types';
import { WhatsAppCheckoutModal } from '../components/WhatsAppCheckoutModal';

export const CoursesPage: React.FC = () => {
  const { courses } = useData();
  const [selectedCourse, setSelectedCourse] = useState<CourseItem | null>(null);

  const publishedCourses = courses.filter((c) => c.published);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EF1A24]/15 border border-[#EF1A24]/35 text-xs font-mono text-[#FF4D55]">
          <GraduationCap className="w-3.5 h-3.5" />
          <span>Ajmalfy Academy</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
          Practical AI & Smart Workflow Courses
        </h1>
        <p className="text-sm sm:text-base text-[#B4B4C2] max-w-2xl">
          Learn step-by-step in Malayalam. Click Enroll on any course to connect directly on
          WhatsApp for instant onboarding.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {publishedCourses.map((course) => (
          <div
            key={course.id}
            className="ajmal-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-md bg-[#EF1A24] text-white text-[11px] font-mono font-bold uppercase">
                  {course.badge || 'COURSE'}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#B4B4C2]">
                  <Clock className="w-3.5 h-3.5 text-[#EF1A24]" />
                  {course.duration || 'Self-Paced'}
                </span>
              </div>

              <div>
                <h2 className="text-2xl font-extrabold text-white">{course.title}</h2>
                <p className="text-sm text-[#B4B4C2] mt-2 leading-relaxed">{course.description}</p>
              </div>

              {course.modules.length > 0 && (
                <div className="p-4 rounded-xl bg-[#060608] border border-white/10 space-y-2">
                  <p className="text-xs font-mono uppercase tracking-wider text-[#7A7A8C]">
                    What you will learn
                  </p>
                  <ul className="space-y-2">
                    {course.modules.map((mod) => (
                      <li key={mod} className="text-xs sm:text-sm text-[#E2E2EC] flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#EF1A24] shrink-0 mt-0.5" />
                        <span>{mod}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold text-white">₹{course.price}</span>
                  {course.original_price && (
                    <span className="text-sm line-through text-[#7A7A8C]">
                      ₹{course.original_price}
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-[#7A7A8C] inline-flex items-center gap-1 mt-0.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#EF1A24]" />
                  <span>Direct WhatsApp Enrollment</span>
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCourse(course)}
                className="ajmal-btn-primary px-5 py-3 rounded-xl text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Buy on WhatsApp</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      <WhatsAppCheckoutModal
        course={selectedCourse}
        onClose={() => setSelectedCourse(null)}
      />
    </div>
  );
};
