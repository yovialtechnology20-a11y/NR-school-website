'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  CalendarDays,
  Clock,
  MapPin,
  Newspaper,
  Pin,
  Search,
  SearchX,
  Sparkles,
  Tag,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { supabase } from '@/lib/supabase';
import type { EventItem, NewsItem } from '@/lib/supabase';
import { Reveal } from '@/components/reveal';
import { SectionHeader } from '@/components/section-header';

const HERO_IMAGE =
  'https://images.pexels.com/photos/1540406/pexels-photo-1540406.jpeg?auto=compress&cs=tinysrgb&w=1600';

type NewsCategory = 'All' | 'Admissions' | 'Academic' | 'Events' | 'Campus';
const NEWS_CATEGORIES: NewsCategory[] = [
  'All',
  'Admissions',
  'Academic',
  'Events',
  'Campus',
];

const newsCategoryBadge: Record<string, string> = {
  Admissions: 'bg-blue-100 text-blue-800 border-blue-200',
  Academic: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  Events: 'bg-amber-100 text-amber-800 border-amber-200',
  Campus: 'bg-rose-100 text-rose-800 border-rose-200',
};

const eventCategoryBadge: Record<string, string> = {
  Academic: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  Sports: 'bg-orange-100 text-orange-800 border-orange-200',
  Cultural: 'bg-fuchsia-100 text-fuchsia-800 border-fuchsia-200',
  Holiday: 'bg-slate-100 text-slate-800 border-slate-200',
  Admissions: 'bg-blue-100 text-blue-800 border-blue-200',
};

function getNewsBadgeClass(category: string): string {
  return (
    newsCategoryBadge[category] ||
    'bg-slate-100 text-slate-800 border-slate-200'
  );
}

function getEventBadgeClass(category: string): string {
  return (
    eventCategoryBadge[category] ||
    'bg-slate-100 text-slate-800 border-slate-200'
  );
}

