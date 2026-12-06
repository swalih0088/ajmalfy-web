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
      <div className="max-w-md mx-auto py-24 text-center text-sm text-[var(--text-secondary)]">
        Verifying vault session...
      </div>
    );
  }

  if (!user || !isAdmin) {
    return (
      <div className="max-w-md mx-auto px-4 py-20">
        <div className="pixel-panel p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-[#EF1A24] text-white border-2 border-[var(--border-ink)]">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-pixel text-2xl font-bold text-[var(--text-primary)]">
                Ajmalfy Control Vault
              </h1>
              <p className="text-xs text-[var(--text-secondary)]">Restricted Admin Access</p>
            </div>
          </div>

          {user && !isAdmin && (
            <div className="p-3.5 border-2 border-[#EF1A24] bg-[#EF1A24]/10 text-xs text-[var(--text-primary)] space-y-2">
              <p>
                Signed in as <strong>{user.email}</strong>. Admin access is restricted to{' '}
                <strong>{ADMIN_EMAIL}</strong>.
              </p>
              <button
                type="button"
                onClick={() => signOut()}
                className="underline font-bold text-[#EF1A24]"
              >
                Sign out and switch account
              </button>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-mono font-bold text-[var(--text-secondary)] mb-1">
                Admin Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pixel-input w-full px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-mono font-bold text-[var(--text-secondary)] mb-1">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your Supabase Auth password"
                className="pixel-input w-full px-3.5 py-2.5 text-sm"
              />
            </div>

            {loginError && (
              <div className="p-3 border-2 border-[#EF1A24] bg-[#EF1A24]/10 text-xs font-semibold text-[#EF1A24]">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="pixel-btn-primary w-full py-2.5 text-sm font-bold cursor-pointer"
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
      <div
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b-2"
        style={{ borderColor: 'var(--border-ink)' }}
      >
        <div>
          <p className="text-xs font-mono font-bold uppercase tracking-wider text-[#EF1A24]">
            Secret Admin Vault
          </p>
          <h1 className="font-pixel text-3xl font-bold text-[var(--text-primary)]">
            Ajmalfy Dashboard
          </h1>
          <p className="text-xs text-[var(--text-secondary)] mt-1">Logged in as {user.email}</p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => refreshAdminData()}
            className="pixel-btn-secondary px-3.5 py-2 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Refresh</span>
          </button>
          <button
            type="button"
            onClick={() => signOut()}
            className="pixel-btn-secondary px-3.5 py-2 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5 text-[#EF1A24]" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {schemaError && (
        <div className="pixel-panel p-4 border-[#EF1A24] flex items-start gap-3 text-xs text-[var(--text-primary)]">
          <ShieldAlert className="w-5 h-5 text-[#EF1A24] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-bold">Supabase Tables Need Setup</p>
            <p className="text-[var(--text-secondary)]">
              Run <code className="px-1.5 py-0.5 bg-[var(--surface-muted)]">supabase/schema.sql</code>{' '}
              in your Supabase SQL Editor ({schemaError}).
            </p>
          </div>
        </div>
      )}

      {statusMsg && (
        <div className="p-3.5 border-2 border-[#EF1A24] bg-[#EF1A24]/15 text-xs font-bold text-[var(--text-primary)]">
          {statusMsg}
        </div>
      )}

      {/* Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="pixel-card p-4">
          <p className="text-xs font-mono text-[var(--text-tertiary)] uppercase">Library Items</p>
          <p className="font-pixel text-3xl font-bold text-[var(--text-primary)] mt-1">
            {libraryItems.length}
          </p>
        </div>
        <div className="pixel-card p-4">
          <p className="text-xs font-mono text-[var(--text-tertiary)] uppercase">Library Views</p>
          <p className="font-pixel text-3xl font-bold text-[#EF1A24] mt-1">{totalLibraryViews}</p>
        </div>
        <div className="pixel-card p-4">
          <p className="text-xs font-mono text-[var(--text-tertiary)] uppercase">Viewer Accounts</p>
          <p className="font-pixel text-3xl font-bold text-[var(--text-primary)] mt-1">
            {viewerAccounts.length}
          </p>
        </div>
        <div className="pixel-card p-4">
          <p className="text-xs font-mono text-[var(--text-tertiary)] uppercase">Unique Visitors</p>
          <p className="font-pixel text-3xl font-bold text-[var(--text-primary)] mt-1">
            {uniqueVisitorsCount}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActiveTab('library')}
          className={`px-4 py-2 text-xs font-bold border-2 border-[var(--border-ink)] inline-flex items-center gap-2 cursor-pointer ${
            activeTab === 'library'
              ? 'bg-[#EF1A24] text-white shadow-[3px_3px_0px_0px_var(--pixel-shadow)]'
              : 'bg-[var(--surface-card)] text-[var(--text-secondary)]'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Library Manager</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('courses')}
          className={`px-4 py-2 text-xs font-bold border-2 border-[var(--border-ink)] inline-flex items-center gap-2 cursor-pointer ${
            activeTab === 'courses'
              ? 'bg-[#EF1A24] text-white shadow-[3px_3px_0px_0px_var(--pixel-shadow)]'
              : 'bg-[var(--surface-card)] text-[var(--text-secondary)]'
          }`}
        >
          <GraduationCap className="w-4 h-4" />
          <span>Courses Manager</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('viewers')}
          className={`px-4 py-2 text-xs font-bold border-2 border-[var(--border-ink)] inline-flex items-center gap-2 cursor-pointer ${
            activeTab === 'viewers'
              ? 'bg-[#EF1A24] text-white shadow-[3px_3px_0px_0px_var(--pixel-shadow)]'
              : 'bg-[var(--surface-card)] text-[var(--text-secondary)]'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Viewers & Accounts ({viewerAccounts.length})</span>
        </button>
      </div>

      {/* TAB 1: LIBRARY */}
      {activeTab === 'library' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form onSubmit={handleSaveLib} className="lg:col-span-5 pixel-panel p-5 space-y-4 h-fit">
            <div className="flex items-center justify-between">
              <h2 className="font-pixel text-lg font-bold text-[var(--text-primary)] inline-flex items-center gap-2">
                <Plus className="w-4 h-4 text-[#EF1A24]" />
                <span>{editingLibId ? 'Edit Library Item' : 'Add Library Item'}</span>
              </h2>
              {editingLibId && (
                <button
                  type="button"
                  onClick={resetLibForm}
                  className="text-xs text-[var(--text-secondary)] underline"
                >
                  Cancel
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
              className="pixel-input w-full px-3.5 py-2 text-sm"
            />

            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                required
                value={libSlug}
                onChange={(e) => setLibSlug(e.target.value)}
                placeholder="url-slug"
                className="pixel-input w-full px-3.5 py-2 text-xs font-mono"
              />
              <select
                value={libCategory}
                onChange={(e) => setLibCategory(e.target.value)}
                className="pixel-input w-full px-3.5 py-2 text-xs"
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
              className="pixel-input w-full px-3.5 py-2 text-sm"
            />

            <textarea
              rows={5}
              value={libContent}
              onChange={(e) => setLibContent(e.target.value)}
              placeholder="Full guide content (supports ## Headings, - bullets, > prompts)..."
              className="pixel-input w-full px-3.5 py-2 text-xs font-mono"
            />

            <input
              type="text"
              value={libTags}
              onChange={(e) => setLibTags(e.target.value)}
              placeholder="Tags (comma separated: AI, Malayalam, Free)"
              className="pixel-input w-full px-3.5 py-2 text-xs"
            />

            <input
              type="url"
              value={libResourceUrl}
              onChange={(e) => setLibResourceUrl(e.target.value)}
              placeholder="External Resource URL (optional)"
              className="pixel-input w-full px-3.5 py-2 text-xs"
            />

            <div className="flex items-center gap-5 text-xs text-[var(--text-primary)]">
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

            <button type="submit" className="pixel-btn-primary w-full py-2.5 text-sm font-bold cursor-pointer">
              {editingLibId ? 'Update Library Item' : 'Publish to Library'}
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {libraryItems.length === 0 ? (
              <div className="pixel-panel p-8 text-center text-xs text-[var(--text-secondary)]">
                No library items in Supabase yet. Add your first one on the left!
              </div>
            ) : (
              libraryItems.map((item) => (
                <div
                  key={item.id}
                  className="pixel-panel p-4 flex items-start justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 bg-[#EF1A24] text-white text-[10px] font-mono font-bold">
                        {item.category}
                      </span>
                      <span className="text-[11px] font-mono text-[var(--text-tertiary)] inline-flex items-center gap-1">
                        <Eye className="w-3 h-3" /> {item.views_count}
                      </span>
                      {!item.published && (
                        <span className="text-[10px] font-mono text-amber-500">DRAFT</span>
                      )}
                    </div>
                    <h3 className="text-sm font-bold text-[var(--text-primary)]">{item.title}</h3>
                    <p className="text-xs text-[var(--text-secondary)] line-clamp-1">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => startEditLib(item)}
                      className="pixel-btn-secondary p-2 cursor-pointer"
                      title="Edit"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteLibraryItem(item.id)}
                      className="pixel-btn-secondary p-2 text-[#EF1A24] cursor-pointer"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB 2: COURSES */}
      {activeTab === 'courses' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form onSubmit={handleSaveCourse} className="lg:col-span-5 pixel-panel p-5 space-y-4 h-fit">
            <div className="flex items-center justify-between">
              <h2 className="font-pixel text-lg font-bold text-[var(--text-primary)]">
                {editingCourseId ? 'Edit Course' : 'Add Course'}
              </h2>
              {editingCourseId && (
                <button
                  type="button"
                  onClick={resetCourseForm}
                  className="text-xs text-[var(--text-secondary)] underline"
                >
                  Cancel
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
              className="pixel-input w-full px-3.5 py-2 text-sm"
            />

            <div className="grid grid-cols-2 gap-3">
              <input
                type="number"
                required
                value={coursePrice}
                onChange={(e) => setCoursePrice(e.target.value)}
                placeholder="Price (₹)"
                className="pixel-input w-full px-3.5 py-2 text-sm"
              />
              <input
                type="number"
                value={courseOrigPrice}
                onChange={(e) => setCourseOrigPrice(e.target.value)}
                placeholder="Original Price (₹)"
                className="pixel-input w-full px-3.5 py-2 text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                value={courseBadge}
                onChange={(e) => setCourseBadge(e.target.value)}
                placeholder="Badge (e.g. POPULAR)"
                className="pixel-input w-full px-3.5 py-2 text-xs"
              />
              <input
                type="text"
                value={courseDuration}
                onChange={(e) => setCourseDuration(e.target.value)}
                placeholder="Duration (e.g. 4 Weeks)"
                className="pixel-input w-full px-3.5 py-2 text-xs"
              />
            </div>

            <textarea
              required
              rows={2}
              value={courseDesc}
              onChange={(e) => setCourseDesc(e.target.value)}
              placeholder="Course description..."
              className="pixel-input w-full px-3.5 py-2 text-sm"
            />

            <textarea
              rows={4}
              value={courseModules}
              onChange={(e) => setCourseModules(e.target.value)}
              placeholder="Syllabus modules (one per line)"
              className="pixel-input w-full px-3.5 py-2 text-xs font-mono"
            />

            <label className="inline-flex items-center gap-2 text-xs text-[var(--text-primary)] cursor-pointer">
              <input
                type="checkbox"
                checked={coursePublished}
                onChange={(e) => setCoursePublished(e.target.checked)}
              />
              <span>Published (WhatsApp Enrollment Active)</span>
            </label>

            <button type="submit" className="pixel-btn-primary w-full py-2.5 text-sm font-bold cursor-pointer">
              {editingCourseId ? 'Update Course' : 'Save Course'}
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {courses.length === 0 ? (
              <div className="pixel-panel p-8 text-center text-xs text-[var(--text-secondary)]">
                No courses in Supabase yet. Add your first course on the left!
              </div>
            ) : (
              courses.map((c) => (
                <div
                  key={c.id}
                  className="pixel-panel p-4 flex items-start justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 bg-[#EF1A24] text-white text-[10px] font-mono font-bold">
                        ₹{c.price}
                      </span>
                      <span className="text-xs font-mono text-[var(--text-tertiary)]">
                        {c.duration}
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-[var(--text-primary)]">{c.title}</h3>
                    <p className="text-xs text-[var(--text-secondary)] line-clamp-1">
                      {c.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => startEditCourse(c)}
                      className="pixel-btn-secondary p-2 cursor-pointer"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteCourse(c.id)}
                      className="pixel-btn-secondary p-2 text-[#EF1A24] cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB 3: VIEWERS */}
      {activeTab === 'viewers' && (
        <div className="space-y-6">
          <div className="pixel-panel overflow-hidden">
            <div
              className="p-4 border-b-2 flex items-center justify-between"
              style={{ borderColor: 'var(--border-ink)' }}
            >
              <h2 className="font-pixel text-base font-bold text-[var(--text-primary)] inline-flex items-center gap-2">
                <Users className="w-4 h-4 text-[#EF1A24]" />
                <span>Registered Viewer Accounts</span>
              </h2>
              <span className="text-xs font-mono text-[var(--text-tertiary)]">
                {viewerAccounts.length} accounts
              </span>
            </div>

            {viewerAccounts.length === 0 ? (
              <div className="p-8 text-center text-xs text-[var(--text-secondary)]">
                No viewer accounts recorded yet. When visitors sign up via "Sign In", their accounts
                appear here.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead
                    className="font-mono uppercase text-[var(--text-tertiary)]"
                    style={{ backgroundColor: 'var(--surface-muted)' }}
                  >
                    <tr>
                      <th className="px-4 py-3">Name</th>
                      <th className="px-4 py-3">Email</th>
                      <th className="px-4 py-3">Views</th>
                      <th className="px-4 py-3">Last Seen</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-subtle)] text-[var(--text-primary)]">
                    {viewerAccounts.map((v) => (
                      <tr key={v.id}>
                        <td className="px-4 py-3 font-bold">{v.full_name || 'Viewer'}</td>
                        <td className="px-4 py-3 font-mono">{v.email}</td>
                        <td className="px-4 py-3 font-mono text-[#EF1A24] font-bold">
                          {v.total_views}
                        </td>
                        <td className="px-4 py-3 text-[var(--text-secondary)]">
                          {new Date(v.last_seen_at).toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div className="pixel-panel overflow-hidden">
            <div
              className="p-4 border-b-2 flex items-center justify-between"
              style={{ borderColor: 'var(--border-ink)' }}
            >
              <h2 className="font-pixel text-base font-bold text-[var(--text-primary)] inline-flex items-center gap-2">
                <Activity className="w-4 h-4 text-[#EF1A24]" />
                <span>Recent Visitor Activity</span>
              </h2>
              <span className="text-xs font-mono text-[var(--text-tertiary)]">
                {pageViews.length} logged views
              </span>
            </div>

            {pageViews.length === 0 ? (
              <div className="p-8 text-center text-xs text-[var(--text-secondary)]">
                No page views logged yet.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead
                    className="font-mono uppercase text-[var(--text-tertiary)]"
                    style={{ backgroundColor: 'var(--surface-muted)' }}
                  >
                    <tr>
                      <th className="px-4 py-3">Path</th>
                      <th className="px-4 py-3">Account / Visitor</th>
                      <th className="px-4 py-3">Time</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-subtle)] text-[var(--text-primary)]">
                    {pageViews.slice(0, 30).map((pv) => (
                      <tr key={pv.id}>
                        <td className="px-4 py-2.5 font-mono font-bold">{pv.path}</td>
                        <td className="px-4 py-2.5 text-[var(--text-secondary)]">
                          {pv.user_email || `Guest (${pv.visitor_id.slice(0, 8)}...)`}
                        </td>
                        <td className="px-4 py-2.5 text-[var(--text-tertiary)]">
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
