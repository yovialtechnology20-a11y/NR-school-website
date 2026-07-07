'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  HelpCircle,
  Mail,
  MessageCircleQuestion,
  Phone,
  Search,
  SearchX,
  Sparkles,
} from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { supabase } from '@/lib/supabase';
import type { Faq } from '@/lib/supabase';
import { Reveal } from '@/components/reveal';
import { SectionHeader } from '@/components/section-header';

const HERO_IMAGE =
  'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1600';

type FaqCategory = 'All' | 'Admissions' | 'Academics' | 'Transport';
const CATEGORIES: FaqCategory[] = ['All', 'Admissions', 'Academics', 'Transport'];

const categoryBadge: Record<string, string> = {
  Admissions: 'bg-blue-100 text-blue-800 border-blue-200',
  Academics: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  Transport: 'bg-amber-100 text-amber-800 border-amber-200',
};

function getBadgeClass(category: string): string {
  return categoryBadge[category] || 'bg-slate-100 text-slate-800 border-slate-200';
}

// Static fallback FAQs shown when the database has no rows.
const fallbackFaqs: Faq[] = [
  {
    id: 'fallback-1',
    question: 'What is the age criterion for admission to Nursery?',
    answer:
      'A child must be at least 3 years old as on 31st March of the academic year to be eligible for admission to Nursery. For higher grades, the age criterion increases by one year per grade.',
    category: 'Admissions',
    sort_order: 1,
    created_at: '',
    updated_at: '',
  },
  {
    id: 'fallback-2',
    question: 'What is the admission process at PACE NR Olympiad School?',
    answer:
      'The admission process involves four steps: (1) submit the online enquiry form, (2) visit the campus for a guided tour and interaction, (3) complete the registration form and submit required documents, and (4) confirm admission by paying the first-term fees.',
    category: 'Admissions',
    sort_order: 2,
    created_at: '',
    updated_at: '',
  },
  {
    id: 'fallback-3',
    question: 'Is there an entrance test for admission?',
    answer:
      'Yes, for Grade I and above, a basic assessment in English, Mathematics, and Science is conducted to understand the child&apos;s current level. The assessment is diagnostic in nature and helps us place the student appropriately.',
    category: 'Admissions',
    sort_order: 3,
    created_at: '',
    updated_at: '',
  },
  {
    id: 'fallback-4',
    question: 'What is the student-teacher ratio in each class?',
    answer:
      'We maintain a healthy student-teacher ratio of 25:1 in primary classes and 30:1 in secondary classes to ensure personalised attention for every child.',
    category: 'Academics',
    sort_order: 4,
    created_at: '',
    updated_at: '',
  },
  {
    id: 'fallback-5',
    question: 'Does the school prepare students for Olympiad exams?',
    answer:
      'Yes, Olympiad preparation is an integral part of our academic programme. We have a dedicated Olympiad Cell that provides structured mentoring, practice material, and mock tests for Science, Mathematics, and English Olympiads.',
    category: 'Academics',
    sort_order: 5,
    created_at: '',
    updated_at: '',
  },
  {
    id: 'fallback-6',
    question: 'What curriculum and board does the school follow?',
    answer:
      'PACE NR Olympiad School follows the CBSE curriculum, enriched with our own Olympiad-focused modules and activity-based learning frameworks across all grades.',
    category: 'Academics',
    sort_order: 6,
    created_at: '',
    updated_at: '',
  },
  {
    id: 'fallback-7',
    question: 'Does the school provide bus transport facilities?',
    answer:
      'Yes, we operate a fleet of GPS-enabled buses covering all major routes across the city. Each bus has a trained driver and a female attendant for student safety.',
    category: 'Transport',
    sort_order: 7,
    created_at: '',
    updated_at: '',
  },
  {
    id: 'fallback-8',
    question: 'How are bus routes and pick-up points decided?',
    answer:
      'Bus routes are planned at the start of each academic year based on the residential locations of enrolled students. Pick-up points are fixed along main roads for efficiency and safety. Route details are shared with parents before the session begins.',
    category: 'Transport',
    sort_order: 8,
    created_at: '',
    updated_at: '',
  },
  {
    id: 'fallback-9',
    question: 'Is there a transport fee, and is it included in tuition?',
    answer:
      'Transport is an optional, separate fee charged annually or term-wise depending on the route. It is not included in the tuition fee. Discounts are available for siblings using the same route.',
    category: 'Transport',
    sort_order: 9,
    created_at: '',
    updated_at: '',
  },
];

