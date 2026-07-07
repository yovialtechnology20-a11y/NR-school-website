'use client';

import {
  BookOpen,
  Bus,
  Camera,
  Cpu,
  Dumbbell,
  HeartPulse,
  Home,
  Monitor,
  PlayCircle,
  Sparkles,
  TestTube,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Reveal } from '@/components/reveal';
import { SectionHeader } from '@/components/section-header';

const HERO_IMAGE =
  'https://images.pexels.com/photos/1350560/pexels-photo-1350560.jpeg?auto=compress&cs=tinysrgb&w=1600';

interface Facility {
  title: string;
  description: string;
  image: string;
  icon: typeof BookOpen;
  features: string[];
}

const FACILITIES: Facility[] = [
  {
    title: 'Smart Classrooms',
    description:
      'Spacious, technology-enabled classrooms with interactive panels, comfortable seating, and abundant natural light to create an ideal learning environment.',
    image:
      'https://images.pexels.com/photos/8471831/pexels-photo-8471831.jpeg?auto=compress&cs=tinysrgb&w=800',
    icon: Monitor,
    features: [
      'Interactive digital panels',
      'Air-conditioned learning spaces',
      'Ergonomic seating',
      'High-speed Wi-Fi',
    ],
  },
  {
    title: 'Library',
    description:
      'A vast, well-stocked library with thousands of books, journals, and digital resources to nurture a lifelong love of reading and research.',
    image:
      'https://images.pexels.com/photos/590493/pexels-photo-590493.jpeg?auto=compress&cs=tinysrgb&w=800',
    icon: BookOpen,
    features: [
      '15,000+ books & journals',
      'Quiet study zones',
      'Digital reading stations',
      'Olympiad reference section',
    ],
  },
  {
    title: 'Science Lab',
    description:
      'Fully-equipped Physics, Chemistry, and Biology laboratories where students turn theory into discovery through hands-on experimentation.',
    image:
      'https://images.pexels.com/photos/2280547/pexels-photo-2280547.jpeg?auto=compress&cs=tinysrgb&w=800',
    icon: TestTube,
    features: [
      'Separate labs for P/C/B',
      'Modern apparatus & safety gear',
      'Demonstration stations',
      'Olympiad practical prep',
    ],
  },
  {
    title: 'Computer Lab',
    description:
      'State-of-the-art computer labs with the latest hardware and software, supporting coding, robotics, and digital literacy for every grade.',
    image:
      'https://images.pexels.com/photos/1181472/pexels-photo-1181472.jpeg?auto=compress&cs=tinysrgb&w=800',
    icon: Cpu,
    features: [
      '1:1 computer-to-student ratio',
      'High-speed internet',
      'Coding & robotics kits',
      'Projectors for live demos',
    ],
  },
  {
    title: 'Sports Complex',
    description:
      'A multi-sport complex with courts, fields, and trained coaches to build fitness, discipline, and team spirit across a wide range of sports.',
    image:
      'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=800',
    icon: Dumbbell,
    features: [
      'Cricket & football grounds',
      'Basketball & badminton courts',
      'Indoor table tennis',
      'Certified coaching staff',
    ],
  },
  {
    title: 'Transport',
    description:
      'Safe and reliable bus services covering the city with GPS tracking, trained attendants, and real-time route monitoring for peace of mind.',
    image:
      'https://images.pexels.com/photos/2526128/pexels-photo-2526128.jpeg?auto=compress&cs=tinysrgb&w=800',
    icon: Bus,
    features: [
      'GPS-enabled fleet',
      'Trained drivers & attendants',
      'Multiple city routes',
      'Real-time parent alerts',
    ],
  },
  {
    title: 'Hostel',
    description:
      'Comfortable, supervised residential facilities that provide a safe and nurturing home away from home for outstation students.',
    image:
      'https://images.pexels.com/photos/271619/pexels-photo-271619.jpeg?auto=compress&cs=tinysrgb&w=800',
    icon: Home,
    features: [
      'Separate boys & girls wings',
      '24/7 wardens & security',
      'Nutritious meals',
      'Supervised study hours',
    ],
  },
  {
    title: 'Medical Room',
    description:
      'A well-equipped medical room staffed by a qualified nurse to provide immediate first aid and routine health care for students.',
    image:
      'https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg?auto=compress&cs=tinysrgb&w=800',
    icon: HeartPulse,
    features: [
      'Full-time qualified nurse',
      'First aid & emergency care',
      'Annual health check-ups',
      'Tie-ups with nearby hospitals',
    ],
  },
  {
    title: 'CCTV & Safety',
    description:
      'Comprehensive CCTV surveillance and strict safety protocols across the campus to ensure a secure environment for every student.',
    image:
      'https://images.pexels.com/photos/430208/pexels-photo-430208.jpeg?auto=compress&cs=tinysrgb&w=800',
    icon: Camera,
    features: [
      '360° campus surveillance',
      'Trained security personnel',
      'Visitor management system',
      'Fire safety & drills',
    ],
  },
];