function formatDate(value: string): string {
  if (!value) return '';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

// Static academic calendar (month -> key events)
const ACADEMIC_CALENDAR: { month: string; events: string[] }[] = [
  {
    month: 'April',
    events: ['New session begins', 'Welcome assembly', 'Baseline assessments'],
  },
  {
    month: 'May',
    events: ['Summer break begins (late May)', 'Olympiad registration opens'],
  },
  {
    month: 'June',
    events: ['Summer break continues', 'Staff development week'],
  },
  {
    month: 'July',
    events: ['School reopens', 'First unit tests', 'Investiture ceremony'],
  },
  {
    month: 'August',
    events: ['Independence Day celebrations', 'Science exhibition'],
  },
  {
    month: 'September',
    events: ['Half-yearly examinations', 'Teacher&apos;s Day', 'Sports trials'],
  },
  {
    month: 'October',
    events: ['Dussehra break', 'First round Olympiad exams'],
  },
  {
    month: 'November',
    events: ['Second round Olympiad exams', 'Annual day rehearsals begin'],
  },
  {
    month: 'December',
    events: ['Winter break (late Dec)', 'Annual day celebration'],
  },
  {
    month: 'January',
    events: ['School reopens', 'Republic Day function', 'Science Olympiad'],
  },
  {
    month: 'February',
    events: ['Annual examinations', 'Pre-board exams (Grade X & XII)'],
  },
  {
    month: 'March',
    events: ['Results declared', 'Session ends', 'Report card distribution'],
  },
];

export default function EventsPage() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [newsCategory, setNewsCategory] = useState<NewsCategory>('All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    (async () => {
      const [newsRes, eventsRes] = await Promise.all([
        supabase
          .from('news')
          .select('*')
          .eq('published', true)
          .order('pinned', { ascending: false })
          .order('published_at', { ascending: false }),
        supabase
          .from('events')
          .select('*')
          .order('date', { ascending: true }),
      ]);
      setNews((newsRes.data as NewsItem[]) || []);
      setEvents((eventsRes.data as EventItem[]) || []);
      setLoading(false);
    })();
  }, []);

  const filteredNews = useMemo(() => {
    const q = search.trim().toLowerCase();
    return news.filter((n) => {
      const matchesCategory =
        newsCategory === 'All' || n.category === newsCategory;
      const matchesSearch =
        !q ||
        n.title.toLowerCase().includes(q) ||
        (n.excerpt || '').toLowerCase().includes(q) ||
        n.body.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [news, newsCategory, search]);

  const filteredEvents = useMemo(() => {
    const q = search.trim().toLowerCase();
    return events.filter((e) => {
      if (!q) return true;
      return (
        e.title.toLowerCase().includes(q) ||
        (e.description || '').toLowerCase().includes(q) ||
        (e.location || '').toLowerCase().includes(q) ||
        e.category.toLowerCase().includes(q)
      );
    });
  }, [events, search]);

  return (
    <div className="flex flex-col">
      {/* Hero Banner */}
      <section className="relative h-[50vh] min-h-[360px] overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${HERO_IMAGE})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-slate-800/75 to-amber-700/60" />
        <div className="container mx-auto px-4 lg:px-8 h-full flex items-center relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm mb-6">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span className="text-white text-sm font-medium">
                Stay Informed
              </span>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
              Events &amp; News
            </h1>
            <p className="text-lg md:text-xl text-white/80 mb-6 max-w-2xl">
              The latest announcements, upcoming events, and the academic
              calendar for the PACE NR Olympiad School community.
            </p>
          </div>
        </div>
      </section>

      {/* Search */}
      <section className="py-10 bg-white border-b">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="relative max-w-xl mx-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <Input
              type="search"
              placeholder="Search news and events..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4 lg:px-8">
          <Tabs defaultValue="news" className="w-full">
            <div className="flex justify-center mb-10">
              <TabsList>
                <TabsTrigger value="news" className="gap-2">
                  <Newspaper className="w-4 h-4" />
                  News &amp; Announcements
                </TabsTrigger>
                <TabsTrigger value="events" className="gap-2">
                  <CalendarDays className="w-4 h-4" />
                  Upcoming Events
                </TabsTrigger>
              </TabsList>
            </div>

            {/* News Tab */}
            <TabsContent value="news">
              {/* Category filter */}
              <div className="flex flex-wrap justify-center gap-2 mb-10">
                {NEWS_CATEGORIES.map((cat) => (
                  <Button
                    key={cat}
                    variant={newsCategory === cat ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setNewsCategory(cat)}
                    className={
                      newsCategory === cat
                        ? 'bg-amber-600 hover:bg-amber-700 text-white'
                        : ''
                    }
                  >
                    {cat}
                  </Button>
                ))}
              </div>

              {loading ? (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[...Array(6)].map((_, i) => (
                    <Card key={i} className="overflow-hidden">
                      <Skeleton className="h-40 w-full rounded-none" />
                      <div className="p-6 space-y-3">
                        <Skeleton className="h-5 w-24" />
                        <Skeleton className="h-6 w-full" />
                        <Skeleton className="h-4 w-3/4" />
                        <Skeleton className="h-4 w-1/2" />
                      </div>
                    </Card>
                  ))}
                </div>
              ) : filteredNews.length === 0 ? (
                <div className="text-center py-20">
                  <div className="w-20 h-20 mx-auto rounded-full bg-slate-100 flex items-center justify-center mb-6">
                    <SearchX className="w-10 h-10 text-slate-400" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-slate-900 mb-2">
                    No news found
                  </h3>
                  <p className="text-slate-500 mb-6 max-w-md mx-auto">
                    No announcements match your current search or category
                    filter. Try adjusting your selection.
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setNewsCategory('All');
                      setSearch('');
                    }}
                  >
                    Clear filters
                  </Button>
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredNews.map((item, i) => (
                    <Reveal key={item.id} delay={i * 80}>
                      <Card className="overflow-hidden h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col">
                        {item.image_url ? (
                          <div
                            className="h-40 bg-slate-200 bg-cover bg-center"
                            style={{ backgroundImage: `url(${item.image_url})` }}
                          />
                        ) : (
                          <div className="h-40 bg-gradient-to-br from-amber-500 via-yellow-500 to-orange-500 flex items-center justify-center">
                            <Newspaper className="w-12 h-12 text-white/90" />
                          </div>
                        )}
                        <div className="p-6 flex flex-col flex-1">
                          <div className="flex items-center justify-between mb-3">
                            <Badge
                              variant="outline"
                              className={getNewsBadgeClass(item.category)}
                            >
                              <Tag className="w-3 h-3 mr-1" />
                              {item.category}
                            </Badge>
                            {item.pinned && (
                              <Badge className="bg-amber-500 text-white border-amber-500">
                                <Pin className="w-3 h-3 mr-1" />
                                Pinned
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                            <CalendarDays className="w-3.5 h-3.5" />
                            {formatDate(item.published_at)}
                          </div>
                          <h3 className="font-serif text-lg font-bold mb-2 line-clamp-2">
                            {item.title}
                          </h3>
                          {item.excerpt && (
                            <p className="text-sm text-slate-600 line-clamp-3 mb-4 flex-1">
                              {item.excerpt}
                            </p>
                          )}
                        </div>
                      </Card>
                    </Reveal>
                  ))}
                </div>
              )}
            </TabsContent>

            {/* Events Tab */}
            <TabsContent value="events">
              {loading ? (
                <div className="space-y-4 max-w-3xl mx-auto">
                  {[...Array(4)].map((_, i) => (
                    <Card key={i} className="p-6">
                      <div className="flex gap-4">
                        <Skeleton className="h-16 w-16 rounded-lg" />
                        <div className="flex-1 space-y-3">
                          <Skeleton className="h-5 w-1/3" />
                          <Skeleton className="h-4 w-3/4" />
                          <Skeleton className="h-4 w-1/2" />
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              ) : filteredEvents.length === 0 ? (
                <div className="text-center py-20">
                  <div className="w-20 h-20 mx-auto rounded-full bg-slate-100 flex items-center justify-center mb-6">
                    <SearchX className="w-10 h-10 text-slate-400" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-slate-900 mb-2">
                    No events found
                  </h3>
                  <p className="text-slate-500 mb-6 max-w-md mx-auto">
                    No upcoming events match your search. Please check back
                    soon.
                  </p>
                  <Button variant="outline" onClick={() => setSearch('')}>
                    Clear search
                  </Button>
                </div>
              ) : (
                <div className="space-y-4 max-w-3xl mx-auto">
                  {filteredEvents.map((event, i) => {
                    const d = new Date(event.date);
                    const day = Number.isNaN(d.getTime())
                      ? '--'
                      : d.getDate().toString().padStart(2, '0');
                    const month = Number.isNaN(d.getTime())
                      ? '---'
                      : d.toLocaleDateString('en-US', { month: 'short' });
                    const year = Number.isNaN(d.getTime())
                      ? '----'
                      : d.getFullYear().toString();
                    return (
                      <Reveal key={event.id} delay={i * 70}>
                        <Card className="p-6 hover:shadow-md transition-shadow">
                          <div className="flex flex-col sm:flex-row gap-4">
                            {/* Date block */}
                            <div className="shrink-0 w-16 h-16 rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 text-white flex flex-col items-center justify-center">
                              <span className="text-2xl font-bold leading-none">
                                {day}
                              </span>
                              <span className="text-xs uppercase tracking-wide mt-1">
                                {month}
                              </span>
                              <span className="text-[10px] opacity-80">
                                {year}
                              </span>
                            </div>

                            {/* Content */}
                            <div className="flex-1">
                              <div className="flex items-start justify-between gap-3 flex-wrap mb-2">
                                <h3 className="font-serif text-lg font-bold">
                                  {event.title}
                                </h3>
                                <Badge
                                  variant="outline"
                                  className={getEventBadgeClass(event.category)}
                                >
                                  {event.category}
                                </Badge>
                              </div>
                              {event.description && (
                                <p className="text-sm text-slate-600 mb-3">
                                  {event.description}
                                </p>
                              )}
                              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                                <span className="inline-flex items-center gap-1.5">
                                  <Clock className="w-3.5 h-3.5" />
                                  {formatDate(event.date)}
                                  {event.end_date
                                    ? ` — ${formatDate(event.end_date)}`
                                    : ''}
                                </span>
                                {event.location && (
                                  <span className="inline-flex items-center gap-1.5">
                                    <MapPin className="w-3.5 h-3.5" />
                                    {event.location}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        </Card>
                      </Reveal>
                    );
                  })}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Academic Calendar */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeader
            title="Academic Calendar"
            subtitle="Year at a Glance"
            description="Key milestones and events across the academic year at PACE NR Olympiad School."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ACADEMIC_CALENDAR.map((entry, i) => (
              <Reveal key={entry.month} delay={i * 50}>
                <Card className="p-5 h-full hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-9 h-9 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center">
                      <CalendarDays className="w-5 h-5" />
                    </div>
                    <h3 className="font-serif text-lg font-bold">
                      {entry.month}
                    </h3>
                  </div>
                  <ul className="space-y-2">
                    {entry.events.map((ev) => (
                      <li
                        key={ev}
                        className="text-sm text-slate-600 flex items-start gap-2"
                      >
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                        <span>{ev}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
