'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  Trophy,
  Medal,
  BookOpen,
  Activity as SportsIcon,
  Palette,
  Calendar,
  Award,
  User,
  SearchX,
  Sparkles,
  Target,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import { supabase } from '@/lib/supabase';
import type { Achievement } from '@/lib/supabase';
import { Reveal } from '@/components/reveal';
import { SectionHeader } from '@/components/section-header';

const HERO_IMAGE =
  'https://images.pexels.com/photos/1549280/pexels-photo-1549280.jpeg?auto=compress&cs=tinysrgb&w=1600';

type Category = 'All' | 'Olympiad' | 'Academic' | 'Sports' | 'Cultural';
type YearFilter = 'all' | '2023' | '2024' | '2025';

const CATEGORIES: Category[] = ['All', 'Olympiad', 'Academic', 'Sports', 'Cultural'];
const YEARS: { label: string; value: YearFilter }[] = [
  { label: 'All Years', value: 'all' },
  { label: '2025', value: '2025' },
  { label: '2024', value: '2024' },
  { label: '2023', value: '2023' },
];

const categoryConfig: Record<
  Exclude<Category, 'All'>,
  { gradient: string; badge: string; icon: typeof Trophy }
> = {
  Olympiad: {
    gradient: 'from-amber-500 via-yellow-500 to-orange-500',
    badge: 'bg-amber-100 text-amber-800 border-amber-200',
    icon: Trophy,
  },
  Academic: {
    gradient: 'from-blue-600 via-indigo-600 to-blue-700',
    badge: 'bg-blue-100 text-blue-800 border-blue-200',
    icon: BookOpen,
  },
  Sports: {
    gradient: 'from-emerald-500 via-green-500 to-teal-600',
    badge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    icon: SportsIcon,
  },
  Cultural: {
    gradient: 'from-rose-500 via-pink-500 to-fuchsia-600',
    badge: 'bg-rose-100 text-rose-800 border-rose-200',
    icon: Palette,
  },
};

function getCategoryConfig(category: string) {
  return (
    categoryConfig[category as Exclude<Category, 'All'>] || {
      gradient: 'from-slate-500 via-slate-600 to-slate-700',
      badge: 'bg-slate-100 text-slate-800 border-slate-200',
      icon: Award,
    }
  );
}

