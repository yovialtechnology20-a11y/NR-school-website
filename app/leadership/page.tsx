'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  Briefcase,
  ChevronRight,
  GraduationCap,
  Linkedin,
  Mail,
  Quote,
  Sparkles,
  Star,
  Users,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { supabase } from '@/lib/supabase';
import type { Leader } from '@/lib/supabase';
import { Reveal } from '@/components/reveal';
import { SectionHeader } from '@/components/section-header';

// ---------------------------------------------------------------------------
// Static content & fallbacks
// ---------------------------------------------------------------------------

const LEADERSHIP_HERO_IMAGE =
  'https://images.pexels.com/photos/1516440/pexels-photo-1516440.jpeg?auto=compress&cs=tinysrgb&w=1600';

const FOUNDER_PHOTO =
  'https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg?auto=compress&cs=tinysrgb&w=800';

const CHAIRMAN_PHOTO =
  'https://images.pexels.com/photos/3760790/pexels-photo-3760790.jpeg?auto=compress&cs=tinysrgb&w=800';

const PRINCIPAL_PHOTO =
  'https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg?auto=compress&cs=tinysrgb&w=800';

interface FeaturedLeader {
  name: string;
  role: string;
  photo: string;
  message: string;
  bio: string;
  accent: string; // tailwind gradient classes for the avatar ring
}

const founder: FeaturedLeader = {
  name: 'Dr. N. R. Sharma',
  role: 'Founder & Mentor',
  photo: FOUNDER_PHOTO,
  message:
    'When I opened the doors of PACE NR in the year 2000, I had one dream — to build a school where children would learn to think, not just to memorise. Twenty-five years later, that dream lives on in every classroom, every laboratory, and every Olympiad medal our students bring home. Education, to me, is the most patient and the most powerful form of change there is.',
  bio: 'An educator at heart and an Olympiad mentor by calling, Dr. Sharma holds a doctorate in Mathematics Education and has guided over 3,000 students to competitive success. His philosophy of "patient rigour" — high expectations paired with genuine care — remains the foundation of everything we do at PACE NR.',
  accent: 'from-amber-400 to-amber-600',
};

const chairman: FeaturedLeader = {
  name: 'Mr. Rajeev Sharma',
  role: 'Chairman & Director',
  photo: CHAIRMAN_PHOTO,
  message:
    'A school is only as strong as the trust families place in it. At PACE NR, we honour that trust by investing relentlessly in our teachers, our infrastructure, and our students. We are not preparing children for an exam — we are preparing them for a life of purpose.',
  bio: 'With over two decades of leadership in education and educational technology, Mr. Sharma chairs the school&apos;s governing board and oversees strategy, infrastructure, and partnerships. An alumnus of IIM Bangalore, he believes that great schools are built one great teacher at a time.',
  accent: 'from-blue-500 to-blue-700',
};

const principal: FeaturedLeader = {
  name: 'Dr. Anjali Verma',
  role: 'Principal',
  photo: PRINCIPAL_PHOTO,
  message:
    'Every child who walks through our gate carries a spark. Our job — and our joy — is to protect that spark, feed it with knowledge and kindness, and watch it grow into a steady, confident light. I invite you to walk our corridors and feel that light for yourself.',
  bio: 'Dr. Verma brings twenty years of classroom and administrative experience to her role as Principal. A Gold Medallist in Educational Leadership, she oversees academics, student welfare, and faculty development, and is the driving force behind our Olympiad mentoring programme.',
  accent: 'from-emerald-500 to-emerald-700',
};

// Fallback leadership team shown when the database has no rows.
const fallbackTeam: Leader[] = [
  {
    id: 'fallback-1',
    name: 'Mr. Suresh Iyer',
    role: 'Vice Principal — Academics',
    bio: 'Leads our academic planning and Olympiad curriculum with over 18 years of teaching experience.',
    message: 'Rigour with warmth — that is the PACE NR way.',
    photo_url: null,
    sort_order: 1,
    category: 'academics',
    created_at: '',
  },
  {
    id: 'fallback-2',
    name: 'Mrs. Priya Nair',
    role: 'Head of Science & Olympiad Cell',
    bio: 'A National Olympiad mentor who has coached over 200 medal-winning students in Physics and Chemistry.',
    message: 'Curiosity is the first step on every champion&apos;s journey.',
    photo_url: null,
    sort_order: 2,
    category: 'olympiad',
    created_at: '',
  },
  {
    id: 'fallback-3',
    name: 'Mr. Arjun Mehta',
    role: 'Head of Mathematics',
    bio: 'An award-winning mathematics educator known for making abstract ideas intuitive and joyful.',
    message: 'Mathematics is a language — and every child can learn to speak it fluently.',
    photo_url: null,
    sort_order: 3,
    category: 'academics',
    created_at: '',
  },
  {
    id: 'fallback-4',
    name: 'Ms. Kavita Rao',
    role: 'Head of Student Welfare',
    bio: 'A trained counsellor dedicated to the emotional and social wellbeing of every student.',
    message: 'A child who feels safe is a child who can learn.',
    photo_url: null,
    sort_order: 4,
    category: 'welfare',
    created_at: '',
  },
];

