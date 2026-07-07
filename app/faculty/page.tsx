'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  GraduationCap,
  Mail,
  Search,
  SearchX,
  Sparkles,
  Users,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { supabase } from '@/lib/supabase';
import type { Faculty } from '@/lib/supabase';
import { Reveal } from '@/components/reveal';
import { SectionHeader } from '@/components/section-header';

const HERO_IMAGE =
  'https://images.pexels.com/photos/8197534/pexels-photo-8197534.jpeg?auto=compress&cs=tinysrgb&w=1600';

type Department =
  | 'All'
  | 'Mathematics'
  | 'Science'
  | 'English'
  | 'Computer Science'
  | 'Sports';

const DEPARTMENTS: Department[] = [
  'All',
  'Mathematics',
  'Science',
  'English',
  'Computer Science',
  'Sports',
];

const departmentBadge: Record<string, string> = {
  Mathematics: 'bg-blue-100 text-blue-800 border-blue-200',
  Science: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  English: 'bg-rose-100 text-rose-800 border-rose-200',
  'Computer Science': 'bg-indigo-100 text-indigo-800 border-indigo-200',
  Sports: 'bg-orange-100 text-orange-800 border-orange-200',
};

const avatarGradients: string[] = [
  'from-amber-400 to-orange-500',
  'from-blue-500 to-indigo-600',
  'from-emerald-500 to-teal-600',
  'from-rose-500 to-pink-600',
  'from-violet-500 to-purple-600',
  'from-cyan-500 to-blue-600',
  'from-lime-500 to-green-600',
  'from-fuchsia-500 to-pink-600',
];

function getDepartmentBadgeClass(dept: string): string {
  return (
    departmentBadge[dept] || 'bg-slate-100 text-slate-800 border-slate-200'
  );
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0 || !parts[0]) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function pickGradient(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return avatarGradients[hash % avatarGradients.length];
}

// Fallback faculty shown when the database has no rows.
const fallbackFaculty: Faculty[] = [
  {
    id: 'fallback-1',
    name: 'Dr. Anjali Verma',
    designation: 'Principal & Mathematics Mentor',
    department: 'Mathematics',
    qualifications: 'Ph.D. (Mathematics), M.Sc., B.Ed.',
    bio: 'Twenty years of teaching and leadership experience; Gold Medallist in Educational Leadership and the driving force behind our Olympiad mentoring programme.',
    photo_url: null,
    email: 'principal@pacenr.edu',
    sort_order: 1,
    created_at: '',
    updated_at: '',
  },
  {
    id: 'fallback-2',
    name: 'Mr. Arjun Mehta',
    designation: 'Head of Mathematics',
    department: 'Mathematics',
    qualifications: 'M.Sc. (Mathematics), B.Ed.',
    bio: 'An award-winning mathematics educator known for making abstract ideas intuitive and joyful for every learner.',
    photo_url: null,
    email: 'a.mehta@pacenr.edu',
    sort_order: 2,
    created_at: '',
    updated_at: '',
  },
  {
    id: 'fallback-3',
    name: 'Mrs. Priya Nair',
    designation: 'Head of Science & Olympiad Cell',
    department: 'Science',
    qualifications: 'M.Sc. (Physics), B.Ed.',
    bio: 'A National Olympiad mentor who has coached over 200 medal-winning students in Physics and Chemistry.',
    photo_url: null,
    email: 'p.nair@pacenr.edu',
    sort_order: 3,
    created_at: '',
    updated_at: '',
  },
  {
    id: 'fallback-4',
    name: 'Dr. Rajesh Kumar',
    designation: 'Senior Chemistry Faculty',
    department: 'Science',
    qualifications: 'Ph.D. (Chemistry), M.Sc., B.Ed.',
    bio: 'A research chemist turned educator who brings the laboratory alive with real-world experiments and inquiry.',
    photo_url: null,
    email: 'r.kumar@pacenr.edu',
    sort_order: 4,
    created_at: '',
    updated_at: '',
  },
  {
    id: 'fallback-5',
    name: 'Ms. Kavita Rao',
    designation: 'Head of English',
    department: 'English',
    qualifications: 'M.A. (English Literature), B.Ed.',
    bio: 'A passionate reader and writer who nurtures confident communicators and thoughtful literary critics.',
    photo_url: null,
    email: 'k.rao@pacenr.edu',
    sort_order: 5,
    created_at: '',
    updated_at: '',
  },
  {
    id: 'fallback-6',
    name: 'Mr. Sanjay Gupta',
    designation: 'Head of Computer Science',
    department: 'Computer Science',
    qualifications: 'M.Tech (CSE), B.Ed.',
    bio: 'A software engineer turned teacher who leads our coding clubs and robotics programme.',
    photo_url: null,
    email: 's.gupta@pacenr.edu',
    sort_order: 6,
    created_at: '',
    updated_at: '',
  },
  {
    id: 'fallback-7',
    name: 'Mr. Vikram Singh',
    designation: 'Sports Director',
    department: 'Sports',
    qualifications: 'M.P.Ed., NIS Certified Coach',
    bio: 'A national-level athlete and certified coach who builds discipline and team spirit on and off the field.',
    photo_url: null,
    email: 'v.singh@pacenr.edu',
    sort_order: 7,
    created_at: '',
    updated_at: '',
  },
  {
    id: 'fallback-8',
    name: 'Ms. Sneha Patil',
    designation: 'English & Soft Skills Faculty',
    department: 'English',
    qualifications: 'M.A. (English), B.Ed., CELTA',
    bio: 'Combines literature with communication and soft-skills training to help students express themselves with confidence.',
    photo_url: null,
    email: 's.patil@pacenr.edu',
    sort_order: 8,
    created_at: '',
    updated_at: '',
  },
];

