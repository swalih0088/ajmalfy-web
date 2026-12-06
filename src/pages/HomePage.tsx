import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Eye,
  GraduationCap,
  Instagram,
  MessageCircle,
  Sparkles,
  Zap,
} from 'lucide-react';
import { useData } from '../context/DataContext';
import type { CourseItem } from '../types';
import { WhatsAppCheckoutModal } from '../components/WhatsAppCheckoutModal';

export const HomePage: React.FC = () => {
  const { libraryItems, courses } = useData();
  const [selectedCourse, setSelectedCourse] = useState<CourseItem | null>(null);

  const publishedLibrary = libraryItems.filter((i) => i.published);
  const featuredLibrary = publishedLibrary.slice(0, 4);
  const publishedCourses = courses.filter((c) => c.published);

  return (
    <div className="space-y-20 pb-10">
      {/* Hero Section */}
      <section className="relative pt-12 sm:pt-16 pb-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EF1A24]/15 border border-[#EF1A24]/40 text-xs font-mono uppercase tracking-wider text-[#FF4D55]">
                <Zap className="w-3.5 h-3.5" />
                <span>AI • Tech • Smart Workflows</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.08]">
                Learn Faster. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EF1A24] via-[#FF4D55] to-white">
                  Build Smarter.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#B4B4C2] max-w-xl leading-relaxed">
                Decoding AI tools & future tech in Malayalam. Explore curated AI workflows,
                prompt packs, free tools, and hands-on courses built by{' '}
                <span className="text-white font-semibold">Ajmalfy</span>.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  to="/library"
                  className="ajmal-btn-primary px-6 py-3 rounded-xl text-sm font-bold inline-flex items-center gap-2"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Explore AI Library</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  to="/courses"
                  className="ajmal-btn-secondary px-6 py-3 rounded-xl text-sm font-bold inline-flex items-center gap-2"
                >
                  <GraduationCap className="w-4 h-4 text-[#EF1A24]" />
                  <span>Browse Courses</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-3xl bg-[#0E0E12] border border-[#EF1A24]/35 p-6 sm:p-8 shadow-2xl overflow-hidden">
                <div className="absolute -top-20 -right-20 w-56 h-56 rounded-full bg-[#EF1A24]/20 blur-3xl pointer-events-none" />
                <div className="relative flex flex-col items-center text-center space-y-4">
                  <img
                    src="/ajmalfy-logo.jpg"
                    alt="Ajmalfy Logo"
                    className="w-36 h-36 sm:w-44 sm:h-44 rounded-2xl object-cover border border-[#EF1A24]/50 shadow-xl"
                  />
                  <div>
                    <h2 className="text-xl font-extrabold text-white">Ajmal • @ajmalfy_</h2>
                    <p className="text-xs font-mono text-[#B4B4C2] mt-1">
                      AI Tools • Automation • Malayalam Tech
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-3 w-full pt-2">
                    <div className="p-3 rounded-xl bg-[#060608] border border-white/10">
                      <p className="text-xl font-extrabold text-white">{publishedLibrary.length}+</p>
                      <p className="text-[11px] font-mono uppercase text-[#7A7A8C]">Library Guides</p>
                    </div>
                    <div className="p-3 rounded-xl bg-[#060608] border border-white/10">
                      <p className="text-xl font-extrabold text-[#EF1A24]">
                        {publishedCourses.length}
                      </p>
                      <p className="text-[11px] font-mono uppercase text-[#7A7A8C]">Pro Courses</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Library Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-[#EF1A24]">
              Curated Knowledge Base
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
              AI Tools & Smart Workflows Library
            </h2>
          </div>
          <Link
            to="/library"
            className="text-sm font-semibold text-[#FF4D55] hover:text-white inline-flex items-center gap-1.5 transition-colors"
          >
            <span>View all {publishedLibrary.length} resources</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {featuredLibrary.map((item) => (
            <Link
              key={item.id}
              to={`/library/${item.slug}`}
              className="ajmal-card rounded-2xl p-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-md bg-[#EF1A24]/15 border border-[#EF1A24]/35 text-[11px] font-mono font-semibold text-[#FF4D55]">
                    {item.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-mono text-[#7A7A8C]">
                    <Eye className="w-3.5 h-3.5" />
                    {item.views_count}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white leading-snug">{item.title}</h3>
                <p className="text-sm text-[#B4B4C2] line-clamp-2 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-white/10">
                <div className="flex flex-wrap gap-1.5">
                  {item.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-[#B4B4C2]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                <span className="text-xs font-semibold text-[#EF1A24] inline-flex items-center gap-1">
                  Read <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Courses Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-[#EF1A24]">
              Learn With Ajmal
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
              Courses & Practical Cohorts
            </h2>
          </div>
          <Link
            to="/courses"
            className="text-sm font-semibold text-[#FF4D55] hover:text-white inline-flex items-center gap-1.5 transition-colors"
          >
            <span>All courses</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {publishedCourses.map((course) => (
            <div
              key={course.id}
              className="ajmal-card rounded-2xl p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-md bg-[#EF1A24] text-white text-[11px] font-mono font-bold uppercase">
                    {course.badge || 'COURSE'}
                  </span>
                  <span className="text-xs font-mono text-[#B4B4C2]">{course.duration}</span>
                </div>

                <h3 className="text-xl font-extrabold text-white">{course.title}</h3>
                <p className="text-sm text-[#B4B4C2] leading-relaxed">{course.description}</p>

                {course.modules.length > 0 && (
                  <ul className="space-y-1.5 pt-2">
                    {course.modules.slice(0, 3).map((mod) => (
                      <li
                        key={mod}
                        className="text-xs text-[#D1D1DC] flex items-center gap-2"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-[#EF1A24] shrink-0" />
                        <span>{mod}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                <div>
                  <span className="text-2xl font-extrabold text-white">₹{course.price}</span>
                  {course.original_price && (
                    <span className="ml-2 text-sm line-through text-[#7A7A8C]">
                      ₹{course.original_price}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCourse(course)}
                  className="ajmal-btn-primary px-4 py-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Enroll via WhatsApp</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Banner */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="ajmal-red-banner rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Follow @ajmalfy_ for Daily AI & Tech Reels
            </h2>
            <p className="text-sm text-white/85 max-w-xl">
              Get daily breakdowns of new AI tools, workflows, and future tech in simple Malayalam.
            </p>
          </div>
          <a
            href="https://www.instagram.com/ajmalfy_/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl bg-black text-white font-bold text-sm border border-white/25 hover:bg-neutral-900 inline-flex items-center gap-2 shrink-0 transition-colors"
          >
            <Instagram className="w-4 h-4 text-[#EF1A24]" />
            <span>Follow on Instagram</span>
          </a>
        </div>
      </section>

      <WhatsAppCheckoutModal
        course={selectedCourse}
        onClose={() => setSelectedCourse(null)}
      />
    </div>
  );
};
