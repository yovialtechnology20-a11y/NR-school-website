'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { AdminShell } from '@/components/admin-shell';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Newspaper,
  Calendar,
  Trophy,
  Mail,
  Image,
  Users,
  TrendingUp,
  ArrowRight,
} from 'lucide-react';
import type { Enquiry, NewsItem } from '@/lib/supabase';

export default function DashboardPage() {
  const [stats, setStats] = useState({
    news: 0,
    events: 0,
    achievements: 0,
    enquiries: 0,
    gallery: 0,
    faculty: 0,
  });
  const [recentEnquiries, setRecentEnquiries] = useState<Enquiry[]>([]);
  const [recentNews, setRecentNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const [news, events, achievements, enquiries, gallery, faculty] = await Promise.all([
        supabase.from('news').select('*', { count: 'exact', head: true }),
        supabase.from('events').select('*', { count: 'exact', head: true }),
        supabase.from('achievements').select('*', { count: 'exact', head: true }),
        supabase.from('enquiries').select('*', { count: 'exact', head: true }),
        supabase.from('gallery_albums').select('*', { count: 'exact', head: true }),
        supabase.from('faculty').select('*', { count: 'exact', head: true }),
      ]);

      setStats({
        news: news.count || 0,
        events: events.count || 0,
        achievements: achievements.count || 0,
        enquiries: enquiries.count || 0,
        gallery: gallery.count || 0,
        faculty: faculty.count || 0,
      });

      const [enqRes, newsRes] = await Promise.all([
        supabase.from('enquiries').select('*').order('created_at', { ascending: false }).limit(5),
        supabase.from('news').select('*').order('published_at', { ascending: false }).limit(5),
      ]);

      setRecentEnquiries((enqRes.data as Enquiry[]) || []);
      setRecentNews((newsRes.data as NewsItem[]) || []);
      setLoading(false);
    })();
  }, []);

  const statCards = [
    { label: 'News Posts', value: stats.news, icon: Newspaper, href: '/admin/dashboard/news', color: 'from-blue-500 to-blue-600' },
    { label: 'Events', value: stats.events, icon: Calendar, href: '/admin/dashboard/events', color: 'from-amber-500 to-amber-600' },
    { label: 'Achievements', value: stats.achievements, icon: Trophy, href: '/admin/dashboard/achievements', color: 'from-emerald-500 to-emerald-600' },
    { label: 'Enquiries', value: stats.enquiries, icon: Mail, href: '/admin/dashboard/enquiries', color: 'from-rose-500 to-rose-600' },
    { label: 'Gallery Albums', value: stats.gallery, icon: Image, href: '/admin/dashboard/gallery', color: 'from-purple-500 to-purple-600' },
    { label: 'Faculty Members', value: stats.faculty, icon: Users, href: '/admin/dashboard/faculty', color: 'from-cyan-500 to-cyan-600' },
  ];

  return (
    <AdminShell title="Dashboard Overview">
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
            {statCards.map((stat) => (
              <Link key={stat.label} href={stat.href}>
                <Card className="p-5 hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 group">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-3xl font-bold font-serif">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </Card>
              </Link>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-serif text-lg font-bold">Recent Enquiries</h2>
                <Link href="/admin/dashboard/enquiries">
                  <Button variant="ghost" size="sm">
                    View All <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
              </div>
              {recentEnquiries.length === 0 ? (
                <p className="text-muted-foreground text-sm">No enquiries yet.</p>
              ) : (
                <div className="space-y-3">
                  {recentEnquiries.map((enq) => (
                    <div key={enq.id} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                      <div className="w-10 h-10 rounded-full bg-gradient-blue-gold flex items-center justify-center text-white text-sm font-bold shrink-0">
                        {enq.name.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-sm truncate">{enq.name}</div>
                        <div className="text-xs text-muted-foreground truncate">
                          {enq.email || enq.phone || 'No contact'}
                        </div>
                      </div>
                      <span className="text-xs text-muted-foreground capitalize shrink-0">
                        {enq.type}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-serif text-lg font-bold">Recent News</h2>
                <Link href="/admin/dashboard/news">
                  <Button variant="ghost" size="sm">
                    View All <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
              </div>
              {recentNews.length === 0 ? (
                <p className="text-muted-foreground text-sm">No news posts yet.</p>
              ) : (
                <div className="space-y-3">
                  {recentNews.map((item) => (
                    <div key={item.id} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                        <Newspaper className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-sm truncate">{item.title}</div>
                        <div className="text-xs text-muted-foreground">
                          {new Date(item.published_at).toLocaleDateString()}
                        </div>
                      </div>
                      {item.pinned && (
                        <span className="text-xs text-gold font-medium shrink-0">Pinned</span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>

          <Card className="p-6 mt-6">
            <div className="flex items-center gap-3 mb-4">
              <TrendingUp className="w-5 h-5 text-primary" />
              <h2 className="font-serif text-lg font-bold">Quick Actions</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { label: 'Add News', href: '/admin/dashboard/news' },
                { label: 'Add Event', href: '/admin/dashboard/events' },
                { label: 'Add Achievement', href: '/admin/dashboard/achievements' },
                { label: 'View Enquiries', href: '/admin/dashboard/enquiries' },
              ].map((action) => (
                <Link key={action.label} href={action.href}>
                  <Button variant="outline" className="w-full justify-start">
                    {action.label}
                    <ArrowRight className="w-4 h-4 ml-auto" />
                  </Button>
                </Link>
              ))}
            </div>
          </Card>
        </>
      )}
    </AdminShell>
  );
}