// Deterministic colour palette for avatar placeholders.
const avatarPalette = [
  'from-blue-500 to-blue-700',
  'from-amber-400 to-amber-600',
  'from-emerald-500 to-emerald-700',
  'from-rose-500 to-rose-700',
  'from-violet-500 to-violet-700',
  'from-cyan-500 to-cyan-700',
  'from-orange-500 to-orange-700',
  'from-teal-500 to-teal-700',
];

function initialsOf(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function LeadershipPage() {
  const [leaders, setLeaders] = useState<Leader[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { data, error } = await supabase
          .from('leadership')
          .select('*')
          .order('sort_order', { ascending: true });

        if (cancelled) return;
        if (error) {
          setLeaders(fallbackTeam);
        } else {
          setLeaders((data as Leader[] | null) ?? fallbackTeam);
        }
      } catch {
        if (!cancelled) setLeaders(fallbackTeam);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const team = leaders.length > 0 ? leaders : fallbackTeam;

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative h-[65vh] min-h-[460px] overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${LEADERSHIP_HERO_IMAGE})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-navy/90 via-navy/75 to-primary/60" />

        <div className="container mx-auto px-4 lg:px-8 h-full flex items-center relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 animate-fade-in-up">
              <Users className="w-4 h-4 text-gold" />
              <span className="text-white text-sm font-medium">
                The People Behind PACE NR
              </span>
            </div>
            <h1
              className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 animate-fade-in-up"
              style={{ animationDelay: '0.1s' }}
            >
              Founder &amp; Leadership
            </h1>
            <p
              className="text-lg md:text-xl text-white/80 mb-8 max-w-2xl animate-fade-in-up"
              style={{ animationDelay: '0.2s' }}
            >
              Great schools are built by great people. Meet the educators and
              mentors who have shaped PACE NR Olympiad School for over two
              decades.
            </p>
            <div
              className="flex flex-wrap gap-4 animate-fade-in-up"
              style={{ animationDelay: '0.3s' }}
            >
              <Link href="#founder">
                <Button
                  size="lg"
                  className="bg-gold text-navy hover:bg-gold-dark text-base px-8 shadow-glow"
                >
                  Meet Our Founder
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link href="/about">
                <Button
                  size="lg"
                  variant="outline"
                  className="text-base px-8 bg-white/10 border-white/30 text-white hover:bg-white/20"
                >
                  About the School
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Founder */}
      <section id="founder" className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeader
            title="Our Founder"
            subtitle="The Visionary"
            description="The educator whose dream became PACE NR Olympiad School."
          />
          <Reveal>
            <Card className="overflow-hidden border-gold/20 shadow-card-hover">
              <div className="grid lg:grid-cols-5 gap-0">
                {/* Photo */}
                <div className="lg:col-span-2 relative">
                  <div className="aspect-square lg:h-full min-h-[320px] relative overflow-hidden">
                    <img
                      src={founder.photo}
                      alt={founder.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent lg:bg-gradient-to-r" />
                    <div className="absolute bottom-4 left-4 right-4 lg:hidden">
                      <Badge className="bg-gold text-navy border-0">
                        {founder.role}
                      </Badge>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="lg:col-span-3 p-8 lg:p-12 flex flex-col justify-center">
                  <div className="hidden lg:block mb-4">
                    <Badge className="bg-gold/20 text-gold-dark border-gold/30">
                      {founder.role}
                    </Badge>
                  </div>
                  <h3 className="font-serif text-3xl md:text-4xl font-bold mb-6">
                    {founder.name}
                  </h3>

                  <div className="relative pl-8 mb-6">
                    <Quote className="absolute left-0 top-0 w-6 h-6 text-gold/50" />
                    <p className="text-muted-foreground italic leading-relaxed text-lg">
                      {founder.message}
                    </p>
                  </div>

                  <p className="text-muted-foreground leading-relaxed mb-8">
                    {founder.bio}
                  </p>

                  <div className="flex flex-wrap gap-3">
                    <Button variant="outline" size="sm">
                      <Award className="w-4 h-4 mr-2 text-gold" />
                      25+ Years of Service
                    </Button>
                    <Button variant="outline" size="sm">
                      <GraduationCap className="w-4 h-4 mr-2 text-gold" />
                      Ph.D., Mathematics Education
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </Reveal>
        </div>
      </section>

      {/* Chairman & Principal */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeader
            title="Chairman &amp; Principal"
            subtitle="Leadership"
            description="The stewards who carry the founder&apos;s vision forward every day."
          />
          <div className="grid lg:grid-cols-2 gap-8">
            {[chairman, principal].map((person, i) => (
              <Reveal key={person.name} delay={i * 150}>
                <Card className="overflow-hidden h-full hover:shadow-card-hover transition-all duration-300 group">
                  <div className="grid sm:grid-cols-5 gap-0">
                    <div className="sm:col-span-2 relative">
                      <div className="aspect-square sm:h-full min-h-[260px] overflow-hidden">
                        <img
                          src={person.photo}
                          alt={person.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    </div>
                    <div className="sm:col-span-3 p-6 lg:p-8 flex flex-col justify-center">
                      <Badge className="self-start mb-3 bg-primary/10 text-primary border-primary/20">
                        {person.role}
                      </Badge>
                      <h3 className="font-serif text-2xl font-bold mb-4">
                        {person.name}
                      </h3>
                      <div className="relative pl-7 mb-4">
                        <Quote className="absolute left-0 top-0 w-5 h-5 text-gold/50" />
                        <p className="text-muted-foreground italic leading-relaxed text-sm">
                          {person.message}
                        </p>
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {person.bio}
                      </p>
                    </div>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership team grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeader
            title="Our Leadership Team"
            subtitle="Educators &amp; Mentors"
            description="The dedicated faculty members who mentor, inspire, and guide our students every single day."
          />

          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <Card key={i} className="p-6 animate-pulse">
                  <div className="w-24 h-24 mx-auto rounded-full bg-muted mb-4" />
                  <div className="h-4 bg-muted rounded mb-2" />
                  <div className="h-3 bg-muted rounded w-2/3 mx-auto mb-4" />
                  <div className="h-3 bg-muted rounded mb-2" />
                  <div className="h-3 bg-muted rounded" />
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {team.map((leader, i) => {
                const palette =
                  avatarPalette[i % avatarPalette.length];
                return (
                  <Reveal key={leader.id} delay={i * 80} animation="scale-in">
                    <Card className="p-6 h-full text-center hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 group">
                      {/* Avatar */}
                      <div className="relative w-24 h-24 mx-auto mb-4">
                        {leader.photo_url ? (
                          <img
                            src={leader.photo_url}
                            alt={leader.name}
                            className="w-24 h-24 rounded-full object-cover ring-4 ring-gold/20 group-hover:ring-gold/40 transition-all"
                          />
                        ) : (
                          <div
                            className={`w-24 h-24 rounded-full bg-gradient-to-br ${palette} flex items-center justify-center text-white text-2xl font-bold font-serif ring-4 ring-gold/20 group-hover:ring-gold/40 transition-all`}
                          >
                            {initialsOf(leader.name)}
                          </div>
                        )}
                      </div>

                      <h3 className="font-serif text-lg font-bold mb-1">
                        {leader.name}
                      </h3>
                      <p className="text-gold-dark text-sm font-medium mb-3">
                        {leader.role}
                      </p>

                      {leader.message && (
                        <div className="relative pl-5 mb-3 text-left">
                          <Quote className="absolute left-0 top-0 w-3 h-3 text-gold/40" />
                          <p className="text-muted-foreground italic text-xs leading-relaxed line-clamp-2">
                            {leader.message}
                          </p>
                        </div>
                      )}

                      {leader.bio && (
                        <p className="text-muted-foreground text-xs leading-relaxed line-clamp-3">
                          {leader.bio}
                        </p>
                      )}
                    </Card>
                  </Reveal>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Inspirational quote band */}
      <section className="py-20 bg-gradient-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-64 h-64 rounded-full bg-gold blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full bg-primary blur-3xl" />
        </div>
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <Reveal>
            <div className="max-w-3xl mx-auto text-center">
              <Quote className="w-12 h-12 text-gold/40 mx-auto mb-6" />
              <p className="font-serif text-2xl md:text-3xl font-medium leading-relaxed mb-6">
                &ldquo;The influence of a great teacher can never be erased. At
                PACE NR, we are proud to be a team of such teachers — and prouder
                still of the students who carry our lessons far beyond these
                walls.&rdquo;
              </p>
              <div className="flex items-center justify-center gap-1 mb-2">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-gold text-gold" />
                ))}
              </div>
              <p className="text-white/70 text-sm">
                — The PACE NR Leadership Team
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <Reveal>
            <Card className="p-8 md:p-12 bg-gradient-blue-gold text-white border-0 overflow-hidden relative">
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white blur-3xl" />
              </div>
              <div className="relative z-10 grid md:grid-cols-3 gap-8 items-center">
                <div className="md:col-span-2">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4">
                    <Sparkles className="w-4 h-4 text-gold" />
                    <span className="text-white text-sm font-medium">
                      Admissions Open for 2025-26
                    </span>
                  </div>
                  <h2 className="font-serif text-2xl md:text-3xl font-bold mb-3">
                    Meet Our Team in Person
                  </h2>
                  <p className="text-white/90 leading-relaxed">
                    The best way to understand PACE NR is to visit us. Schedule a
                    campus tour, meet our faculty, and see our classrooms in
                    action.
                  </p>
                </div>
                <div className="flex flex-col gap-3">
                  <Link href="/admissions">
                    <Button
                      size="lg"
                      className="w-full bg-white text-primary hover:bg-white/90"
                    >
                      Apply for Admission
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                  <Link href="/contact">
                    <Button
                      size="lg"
                      variant="outline"
                      className="w-full bg-white/10 border-white/30 text-white hover:bg-white/20"
                    >
                      <Mail className="w-4 h-4 mr-2" />
                      Schedule a Visit
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
