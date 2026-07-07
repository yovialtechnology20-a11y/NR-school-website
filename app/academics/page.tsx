'use client';

import { useState } from 'react';
import {
  BookOpen,
  GraduationCap,
  Trophy,
  Laptop,
  Microscope,
  ClipboardCheck,
  Users,
  Lightbulb,
  Target,
  Brain,
  PenTool,
  Calendar,
  Award,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Library,
  Wifi,
  Video,
  Presentation,
  FileText,
  HeartHandshake,
  ShieldCheck,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { Reveal } from '@/components/reveal';
import { SectionHeader } from '@/components/section-header';

const heroImage =
  'https://images.pexels.com/photos/8471831/pexels-photo-8471831.jpeg?auto=compress&cs=tinysrgb&w=1600';

const programs = [
  {
    id: 'class-1-5',
    range: 'Class 1-5',
    title: 'Primary Foundation',
    subtitle: 'Building Strong Roots',
    image:
      'https://images.pexels.com/photos/8471831/pexels-photo-8471831.jpeg?auto=compress&cs=tinysrgb&w=800',
    description:
      'A nurturing environment where young learners develop core literacy, numeracy, and curiosity through activity-based learning.',
    subjects: ['English', 'Mathematics', 'EVS', 'Hindi', 'Art & Craft', 'Computer Basics'],
    highlights: [
      'Phonics-based reading program',
      'Hands-on activity learning',
      'Personalized attention',
      'Value-based education',
    ],
    color: 'from-blue-500 to-blue-700',
  },
  {
    id: 'class-6-8',
    range: 'Class 6-8',
    title: 'Middle School',
    subtitle: 'Exploring Horizons',
    image:
      'https://images.pexels.com/photos/8617715/pexels-photo-8617715.jpeg?auto=compress&cs=tinysrgb&w=800',
    description:
      'A structured curriculum that strengthens conceptual understanding and introduces students to Olympiad-level problem solving.',
    subjects: ['Science', 'Mathematics', 'Social Studies', 'English', 'Sanskrit', 'Computer Science'],
    highlights: [
      'Olympiad foundation coaching',
      'STEM lab integration',
      'Project-based assessments',
      'Critical thinking workshops',
    ],
    color: 'from-indigo-500 to-indigo-700',
  },
  {
    id: 'class-9-10',
    range: 'Class 9-10',
    title: 'Secondary School',
    subtitle: 'Board Excellence',
    image:
      'https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=800',
    description:
      'Rigorous board preparation combined with advanced Olympiad training to ensure academic excellence and competitive edge.',
    subjects: ['Physics', 'Chemistry', 'Biology', 'Mathematics', 'English', 'Social Science'],
    highlights: [
      'Board exam focused coaching',
      'NTSE & Olympiad preparation',
      'Regular mock tests',
      'Doubt-clearing sessions',
    ],
    color: 'from-amber-500 to-amber-700',
  },
  {
    id: 'class-11-12',
    range: 'Class 11-12',
    title: 'Senior Secondary',
    subtitle: 'Pathway to Excellence',
    image:
      'https://images.pexels.com/photos/8617860/pexels-photo-8617860.jpeg?auto=compress&cs=tinysrgb&w=800',
    description:
      'Specialized streams in Science and Commerce with integrated preparation for JEE, NEET, and national-level Olympiads.',
    subjects: ['Physics', 'Chemistry', 'Mathematics', 'Biology', 'Accountancy', 'Economics'],
    highlights: [
      'JEE / NEET integrated coaching',
      'Olympiad advanced training',
      'Career counseling',
      'College placement guidance',
    ],
    color: 'from-emerald-500 to-emerald-700',
  },
];

const methodology = [
  {
    icon: Brain,
    title: 'Concept-First Learning',
    description:
      'We prioritize deep conceptual understanding over rote memorization, ensuring students grasp the "why" behind every concept.',
  },
  {
    icon: Lightbulb,
    title: 'Inquiry-Based Approach',
    description:
      'Students are encouraged to ask questions, explore ideas, and discover solutions through guided inquiry and experimentation.',
  },
  {
    icon: Target,
    title: 'Personalized Mentoring',
    description:
      'Small batch sizes and dedicated mentors ensure every student receives individual attention and a tailored learning path.',
  },
  {
    icon: PenTool,
    title: 'Activity-Driven Sessions',
    description:
      'Learning by doing — through projects, experiments, and real-world applications that make concepts memorable.',
  },
  {
    icon: Users,
    title: 'Collaborative Learning',
    description:
      'Group discussions, peer teaching, and team projects build communication and teamwork skills alongside academics.',
  },
  {
    icon: ClipboardCheck,
    title: 'Continuous Assessment',
    description:
      'Regular formative assessments provide timely feedback, helping students improve steadily rather than only at term-end.',
  },
];

const olympiadFeatures = [
  'Specialized Olympiad faculty with national-level expertise',
  'Dedicated Olympiad study material & practice workbooks',
  'Weekly Olympiad workshops & doubt-clearing sessions',
  'Mock tests modeled on NSO, IMO, IEO, NCO & NMMS patterns',
  'Personalized performance tracking & improvement plans',
  'Proven track record of medalists & state toppers',
];

const smartClassroomFeatures = [
  {
    icon: Presentation,
    title: 'Interactive Digital Boards',
    description: 'Touch-enabled smart boards for immersive, visual learning.',
  },
  {
    icon: Video,
    title: 'Recorded Lectures',
    description: 'Access to recorded sessions for revision anytime, anywhere.',
  },
  {
    icon: Wifi,
    title: 'High-Speed Campus Wi-Fi',
    description: 'Seamless internet access across classrooms and labs.',
  },
  {
    icon: Laptop,
    title: '1:1 Device Integration',
    description: 'Tablets and laptops integrated into daily learning routines.',
  },
];

const digitalLearningFeatures = [
  {
    icon: Library,
    title: 'Digital Library',
    description: 'Thousands of e-books, journals, and reference materials online.',
  },
  {
    icon: FileText,
    title: 'Online Assignments',
    description: 'Submit and track assignments through our learning portal.',
  },
  {
    icon: Brain,
    title: 'AI-Powered Practice',
    description: 'Adaptive practice tests that adjust to each student’s level.',
  },
  {
    icon: Video,
    title: 'Live Online Classes',
    description: 'Attend live classes remotely with full interactivity.',
  },
];

const examSystemSteps = [
  {
    icon: ClipboardCheck,
    title: 'Formative Assessments',
    description: 'Regular class tests, quizzes, and oral assessments to gauge ongoing learning.',
  },
  {
    icon: FileText,
    title: 'Periodic Tests',
    description: 'Monthly cycle tests aligned with board patterns to build exam temperament.',
  },
  {
    icon: Target,
    title: 'Pre-Board Examinations',
    description: 'Full-syllabus mock boards simulating the actual examination experience.',
  },
  {
    icon: Award,
    title: 'Performance Analysis',
    description: 'Detailed report cards with strengths, weaknesses, and improvement strategies.',
  },
];

const studentSupport = [
  {
    icon: HeartHandshake,
    title: 'Academic Counseling',
    description: 'One-on-one mentoring to help students navigate academic challenges and goals.',
  },
  {
    icon: ShieldCheck,
    title: 'Wellness & Mental Health',
    description: 'Confidential counseling services supporting emotional and mental well-being.',
  },
  {
    icon: Users,
    title: 'Parent-Teacher Engagement',
    description: 'Regular PTMs and digital updates keep parents closely involved in progress.',
  },
  {
    icon: Target,
    title: 'Career Guidance',
    description: 'Stream selection, entrance exam planning, and college application support.',
  },
];

export default function AcademicsPage() {
  const [activeProgram, setActiveProgram] = useState(programs[0].id);
  const active = programs.find((p) => p.id === activeProgram) || programs[0];

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[420px] overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-navy/90 via-navy/75 to-primary/70" />
        <div className="container mx-auto px-4 lg:px-8 h-full flex items-center relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
              <Sparkles className="w-4 h-4 text-gold" />
              <span className="text-white text-sm font-medium">
                Academic Excellence
              </span>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Academics at PACE NR Olympiad
            </h1>
            <p className="text-lg md:text-xl text-white/80 mb-8 max-w-2xl">
              A future-ready curriculum that blends rigorous academics with
              Olympiad coaching, smart classrooms, and holistic student support.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#programs">
                <Button size="lg" className="bg-gold text-navy hover:bg-gold-dark text-base px-8">
                  Explore Programs
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </a>
              <a href="#olympiad">
                <Button size="lg" variant="outline" className="text-base px-8 bg-white/10 border-white/30 text-white hover:bg-white/20">
                  Olympiad Coaching
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Academic Programs */}
      <section id="programs" className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeader
            title="Our Academic Programs"
            subtitle="Programs"
          />

          <Tabs value={activeProgram} onValueChange={setActiveProgram} className="w-full">
            <div className="flex justify-center mb-10">
              <TabsList className="flex flex-wrap h-auto gap-1 p-1.5 bg-muted/60 rounded-xl">
                {programs.map((p) => (
                  <TabsTrigger
                    key={p.id}
                    value={p.id}
                    className="px-4 py-2 text-sm font-semibold rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                  >
                    {p.range}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            {programs.map((program) => (
              <TabsContent key={program.id} value={program.id} className="mt-0">
                <Reveal>
                  <Card className="overflow-hidden border-0 shadow-card-hover">
                    <div className="grid lg:grid-cols-2 gap-0">
                      <div className="relative h-64 lg:h-auto min-h-[280px]">
                        <img
                          src={program.image}
                          alt={program.title}
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                        <div className={`absolute inset-0 bg-gradient-to-br ${program.color} opacity-30`} />
                        <div className="absolute bottom-6 left-6">
                          <Badge className="bg-gold text-navy hover:bg-gold-dark mb-2">
                            {program.range}
                          </Badge>
                          <h3 className="font-serif text-3xl font-bold text-white drop-shadow-lg">
                            {program.title}
                          </h3>
                        </div>
                      </div>
                      <div className="p-8 lg:p-10">
                        <p className="text-sm font-semibold uppercase tracking-widest text-gold mb-2">
                          {program.subtitle}
                        </p>
                        <p className="text-muted-foreground leading-relaxed mb-6">
                          {program.description}
                        </p>

                        <div className="mb-6">
                          <h4 className="font-semibold mb-3 flex items-center gap-2">
                            <BookOpen className="w-4 h-4 text-primary" />
                            Core Subjects
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {program.subjects.map((subject) => (
                              <Badge key={subject} variant="secondary" className="text-xs">
                                {subject}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4 className="font-semibold mb-3 flex items-center gap-2">
                            <Sparkles className="w-4 h-4 text-gold" />
                            Program Highlights
                          </h4>
                          <ul className="grid sm:grid-cols-2 gap-2">
                            {program.highlights.map((highlight) => (
                              <li key={highlight} className="flex items-start gap-2 text-sm">
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                                <span className="text-muted-foreground">{highlight}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </Card>
                </Reveal>
              </TabsContent>
            ))}
          </Tabs>

          {/* Quick program cards grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {programs.map((p, i) => (
              <Reveal key={p.id} delay={i * 100}>
                <button
                  onClick={() => {
                    setActiveProgram(p.id);
                    document.getElementById('programs')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="text-left w-full"
                >
                  <Card className="p-6 h-full hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 group">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${p.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <GraduationCap className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-serif text-lg font-bold mb-1">{p.range}</h3>
                    <p className="text-sm text-muted-foreground">{p.title}</p>
                  </Card>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Teaching Methodology */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeader
            title="Our Teaching Methodology"
            subtitle="Pedagogy"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {methodology.map((item, i) => (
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

      {/* Olympiad Coaching - Highlight Card */}
      <section id="olympiad" className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <Reveal>
            <Card className="overflow-hidden border-2 border-gold shadow-glow">
              <div className="grid lg:grid-cols-2 gap-0">
                <div className="relative h-64 lg:h-auto min-h-[320px]">
                  <img
                    src="https://images.pexels.com/photos/8617860/pexels-photo-8617860.jpeg?auto=compress&cs=tinysrgb&w=1000"
                    alt="Olympiad Coaching"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-navy/80 to-primary/50" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
                    <Trophy className="w-16 h-16 text-gold mb-4" />
                    <h3 className="font-serif text-3xl font-bold text-white mb-2">
                      Olympiad Coaching
                    </h3>
                    <p className="text-white/80 text-sm">
                      Where champions are made
                    </p>
                  </div>
                </div>
                <div className="p-8 lg:p-10">
                  <div className="inline-flex items-center gap-2 mb-3">
                    <span className="h-px w-8 bg-gold" />
                    <span className="text-gold text-sm font-semibold uppercase tracking-widest">
                      Flagship Program
                    </span>
                  </div>
                  <h2 className="font-serif text-2xl md:text-3xl font-bold mb-4">
                    Specialized Olympiad Training
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    Our flagship Olympiad coaching program has produced
                    national medalists and state toppers year after year.
                    Through expert faculty, dedicated study material, and
                    rigorous practice, we prepare students to excel in
                    NSO, IMO, IEO, NCO, and NMMS examinations.
                  </p>
                  <ul className="space-y-3">
                    {olympiadFeatures.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center shrink-0 mt-0.5">
                          <CheckCircle2 className="w-4 h-4 text-gold" />
                        </div>
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
          </Reveal>
        </div>
      </section>

      {/* Smart Classrooms */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <Reveal animation="slide-in-left">
              <div className="relative">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-card-hover">
                  <img
                    src="https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=1200"
                    alt="Smart Classrooms"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 bg-gradient-blue-gold rounded-2xl p-6 text-white shadow-glow hidden md:block">
                  <Laptop className="w-8 h-8 mb-2" />
                  <div className="text-sm font-semibold">Tech-Enabled</div>
                  <div className="text-xs opacity-80">Learning Spaces</div>
                </div>
              </div>
            </Reveal>
            <Reveal animation="slide-in-right">
              <div>
                <div className="inline-flex items-center gap-2 mb-3">
                  <span className="h-px w-8 bg-gold" />
                  <span className="text-gold text-sm font-semibold uppercase tracking-widest">
                    Infrastructure
                  </span>
                </div>
                <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
                  Smart Classrooms
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                  Our classrooms are equipped with modern technology to create
                  an immersive, interactive learning environment that keeps
                  students engaged and excited to learn.
                </p>
                <div className="grid sm:grid-cols-2 gap-4">
                  {smartClassroomFeatures.map((feature) => (
                    <div key={feature.title} className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                        <feature.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm">{feature.title}</h4>
                        <p className="text-xs text-muted-foreground">{feature.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Digital Learning */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeader
            title="Digital Learning Platform"
            subtitle="E-Learning"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {digitalLearningFeatures.map((feature, i) => (
              <Reveal key={feature.title} delay={i * 100}>
                <Card className="p-6 h-full text-center hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 group">
                  <div className="w-14 h-14 mx-auto rounded-xl bg-gradient-blue-gold flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-serif text-lg font-bold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Examination System */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeader
            title="Examination & Assessment System"
            subtitle="Evaluation"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {examSystemSteps.map((step, i) => (
              <Reveal key={step.title} delay={i * 100}>
                <Card className="p-6 h-full relative hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1">
                  <div className="absolute -top-4 -left-4 w-12 h-12 rounded-full bg-gradient-blue-gold flex items-center justify-center text-white font-bold font-serif text-lg shadow-glow">
                    {i + 1}
                  </div>
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 mt-2">
                    <step.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-serif text-lg font-bold mb-2">{step.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {step.description}
                  </p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Student Support */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeader
            title="Student Support Services"
            subtitle="Support"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {studentSupport.map((item, i) => (
              <Reveal key={item.title} delay={i * 100}>
                <Card className="p-6 h-full hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 group">
                  <div className="w-14 h-14 rounded-xl bg-gradient-blue-gold flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <item.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-serif text-lg font-bold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.description}
                  </p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-gold blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-primary blur-3xl" />
        </div>
        <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center">
          <Reveal>
            <div className="max-w-2xl mx-auto">
              <Calendar className="w-12 h-12 text-gold mx-auto mb-4" />
              <h2 className="font-serif text-3xl md:text-5xl font-bold mb-6">
                Ready to Excel Academically?
              </h2>
              <p className="text-white/70 text-lg mb-8">
                Join our academic programs and give your child the foundation
                for a lifetime of success.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <a href="/admissions">
                  <Button size="lg" className="bg-gold text-navy hover:bg-gold-dark text-base px-8">
                    Apply for Admission
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </a>
                <a href="/contact">
                  <Button size="lg" variant="outline" className="text-base px-8 bg-white/10 border-white/30 text-white hover:bg-white/20">
                    Talk to Us
                  </Button>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