export default function FacilitiesPage() {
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
                World-Class Infrastructure
              </span>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
              Our Facilities
            </h1>
            <p className="text-lg md:text-xl text-white/80 mb-6 max-w-2xl">
              Thoughtfully designed spaces and modern infrastructure that
              support every dimension of learning at PACE NR Olympiad School.
            </p>
          </div>
        </div>
      </section>

      {/* Facilities Grid */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeader
            title="Campus Facilities"
            subtitle="Explore Our Spaces"
            description="From smart classrooms to sports complexes, every facility is built to inspire curiosity, confidence, and excellence."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FACILITIES.map((facility, i) => {
              const Icon = facility.icon;
              return (
                <Reveal key={facility.title} delay={i * 70}>
                  <Card className="overflow-hidden h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col">
                    <div className="relative h-44 overflow-hidden">
                      <img
                        src={facility.image}
                        alt={facility.title}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                      <div className="absolute top-3 left-3 w-11 h-11 rounded-xl bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-md">
                        <Icon className="w-6 h-6 text-amber-600" />
                      </div>
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <h3 className="font-serif text-lg font-bold mb-2">
                        {facility.title}
                      </h3>
                      <p className="text-sm text-slate-600 mb-4">
                        {facility.description}
                      </p>
                      <ul className="space-y-2 mt-auto">
                        {facility.features.map((feature) => (
                          <li
                            key={feature}
                            className="text-sm text-slate-700 flex items-start gap-2"
                          >
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Card>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Virtual Campus Tour CTA */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-amber-700 p-8 md:p-12 text-center">
              <div className="absolute inset-0 opacity-10">
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage:
                      'radial-gradient(circle at 20% 30%, rgba(251,191,36,0.4) 0%, transparent 40%), radial-gradient(circle at 80% 70%, rgba(251,191,36,0.3) 0%, transparent 40%)',
                  }}
                />
              </div>
              <div className="relative z-10 max-w-2xl mx-auto">
                <div className="w-16 h-16 mx-auto rounded-full bg-amber-500/20 backdrop-blur-sm flex items-center justify-center mb-5">
                  <PlayCircle className="w-9 h-9 text-amber-400" />
                </div>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-4">
                  Take a Virtual Campus Tour
                </h2>
                <p className="text-white/80 text-lg mb-8">
                  Can&apos;t visit in person? Explore our classrooms,
                  laboratories, sports complex, and more from the comfort of
                  your home with our guided virtual tour.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button
                    size="lg"
                    className="bg-amber-500 hover:bg-amber-600 text-white"
                  >
                    <PlayCircle className="w-5 h-5 mr-2" />
                    Start Virtual Tour
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="bg-white/10 text-white border-white/30 hover:bg-white/20 hover:text-white"
                  >
                    Schedule a Campus Visit
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
