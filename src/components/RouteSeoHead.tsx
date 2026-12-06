import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ADMIN_SECRET_PATH } from '../lib/supabase';
import { useData } from '../context/DataContext';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export const RouteSeoHead: React.FC = () => {
  const { pathname } = useLocation();
  const { trackPageView } = useData();

  useEffect(() => {
    let title = 'Ajmalfy — AI • Tech • Smart Workflows in Malayalam';
    let description =
      'Decoding AI tools & future tech in Malayalam. Learn faster, build smarter with Ajmalfy.';
    let robots = 'index, follow';

    if (pathname.startsWith('/library')) {
      title = 'AI Library & Smart Workflows — Ajmalfy';
      description =
        'Explore curated AI tools, Malayalam prompt packs, smart workflows, and tech guides by Ajmalfy.';
    } else if (pathname.startsWith('/courses')) {
      title = 'Courses & Cohorts — Ajmalfy';
      description =
        'Learn practical AI tools, automation workflows, and future tech in Malayalam with Ajmalfy.';
    } else if (pathname.startsWith(ADMIN_SECRET_PATH)) {
      title = 'Control Vault — Ajmalfy';
      description = 'Restricted admin control vault.';
      robots = 'noindex, nofollow';
    }

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', robots);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);

    if (!pathname.startsWith(ADMIN_SECRET_PATH)) {
      const slug = pathname.startsWith('/library/') ? pathname.replace('/library/', '') : undefined;
      trackPageView(pathname, slug);
    }
  }, [pathname, trackPageView]);

  return null;
};
