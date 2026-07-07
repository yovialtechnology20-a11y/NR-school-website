'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  GraduationCap,
  Trophy,
  Users,
  Calendar,
  Medal,
  TrendingUp,
  BookOpen,
  Award,
  Microscope,
  Laptop,
  Heart,
  Star,
  Quote,
  ChevronRight,
  Download,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { supabase } from '@/lib/supabase';
import type {
  NewsItem,
  EventItem,
  Testimonial,
  Statistic,
  SiteSetting,
} from '@/lib/supabase';
import { AnimatedCounter } from '@/components/animated-counter';
import { Reveal } from '@/components/reveal';
import { SectionHeader } from '@/components/section-header';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  GraduationCap,
  Users,
  Trophy,
  Calendar,
  Medal,
  TrendingUp,
};

const heroImages = [
  'https://images.pexels.com/photos/8617715/pexels-photo-8617715.jpeg?auto=compress&cs=tinysrgb&w=1600',
  'https://images.pexels.com/photos/8617860/pexels-photo-8617860.jpeg?auto=compress&cs=tinysrgb&w=1600',
  'https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=1600',
];

const highlights = [
  {
    icon: Medal,
    title: 'Olympiad Excellence',
    description: 'Specialized coaching for National & International Olympiads with proven results.',
  },
  {
    icon: Laptop,
    title: 'Smart Classrooms',
    description: 'Interactive digital boards and modern technology for enhanced learning.',
  },
  {
    icon: Microscope,
    title: 'Modern Labs',
    description: 'Well-equipped science, computer, and robotics laboratories.',
  },
  {
    icon: Heart,
    title: 'Holistic Development',
    description: 'Focus on academics, sports, arts, and character building.',
  },
];

const quickLinks = [
  { href: '/admissions', title: 'Admissions', icon: GraduationCap, color: 'from-blue-600 to-blue-700' },
  { href: '/gallery', title: 'Gallery', icon: BookOpen, color: 'from-amber-500 to-amber-600' },
  { href: '/achievements', title: 'Achievements', icon: Trophy, color: 'from-emerald-600 to-emerald-700' },
  { href: '/contact', title: 'Contact', icon: Users, color: 'from-rose-500 to-rose-600' },
];

