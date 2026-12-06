import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { User } from '@supabase/supabase-js';
import {
  ADMIN_EMAIL,
  getOrCreateVisitorId,
  isAdminEmail,
  supabase,
} from '../lib/supabase';
import { SEED_COURSES, SEED_LIBRARY_ITEMS } from '../data/seedData';
import type {
  CourseItem,
  LibraryItem,
  PageViewRecord,
  ViewerAccount,
} from '../types';

interface DataContextValue {
  user: User | null;
  isAdmin: boolean;
  authLoading: boolean;
  libraryItems: LibraryItem[];
  courses: CourseItem[];
  loadingData: boolean;
  usingSeedFallback: boolean;
  schemaError: string | null;
  viewerAccounts: ViewerAccount[];
  pageViews: PageViewRecord[];
  refreshPublicData: () => Promise<void>;
  refreshAdminData: () => Promise<void>;
  trackPageView: (path: string, itemSlug?: string) => Promise<void>;
  signInWithPassword: (email: string, password: string) => Promise<{ error: string | null }>;
  signUpViewer: (
    email: string,
    password: string,
    fullName: string
  ) => Promise<{ error: string | null; needsEmailConfirm?: boolean }>;
  signOut: () => Promise<void>;
  saveLibraryItem: (
    item: Partial<LibraryItem> & { title: string; slug: string; description: string }
  ) => Promise<{ error: string | null }>;
  deleteLibraryItem: (id: string) => Promise<{ error: string | null }>;
  saveCourse: (
    course: Partial<CourseItem> & { title: string; slug: string; description: string; price: number }
  ) => Promise<{ error: string | null }>;
  deleteCourse: (id: string) => Promise<{ error: string | null }>;
}

