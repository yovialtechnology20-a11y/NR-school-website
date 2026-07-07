'use client';

import Link from 'next/link';
import {
  ArrowRight,
  Award,
  BookOpen,
  Brain,
  Building2,
  ChevronRight,
  Compass,
  GraduationCap,
  HandHeart,
  Heart,
  Laptop,
  Lightbulb,
  Medal,
  Microscope,
  Quote,
  Sparkles,
  Star,
  Target,
  Telescope,
  Trophy,
  Users,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Reveal } from '@/components/reveal';
import { SectionHeader } from '@/components/section-header';

// ---------------------------------------------------------------------------
// Static content
// ---------------------------------------------------------------------------

const ABOUT_HERO_IMAGE =
  'https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=1600';

const ABOUT_INTRO_IMAGE =
  'https://images.pexels.com/photos/8617715/pexels-photo-8617715.jpeg?auto=compress&cs=tinysrgb&w=1200';

const visionMissionValues = [
  {
    icon: Telescope,
    title: 'Our Vision',
    description:
      'To be the most trusted institution for Olympiad excellence, nurturing curious minds into confident, compassionate, and globally competitive leaders of tomorrow.',
  },
  {
    icon: Target,
    title: 'Our Mission',
    description:
      'To deliver world-class education through rigorous academics, personalised mentorship, and a values-driven culture that empowers every student to discover and realise their full potential.',
  },
  {
    icon: HandHeart,
    title: 'Our Values',
    description:
      'Integrity, excellence, curiosity, and empathy guide every decision we make and every lesson we teach — shaping not just scholars, but good human beings.',
  },
];

const coreValues = [
  {
    icon: Award,
    title: 'Excellence',
    description: 'We pursue the highest standards in everything we do.',
  },
  {
    icon: HandHeart,
    title: 'Integrity',
    description: 'We act with honesty, fairness, and unwavering ethics.',
  },
  {
    icon: Lightbulb,
    title: 'Curiosity',
    description: 'We celebrate questions and the joy of lifelong learning.',
  },
  {
    icon: Users,
    title: 'Community',
    description: 'We grow together — students, parents, and educators.',
  },
  {
    icon: Heart,
    title: 'Empathy',
    description: 'We understand, respect, and support one another.',
  },
  {
    icon: Sparkles,
    title: 'Innovation',
    description: 'We embrace new ideas and modern ways of teaching.',
  },
];

const timeline = [
  {
    year: '2000',
    title: 'The Founding',
    description:
      'PACE NR Olympiad School opened its doors with a single classroom and a bold vision — to make Olympiad-level thinking accessible to every child.',
  },
  {
    year: '2008',
    title: 'Olympiad Champions',
    description:
      'Our students brought home the first of many National Olympiad medals, establishing PACE NR as a name synonymous with competitive excellence.',
  },
  {
    year: '2015',
    title: 'Campus Expansion',
    description:
      'A new state-of-the-art campus with smart classrooms, modern laboratories, and a dedicated Olympiad training wing was inaugurated.',
  },
  {
    year: '2024',
    title: 'A Legacy of 25 Years',
    description:
      'Over 25,000 alumni and 500+ Olympiad medals later, we continue to set new benchmarks in education while staying true to our founding values.',
  },
];

const whyChoose = [
  {
    icon: Medal,
    title: 'Olympiad Legacy',
    description:
      '500+ medals in National and International Olympiads across Mathematics, Science, and Cyber — a track record few can match.',
  },
  {
    icon: GraduationCap,
    title: 'Expert Faculty',
    description:
      'A hand-picked team of educators, Olympiad mentors, and subject specialists with decades of combined teaching experience.',
  },
  {
    icon: Laptop,
    title: 'Smart Classrooms',
    description:
      'Interactive digital boards, blended learning tools, and a 1:1 device programme that bring lessons to life.',
  },
  {
    icon: Microscope,
    title: 'Modern Laboratories',
    description:
      'Well-equipped Physics, Chemistry, Biology, Computer Science, and Robotics labs for hands-on discovery.',
  },
  {
    icon: Brain,
    title: 'Personalised Mentoring',
    description:
      'Small batches and dedicated mentors ensure every student receives the individual attention they deserve.',
  },
  {
    icon: BookOpen,
    title: 'Rich Library',
    description:
      'A curated collection of 15,000+ books, journals, and Olympiad reference materials across every subject.',
  },
  {
    icon: Heart,
    title: 'Holistic Development',
    description:
      'Sports, arts, music, and character-building woven into the curriculum for well-rounded growth.',
  },
  {
    icon: Compass,
    title: 'Career Guidance',
    description:
      'Structured counselling and alumni mentorship that help students navigate higher education with clarity.',
  },
];