export default function HomePage() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [events, setEvents] = useState<EventItem[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [stats, setStats] = useState<Statistic[]>([]);
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [heroIndex, setHeroIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    (async () => {
      const [newsRes, eventsRes, testimonialsRes, statsRes, settingsRes] =
        await Promise.all([
          supabase
            .from('news')
            .select('*')
            .eq('published', true)
            .order('published_at', { ascending: false })
            .limit(3),
          supabase
            .from('events')
            .select('*')
            .gte('date', new Date().toISOString().split('T')[0])
            .order('date', { ascending: true })
            .limit(4),
          supabase
            .from('testimonials')
            .select('*')
            .order('sort_order', { ascending: true })
            .limit(5),
          supabase
            .from('statistics')
            .select('*')
            .order('sort_order', { ascending: true }),
          supabase.from('site_settings').select('*'),
        ]);

      setNews((newsRes.data as NewsItem[]) || []);
      setEvents((eventsRes.data as EventItem[]) || []);
      setTestimonials((testimonialsRes.data as Testimonial[]) || []);
      setStats((statsRes.data as Statistic[]) || []);
      const settingsMap: Record<string, string> = {};
      (settingsRes.data as SiteSetting[] | null)?.forEach((s) => {
        if (s.value) settingsMap[s.key] = s.value;
      });
      setSettings(settingsMap);
      setLoading(false);
    })();
  }, []);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] overflow-hidden">
        {/* Background images */}
        {heroImages.map((img, i) => (
          <div
            key={i}
            className="absolute inset-0 transition-opacity duration-1000"
            style={{
              opacity: i === heroIndex ? 1 : 0,
              backgroundImage: `url(${img})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-br from-navy/90 via-navy/70 to-primary/60" />

        {/* Animated particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 rounded-full bg-gold/30 animate-float"
              style={{
                left: `${15 + i * 15}%`,
                top: `${20 + (i % 3) * 25}%`,
                animationDelay: `${i * 0.5}s`,
                animationDuration: `${4 + i}s`,
              }}
            />
          ))}
        </div>

        <div className="container mx-auto px-4 lg:px-8 h-full flex items-center relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 animate-fade-in-up">
              <Sparkles className="w-4 h-4 text-gold" />
              <span className="text-white text-sm font-medium">
                Admissions Open for 2025-26
              </span>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              {settings.hero_title || 'Excellence in Education. Champions in Olympiads.'}
            </h1>
            <p className="text-lg md:text-xl text-white/80 mb-8 max-w-2xl animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              {settings.hero_subtitle ||
                'Nurturing young minds with world-class education, Olympiad coaching, and character building since 2000.'}
            </p>
            <div className="flex flex-wrap gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <Link href="/admissions">
                <Button size="lg" className="bg-gold text-navy hover:bg-gold-dark text-base px-8 shadow-glow">
                  Apply for Admission
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link href="/about">
                <Button size="lg" variant="outline" className="text-base px-8 bg-white/10 border-white/30 text-white hover:bg-white/20">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
          <div className="w-6 h-10 rounded-full border-2 border-white/40 flex items-start justify-center p-1">
            <div className="w-1 h-2 rounded-full bg-white/60 animate-bounce" />
          </div>
        </div>
      </section>

      {/* Welcome Message */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <Reveal animation="slide-in-left">
              <div className="relative">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-card-hover">
                  <img
                    src="https://images.pexels.com/photos/8617715/pexels-photo-8617715.jpeg?auto=compress&cs=tinysrgb&w=1200"
                    alt="Students at PACE NR Olympiad"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 bg-gradient-blue-gold rounded-2xl p-6 text-white shadow-glow hidden md:block">
                  <div className="text-4xl font-bold font-serif">25+</div>
                  <div className="text-sm">Years of Excellence</div>
                </div>
              </div>
            </Reveal>
            <Reveal animation="slide-in-right">
              <div>
                <div className="inline-flex items-center gap-2 mb-3">
                  <span className="h-px w-8 bg-gold" />
                  <span className="text-gold text-sm font-semibold uppercase tracking-widest">
                    Welcome
                  </span>
                </div>
                <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
                  Welcome to PACE NR Olympiad School
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                  {settings.welcome_message ||
                    'Welcome to PACE NR Olympiad School, where academic excellence meets holistic development. For over 25 years, we have been shaping future leaders, innovators, and Olympiad champions through our commitment to quality education and personalized mentorship.'}
                </p>
                <div className="grid grid-cols-2 gap-4 mb-8">
                  {[
                    { icon: Award, label: 'Award-Winning Faculty' },
                    { icon: Medal, label: 'Olympiad Champions' },
                    { icon: Laptop, label: 'Smart Classrooms' },
                    { icon: Heart, label: 'Caring Environment' },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <item.icon className="w-5 h-5 text-primary" />
                      </div>
                      <span className="text-sm font-medium">{item.label}</span>
                    </div>
                  ))}
                </div>
                <Link href="/about">
                  <Button className="bg-gradient-blue-gold text-white">
                    Discover More About Us
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeader title="Why Choose PACE NR Olympiad" subtitle="Our Highlights" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item, i) => (
              <Reveal key={item.title} delay={i * 100}>
                <Card className="p-6 h-full hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 group">
                  <div className="w-14 h-14 rounded-xl bg-gradient-blue-gold flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <item.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-serif text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.description}
                  </p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickLinks.map((link, i) => (
              <Reveal key={link.href} delay={i * 100}>
                <Link href={link.href}>
                  <div className={`relative h-48 rounded-2xl overflow-hidden bg-gradient-to-br ${link.color} group cursor-pointer`}>
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                      <link.icon className="w-12 h-12 mb-3 group-hover:scale-110 transition-transform" />
                      <h3 className="font-serif text-2xl font-bold">{link.title}</h3>
                      <div className="mt-2 flex items-center gap-1 text-sm opacity-80 group-hover:opacity-100 transition-opacity">
                        Explore <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-20 bg-gradient-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-64 h-64 rounded-full bg-gold blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full bg-primary blur-3xl" />
        </div>
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <SectionHeader title="Our Achievements in Numbers" subtitle="Statistics" className="[&_h2]:text-white" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {stats.length > 0 ? (
              stats.map((stat, i) => {
                const Icon = (stat.icon && iconMap[stat.icon]) || Award;
                return (
                  <Reveal key={stat.id} delay={i * 80} animation="scale-in">
                    <div className="text-center">
                      <div className="w-16 h-16 mx-auto rounded-2xl bg-white/10 flex items-center justify-center mb-4 hover:bg-gold hover:text-navy transition-colors">
                        <Icon className="w-8 h-8" />
                      </div>
                      <div className="text-4xl font-bold font-serif text-gold mb-1">
                        <AnimatedCounter value={stat.value} suffix="+" />
                      </div>
                      <div className="text-sm text-white/70">{stat.label}</div>
                    </div>
                  </Reveal>
                );
              })
            ) : (
              <div className="col-span-full text-center text-white/50">Loading statistics...</div>
            )}
          </div>
        </div>
      </section>

      {/* News & Events */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* News */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <div className="inline-flex items-center gap-2 mb-2">
                    <span className="h-px w-8 bg-gold" />
                    <span className="text-gold text-sm font-semibold uppercase tracking-widest">
                      Updates
                    </span>
                  </div>
                  <h2 className="font-serif text-3xl font-bold">Latest News & Announcements</h2>
                </div>
                <Link href="/events">
                  <Button variant="ghost" className="text-primary">
                    View All <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
              </div>
              <div className="space-y-4">
                {loading ? (
                  <div className="text-muted-foreground">Loading news...</div>
                ) : news.length === 0 ? (
                  <div className="text-muted-foreground">No news available.</div>
                ) : (
                  news.map((item, i) => (
                    <Reveal key={item.id} delay={i * 100} animation="slide-in-left">
                      <Card className="p-5 hover:shadow-card-hover transition-all duration-300 group cursor-pointer">
                        <div className="flex gap-4">
                          <div className="w-16 h-16 rounded-xl bg-gradient-blue-gold flex flex-col items-center justify-center text-white shrink-0">
                            <span className="text-xs uppercase">
                              {new Date(item.published_at).toLocaleDateString('en-US', { month: 'short' })}
                            </span>
                            <span className="text-2xl font-bold">
                              {new Date(item.published_at).getDate()}
                            </span>
                          </div>
                          <div className="flex-1">
                            <Badge variant="secondary" className="mb-2 text-xs">
                              {item.category}
                            </Badge>
                            <h3 className="font-serif text-lg font-bold mb-1 group-hover:text-primary transition-colors">
                              {item.title}
                            </h3>
                            <p className="text-muted-foreground text-sm line-clamp-2">
                              {item.excerpt || item.body}
                            </p>
                          </div>
                        </div>
                      </Card>
                    </Reveal>
                  ))
                )}
              </div>
            </div>

            {/* Events */}
            <div>
              <div className="mb-8">
                <div className="inline-flex items-center gap-2 mb-2">
                  <span className="h-px w-8 bg-gold" />
                  <span className="text-gold text-sm font-semibold uppercase tracking-widest">
                    Calendar
                  </span>
                </div>
                <h2 className="font-serif text-3xl font-bold">Upcoming Events</h2>
              </div>
              <div className="space-y-3">
                {loading ? (
                  <div className="text-muted-foreground">Loading events...</div>
                ) : events.length === 0 ? (
                  <div className="text-muted-foreground">No upcoming events.</div>
                ) : (
                  events.map((event, i) => (
                    <Reveal key={event.id} delay={i * 100} animation="slide-in-right">
                      <Card className="p-4 hover:shadow-card-hover transition-all duration-300 group">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                            <Calendar className="w-6 h-6 text-primary" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-sm truncate group-hover:text-primary transition-colors">
                              {event.title}
                            </h3>
                            <p className="text-xs text-muted-foreground">
                              {new Date(event.date).toLocaleDateString('en-US', {
                                day: 'numeric',
                                month: 'long',
                                year: 'numeric',
                              })}
                              {event.location && ` • ${event.location}`}
                            </p>
                          </div>
                        </div>
                      </Card>
                    </Reveal>
                  ))
                )}
              </div>
              <Link href="/events">
                <Button variant="outline" className="w-full mt-4">
                  View All Events
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeader title="What Parents & Students Say" subtitle="Testimonials" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.length > 0 ? (
              testimonials.slice(0, 6).map((testimonial, i) => (
                <Reveal key={testimonial.id} delay={i * 100}>
                  <Card className="p-6 h-full hover:shadow-card-hover transition-all duration-300">
                    <Quote className="w-10 h-10 text-gold/30 mb-4" />
                    <p className="text-muted-foreground leading-relaxed mb-4 italic">
                      &ldquo;{testimonial.quote}&rdquo;
                    </p>
                    <div className="flex items-center gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, j) => (
                        <Star key={j} className="w-4 h-4 fill-gold text-gold" />
                      ))}
                    </div>
                    <div className="flex items-center gap-3 pt-4 border-t">
                      <div className="w-10 h-10 rounded-full bg-gradient-blue-gold flex items-center justify-center text-white font-bold">
                        {testimonial.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-semibold text-sm">{testimonial.name}</div>
                        <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                      </div>
                    </div>
                  </Card>
                </Reveal>
              ))
            ) : (
              <div className="col-span-full text-center text-muted-foreground">Loading testimonials...</div>
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-gold blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-primary blur-3xl" />
        </div>
        <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center">
          <Reveal>
            <div className="max-w-2xl mx-auto">
              <h2 className="font-serif text-3xl md:text-5xl font-bold mb-6">
                Ready to Begin Your Child&apos;s Journey to Excellence?
              </h2>
              <p className="text-white/70 text-lg mb-8">
                Join the PACE NR Olympiad family and give your child the gift of world-class
                education, Olympiad coaching, and holistic development.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Link href="/admissions">
                  <Button size="lg" className="bg-gold text-navy hover:bg-gold-dark text-base px-8">
                    Apply for Admission
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button size="lg" variant="outline" className="text-base px-8 bg-white/10 border-white/30 text-white hover:bg-white/20">
                    Contact Us
                  </Button>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
