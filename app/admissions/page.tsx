'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import {
  Download,
  ArrowRight,
  CheckCircle2,
  FileText,
  ClipboardList,
  Calendar,
  IndianRupee,
  Sparkles,
  User,
  Mail,
  Phone,
  GraduationCap,
  MessageSquare,
  Loader2,
  Award,
  ShieldCheck,
  Clock,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Reveal } from '@/components/reveal';
import { SectionHeader } from '@/components/section-header';
import { supabase } from '@/lib/supabase';

const heroImage =
  'https://images.pexels.com/photos/5905885/pexels-photo-5905885.jpeg?auto=compress&cs=tinysrgb&w=1600';

const enquirySchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  phone: z
    .string()
    .min(10, { message: 'Phone number must be at least 10 digits.' })
    .max(15, { message: 'Phone number is too long.' }),
  studentName: z
    .string()
    .min(2, { message: 'Student name must be at least 2 characters.' }),
  classApplying: z.string({ required_error: 'Please select a class.' }),
  message: z.string().optional(),
});

type EnquiryFormValues = z.infer<typeof enquirySchema>;

const admissionSteps = [
  {
    title: 'Online Enquiry',
    description:
      'Submit the online enquiry form below or visit our admissions office to express your interest.',
  },
  {
    title: 'Campus Visit & Interaction',
    description:
      'Schedule a campus tour and interact with our faculty to understand our academic offerings.',
  },
  {
    title: 'Submission of Application',
    description:
      'Complete the admission application form and submit it along with the required documents.',
  },
  {
    title: 'Assessment & Interaction',
    description:
      'Students attend a brief assessment and an interactive session with our academic team.',
  },
  {
    title: 'Confirmation & Enrollment',
    description:
      'Upon selection, complete the fee payment and enrollment formalities to secure your seat.',
  },
];

const eligibilityCriteria = [
  {
    range: 'Class 1-5',
    age: '5 to 10 years',
    requirement: 'Basic literacy assessment & interaction',
  },
  {
    range: 'Class 6-8',
    age: '10 to 13 years',
    requirement: 'Previous academic records & aptitude test',
  },
  {
    range: 'Class 9-10',
    age: '13 to 15 years',
    requirement: 'Board pattern assessment & interview',
  },
  {
    range: 'Class 11-12',
    age: '15 to 17 years',
    requirement: 'Stream-specific assessment & counseling',
  },
];

const requiredDocuments = [
  'Completed admission application form',
  'Birth certificate (photocopy)',
  'Previous school transfer certificate (TC)',
  'Last 2 years report cards / mark sheets',
  '4 recent passport-size photographs',
  'Aadhaar card (student & parents)',
  'Address proof of parent / guardian',
  'Caste / category certificate (if applicable)',
];

const feeStructure = [
  {
    class: 'Class 1-5',
    admission: '₹15,000',
    tuition: '₹4,500 / month',
    other: '₹3,000 / year',
  },
  {
    class: 'Class 6-8',
    admission: '₹18,000',
    tuition: '₹5,500 / month',
    other: '₹3,500 / year',
  },
  {
    class: 'Class 9-10',
    admission: '₹22,000',
    tuition: '₹7,000 / month',
    other: '₹4,500 / year',
  },
  {
    class: 'Class 11-12',
    admission: '₹28,000',
    tuition: '₹9,500 / month',
    other: '₹6,000 / year',
  },
];

const importantDates = [
  {
    event: 'Online Application Opens',
    date: '1st February 2025',
    icon: Calendar,
  },
  {
    event: 'Last Date to Apply',
    date: '31st March 2025',
    icon: Clock,
  },
  {
    event: 'Assessment & Interaction',
    date: '5th - 15th April 2025',
    icon: ClipboardList,
  },
  {
    event: 'Results Announcement',
    date: '25th April 2025',
    icon: Award,
  },
  {
    event: 'Fee Payment & Enrollment',
    date: '26th April - 5th May 2025',
    icon: ShieldCheck,
  },
];

const classOptions = [
  'Class 1',
  'Class 2',
  'Class 3',
  'Class 4',
  'Class 5',
  'Class 6',
  'Class 7',
  'Class 8',
  'Class 9',
  'Class 10',
  'Class 11 - Science',
  'Class 11 - Commerce',
  'Class 12 - Science',
  'Class 12 - Commerce',
];

