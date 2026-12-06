import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Cpu,
  Eye,
  GraduationCap,
  Instagram,
  MessageCircle,
  Sparkles,
  Terminal,
  Workflow,
  Zap,
} from 'lucide-react';
import { useData } from '../context/DataContext';
import type { CourseItem } from '../types';
import { WhatsAppCheckoutModal } from '../components/WhatsAppCheckoutModal';

const PILLARS = [
  {
    icon: Cpu,
    title: 'AI Tools',
    desc: 'Curated free & pro AI tools tested for real daily productivity.',
    badge: 'TOOLS',
  },
  {
    icon: Workflow,
    title: 'Smart Workflows',
    desc: 'Step-by-step automation blueprints to save hours every week.',
    badge: 'FLOWS',
  },
  {
    icon: Terminal,
    title: 'Prompt Packs',
    desc: 'Copy-paste Malayalam & English prompts built for creators.',
    badge: 'PROMPTS',
  },
  {
    icon: GraduationCap,
    title: 'Pro Courses',
    desc: 'Practical cohorts with direct WhatsApp onboarding & support.',
    badge: 'ACADEMY',
  },
];

const STEPS = [
  { num: '01', title: 'Explore Library', desc: 'Find AI tools, prompts, and tech guides in Malayalam.' },
  { num: '02', title: 'Choose a Course', desc: 'Pick a practical course tailored to your skill level.' },
  { num: '03', title: 'WhatsApp Connect', desc: 'Click Enroll to message Ajmal directly on WhatsApp.' },
  { num: '04', title: 'Build Smarter', desc: 'Apply smart workflows and level up your daily output.' },
];

