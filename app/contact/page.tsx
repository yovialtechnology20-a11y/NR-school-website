'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Send,
  Loader2,
} from 'lucide-react';

import { supabase } from '@/lib/supabase';
import { Reveal } from '@/components/reveal';
import { SectionHeader } from '@/components/section-header';
import { Toaster } from '@/components/ui/sonner';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';

// ---------------------------------------------------------------------------
// Static content
// ---------------------------------------------------------------------------

const CONTACT_HERO_IMAGE =
  'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1600';

const GOOGLE_MAPS_EMBED_SRC =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224345.83923198876!2d76.81306785!3d28.6448097!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd5b347eb62d%3A0x37205b7153896f79!2sNew%20Delhi!5e0!3m2!1sen!2sin!4v1700000000000';

const WHATSAPP_NUMBER = '919876543210';
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  'Hello PACE NR Olympiad School, I would like to enquire about admissions.'
)}`;

const contactInfo = [
  {
    icon: MapPin,
    title: 'Visit Us',
    lines: ['PACE NR Olympiad School', '12 Education Lane, Connaught Place', 'New Delhi, Delhi 110001, India'],
  },
  {
    icon: Phone,
    title: 'Call Us',
    lines: ['+91 98765 43210', '+91 11 2345 6789'],
  },
  {
    icon: Mail,
    title: 'Email Us',
    lines: ['admissions@pacenr.edu.in', 'info@pacenr.edu.in'],
  },
  {
    icon: Clock,
    title: 'Office Hours',
    lines: ['Mon – Fri: 8:00 AM – 4:00 PM', 'Sat: 9:00 AM – 1:00 PM', 'Sun: Closed'],
  },
];

const socialLinks = [
  { icon: Facebook, label: 'Facebook', href: 'https://facebook.com/pacenr' },
  { icon: Twitter, label: 'Twitter', href: 'https://twitter.com/pacenr' },
  { icon: Instagram, label: 'Instagram', href: 'https://instagram.com/pacenr' },
  { icon: Youtube, label: 'YouTube', href: 'https://youtube.com/pacenr' },
];

// ---------------------------------------------------------------------------
// Form schema
// ---------------------------------------------------------------------------

const enquirySchema = z.object({
  name: z
    .string()
    .min(2, { message: 'Name must be at least 2 characters.' })
    .max(80, { message: 'Name must not exceed 80 characters.' }),
  email: z
    .string()
    .min(1, { message: 'Email is required.' })
    .email({ message: 'Please enter a valid email address.' }),
  phone: z
    .string()
    .min(10, { message: 'Phone number must be at least 10 digits.' })
    .max(15, { message: 'Phone number must not exceed 15 digits.' })
    .regex(/^[0-9+\-\s()]+$/, { message: 'Please enter a valid phone number.' }),
  enquiryType: z.enum(['Admissions', 'General', 'Academic', 'Transport', 'Other'], {
    required_error: 'Please select an enquiry type.',
  }),
  message: z
    .string()
    .min(10, { message: 'Message must be at least 10 characters.' })
    .max(1000, { message: 'Message must not exceed 1000 characters.' }),
});

type EnquiryFormValues = z.infer<typeof enquirySchema>;

// ---------------------------------------------------------------------------
// Page component
// ---------------------------------------------------------------------------

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      enquiryType: undefined,
      message: '',
    },
  });

  async function onSubmit(values: EnquiryFormValues) {
    setIsSubmitting(true);
    try {
      const { error } = await supabase.from('enquiries').insert({
        name: values.name,
        email: values.email,
        phone: values.phone,
        message: values.message,
        type: values.enquiryType,
        status: 'new',
      });

      if (error) throw error;

      toast.success('Enquiry submitted successfully!', {
        description: 'Our team will get back to you within 24 hours.',
      });
      form.reset();
    } catch (err) {
      console.error('Enquiry submission error:', err);
      toast.error('Failed to submit enquiry', {
        description: 'Please try again or contact us directly via phone.',
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-background">
      <Toaster position="top-center" richColors />

      {/* ----------------------------------------------------------------- */}
      {/* Hero banner                                                        */}
      {/* ----------------------------------------------------------------- */}
      <section className="relative flex h-[42vh] min-h-[320px] w-full items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${CONTACT_HERO_IMAGE})` }}
        />
        <div className="absolute inset-0 bg-gradient-navy-soft" />
        <div className="relative z-10 px-6 text-center text-white">
          <Reveal animation="fade-in-up">
            <div className="mb-4 inline-flex items-center gap-2">
              <span className="h-px w-8 bg-gold" />
              <span className="text-gold text-sm font-semibold uppercase tracking-widest">
                Get in Touch
              </span>
              <span className="h-px w-8 bg-gold" />
            </div>
          </Reveal>
          <Reveal animation="fade-in-up" delay={100}>
            <h1 className="font-serif text-4xl font-bold md:text-5xl lg:text-6xl">
              Contact <span className="text-gradient-gold">Us</span>
            </h1>
          </Reveal>
          <Reveal animation="fade-in-up" delay={200}>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">
              Have a question about admissions, academics, or anything else? We&apos;d
              love to hear from you. Reach out and our team will respond promptly.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ----------------------------------------------------------------- */}
      {/* Contact info cards                                                 */}
      {/* ----------------------------------------------------------------- */}
      <section className="bg-background py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader
            subtitle="Contact Information"
            title="Reach Out to Us"
            description="Multiple ways to connect with PACE NR Olympiad School. Choose what works best for you."
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {contactInfo.map((info, idx) => (
              <Reveal key={info.title} delay={idx * 100} animation="fade-in-up">
                <Card className="group h-full border-border/60 transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-card-hover">
                  <CardContent className="flex flex-col items-center p-6 text-center">
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-navy text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-navy">
                      <info.icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-serif text-lg font-bold text-navy">
                      {info.title}
                    </h3>
                    <div className="mt-2 space-y-1">
                      {info.lines.map((line) => (
                        <p
                          key={line}
                          className="text-sm leading-relaxed text-muted-foreground"
                        >
                          {line}
                        </p>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------------- */}
      {/* Contact form + map                                                 */}
      {/* ----------------------------------------------------------------- */}
      <section className="bg-muted/30 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            {/* Form */}
            <Reveal animation="slide-in-left">
              <Card className="border-border/60 shadow-lg">
                <CardContent className="p-6 md:p-8">
                  <SectionHeader
                    subtitle="Send a Message"
                    title="Enquiry Form"
                    description="Fill out the form below and we&apos;ll respond within 24 hours."
                    align="left"
                    className="mb-8"
                  />
                  <Form {...form}>
                    <form
                      onSubmit={form.handleSubmit(onSubmit)}
                      className="space-y-5"
                    >
                      {/* Name */}
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Full Name</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Enter your full name"
                                disabled={isSubmitting}
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      {/* Email + Phone */}
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Email Address</FormLabel>
                              <FormControl>
                                <Input
                                  type="email"
                                  placeholder="you@example.com"
                                  disabled={isSubmitting}
                                  {...field}
                                />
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
                                <Input
                                  type="tel"
                                  placeholder="+91 98765 43210"
                                  disabled={isSubmitting}
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      {/* Enquiry type */}
                      <FormField
                        control={form.control}
                        name="enquiryType"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Enquiry Type</FormLabel>
                            <Select
                              onValueChange={field.onChange}
                              value={field.value}
                              disabled={isSubmitting}
                            >
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select an enquiry type" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="Admissions">Admissions</SelectItem>
                                <SelectItem value="General">General</SelectItem>
                                <SelectItem value="Academic">Academic</SelectItem>
                                <SelectItem value="Transport">Transport</SelectItem>
                                <SelectItem value="Other">Other</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      {/* Message */}
                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Message</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Tell us how we can help you..."
                                className="min-h-[140px] resize-y"
                                disabled={isSubmitting}
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      {/* Submit */}
                      <Button
                        type="submit"
                        size="lg"
                        className="w-full bg-navy text-white hover:bg-navy-light"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Submitting...
                          </>
                        ) : (
                          <>
                            <Send className="mr-2 h-4 w-4" />
                            Submit Enquiry
                          </>
                        )}
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </Reveal>

            {/* Map + WhatsApp + Social */}
            <Reveal animation="slide-in-right" className="space-y-6">
              {/* Map */}
              <Card className="overflow-hidden border-border/60 shadow-lg">
                <CardContent className="p-0">
                  <div className="bg-navy px-6 py-4">
                    <h3 className="font-serif text-lg font-bold text-white">
                      Find Us on the Map
                    </h3>
                    <p className="mt-1 text-sm text-white/70">
                      PACE NR Olympiad School, New Delhi
                    </p>
                  </div>
                  <iframe
                    title="PACE NR Olympiad School Location"
                    src={GOOGLE_MAPS_EMBED_SRC}
                    width="100%"
                    height="320"
                    style={{ border: 0 }}
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </CardContent>
              </Card>

              {/* WhatsApp button */}
              <Card className="border-border/60 shadow-lg">
                <CardContent className="flex flex-col items-center gap-4 p-6 text-center md:flex-row md:text-left">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-green-500 text-white">
                    <MessageCircle className="h-7 w-7" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-serif text-lg font-bold text-navy">
                      Chat on WhatsApp
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Prefer instant messaging? Reach us directly on WhatsApp for
                      quick responses.
                    </p>
                  </div>
                  <Button
                    asChild
                    size="lg"
                    className="shrink-0 bg-green-500 text-white hover:bg-green-600"
                  >
                    <a
                      href={WHATSAPP_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="mr-2 h-4 w-4" />
                      WhatsApp Us
                    </a>
                  </Button>
                </CardContent>
              </Card>

              {/* Social links */}
              <Card className="border-border/60 shadow-lg">
                <CardContent className="p-6">
                  <h3 className="font-serif text-lg font-bold text-navy">
                    Follow Us
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Stay connected and up to date with our latest news and events.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {socialLinks.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="flex h-12 w-12 items-center justify-center rounded-full bg-navy text-white transition-all duration-300 hover:scale-110 hover:bg-gold hover:text-navy"
                      >
                        <social.icon className="h-5 w-5" />
                      </a>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}