const awards = [
  {
    title: 'Best Olympiad School Award',
    org: 'National Education Excellence Council',
    year: '2023',
  },
  {
    title: 'Excellence in STEM Education',
    org: 'International Olympiad Federation',
    year: '2022',
  },
  {
    title: 'Most Innovative Curriculum',
    org: 'Education Today Magazine',
    year: '2021',
  },
  {
    title: 'Best Faculty Team',
    org: 'State Education Board',
    year: '2020',
  },
];

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative h-[70vh] min-h-[480px] overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${ABOUT_HERO_IMAGE})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-navy/90 via-navy/75 to-primary/60" />

        <div className="container mx-auto px-4 lg:px-8 h-full flex items-center relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 animate-fade-in-up">
              <Sparkles className="w-4 h-4 text-gold" />
              <span className="text-white text-sm font-medium">
                Our Story Since 2000
              </span>
            </div>
            <h1
              className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 animate-fade-in-up"
              style={{ animationDelay: '0.1s' }}
            >
              About PACE NR Olympiad School
            </h1>
            <p
              className="text-lg md:text-xl text-white/80 mb-8 max-w-2xl animate-fade-in-up"
              style={{ animationDelay: '0.2s' }}
            >
              Twenty-five years of nurturing curious minds, building Olympiad
              champions, and shaping good human beings — one student at a time.
            </p>
            <div
              className="flex flex-wrap gap-4 animate-fade-in-up"
              style={{ animationDelay: '0.3s' }}
            >
              <Link href="#intro">
                <Button
                  size="lg"
                  className="bg-gold text-navy hover:bg-gold-dark text-base px-8 shadow-glow"
                >
                  Explore Our Journey
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link href="/leadership">
                <Button
                  size="lg"
                  variant="outline"
                  className="text-base px-8 bg-white/10 border-white/30 text-white hover:bg-white/20"
                >
                  Meet Our Leaders
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section id="intro" className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <Reveal animation="slide-in-left">
              <div className="relative">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-card-hover">
                  <img
                    src={ABOUT_INTRO_IMAGE}
                    alt="Students learning at PACE NR Olympiad School"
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
                    Introduction
                  </span>
                </div>
                <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
                  A School Where Excellence Is a Habit
                </h2>
                <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                  <p>
                    Founded in the year 2000, PACE NR Olympiad School began with a
                    simple yet powerful belief — that every child, given the right
                    guidance, can think deeply, reason clearly, and achieve
                    extraordinary things.
                  </p>
                  <p>
                    What started as a single classroom has grown into one of the
                    region&apos;s most respected institutions for Olympiad coaching
                    and holistic education. Our students have earned over 500
                    medals in National and International Olympiads, and our alumni
                    study at the world&apos;s leading universities.
                  </p>
                  <p>
                    Yet, beyond the medals and the rankings, we remain a
                    community of educators, parents, and students who believe that
                    true education builds both a sharp mind and a kind heart.
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-4 mt-8">
                  {[
                    { value: '25+', label: 'Years' },
                    { value: '500+', label: 'Olympiad Medals' },
                    { value: '25K+', label: 'Alumni' },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="text-center p-4 rounded-xl bg-muted/40"
                    >
                      <div className="text-2xl font-bold font-serif text-gradient-gold">
                        {stat.value}
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Vision, Mission, Values */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeader
            title="Vision, Mission &amp; Values"
            subtitle="Our Purpose"
            description="The principles that have guided every decision we have made for over two decades."
          />
          <div className="grid md:grid-cols-3 gap-6">
            {visionMissionValues.map((item, i) => (
              <Reveal key={item.title} delay={i * 120}>
                <Card className="p-8 h-full hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 group">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-blue-gold flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <item.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold mb-3">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeader
            title="The Values We Live By"
            subtitle="Core Values"
            description="Six principles that shape our culture, our classrooms, and our community."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreValues.map((value, i) => (
              <Reveal key={value.title} delay={i * 80}>
                <Card className="p-6 h-full flex gap-4 items-start hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 group">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-gold group-hover:text-navy transition-colors">
                    <value.icon className="w-6 h-6 text-primary group-hover:text-navy transition-colors" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-bold mb-1">
                      {value.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* History timeline */}
      <section className="py-20 bg-gradient-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-64 h-64 rounded-full bg-gold blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full bg-primary blur-3xl" />
        </div>
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <SectionHeader
            title="Our Journey Through the Years"
            subtitle="School History"
            className="[&_h2]:text-white [&_p]:text-white/70"
          />
          <div className="relative max-w-4xl mx-auto">
            {/* Vertical line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gold/30 md:-translate-x-1/2" />

            {timeline.map((milestone, i) => (
              <Reveal
                key={milestone.year}
                delay={i * 100}
                animation={i % 2 === 0 ? 'slide-in-left' : 'slide-in-right'}
              >
                <div
                  className={`relative pl-12 md:pl-0 mb-12 md:mb-16 md:w-1/2 ${
                    i % 2 === 0
                      ? 'md:pr-12 md:text-right'
                      : 'md:ml-auto md:pl-12'
                  }`}
                >
                  {/* Node */}
                  <div
                    className={`absolute top-2 w-8 h-8 rounded-full bg-gold border-4 border-navy flex items-center justify-center left-0 md:left-auto ${
                      i % 2 === 0
                        ? 'md:-right-4'
                        : 'md:-left-4'
                    }`}
                  >
                    <div className="w-2 h-2 rounded-full bg-navy" />
                  </div>
                  <div className="glass-dark rounded-2xl p-6">
                    <div className="text-gold font-serif text-3xl font-bold mb-2">
                      {milestone.year}
                    </div>
                    <h3 className="font-serif text-xl font-bold mb-2">
                      {milestone.title}
                    </h3>
                    <p className="text-white/70 leading-relaxed text-sm">
                      {milestone.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose PACE NR */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeader
            title="Why Choose PACE NR Olympiad"
            subtitle="Our Strengths"
            description="Eight reasons families have trusted us with their children&apos;s future for over twenty-five years."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChoose.map((item, i) => (
              <Reveal key={item.title} delay={i * 80}>
                <Card className="p-6 h-full hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 group">
                  <div className="w-14 h-14 rounded-xl bg-gradient-blue-gold flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <item.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-serif text-lg font-bold mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.description}
                  </p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeader
            title="Awards &amp; Recognition"
            subtitle="Our Honours"
            description="A few of the honours that recognise our commitment to educational excellence."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {awards.map((award, i) => (
              <Reveal key={award.title} delay={i * 100} animation="scale-in">
                <Card className="p-6 h-full text-center hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 group">
                  <div className="w-16 h-16 mx-auto rounded-full bg-gradient-gold flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Trophy className="w-8 h-8 text-navy" />
                  </div>
                  <Badge className="mb-3 bg-gold/20 text-gold-dark border-gold/30">
                    {award.year}
                  </Badge>
                  <h3 className="font-serif text-base font-bold mb-2">
                    {award.title}
                  </h3>
                  <p className="text-muted-foreground text-xs">{award.org}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Quote band */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <Reveal>
            <div className="max-w-3xl mx-auto text-center">
              <Quote className="w-12 h-12 text-gold/40 mx-auto mb-6" />
              <p className="font-serif text-2xl md:text-3xl font-medium leading-relaxed mb-6">
                &ldquo;Education is not the filling of a pail, but the lighting of
                a fire. At PACE NR, we have spent twenty-five years lighting
                fires — and watching them burn bright across the world.&rdquo;
              </p>
              <div className="flex items-center justify-center gap-1 mb-2">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-gold text-gold" />
                ))}
              </div>
              <p className="text-muted-foreground text-sm">
                — The Founding Faculty, PACE NR Olympiad School
              </p>
            </div>
          </Reveal>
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
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
                <Building2 className="w-4 h-4 text-gold" />
                <span className="text-white text-sm font-medium">
                  Admissions Open for 2025-26
                </span>
              </div>
              <h2 className="font-serif text-3xl md:text-5xl font-bold mb-6">
                Become Part of Our Story
              </h2>
              <p className="text-white/70 text-lg mb-8">
                Join the PACE NR Olympiad family and give your child the gift of
                world-class education, Olympiad coaching, and holistic
                development.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Link href="/admissions">
                  <Button
                    size="lg"
                    className="bg-gold text-navy hover:bg-gold-dark text-base px-8"
                  >
                    Apply for Admission
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button
                    size="lg"
                    variant="outline"
                    className="text-base px-8 bg-white/10 border-white/30 text-white hover:bg-white/20"
                  >
                    Contact Us
                    <ChevronRight className="w-5 h-5 ml-2" />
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