export default function FacultyPage() {
  const [faculty, setFaculty] = useState<Faculty[]>([]);
  const [loading, setLoading] = useState(true);
  const [department, setDepartment] = useState<Department>('All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from('faculty')
        .select('*')
        .order('sort_order', { ascending: true })
        .order('name', { ascending: true });
      const rows = (data as Faculty[]) || [];
      setFaculty(rows.length > 0 ? rows : fallbackFaculty);
      setLoading(false);
    })();
  }, []);

  const filteredFaculty = useMemo(() => {
    const q = search.trim().toLowerCase();
    return faculty.filter((f) => {
      const matchesDept =
        department === 'All' || f.department === department;
      const matchesSearch =
        !q ||
        f.name.toLowerCase().includes(q) ||
        (f.designation || '').toLowerCase().includes(q) ||
        (f.qualifications || '').toLowerCase().includes(q) ||
        (f.bio || '').toLowerCase().includes(q) ||
        f.department.toLowerCase().includes(q);
      return matchesDept && matchesSearch;
    });
  }, [faculty, department, search]);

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
                Meet Our Educators
              </span>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
              Our Faculty
            </h1>
            <p className="text-lg md:text-xl text-white/80 mb-6 max-w-2xl">
              Experienced, passionate, and dedicated mentors who shape every
              student&apos;s journey at PACE NR Olympiad School.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-white border-b">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="text-center p-4 rounded-xl bg-slate-50 border">
              <div className="w-12 h-12 mx-auto rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center mb-3">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div className="text-3xl font-bold font-serif text-slate-900">
                {loading ? '—' : faculty.length}
              </div>
              <div className="text-sm text-slate-500 mt-1">Total Faculty</div>
            </div>
            <div className="text-center p-4 rounded-xl bg-slate-50 border">
              <div className="w-12 h-12 mx-auto rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mb-3">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <div className="text-3xl font-bold font-serif text-slate-900">
                {DEPARTMENTS.length - 1}
              </div>
              <div className="text-sm text-slate-500 mt-1">Departments</div>
            </div>
            <div className="text-center p-4 rounded-xl bg-slate-50 border col-span-2 md:col-span-1">
              <div className="w-12 h-12 mx-auto rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center mb-3">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div className="text-3xl font-bold font-serif text-slate-900">
                15+
              </div>
              <div className="text-sm text-slate-500 mt-1">Years of Mentoring</div>
            </div>
          </div>
        </div>
      </section>

      {/* Faculty Grid */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeader
            title="Meet the Team"
            subtitle="Educators"
            description="Filter by department or search by name to find a faculty member."
          />

          {/* Search */}
          <div className="relative max-w-xl mx-auto mb-8">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <Input
              type="search"
              placeholder="Search faculty by name, designation, or qualification..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Department filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {DEPARTMENTS.map((dept) => (
              <Button
                key={dept}
                variant={department === dept ? 'default' : 'outline'}
                size="sm"
                onClick={() => setDepartment(dept)}
                className={
                  department === dept
                    ? 'bg-amber-600 hover:bg-amber-700 text-white'
                    : ''
                }
              >
                {dept}
              </Button>
            ))}
          </div>

          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <Card key={i} className="p-6">
                  <div className="flex flex-col items-center text-center space-y-3">
                    <Skeleton className="h-20 w-20 rounded-full" />
                    <Skeleton className="h-5 w-32" />
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                  </div>
                </Card>
              ))}
            </div>
          ) : filteredFaculty.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-20 h-20 mx-auto rounded-full bg-slate-100 flex items-center justify-center mb-6">
                <SearchX className="w-10 h-10 text-slate-400" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-slate-900 mb-2">
                No faculty found
              </h3>
              <p className="text-slate-500 mb-6 max-w-md mx-auto">
                No faculty members match your current search or department
                filter. Try adjusting your selection.
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setDepartment('All');
                  setSearch('');
                }}
              >
                Clear filters
              </Button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredFaculty.map((member, i) => (
                <Reveal key={member.id} delay={i * 70}>
                  <Card className="p-6 h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col items-center text-center">
                    {/* Avatar */}
                    {member.photo_url ? (
                      <div className="w-20 h-20 rounded-full overflow-hidden ring-4 ring-amber-100 mb-4">
                        <img
                          src={member.photo_url}
                          alt={member.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div
                        className={`w-20 h-20 rounded-full bg-gradient-to-br ${pickGradient(
                          member.name
                        )} ring-4 ring-amber-100 mb-4 flex items-center justify-center`}
                      >
                        <span className="text-2xl font-bold text-white">
                          {getInitials(member.name)}
                        </span>
                      </div>
                    )}

                    <h3 className="font-serif text-lg font-bold mb-1">
                      {member.name}
                    </h3>
                    {member.designation && (
                      <p className="text-sm text-amber-700 font-medium mb-2">
                        {member.designation}
                      </p>
                    )}
                    <Badge
                      variant="outline"
                      className={`mb-3 ${getDepartmentBadgeClass(
                        member.department
                      )}`}
                    >
                      {member.department}
                    </Badge>
                    {member.qualifications && (
                      <p className="text-xs text-slate-500 mb-3 flex items-center gap-1.5">
                        <GraduationCap className="w-3.5 h-3.5" />
                        {member.qualifications}
                      </p>
                    )}
                    {member.bio && (
                      <p className="text-sm text-slate-600 line-clamp-4 mb-4">
                        {member.bio}
                      </p>
                    )}
                    {member.email && (
                      <a
                        href={`mailto:${member.email}`}
                        className="mt-auto inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-amber-700 transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        {member.email}
                      </a>
                    )}
                  </Card>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