export const HomePage: React.FC = () => {
  const { libraryItems, courses, loadingData } = useData();
  const [selectedCourse, setSelectedCourse] = useState<CourseItem | null>(null);

  const publishedLibrary = libraryItems.filter((i) => i.published);
  const featuredLibrary = publishedLibrary.slice(0, 6);
  const publishedCourses = courses.filter((c) => c.published);

  return (
    <div className="space-y-16 pb-10">
      {/* 1. Hero Section */}
      <section className="pt-12 sm:pt-16 pb-4">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#EF1A24] text-white border-2 border-[var(--border-ink)] shadow-[3px_3px_0px_0px_var(--pixel-shadow)] text-xs font-mono font-bold uppercase tracking-wider">
                <Zap className="w-3.5 h-3.5" />
                <span>AI • TECH • SMART WORKFLOWS</span>
              </div>

              <h1 className="font-pixel text-4xl sm:text-5xl lg:text-6xl font-bold text-[var(--text-primary)] leading-[1.05]">
                Learn Faster. <br />
                <span className="text-[#EF1A24]">Build Smarter.</span>
              </h1>

              <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-xl leading-relaxed">
                Decoding AI tools & future tech in Malayalam. Explore curated AI workflows,
                prompt packs, and practical courses by{' '}
                <span className="font-bold text-[var(--text-primary)]">Ajmalfy</span>.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  to="/library"
                  className="pixel-btn-primary px-6 py-3 text-sm font-bold inline-flex items-center gap-2"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Explore Library</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  to="/courses"
                  className="pixel-btn-secondary px-6 py-3 text-sm font-bold inline-flex items-center gap-2"
                >
                  <GraduationCap className="w-4 h-4 text-[#EF1A24]" />
                  <span>View Courses</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="pixel-panel p-6 sm:p-8 flex flex-col items-center text-center space-y-5">
                <div className="relative">
                  <img
                    src="/ajmalfy-logo.jpg"
                    alt="Ajmalfy Logo"
                    className="w-36 h-36 sm:w-44 sm:h-44 object-cover border-2 border-[var(--border-ink)] shadow-[4px_4px_0px_0px_#EF1A24]"
                  />
                  <span className="absolute -bottom-2 -right-2 px-2 py-0.5 bg-[#EF1A24] text-white border-2 border-[var(--border-ink)] font-mono text-[10px] font-bold">
                    @AJMALFY_
                  </span>
                </div>

                <div>
                  <h2 className="font-pixel text-2xl font-bold text-[var(--text-primary)]">
                    Ajmal • Creator Hub
                  </h2>
                  <p className="text-xs font-mono text-[var(--text-tertiary)] mt-1">
                    AI TOOLS • AUTOMATION • MALAYALAM TECH
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 w-full">
                  <div
                    className="p-3 border-2 border-[var(--border-ink)]"
                    style={{ backgroundColor: 'var(--surface-muted)' }}
                  >
                    <p className="font-pixel text-2xl font-bold text-[var(--text-primary)]">
                      {publishedLibrary.length}
                    </p>
                    <p className="text-[11px] font-mono uppercase text-[var(--text-tertiary)]">
                      Library Items
                    </p>
                  </div>
                  <div
                    className="p-3 border-2 border-[var(--border-ink)]"
                    style={{ backgroundColor: 'var(--surface-muted)' }}
                  >
                    <p className="font-pixel text-2xl font-bold text-[#EF1A24]">
                      {publishedCourses.length}
                    </p>
                    <p className="text-[11px] font-mono uppercase text-[var(--text-tertiary)]">
                      Courses
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 4-Card Pixel Pillars Grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="font-pixel text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
            What We <span className="text-[#EF1A24]">Decode</span>
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Everything you need to learn AI faster and build smart workflows.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.title} className="pixel-card p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="p-2.5 bg-[#EF1A24] text-white border-2 border-[var(--border-ink)]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 border border-[var(--border-ink)] text-[var(--text-secondary)]">
                    {pillar.badge}
                  </span>
                </div>
                <h3 className="font-pixel text-xl font-bold text-[var(--text-primary)]">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Live Library Section (Pure Supabase) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-mono font-bold uppercase tracking-wider text-[#EF1A24]">
              Knowledge Vault
            </p>
            <h2 className="font-pixel text-3xl font-bold text-[var(--text-primary)] mt-1">
              Latest in AI Library
            </h2>
          </div>
          <Link
            to="/library"
            className="text-sm font-bold text-[#EF1A24] hover:underline inline-flex items-center gap-1.5"
          >
            <span>Browse all ({publishedLibrary.length})</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loadingData ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[1, 2, 3].map((n) => (
              <div key={n} className="pixel-panel h-44 animate-pulse opacity-60" />
            ))}
          </div>
        ) : featuredLibrary.length === 0 ? (
          <div className="pixel-panel p-10 text-center space-y-2">
            <p className="font-pixel text-xl font-bold text-[var(--text-primary)]">
              Library is Ready
            </p>
            <p className="text-sm text-[var(--text-secondary)]">
              No resources published yet. New AI tools, prompts, and guides added from the Admin
              Panel will appear here live.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredLibrary.map((item) => (
              <Link
                key={item.id}
                to={`/library/${item.slug}`}
                className="pixel-card p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2 py-0.5 bg-[#EF1A24] text-white border border-[var(--border-ink)] text-[10px] font-mono font-bold uppercase">
                      {item.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-mono text-[var(--text-tertiary)]">
                      <Eye className="w-3.5 h-3.5" />
                      {item.views_count}
                    </span>
                  </div>
                  <h3 className="font-pixel text-lg font-bold text-[var(--text-primary)] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-mono px-2 py-0.5 border border-[var(--border-subtle)] text-[var(--text-secondary)]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs font-bold text-[#EF1A24] inline-flex items-center gap-1">
                    Open <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* 4. Simple Steps Tinted Band */}
      <section className="pixel-band py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="inline-block px-2.5 py-1 bg-[#EF1A24] text-white border-2 border-[var(--border-ink)] text-xs font-mono font-bold">
                HOW IT WORKS
              </span>
              <h2 className="font-pixel text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
                Simple <span className="text-[#EF1A24]">Workflow!</span>
              </h2>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                Start with free AI guides in the library, or join a practical Malayalam cohort
                directly via WhatsApp.
              </p>
              <div className="pt-1">
                <Link
                  to="/courses"
                  className="pixel-btn-primary px-5 py-2.5 text-xs font-bold inline-flex items-center gap-2"
                >
                  <span>Explore Courses</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {STEPS.map((s) => (
                <div key={s.num} className="pixel-card p-4 flex items-start gap-3.5">
                  <span className="font-pixel text-xl font-bold px-2.5 py-1 bg-[#EF1A24] text-white border-2 border-[var(--border-ink)] shrink-0">
                    {s.num}
                  </span>
                  <div>
                    <h3 className="font-bold text-sm text-[var(--text-primary)]">{s.title}</h3>
                    <p className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
                      {s.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Live Courses Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-mono font-bold uppercase tracking-wider text-[#EF1A24]">
              Learn With Ajmal
            </p>
            <h2 className="font-pixel text-3xl font-bold text-[var(--text-primary)] mt-1">
              Courses & Cohorts
            </h2>
          </div>
          <Link
            to="/courses"
            className="text-sm font-bold text-[#EF1A24] hover:underline inline-flex items-center gap-1.5"
          >
            <span>All courses</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {publishedCourses.length === 0 ? (
          <div className="pixel-panel p-10 text-center space-y-2">
            <p className="font-pixel text-xl font-bold text-[var(--text-primary)]">
              Courses Coming Soon
            </p>
            <p className="text-sm text-[var(--text-secondary)]">
              No courses published yet. Add courses in the Admin Panel to display them here with
              WhatsApp enrollment.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {publishedCourses.map((course) => (
              <div
                key={course.id}
                className="pixel-card p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 bg-[#EF1A24] text-white border border-[var(--border-ink)] text-[11px] font-mono font-bold uppercase">
                      {course.badge || 'COURSE'}
                    </span>
                    <span className="text-xs font-mono text-[var(--text-tertiary)]">
                      {course.duration}
                    </span>
                  </div>

                  <h3 className="font-pixel text-2xl font-bold text-[var(--text-primary)]">
                    {course.title}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {course.description}
                  </p>

                  {course.modules.length > 0 && (
                    <ul className="space-y-1.5 pt-2">
                      {course.modules.slice(0, 3).map((mod) => (
                        <li
                          key={mod}
                          className="text-xs text-[var(--text-primary)] flex items-center gap-2"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-[#EF1A24] shrink-0" />
                          <span>{mod}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-4">
                  <div>
                    <span className="font-pixel text-2xl font-bold text-[var(--text-primary)]">
                      ₹{course.price}
                    </span>
                    {course.original_price && (
                      <span className="ml-2 text-sm line-through text-[var(--text-tertiary)]">
                        ₹{course.original_price}
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedCourse(course)}
                    className="pixel-btn-primary px-4 py-2.5 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Enroll via WhatsApp</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 6. Bottom Red Pixel Banner */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#EF1A24] text-white border-2 border-[var(--border-ink)] shadow-[6px_6px_0px_0px_var(--pixel-shadow)] p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h2 className="font-pixel text-2xl sm:text-3xl font-bold text-white">
              Follow @ajmalfy_ for Daily AI Reels
            </h2>
            <p className="text-sm text-white/90 max-w-xl">
              Get daily breakdowns of AI tools, smart workflows, and future tech in Malayalam.
            </p>
          </div>
          <a
            href="https://www.instagram.com/ajmalfy_/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-white text-[#0B0B0E] border-2 border-[#0B0B0E] shadow-[4px_4px_0px_0px_#0B0B0E] font-bold text-sm inline-flex items-center gap-2 shrink-0 hover:translate-x-[-1px] hover:translate-y-[-1px] transition-transform"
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
