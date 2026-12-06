import React, { useMemo, useState } from 'react';
import {
  Activity,
  BookOpen,
  Edit3,
  Eye,
  GraduationCap,
  Lock,
  LogOut,
  Plus,
  RefreshCw,
  ShieldAlert,
  Trash2,
  Users,
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { ADMIN_EMAIL } from '../lib/supabase';
import type { CourseItem, LibraryItem } from '../types';

type AdminTab = 'library' | 'courses' | 'viewers';

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export const AdminPage: React.FC = () => {
  const {
    user,
    isAdmin,
    authLoading,
    libraryItems,
    courses,
    viewerAccounts,
    pageViews,
    usingSeedFallback,
    schemaError,
    signInWithPassword,
    signOut,
    refreshAdminData,
    saveLibraryItem,
    deleteLibraryItem,
    saveCourse,
    deleteCourse,
  } = useData();

  const [email, setEmail] = useState(ADMIN_EMAIL);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('library');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  // Library form state
  const [editingLibId, setEditingLibId] = useState<string | null>(null);
  const [libTitle, setLibTitle] = useState('');
  const [libSlug, setLibSlug] = useState('');
  const [libCategory, setLibCategory] = useState('AI Tools');
  const [libDesc, setLibDesc] = useState('');
  const [libContent, setLibContent] = useState('');
  const [libTags, setLibTags] = useState('');
  const [libResourceUrl, setLibResourceUrl] = useState('');
  const [libPublished, setLibPublished] = useState(true);
  const [libFeatured, setLibFeatured] = useState(false);

  // Course form state
  const [editingCourseId, setEditingCourseId] = useState<string | null>(null);
  const [courseTitle, setCourseTitle] = useState('');
  const [courseSlug, setCourseSlug] = useState('');
  const [courseDesc, setCourseDesc] = useState('');
  const [coursePrice, setCoursePrice] = useState('999');
  const [courseOrigPrice, setCourseOrigPrice] = useState('2499');
  const [courseBadge, setCourseBadge] = useState('NEW');
  const [courseDuration, setCourseDuration] = useState('4 Weeks');
  const [courseModules, setCourseModules] = useState('');
  const [coursePublished, setCoursePublished] = useState(true);

  const uniqueVisitorsCount = useMemo(() => {
    const set = new Set(pageViews.map((v) => v.visitor_id));
    return set.size;
  }, [pageViews]);

  const totalLibraryViews = useMemo(
    () => libraryItems.reduce((acc, item) => acc + (item.views_count || 0), 0),
    [libraryItems]
  );

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setLoggingIn(true);
    const res = await signInWithPassword(email, password);
    setLoggingIn(false);
    if (res.error) setLoginError(res.error);
  };

  const resetLibForm = () => {
    setEditingLibId(null);
    setLibTitle('');
    setLibSlug('');
    setLibCategory('AI Tools');
    setLibDesc('');
    setLibContent('');
    setLibTags('');
    setLibResourceUrl('');
    setLibPublished(true);
    setLibFeatured(false);
  };

  const startEditLib = (item: LibraryItem) => {
    setEditingLibId(item.id);
    setLibTitle(item.title);
    setLibSlug(item.slug);
    setLibCategory(item.category);
    setLibDesc(item.description);
    setLibContent(item.content);
    setLibTags(item.tags.join(', '));
    setLibResourceUrl(item.resource_url || '');
    setLibPublished(item.published);
    setLibFeatured(item.featured);
  };

  const handleSaveLib = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);
    const res = await saveLibraryItem({
      id: editingLibId || undefined,
      title: libTitle,
      slug: libSlug || slugify(libTitle),
      category: libCategory,
      description: libDesc,
      content: libContent,
      tags: libTags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      resource_url: libResourceUrl.trim() || null,
      published: libPublished,
      featured: libFeatured,
    });
    if (res.error) {
      setStatusMsg(`Error: ${res.error}`);
    } else {
      setStatusMsg('Library item saved to Supabase!');
      resetLibForm();
    }
  };

  const resetCourseForm = () => {
    setEditingCourseId(null);
    setCourseTitle('');
    setCourseSlug('');
    setCourseDesc('');
    setCoursePrice('999');
    setCourseOrigPrice('2499');
    setCourseBadge('NEW');
    setCourseDuration('4 Weeks');
    setCourseModules('');
    setCoursePublished(true);
  };

  const startEditCourse = (c: CourseItem) => {
    setEditingCourseId(c.id);
    setCourseTitle(c.title);
    setCourseSlug(c.slug);
    setCourseDesc(c.description);
    setCoursePrice(String(c.price));
    setCourseOrigPrice(c.original_price ? String(c.original_price) : '');
    setCourseBadge(c.badge || 'NEW');
    setCourseDuration(c.duration || '4 Weeks');
    setCourseModules(c.modules.join('\n'));
    setCoursePublished(c.published);
  };

  const handleSaveCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);
    const res = await saveCourse({
      id: editingCourseId || undefined,
      title: courseTitle,
      slug: courseSlug || slugify(courseTitle),
      description: courseDesc,
      price: Number(coursePrice) || 0,
      original_price: courseOrigPrice ? Number(courseOrigPrice) : null,
      badge: courseBadge,
      duration: courseDuration,
      modules: courseModules
        .split('\n')
        .map((m) => m.trim())
        .filter(Boolean),
      published: coursePublished,
    });
    if (res.error) {
      setStatusMsg(`Error: ${res.error}`);
    } else {
      setStatusMsg('Course saved to Supabase!');
      resetCourseForm();
    }
  };

  if (authLoading) {
    return (
      <div className="max-w-md mx-auto py-24 text-center text-sm text-[#B4B4C2]">
        Verifying vault session...
      </div>
    );
  }

  if (!user || !isAdmin) {
    return (
      <div className="max-w-md mx-auto px-4 py-20">
        <div className="rounded-2xl bg-[#0E0E12] border border-[#EF1A24]/40 p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#EF1A24]/15 text-[#EF1A24] border border-[#EF1A24]/40">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-white">Ajmalfy Control Vault</h1>
              <p className="text-xs text-[#B4B4C2]">Restricted Admin Access</p>
            </div>
          </div>

          {user && !isAdmin && (
            <div className="p-3.5 rounded-xl bg-red-950/60 border border-red-500/40 text-xs text-red-200 space-y-2">
              <p>
                Signed in as <strong>{user.email}</strong>. Admin access is restricted to{' '}
                <strong>{ADMIN_EMAIL}</strong>.
              </p>
              <button
                type="button"
                onClick={() => signOut()}
                className="underline font-semibold text-white"
              >
                Sign out and switch account
              </button>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#B4B4C2] mb-1">Admin Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="ajmal-input w-full px-3.5 py-2.5 rounded-xl text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#B4B4C2] mb-1">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your Supabase Auth password"
                className="ajmal-input w-full px-3.5 py-2.5 rounded-xl text-sm"
              />
            </div>

            {loginError && (
              <div className="p-3 rounded-xl bg-red-950/60 border border-red-500/40 text-xs text-red-200">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="ajmal-btn-primary w-full py-2.5 rounded-xl text-sm font-bold cursor-pointer"
            >
              {loggingIn ? 'Signing in...' : 'Unlock Admin Panel'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <p className="text-xs font-mono uppercase tracking-wider text-[#EF1A24]">
            Secret Admin Vault
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Ajmalfy Dashboard
          </h1>
          <p className="text-xs text-[#B4B4C2] mt-1">Logged in as {user.email}</p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => refreshAdminData()}
            className="ajmal-btn-secondary px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Refresh</span>
          </button>
          <button
            type="button"
            onClick={() => signOut()}
            className="ajmal-btn-secondary px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5 text-[#EF1A24]" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Schema warning if Supabase SQL not run yet */}
      {(usingSeedFallback || schemaError) && (
        <div className="p-4 rounded-2xl bg-amber-950/40 border border-amber-500/40 flex items-start gap-3 text-xs text-amber-200">
          <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-bold text-white">
              Supabase Tables Not Initialized Yet (Showing Seed Preview)
            </p>
            <p>
              Run <code className="px-1.5 py-0.5 rounded bg-black/50">supabase/schema.sql</code> in
              your Supabase SQL Editor to enable live saving, viewer accounts, and analytics.
              {schemaError ? ` (${schemaError})` : ''}
            </p>
          </div>
        </div>
      )}

      {statusMsg && (
        <div className="p-3.5 rounded-xl bg-[#EF1A24]/15 border border-[#EF1A24]/50 text-xs font-semibold text-white">
          {statusMsg}
        </div>
      )}

      {/* Top Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="ajmal-card rounded-2xl p-4">
          <p className="text-xs font-mono text-[#7A7A8C] uppercase">Library Items</p>
          <p className="text-2xl font-extrabold text-white mt-1">{libraryItems.length}</p>
        </div>
        <div className="ajmal-card rounded-2xl p-4">
          <p className="text-xs font-mono text-[#7A7A8C] uppercase">Total Library Views</p>
          <p className="text-2xl font-extrabold text-[#EF1A24] mt-1">{totalLibraryViews}</p>
        </div>
        <div className="ajmal-card rounded-2xl p-4">
          <p className="text-xs font-mono text-[#7A7A8C] uppercase">Viewer Accounts</p>
          <p className="text-2xl font-extrabold text-white mt-1">{viewerAccounts.length}</p>
        </div>
        <div className="ajmal-card rounded-2xl p-4">
          <p className="text-xs font-mono text-[#7A7A8C] uppercase">Unique Visitors</p>
          <p className="text-2xl font-extrabold text-white mt-1">{uniqueVisitorsCount}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActiveTab('library')}
          className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-2 cursor-pointer ${
            activeTab === 'library'
              ? 'bg-[#EF1A24] text-white'
              : 'bg-[#0E0E12] text-[#B4B4C2] border border-white/10'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Library Manager</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('courses')}
          className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-2 cursor-pointer ${
            activeTab === 'courses'
              ? 'bg-[#EF1A24] text-white'
              : 'bg-[#0E0E12] text-[#B4B4C2] border border-white/10'
          }`}
        >
          <GraduationCap className="w-4 h-4" />
          <span>Courses Manager</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('viewers')}
          className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-2 cursor-pointer ${
            activeTab === 'viewers'
              ? 'bg-[#EF1A24] text-white'
              : 'bg-[#0E0E12] text-[#B4B4C2] border border-white/10'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Viewers & Accounts ({viewerAccounts.length})</span>
        </button>
      </div>

      {/* TAB 1: LIBRARY MANAGER */}
      {activeTab === 'library' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleSaveLib}
            className="lg:col-span-5 rounded-2xl bg-[#0E0E12] border border-white/10 p-5 space-y-4 h-fit"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-white inline-flex items-center gap-2">
                <Plus className="w-4 h-4 text-[#EF1A24]" />
                <span>{editingLibId ? 'Edit Library Item' : 'Add Library Item'}</span>
              </h2>
              {editingLibId && (
                <button
                  type="button"
                  onClick={resetLibForm}
                  className="text-xs text-[#B4B4C2] underline"
                >
                  Cancel Edit
                </button>
              )}
            </div>

            <input
              type="text"
              required
              value={libTitle}
              onChange={(e) => {
                setLibTitle(e.target.value);
                if (!editingLibId) setLibSlug(slugify(e.target.value));
              }}
              placeholder="Title (e.g. AI Reel Prompt Pack)"
              className="ajmal-input w-full px-3.5 py-2 rounded-xl text-sm"
            />

            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                required
                value={libSlug}
                onChange={(e) => setLibSlug(e.target.value)}
                placeholder="url-slug"
                className="ajmal-input w-full px-3.5 py-2 rounded-xl text-xs font-mono"
              />
              <select
                value={libCategory}
                onChange={(e) => setLibCategory(e.target.value)}
                className="ajmal-input w-full px-3.5 py-2 rounded-xl text-xs"
              >
                <option value="AI Tools">AI Tools</option>
                <option value="Smart Workflows">Smart Workflows</option>
                <option value="Prompts">Prompts</option>
                <option value="Tech Guides">Tech Guides</option>
                <option value="Free Resources">Free Resources</option>
              </select>
            </div>

            <textarea
              required
              rows={2}
              value={libDesc}
              onChange={(e) => setLibDesc(e.target.value)}
              placeholder="Short SEO description..."
              className="ajmal-input w-full px-3.5 py-2 rounded-xl text-sm"
            />

            <textarea
              rows={5}
              value={libContent}
              onChange={(e) => setLibContent(e.target.value)}
              placeholder="Full guide content (supports ## Headings, - bullets, > prompts)..."
              className="ajmal-input w-full px-3.5 py-2 rounded-xl text-xs font-mono"
            />

            <input
              type="text"
              value={libTags}
              onChange={(e) => setLibTags(e.target.value)}
              placeholder="Tags (comma separated: AI, Malayalam, Free)"
              className="ajmal-input w-full px-3.5 py-2 rounded-xl text-xs"
            />

            <input
              type="url"
              value={libResourceUrl}
              onChange={(e) => setLibResourceUrl(e.target.value)}
              placeholder="External Resource URL (optional)"
              className="ajmal-input w-full px-3.5 py-2 rounded-xl text-xs"
            />

            <div className="flex items-center gap-5 text-xs text-[#D1D1DC]">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={libPublished}
                  onChange={(e) => setLibPublished(e.target.checked)}
                />
                <span>Published</span>
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={libFeatured}
                  onChange={(e) => setLibFeatured(e.target.checked)}
                />
                <span>Featured</span>
              </label>
            </div>

            <button
              type="submit"
              className="ajmal-btn-primary w-full py-2.5 rounded-xl text-sm font-bold cursor-pointer"
            >
              {editingLibId ? 'Update Library Item' : 'Publish to Library'}
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {libraryItems.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-2xl bg-[#0E0E12] border border-white/10 flex items-start justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-[#EF1A24]/15 text-[#FF4D55] text-[10px] font-mono">
                      {item.category}
                    </span>
                    <span className="text-[11px] font-mono text-[#7A7A8C] inline-flex items-center gap-1">
                      <Eye className="w-3 h-3" /> {item.views_count}
                    </span>
                    {!item.published && (
                      <span className="text-[10px] font-mono text-amber-400">DRAFT</span>
                    )}
                  </div>
                  <h3 className="text-sm font-bold text-white">{item.title}</h3>
                  <p className="text-xs text-[#B4B4C2] line-clamp-1">{item.description}</p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => startEditLib(item)}
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white"
                    title="Edit"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  {!item.id.startsWith('seed-') && (
                    <button
                      type="button"
                      onClick={() => deleteLibraryItem(item.id)}
                      className="p-2 rounded-lg bg-red-950/50 hover:bg-red-900/70 text-red-300"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: COURSES MANAGER */}
      {activeTab === 'courses' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleSaveCourse}
            className="lg:col-span-5 rounded-2xl bg-[#0E0E12] border border-white/10 p-5 space-y-4 h-fit"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-white">
                {editingCourseId ? 'Edit Course' : 'Add Course'}
              </h2>
              {editingCourseId && (
                <button
                  type="button"
                  onClick={resetCourseForm}
                  className="text-xs text-[#B4B4C2] underline"
                >
                  Cancel Edit
                </button>
              )}
            </div>

            <input
              type="text"
              required
              value={courseTitle}
              onChange={(e) => {
                setCourseTitle(e.target.value);
                if (!editingCourseId) setCourseSlug(slugify(e.target.value));
              }}
              placeholder="Course Title"
              className="ajmal-input w-full px-3.5 py-2 rounded-xl text-sm"
            />

            <div className="grid grid-cols-2 gap-3">
              <input
                type="number"
                required
                value={coursePrice}
                onChange={(e) => setCoursePrice(e.target.value)}
                placeholder="Price (₹)"
                className="ajmal-input w-full px-3.5 py-2 rounded-xl text-sm"
              />
              <input
                type="number"
                value={courseOrigPrice}
                onChange={(e) => setCourseOrigPrice(e.target.value)}
                placeholder="Original Price (₹)"
                className="ajmal-input w-full px-3.5 py-2 rounded-xl text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                value={courseBadge}
                onChange={(e) => setCourseBadge(e.target.value)}
                placeholder="Badge (e.g. POPULAR)"
                className="ajmal-input w-full px-3.5 py-2 rounded-xl text-xs"
              />
              <input
                type="text"
                value={courseDuration}
                onChange={(e) => setCourseDuration(e.target.value)}
                placeholder="Duration (e.g. 4 Weeks)"
                className="ajmal-input w-full px-3.5 py-2 rounded-xl text-xs"
              />
            </div>

            <textarea
              required
              rows={2}
              value={courseDesc}
              onChange={(e) => setCourseDesc(e.target.value)}
              placeholder="Course description..."
              className="ajmal-input w-full px-3.5 py-2 rounded-xl text-sm"
            />

            <textarea
              rows={4}
              value={courseModules}
              onChange={(e) => setCourseModules(e.target.value)}
              placeholder="Syllabus modules (one per line)"
              className="ajmal-input w-full px-3.5 py-2 rounded-xl text-xs font-mono"
            />

            <label className="inline-flex items-center gap-2 text-xs text-[#D1D1DC] cursor-pointer">
              <input
                type="checkbox"
                checked={coursePublished}
                onChange={(e) => setCoursePublished(e.target.checked)}
              />
              <span>Published (WhatsApp Enrollment Active)</span>
            </label>

            <button
              type="submit"
              className="ajmal-btn-primary w-full py-2.5 rounded-xl text-sm font-bold cursor-pointer"
            >
              {editingCourseId ? 'Update Course' : 'Save Course'}
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {courses.map((c) => (
              <div
                key={c.id}
                className="p-4 rounded-2xl bg-[#0E0E12] border border-white/10 flex items-start justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-[#EF1A24] text-white text-[10px] font-mono font-bold">
                      ₹{c.price}
                    </span>
                    <span className="text-xs font-mono text-[#7A7A8C]">{c.duration}</span>
                  </div>
                  <h3 className="text-sm font-bold text-white">{c.title}</h3>
                  <p className="text-xs text-[#B4B4C2] line-clamp-1">{c.description}</p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => startEditCourse(c)}
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  {!c.id.startsWith('seed-') && (
                    <button
                      type="button"
                      onClick={() => deleteCourse(c.id)}
                      className="p-2 rounded-lg bg-red-950/50 hover:bg-red-900/70 text-red-300"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: VIEWERS & ACCOUNTS */}
      {activeTab === 'viewers' && (
        <div className="space-y-6">
          <div className="rounded-2xl bg-[#0E0E12] border border-white/10 overflow-hidden">
            <div className="p-4 border-b border-white/10 flex items-center justify-between">
              <h2 className="text-sm font-bold text-white inline-flex items-center gap-2">
                <Users className="w-4 h-4 text-[#EF1A24]" />
                <span>Registered Viewer Accounts</span>
              </h2>
              <span className="text-xs font-mono text-[#7A7A8C]">
                {viewerAccounts.length} accounts
              </span>
            </div>

            {viewerAccounts.length === 0 ? (
              <div className="p-8 text-center text-xs text-[#7A7A8C]">
                No viewer accounts recorded yet. When visitors sign up via "Join / Sign In", their
                accounts appear here.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#060608] text-[#7A7A8C] font-mono uppercase">
                    <tr>
                      <th className="px-4 py-3">Name</th>
                      <th className="px-4 py-3">Email</th>
                      <th className="px-4 py-3">Views</th>
                      <th className="px-4 py-3">Last Seen</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-[#E2E2EC]">
                    {viewerAccounts.map((v) => (
                      <tr key={v.id} className="hover:bg-white/[0.02]">
                        <td className="px-4 py-3 font-semibold text-white">
                          {v.full_name || 'Viewer'}
                        </td>
                        <td className="px-4 py-3 font-mono">{v.email}</td>
                        <td className="px-4 py-3 font-mono text-[#FF4D55]">{v.total_views}</td>
                        <td className="px-4 py-3 text-[#B4B4C2]">
                          {new Date(v.last_seen_at).toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div className="rounded-2xl bg-[#0E0E12] border border-white/10 overflow-hidden">
            <div className="p-4 border-b border-white/10 flex items-center justify-between">
              <h2 className="text-sm font-bold text-white inline-flex items-center gap-2">
                <Activity className="w-4 h-4 text-[#EF1A24]" />
                <span>Recent Visitor Activity</span>
              </h2>
              <span className="text-xs font-mono text-[#7A7A8C]">
                {pageViews.length} logged views
              </span>
            </div>

            {pageViews.length === 0 ? (
              <div className="p-8 text-center text-xs text-[#7A7A8C]">
                No page views logged yet.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#060608] text-[#7A7A8C] font-mono uppercase">
                    <tr>
                      <th className="px-4 py-3">Path</th>
                      <th className="px-4 py-3">Account / Visitor</th>
                      <th className="px-4 py-3">Time</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-[#E2E2EC]">
                    {pageViews.slice(0, 30).map((pv) => (
                      <tr key={pv.id} className="hover:bg-white/[0.02]">
                        <td className="px-4 py-2.5 font-mono text-white">{pv.path}</td>
                        <td className="px-4 py-2.5 text-[#B4B4C2]">
                          {pv.user_email || `Guest (${pv.visitor_id.slice(0, 8)}...)`}
                        </td>
                        <td className="px-4 py-2.5 text-[#7A7A8C]">
                          {new Date(pv.created_at).toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