export default function FaqPage() {
  const [faqs, setFaqs] = useState<Faq[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState<FaqCategory>('All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from('faqs')
        .select('*')
        .order('sort_order', { ascending: true });
      const rows = (data as Faq[]) || [];
      setFaqs(rows.length > 0 ? rows : fallbackFaqs);
      setLoading(false);
    })();
  }, []);

  const filteredFaqs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return faqs.filter((f) => {
      const matchesCategory = category === 'All' || f.category === category;
      const matchesSearch =
        !q ||
        f.question.toLowerCase().includes(q) ||
        f.answer.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [faqs, category, search]);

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
                We&apos;re Here to Help
              </span>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
              Frequently Asked Questions
            </h1>
            <p className="text-lg md:text-xl text-white/80 mb-6 max-w-2xl">
              Find quick answers to common questions about admissions,
              academics, and transport at PACE NR Olympiad School.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeader
            title="Questions &amp; Answers"
            subtitle="Help Centre"
            description="Browse by category or search for a specific question. If you can&apos;t find what you&apos;re looking for, reach out to us directly."
          />

          {/* Search */}
          <div className="relative max-w-xl mx-auto mb-8">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <Input
              type="search"
              placeholder="Search questions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Category filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {CATEGORIES.map((cat) => (
              <Button
                key={cat}
                variant={category === cat ? 'default' : 'outline'}
                size="sm"
                onClick={() => setCategory(cat)}
                className={
                  category === cat
                    ? 'bg-amber-600 hover:bg-amber-700 text-white'
                    : ''
                }
              >
                {cat}
              </Button>
            ))}
          </div>

          {/* Accordion */}
          {loading ? (
            <div className="max-w-3xl mx-auto space-y-3">
              {[...Array(5)].map((_, i) => (
                <Card key={i} className="p-5">
                  <Skeleton className="h-6 w-3/4 mb-2" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                </Card>
              ))}
            </div>
          ) : filteredFaqs.length === 0 ? (
            <div className="text-center py-16 max-w-2xl mx-auto">
              <div className="w-20 h-20 mx-auto rounded-full bg-slate-100 flex items-center justify-center mb-6">
                <SearchX className="w-10 h-10 text-slate-400" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-slate-900 mb-2">
                No matching questions
              </h3>
              <p className="text-slate-500 mb-6">
                We couldn&apos;t find an answer matching your search. Try a
                different keyword or contact us directly — we&apos;re happy to
                help.
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setCategory('All');
                  setSearch('');
                }}
              >
                Clear filters
              </Button>
            </div>
          ) : (
            <div className="max-w-3xl mx-auto">
              <Accordion type="single" collapsible className="space-y-3">
                {filteredFaqs.map((faq, i) => (
                  <Reveal key={faq.id} delay={i * 50}>
                    <Card className="px-5">
                      <AccordionItem
                        value={faq.id}
                        className="border-b-0"
                      >
                        <AccordionTrigger className="text-left hover:no-underline">
                          <div className="flex items-start gap-3 pr-2">
                            <HelpCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                            <div>
                              <span className="font-serif text-base font-semibold">
                                {faq.question}
                              </span>
                              <div className="mt-1">
                                <Badge
                                  variant="outline"
                                  className={getBadgeClass(faq.category)}
                                >
                                  {faq.category}
                                </Badge>
                              </div>
                            </div>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="text-slate-600 leading-relaxed pl-8">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    </Card>
                  </Reveal>
                ))}
              </Accordion>
            </div>
          )}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <Reveal>
            <Card className="p-8 md:p-12 text-center bg-slate-50 border-amber-200">
              <div className="w-16 h-16 mx-auto rounded-full bg-amber-100 flex items-center justify-center mb-5">
                <MessageCircleQuestion className="w-9 h-9 text-amber-600" />
              </div>
              <h2 className="font-serif text-3xl font-bold text-slate-900 mb-3">
                Still have a question?
              </h2>
              <p className="text-slate-600 text-lg mb-8 max-w-xl mx-auto">
                If your question wasn&apos;t answered above, our team is just a
                message away. Reach out and we&apos;ll get back to you as soon
                as possible.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button
                  size="lg"
                  className="bg-amber-600 hover:bg-amber-700 text-white"
                >
                  <Mail className="w-5 h-5 mr-2" />
                  Email Admissions
                </Button>
                <Button size="lg" variant="outline">
                  <Phone className="w-5 h-5 mr-2" />
                  Call the Office
                </Button>
              </div>
            </Card>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
