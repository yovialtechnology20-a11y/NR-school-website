'use client';

import { useEffect, useState } from 'react';
import { Megaphone, X } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import type { NewsItem } from '@/lib/supabase';

export function NoticeTicker() {
  const [notices, setNotices] = useState<NewsItem[]>([]);
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from('news')
        .select('*')
        .eq('published', true)
        .eq('pinned', true)
        .order('published_at', { ascending: false })
        .limit(5);
      if (data) setNotices(data as NewsItem[]);
    })();
  }, []);

  if (closed || notices.length === 0) return null;

  return (
    <div className="bg-gradient-blue-gold text-white py-2 px-4 relative z-40">
      <div className="container mx-auto flex items-center gap-3">
        <div className="flex items-center gap-2 shrink-0 font-semibold text-sm">
          <Megaphone className="w-4 h-4" />
          <span className="hidden sm:inline">Notice</span>
        </div>
        <div className="flex-1 overflow-hidden">
          <div className="flex gap-8 animate-marquee whitespace-nowrap">
            {[...notices, ...notices].map((notice, i) => (
              <span key={i} className="text-sm">{notice.title}</span>
            ))}
          </div>
        </div>
        <button
          onClick={() => setClosed(true)}
          className="shrink-0 hover:bg-white/20 rounded p-1 transition-colors"
          aria-label="Close notice"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