export default function AchievementsPage() {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState<Category>('All');
  const [yearFilter, setYearFilter] = useState<YearFilter>('all');

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from('achievements')
        .select('*')
        .order('year', { ascending: false })
        .order('created_at', { ascending: false });
      setAchievements((data as Achievement[]) || []);
      setLoading(false);
    })();
  }, []);

  const filteredAchievements = useMemo(() => {
    return achievements.filter((a) => {
      const matchesCategory =
        categoryFilter === 'All' || a.category === categoryFilter;
      const matchesYear =
        yearFilter === 'all' || a.year === parseInt(yearFilter, 10);
      return matchesCategory && matchesYear;
    });
  }, [achievements, categoryFilter, yearFilter]);

  // Build timeline data from filtered achievements grouped by year
  const timelineData = useMemo(() => {
    const grouped = new Map<number, Achievement[]>();
    filteredAchievements.forEach((a) => {
      const list = grouped.get(a.year) || [];
      list.push(a);
      grouped.set(a.year, list);
    });
    return Array.from(grouped.entries()).sort((a, b) => b[0] - a[0]);
  }, [filteredAchievements]);

  // Stats: counts per category (from full dataset)
  const stats = useMemo(() => {
    const counts: Record<string, number> = {
      Olympiad: 0,
      Academic: 0,
      Sports: 0,
      Cultural: 0,
    };
    achievements.forEach((a) => {
      if (counts[a.category] !== undefined) counts[a.category] += 1;
    });
    return counts;
  }, [achievements]);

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
                Celebrating Excellence
              </span>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
              Our Achievements
            </h1>
            <p className="text-lg md:text-xl text-white/80 mb-6 max-w-2xl">
              A testament to the hard work and dedication of our students and
              faculty across academics, sports, culture, and Olympiads.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Row */}
      <section className="py-12 bg-white border-b">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {(
              [
                { label: 'Olympiad', icon: Trophy },
                { label: 'Academic', icon: BookOpen },
                { label: 'Sports', icon: SportsIcon },
                { label: 'Cultural', icon: Palette },
              ] as const
            ).map(({ label, icon: Icon }) => {
              const config = getCategoryConfig(label);
              return (
                <div
                  key={label}
                  className="text-center p-4 rounded-xl bg-slate-50 border"
                >
                  <div
                    className={`w-12 h-12 mx-auto rounded-xl bg-gradient-to-br ${config.gradient} flex items-center justify-center mb-3`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-3xl font-bold font-serif text-slate-900">
                    {stats[label] || 0}
                  </div>
                  <div className="text-sm text-slate-500 mt-1">{label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Filters + Grid */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeader
            title="Browse Achievements"
            subtitle="Recognition"
          />

          {/* Filter Controls */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <Button
                  key={cat}
                  variant={categoryFilter === cat ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setCategoryFilter(cat)}
                  className={
                    categoryFilter === cat
                      ? 'bg-amber-600 hover:bg-amber-700 text-white'
                      : ''
                  }
                >
                  {cat}
                </Button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-slate-500" />
              <Select
                value={yearFilter}
                onValueChange={(v) => setYearFilter(v as YearFilter)}
              >
                <SelectTrigger className="w-[160px]">
                  <SelectValue placeholder="Select year" />
                </SelectTrigger>
                <SelectContent>
                  {YEARS.map((y) => (
                    <SelectItem key={y.value} value={y.value}>
                      {y.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Results count */}
          <div className="flex items-center gap-2 mb-6 text-sm text-slate-600">
            <Target className="w-4 h-4" />
            <span>
              Showing{' '}
              <span className="font-semibold text-slate-900">
                {filteredAchievements.length}
              </span>{' '}
              of{' '}
              <span className="font-semibold text-slate-900">
                {achievements.length}
              </span>{' '}
              achievements
            </span>
          </div>

          {/* Loading State */}
          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <Card key={i} className="overflow-hidden">
                  <Skeleton className="h-32 w-full rounded-none" />
                  <div className="p-6 space-y-3">
                    <Skeleton className="h-5 w-20" />
                    <Skeleton className="h-6 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                  </div>
                </Card>
              ))}
            </div>
          ) : filteredAchievements.length === 0 ? (
            /* Empty State */
            <div className="text-center py-20">
              <div className="w-20 h-20 mx-auto rounded-full bg-slate-100 flex items-center justify-center mb-6">
                <SearchX className="w-10 h-10 text-slate-400" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-slate-900 mb-2">
                No achievements found
              </h3>
              <p className="text-slate-500 mb-6 max-w-md mx-auto">
                No achievements match your current filter selection. Try
                adjusting the category or year filter.
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setCategoryFilter('All');
                  setYearFilter('all');
                }}
              >
                Clear all filters
              </Button>
            </div>
          ) : (
            /* Achievements Grid */
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAchievements.map((achievement, i) => {
                const config = getCategoryConfig(achievement.category);
                const Icon = config.icon;
                return (
                  <Reveal key={achievement.id} delay={i * 80}>
                    <Card className="overflow-hidden h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group">
                      {/* Gradient header (no image_url available) */}
                      <div
                        className={`relative h-32 bg-gradient-to-br ${config.gradient} flex items-center justify-center`}
                      >
                        <div className="absolute top-3 right-3">
                          <Badge className="bg-white/20 text-white border-white/30 backdrop-blur-sm">
                            {achievement.year}
                          </Badge>
                        </div>
                        <Icon className="w-12 h-12 text-white/90 group-hover:scale-110 transition-transform" />
                        {/* Gold accent bar */}
                        <div className="absolute bottom-0 left-0 right-0 h-1 bg-amber-400" />
                      </div>

                      <div className="p-6">
                        <Badge
                          variant="outline"
                          className={`mb-3 ${config.badge}`}
                        >
                          {achievement.category}
                        </Badge>
                        <h3 className="font-serif text-lg font-bold mb-2 line-clamp-2">
                          {achievement.title}
                        </h3>
                        {achievement.description && (
                          <p className="text-sm text-slate-600 line-clamp-3 mb-4">
                            {achievement.description}
                          </p>
                        )}
                        <div className="flex items-center gap-2 pt-3 border-t border-slate-100">
                          <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">
                            <User className="w-4 h-4 text-slate-500" />
                          </div>
                          <span className="text-sm font-medium text-slate-700">
                            {achievement.student_name || 'School Team'}
                          </span>
                        </div>
                      </div>
                    </Card>
                  </Reveal>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Timeline Section */}
      {!loading && filteredAchievements.length > 0 && (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 lg:px-8">
            <SectionHeader
              title="Achievement Timeline"
              subtitle="Journey"
            />
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-slate-200 md:-translate-x-1/2" />

              <div className="space-y-8">
                {timelineData.map(([year, items], yearIdx) => (
                  <Reveal
                    key={year}
                    delay={yearIdx * 100}
                    animation={yearIdx % 2 === 0 ? 'slide-in-left' : 'slide-in-right'}
                  >
                    <div
                      className={`relative pl-12 md:pl-0 ${
                        yearIdx % 2 === 0
                          ? 'md:pr-1/2 md:text-right'
                          : 'md:pl-1/2'
                      }`}
                    >
                      {/* Year dot */}
                      <div
                        className={`absolute left-0 md:left-1/2 top-2 w-8 h-8 rounded-full bg-amber-500 border-4 border-white shadow-md md:-translate-x-1/2 flex items-center justify-center ${
                          yearIdx % 2 === 0 ? 'md:left-1/2' : 'md:left-1/2'
                        }`}
                      >
                        <Medal className="w-4 h-4 text-white" />
                      </div>

                      <div
                        className={`inline-block ${
                          yearIdx % 2 === 0
                            ? 'md:mr-8'
                            : 'md:ml-8'
                        }`}
                      >
                        <div className="text-2xl font-bold font-serif text-amber-600 mb-3">
                          {year}
                        </div>
                        <div className="space-y-2">
                          {items.map((item) => {
                            const config = getCategoryConfig(item.category);
                            return (
                              <div
                                key={item.id}
                                className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-50 border text-sm ${
                                  yearIdx % 2 === 0 ? 'md:text-right' : ''
                                }`}
                              >
                                <Badge
                                  variant="outline"
                                  className={`shrink-0 ${config.badge}`}
                                >
                                  {item.category}
                                </Badge>
                                <span className="font-medium text-slate-800">
                                  {item.title}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