export default function AdmissionsPage() {
  const [submitting, setSubmitting] = useState(false);

  const form = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      studentName: '',
      classApplying: '',
      message: '',
    },
  });

  async function onSubmit(values: EnquiryFormValues) {
    setSubmitting(true);
    try {
      const { error } = await supabase.from('enquiries').insert({
        name: values.name,
        email: values.email,
        phone: values.phone,
        message: `Student: ${values.studentName}, Class: ${values.classApplying}. ${values.message || ''}`,
        type: 'admission',
        status: 'new',
      });

      if (error) {
        throw error;
      }

      toast.success('Enquiry submitted successfully!', {
        description: 'Our admissions team will contact you within 48 hours.',
      });
      form.reset();
    } catch (err) {
      console.error('Admission enquiry error:', err);
      toast.error('Failed to submit enquiry', {
        description: 'Please try again or contact us directly.',
      });
    } finally {
      setSubmitting(false);
    }
  }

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
                Admissions Open for 2025-26
              </span>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Begin Your Child&apos;s Journey
            </h1>
            <p className="text-lg md:text-xl text-white/80 mb-8 max-w-2xl">
              Join the PACE NR Olympiad family. Admissions are now open for
              all classes — apply today and secure your child&apos;s future.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#enquiry">
                <Button size="lg" className="bg-gold text-navy hover:bg-gold-dark text-base px-8">
                  Submit Enquiry
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </a>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  toast.info('Brochure download', {
                    description: 'The school brochure will be available soon.',
                  });
                }}
              >
                <Button size="lg" variant="outline" className="text-base px-8 bg-white/10 border-white/30 text-white hover:bg-white/20">
                  <Download className="w-5 h-5 mr-2" />
                  Download Brochure
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Admission Procedure */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeader
            title="Admission Procedure"
            subtitle="How to Apply"
          />
          <div className="relative">
            {/* Connecting line */}
            <div className="hidden lg:block absolute top-12 left-0 right-0 h-0.5 bg-gradient-to-r from-primary/20 via-gold/40 to-primary/20" />
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {admissionSteps.map((step, i) => (
                <Reveal key={step.title} delay={i * 120}>
                  <div className="relative">
                    <div className="w-12 h-12 rounded-full bg-gradient-blue-gold flex items-center justify-center text-white font-bold font-serif text-lg shadow-glow mb-4 relative z-10 mx-auto lg:mx-0">
                      {i + 1}
                    </div>
                    <Card className="p-5 h-full hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1">
                      <h3 className="font-serif text-base font-bold mb-2">
                        {step.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {step.description}
                      </p>
                    </Card>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Eligibility Criteria */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeader
            title="Eligibility Criteria"
            subtitle="Who Can Apply"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {eligibilityCriteria.map((item, i) => (
              <Reveal key={item.range} delay={i * 100}>
                <Card className="p-6 h-full hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1">
                  <div className="w-12 h-12 rounded-xl bg-gradient-blue-gold flex items-center justify-center mb-4">
                    <GraduationCap className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-serif text-lg font-bold mb-3">{item.range}</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-primary shrink-0" />
                      <span className="text-muted-foreground">{item.age}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <ClipboardList className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{item.requirement}</span>
                    </div>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Required Documents */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <Reveal animation="slide-in-left">
              <div>
                <div className="inline-flex items-center gap-2 mb-3">
                  <span className="h-px w-8 bg-gold" />
                  <span className="text-gold text-sm font-semibold uppercase tracking-widest">
                    Checklist
                  </span>
                </div>
                <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
                  Required Documents
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                  Please ensure you have the following documents ready
                  before submitting the admission application.
                </p>
                <div className="relative h-64 rounded-2xl overflow-hidden shadow-card-hover">
                  <img
                    src="https://images.pexels.com/photos/5905885/pexels-photo-5905885.jpeg?auto=compress&cs=tinysrgb&w=1000"
                    alt="Required Documents"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/70 to-transparent" />
                </div>
              </div>
            </Reveal>
            <Reveal animation="slide-in-right">
              <Card className="p-8">
                <ul className="space-y-4">
                  {requiredDocuments.map((doc) => (
                    <li key={doc} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center shrink-0 mt-0.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      </div>
                      <span className="text-sm">{doc}</span>
                    </li>
                  ))}
                </ul>
                <Separator className="my-6" />
                <div className="flex items-start gap-3 p-4 rounded-lg bg-primary/5">
                  <FileText className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <p className="text-sm text-muted-foreground">
                    All documents must be submitted as self-attested photocopies.
                    Originals will be verified at the time of admission.
                  </p>
                </div>
              </Card>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Online Enquiry Form */}
      <section id="enquiry" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-10">
            <Reveal animation="slide-in-left" className="lg:col-span-2">
              <div>
                <div className="inline-flex items-center gap-2 mb-3">
                  <span className="h-px w-8 bg-gold" />
                  <span className="text-gold text-sm font-semibold uppercase tracking-widest">
                    Get in Touch
                  </span>
                </div>
                <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
                  Online Admission Enquiry
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                  Fill out the form below and our admissions team will get
                  back to you within 48 hours to guide you through the
                  admission process.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">Call us</div>
                      <div className="text-sm font-semibold">+91 98765 43210</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">Email us</div>
                      <div className="text-sm font-semibold">admissions@pacenr.edu.in</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Download className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">Brochure</div>
                      <button
                        onClick={() =>
                          toast.info('Brochure download', {
                            description: 'The school brochure will be available soon.',
                          })
                        }
                        className="text-sm font-semibold text-primary hover:underline"
                      >
                        Download Prospectus
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal animation="slide-in-right" className="lg:col-span-3">
              <Card className="p-6 md:p-8 shadow-card-hover">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Parent / Guardian Name</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <Input
                                  placeholder="Enter your name"
                                  className="pl-9"
                                  {...field}
                                />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="studentName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Student Name</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <GraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <Input
                                  placeholder="Enter student name"
                                  className="pl-9"
                                  {...field}
                                />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email Address</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <Input
                                  type="email"
                                  placeholder="you@example.com"
                                  className="pl-9"
                                  {...field}
                                />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone Number</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <Input
                                  type="tel"
                                  placeholder="98765 43210"
                                  className="pl-9"
                                  {...field}
                                />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="classApplying"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Class Applying For</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select a class" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {classOptions.map((cls) => (
                                <SelectItem key={cls} value={cls}>
                                  {cls}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Message (Optional)</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <MessageSquare className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                              <Textarea
                                placeholder="Any questions or additional information..."
                                className="pl-9 min-h-[100px]"
                                {...field}
                              />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full bg-gradient-blue-gold text-white text-base"
                      disabled={submitting}
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          Submit Enquiry
                          <ArrowRight className="w-5 h-5 ml-2" />
                        </>
                      )}
                    </Button>
                  </form>
                </Form>
              </Card>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Fee Structure */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeader
            title="Fee Structure"
            subtitle="Academic Year 2025-26"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {feeStructure.map((fee, i) => (
              <Reveal key={fee.class} delay={i * 100}>
                <Card className="p-6 h-full hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 group">
                  <div className="w-12 h-12 rounded-xl bg-gradient-blue-gold flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <IndianRupee className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-serif text-lg font-bold mb-4">{fee.class}</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Admission</span>
                      <span className="font-semibold">{fee.admission}</span>
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Tuition</span>
                      <span className="font-semibold">{fee.tuition}</span>
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Other</span>
                      <span className="font-semibold">{fee.other}</span>
                    </div>
                  </div>
                  <Badge variant="secondary" className="mt-4 text-xs">
                    Annual fees
                  </Badge>
                </Card>
              </Reveal>
            ))}
          </div>
          <p className="text-center text-sm text-muted-foreground mt-8 max-w-2xl mx-auto">
            * Fees are indicative and subject to revision. Sibling and merit
            concessions are available. Please contact the admissions office
            for a detailed fee breakdown.
          </p>
        </div>
      </section>

      {/* Important Dates */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeader
            title="Important Dates"
            subtitle="Admission Calendar"
          />
          <div className="max-w-3xl mx-auto">
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-gold/40 via-primary/30 to-transparent" />
              <div className="space-y-6">
                {importantDates.map((item, i) => (
                  <Reveal key={item.event} delay={i * 100} animation="slide-in-right">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-blue-gold flex items-center justify-center text-white shadow-glow shrink-0 relative z-10">
                        <item.icon className="w-5 h-5" />
                      </div>
                      <Card className="p-5 flex-1 hover:shadow-card-hover transition-all duration-300">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                          <div>
                            <h3 className="font-serif text-base font-bold">
                              {item.event}
                            </h3>
                            <p className="text-sm text-muted-foreground mt-1">
                              {item.date}
                            </p>
                          </div>
                          <Badge className="bg-gold text-navy hover:bg-gold-dark shrink-0">
                            Step {i + 1}
                          </Badge>
                        </div>
                      </Card>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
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
              <h2 className="font-serif text-3xl md:text-5xl font-bold mb-6">
                Have Questions About Admissions?
              </h2>
              <p className="text-white/70 text-lg mb-8">
                Our admissions team is here to help. Reach out to us and
                we&apos;ll guide you through every step of the process.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <a href="#enquiry">
                  <Button size="lg" className="bg-gold text-navy hover:bg-gold-dark text-base px-8">
                    Submit Enquiry
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </a>
                <a href="/contact">
                  <Button size="lg" variant="outline" className="text-base px-8 bg-white/10 border-white/30 text-white hover:bg-white/20">
                    Contact Us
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