const DataContext = createContext<DataContextValue | null>(null);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [libraryItems, setLibraryItems] = useState<LibraryItem[]>(SEED_LIBRARY_ITEMS);
  const [courses, setCourses] = useState<CourseItem[]>(SEED_COURSES);
  const [loadingData, setLoadingData] = useState(true);
  const [usingSeedFallback, setUsingSeedFallback] = useState(false);
  const [schemaError, setSchemaError] = useState<string | null>(null);
  const [viewerAccounts, setViewerAccounts] = useState<ViewerAccount[]>([]);
  const [pageViews, setPageViews] = useState<PageViewRecord[]>([]);

  const isAdmin = isAdminEmail(user?.email);

  const syncViewerAccount = useCallback(async (currentUser: User | null) => {
    if (!currentUser || !currentUser.email) return;
    try {
      const fullName =
        (currentUser.user_metadata?.full_name as string | undefined) ||
        currentUser.email.split('@')[0];

      const { data: existing } = await supabase
        .from('viewer_accounts')
        .select('id, total_views')
        .eq('user_id', currentUser.id)
        .maybeSingle();

      if (existing) {
        await supabase
          .from('viewer_accounts')
          .update({
            last_seen_at: new Date().toISOString(),
            total_views: (existing.total_views || 0) + 1,
            full_name: fullName,
          })
          .eq('id', existing.id);
      } else {
        await supabase.from('viewer_accounts').upsert(
          {
            user_id: currentUser.id,
            email: currentUser.email.toLowerCase(),
            full_name: fullName,
            source: 'web',
            total_views: 1,
            last_seen_at: new Date().toISOString(),
          },
          { onConflict: 'email' }
        );
      }
    } catch {
      // Non-fatal if table not created yet
    }
  }, []);

  const refreshPublicData = useCallback(async () => {
    setLoadingData(true);
    try {
      const [libRes, courseRes] = await Promise.all([
        supabase
          .from('library_items')
          .select('*')
          .order('created_at', { ascending: false }),
        supabase
          .from('courses')
          .select('*')
          .order('created_at', { ascending: false }),
      ]);

      if (libRes.error || courseRes.error) {
        setSchemaError(libRes.error?.message || courseRes.error?.message || null);
        setUsingSeedFallback(true);
        setLibraryItems(SEED_LIBRARY_ITEMS);
        setCourses(SEED_COURSES);
      } else {
        setSchemaError(null);
        if (libRes.data && libRes.data.length > 0) {
          setLibraryItems(libRes.data as LibraryItem[]);
          setUsingSeedFallback(false);
        } else {
          setLibraryItems(SEED_LIBRARY_ITEMS);
          setUsingSeedFallback(true);
        }

        if (courseRes.data && courseRes.data.length > 0) {
          setCourses(courseRes.data as CourseItem[]);
        } else {
          setCourses(SEED_COURSES);
        }
      }
    } catch (err) {
      setSchemaError(err instanceof Error ? err.message : 'Failed to connect to Supabase');
      setUsingSeedFallback(true);
      setLibraryItems(SEED_LIBRARY_ITEMS);
      setCourses(SEED_COURSES);
    } finally {
      setLoadingData(false);
    }
  }, []);

  const refreshAdminData = useCallback(async () => {
    if (!isAdminEmail(user?.email)) return;
    try {
      const [viewersRes, viewsRes, libRes, courseRes] = await Promise.all([
        supabase
          .from('viewer_accounts')
          .select('*')
          .order('last_seen_at', { ascending: false })
          .limit(200),
        supabase
          .from('page_views')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(500),
        supabase
          .from('library_items')
          .select('*')
          .order('created_at', { ascending: false }),
        supabase
          .from('courses')
          .select('*')
          .order('created_at', { ascending: false }),
      ]);

      if (viewersRes.data) setViewerAccounts(viewersRes.data as ViewerAccount[]);
      if (viewsRes.data) setPageViews(viewsRes.data as PageViewRecord[]);
      if (libRes.data && libRes.data.length > 0) {
        setLibraryItems(libRes.data as LibraryItem[]);
        setUsingSeedFallback(false);
      }
      if (courseRes.data && courseRes.data.length > 0) {
        setCourses(courseRes.data as CourseItem[]);
      }
    } catch {
      // Ignore if tables not yet created
    }
  }, [user?.email]);

  useEffect(() => {
    let active = true;

    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      const sessionUser = data.session?.user ?? null;
      setUser(sessionUser);
      setAuthLoading(false);
      if (sessionUser) {
        syncViewerAccount(sessionUser);
      }
    });

    const { data: authSub } = supabase.auth.onAuthStateChange((_event, session) => {
      const nextUser = session?.user ?? null;
      setUser(nextUser);
      setAuthLoading(false);
      if (nextUser) {
        syncViewerAccount(nextUser);
      }
    });

    refreshPublicData();

    return () => {
      active = false;
      authSub.subscription.unsubscribe();
    };
  }, [refreshPublicData, syncViewerAccount]);

  useEffect(() => {
    if (isAdmin) {
      refreshAdminData();
    }
  }, [isAdmin, refreshAdminData]);

  const trackPageView = useCallback(
    async (path: string, itemSlug?: string) => {
      try {
        const visitorId = getOrCreateVisitorId();
        await supabase.from('page_views').insert({
          path,
          item_slug: itemSlug || null,
          visitor_id: visitorId,
          user_email: user?.email?.toLowerCase() || null,
          referrer: typeof document !== 'undefined' ? document.referrer || null : null,
          user_agent: typeof navigator !== 'undefined' ? navigator.userAgent : null,
        });

        if (itemSlug) {
          await supabase.rpc('increment_library_view', { item_slug_input: itemSlug });
        }
      } catch {
        // Silent fail if analytics table not yet initialized
      }
    },
    [user?.email]
  );

  const signInWithPassword = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    return { error: error ? error.message : null };
  };

  const signUpViewer = async (email: string, password: string, fullName: string) => {
    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: {
          full_name: fullName.trim(),
        },
      },
    });
    if (error) return { error: error.message };
    const needsEmailConfirm = Boolean(data.user && !data.session);
    return { error: null, needsEmailConfirm };
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  const saveLibraryItem: DataContextValue['saveLibraryItem'] = async (item) => {
    if (!isAdminEmail(user?.email)) {
      return { error: `Unauthorized. Sign in as ${ADMIN_EMAIL}` };
    }
    const payload = {
      title: item.title.trim(),
      slug: item.slug.trim(),
      description: item.description.trim(),
      content: item.content || '',
      category: item.category || 'AI Tools',
      tags: item.tags || [],
      resource_url: item.resource_url || null,
      thumbnail_url: item.thumbnail_url || null,
      published: item.published ?? true,
      featured: item.featured ?? false,
      updated_at: new Date().toISOString(),
    };

    const isSeedId = item.id?.startsWith('seed-');
    if (item.id && !isSeedId) {
      const { error } = await supabase
        .from('library_items')
        .update(payload)
        .eq('id', item.id);
      if (error) return { error: error.message };
    } else {
      const { error } = await supabase.from('library_items').insert(payload);
      if (error) return { error: error.message };
    }
    await refreshPublicData();
    await refreshAdminData();
    return { error: null };
  };

  const deleteLibraryItem = async (id: string) => {
    if (!isAdminEmail(user?.email)) {
      return { error: `Unauthorized. Sign in as ${ADMIN_EMAIL}` };
    }
    const { error } = await supabase.from('library_items').delete().eq('id', id);
    if (error) return { error: error.message };
    await refreshPublicData();
    await refreshAdminData();
    return { error: null };
  };

  const saveCourse: DataContextValue['saveCourse'] = async (course) => {
    if (!isAdminEmail(user?.email)) {
      return { error: `Unauthorized. Sign in as ${ADMIN_EMAIL}` };
    }
    const payload = {
      title: course.title.trim(),
      slug: course.slug.trim(),
      description: course.description.trim(),
      price: Number(course.price) || 0,
      original_price: course.original_price ? Number(course.original_price) : null,
      badge: course.badge || 'NEW',
      duration: course.duration || '4 Weeks',
      level: course.level || 'Beginner to Pro',
      modules: course.modules || [],
      thumbnail_url: course.thumbnail_url || null,
      published: course.published ?? true,
      updated_at: new Date().toISOString(),
    };

    const isSeedId = course.id?.startsWith('seed-');
    if (course.id && !isSeedId) {
      const { error } = await supabase.from('courses').update(payload).eq('id', course.id);
      if (error) return { error: error.message };
    } else {
      const { error } = await supabase.from('courses').insert(payload);
      if (error) return { error: error.message };
    }
    await refreshPublicData();
    await refreshAdminData();
    return { error: null };
  };

  const deleteCourse = async (id: string) => {
    if (!isAdminEmail(user?.email)) {
      return { error: `Unauthorized. Sign in as ${ADMIN_EMAIL}` };
    }
    const { error } = await supabase.from('courses').delete().eq('id', id);
    if (error) return { error: error.message };
    await refreshPublicData();
    await refreshAdminData();
    return { error: null };
  };

  return (
    <DataContext.Provider
      value={{
        user,
        isAdmin,
        authLoading,
        libraryItems,
        courses,
        loadingData,
        usingSeedFallback,
        schemaError,
        viewerAccounts,
        pageViews,
        refreshPublicData,
        refreshAdminData,
        trackPageView,
        signInWithPassword,
        signUpViewer,
        signOut,
        saveLibraryItem,
        deleteLibraryItem,
        saveCourse,
        deleteCourse,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used inside DataProvider');
  return ctx;
};
