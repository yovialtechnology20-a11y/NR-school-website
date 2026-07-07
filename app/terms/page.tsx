import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms & Conditions | PACE NR Olympiad School',
  description:
    'Terms and Conditions of PACE NR Olympiad School — the rules and guidelines for using our website and services.',
};

const lastUpdated = 'January 2025';

const sections = [
  {
    title: '1. Acceptance of Terms',
    body: [
      'These Terms and Conditions (&quot;Terms&quot;) govern your access to and use of the PACE NR Olympiad School website and any related services provided by us. By accessing or using our website, you agree to be bound by these Terms. If you do not agree with any part of these Terms, please do not use our website or services.',
      'These Terms apply to all visitors, students, parents, staff, and other users of our website.',
    ],
  },
  {
    title: '2. Definitions',
    body: [
      '&quot;School&quot; refers to PACE NR Olympiad School, its administrators, faculty, and authorised representatives.',
      '&quot;Website&quot; refers to all web pages, content, and features provided by the School at pacenr.edu.in.',
      '&quot;User&quot; refers to any individual who accesses or uses our Website or services.',
      '&quot;Content&quot; refers to all text, images, videos, documents, and other materials available on our Website.',
    ],
  },
  {
    title: '3. Use of Our Website',
    body: [
      'You agree to use our Website only for lawful purposes and in a manner that does not infringe the rights of others or restrict their use of the Website. Specifically, you agree not to:',
      'Use the Website in any way that violates applicable laws or regulations.',
      'Attempt to gain unauthorised access to any part of the Website, its systems, or networks.',
      'Introduce viruses, malware, or other malicious code to the Website.',
      'Collect or store personal data of other users without their consent.',
      'Use the Website to send unsolicited communications, advertising, or promotional material.',
      'Impersonate any person or entity or misrepresent your affiliation with a person or entity.',
    ],
  },
  {
    title: '4. Admissions and Enrollment',
    body: [
      'Admission to PACE NR Olympiad School is subject to availability, eligibility criteria, and the School&apos;s admission policies. Submission of an application or enquiry does not guarantee admission.',
      'The School reserves the right to accept or reject any application at its sole discretion without providing reasons. All admission decisions are final.',
      'Enrolled students and their parents/guardians must comply with the School&apos;s rules, code of conduct, and academic policies as communicated from time to time.',
    ],
  },
  {
    title: '5. Fees and Payments',
    body: [
      'All fees, including tuition, examination, and other charges, are determined by the School and may be revised periodically. Fee payments must be made by the due dates specified by the School.',
      'Fees once paid are non-refundable unless explicitly stated otherwise in writing by the School. In cases of withdrawal, refunds, if applicable, will be processed as per the School&apos;s refund policy.',
      'Late payment of fees may attract penalties as determined by the School administration.',
    ],
  },
  {
    title: '6. Intellectual Property',
    body: [
      'All Content on this Website, including text, graphics, logos, images, and software, is the property of PACE NR Olympiad School or its content providers and is protected by Indian and international intellectual property laws.',
      'You may view, download, and print Content from this Website for personal, non-commercial use only. You may not reproduce, distribute, modify, or create derivative works from any Content without prior written consent from the School.',
      'The &quot;PACE NR Olympiad School&quot; name, logo, and all associated trademarks are the exclusive property of the School and may not be used without written permission.',
    ],
  },
  {
    title: '7. User-Submitted Content',
    body: [
      'If you submit any content to our Website (such as enquiry forms, feedback, or testimonials), you grant the School a non-exclusive, royalty-free, perpetual, and worldwide licence to use, reproduce, and display that content for administrative and promotional purposes.',
      'You warrant that any content you submit is accurate, original, and does not infringe the rights of any third party.',
    ],
  },
  {
    title: '8. Disclaimers',
    body: [
      'The information provided on this Website is for general informational purposes only. While we strive to keep the information accurate and up to date, we make no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, or availability of the Website or its content.',
      'The School shall not be liable for any direct, indirect, incidental, consequential, or punitive damages arising from your use of or inability to use the Website.',
      'External links provided on our Website are for convenience only. The School does not endorse and is not responsible for the content of external websites.',
    ],
  },
  {
    title: '9. Code of Conduct',
    body: [
      'All students, parents, and staff are expected to maintain a standard of conduct that reflects the values of PACE NR Olympiad School, including integrity, respect, and discipline. The School reserves the right to take appropriate disciplinary action, including suspension or expulsion, for violations of the code of conduct.',
    ],
  },
  {
    title: '10. Privacy',
    body: [
      'Your use of our Website is also governed by our Privacy Policy, which describes how we collect, use, and protect your personal information. Please review our Privacy Policy for details on our data practices.',
    ],
  },
  {
    title: '11. Changes to These Terms',
    body: [
      'The School reserves the right to modify these Terms at any time. Changes will be posted on this page with an updated &quot;Last Updated&quot; date. Your continued use of the Website after any changes constitutes acceptance of the revised Terms.',
    ],
  },
  {
    title: '12. Governing Law and Dispute Resolution',
    body: [
      'These Terms shall be governed by and construed in accordance with the laws of India. Any disputes arising from or relating to these Terms or the use of our Website shall be subject to the exclusive jurisdiction of the courts in New Delhi, India.',
      'The parties agree to attempt to resolve any dispute amicably through good-faith negotiations before initiating legal proceedings.',
    ],
  },
  {
    title: '13. Contact Us',
    body: [
      'If you have any questions or concerns about these Terms and Conditions, please contact us at:',
      'PACE NR Olympiad School',
      '12 Education Lane, Connaught Place, New Delhi, Delhi 110001, India',
      'Email: info@pacenr.edu.in',
      'Phone: +91 98765 43210',
    ],
  },
];

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative flex h-[30vh] min-h-[240px] w-full items-center justify-center overflow-hidden bg-gradient-navy">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-gradient-blue-gold" />
        </div>
        <div className="relative z-10 px-6 text-center text-white">
          <div className="mb-3 inline-flex items-center gap-2">
            <span className="h-px w-8 bg-gold" />
            <span className="text-gold text-sm font-semibold uppercase tracking-widest">
              Legal
            </span>
            <span className="h-px w-8 bg-gold" />
          </div>
          <h1 className="font-serif text-4xl font-bold md:text-5xl">
            Terms &amp; <span className="text-gradient-gold">Conditions</span>
          </h1>
          <p className="mt-3 text-white/70">Last Updated: {lastUpdated}</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <div className="rounded-lg border border-border/60 bg-card p-6 shadow-sm md:p-10">
            <p className="mb-8 text-base leading-relaxed text-muted-foreground">
              Welcome to PACE NR Olympiad School. These Terms and Conditions
              outline the rules and guidelines for using our website and
              services. By accessing our website, you agree to comply with the
              terms set forth below. Please read them carefully.
            </p>

            <div className="space-y-8">
              {sections.map((section) => (
                <div key={section.title}>
                  <h2 className="mb-3 font-serif text-xl font-bold text-navy">
                    {section.title}
                  </h2>
                  <div className="space-y-3">
                    {section.body.map((paragraph, idx) => (
                      <p
                        key={idx}
                        className="text-sm leading-relaxed text-muted-foreground md:text-base"
                        dangerouslySetInnerHTML={{ __html: paragraph }}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Divider */}
            <div className="my-8 h-px w-full bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

            <p className="text-sm italic leading-relaxed text-muted-foreground">
              By continuing to use our website and services, you acknowledge
              that you have read, understood, and agreed to these Terms and
              Conditions.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
