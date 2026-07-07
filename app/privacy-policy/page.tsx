import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy | PACE NR Olympiad School',
  description:
    'Privacy Policy of PACE NR Olympiad School — how we collect, use, and protect your personal information.',
};

const lastUpdated = 'January 2025';

const sections = [
  {
    title: '1. Introduction',
    body: [
      'PACE NR Olympiad School (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) is committed to protecting the privacy of students, parents, staff, and visitors to our website. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.',
      'We comply with the Information Technology Act, 2000, and the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011, as applicable in India.',
    ],
  },
  {
    title: '2. Information We Collect',
    body: [
      'We may collect the following types of information:',
      'Personal Information: Name, email address, phone number, postal address, date of birth, and other details you provide through enquiry forms, admission applications, or direct correspondence.',
      'Academic Information: Student records, examination results, performance reports, and related academic data.',
      'Technical Information: IP address, browser type, device information, pages visited, and usage statistics collected automatically when you visit our website.',
    ],
  },
  {
    title: '3. How We Use Your Information',
    body: [
      'We use the collected information for the following purposes:',
      'To process and respond to admissions enquiries and applications.',
      'To communicate with you regarding academic matters, events, and school activities.',
      'To maintain student records and provide educational services.',
      'To improve our website, services, and user experience.',
      'To comply with legal, regulatory, and administrative requirements.',
    ],
  },
  {
    title: '4. Information Sharing and Disclosure',
    body: [
      'We do not sell, trade, or rent your personal information to third parties. We may share your information in the following circumstances:',
      'With trusted service providers who assist us in operating our website or conducting our business, subject to confidentiality agreements.',
      'With educational authorities, examination boards, or government bodies as required by law or regulation.',
      'In response to a legal request, court order, or other lawful process.',
      'With your explicit consent or at your direction.',
    ],
  },
  {
    title: '5. Data Security',
    body: [
      'We implement appropriate technical, administrative, and physical security measures to protect your personal information from unauthorised access, alteration, disclosure, or destruction. These measures include encryption, access controls, and regular security assessments.',
      'However, no method of transmission over the internet or electronic storage is completely secure. While we strive to protect your information, we cannot guarantee absolute security.',
    ],
  },
  {
    title: '6. Cookies and Tracking Technologies',
    body: [
      'Our website may use cookies and similar tracking technologies to enhance your browsing experience, analyse website traffic, and understand user preferences. You can configure your browser to refuse cookies or alert you when cookies are being sent; however, some parts of the website may not function properly without cookies.',
    ],
  },
  {
    title: '7. Your Rights',
    body: [
      'You have the following rights regarding your personal information:',
      'The right to access the personal information we hold about you.',
      'The right to request correction of inaccurate or incomplete information.',
      'The right to request deletion of your personal information, subject to legal and academic record-keeping requirements.',
      'The right to withdraw consent for the processing of your data at any time.',
      'To exercise any of these rights, please contact us using the details provided below.',
    ],
  },
  {
    title: '8. Children&apos;s Privacy',
    body: [
      'Our services are directed toward students and their families. We collect personal information of students through their parents or legal guardians. We do not knowingly collect personal information from children without parental consent. If you believe we have collected information from a child without consent, please contact us immediately.',
    ],
  },
  {
    title: '9. Third-Party Links',
    body: [
      'Our website may contain links to third-party websites or services. We are not responsible for the privacy practices or content of these external sites. We encourage you to review the privacy policies of any third-party sites you visit.',
    ],
  },
  {
    title: '10. Changes to This Privacy Policy',
    body: [
      'We may update this Privacy Policy from time to time to reflect changes in our practices, technology, legal requirements, or other factors. We will post the updated policy on this page and revise the &quot;Last Updated&quot; date. We encourage you to review this policy periodically.',
    ],
  },
  {
    title: '11. Contact Us',
    body: [
      'If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us at:',
      'PACE NR Olympiad School',
      '12 Education Lane, Connaught Place, New Delhi, Delhi 110001, India',
      'Email: info@pacenr.edu.in',
      'Phone: +91 98765 43210',
    ],
  },
];

export default function PrivacyPolicyPage() {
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
            Privacy <span className="text-gradient-gold">Policy</span>
          </h1>
          <p className="mt-3 text-white/70">Last Updated: {lastUpdated}</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <div className="rounded-lg border border-border/60 bg-card p-6 shadow-sm md:p-10">
            <p className="mb-8 text-base leading-relaxed text-muted-foreground">
              At PACE NR Olympiad School, we are committed to safeguarding the
              privacy of every student, parent, and visitor. This Privacy Policy
              outlines how we collect, use, and protect your personal information
              in accordance with applicable Indian data protection laws.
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
              By using our website and services, you acknowledge that you have
              read and understood this Privacy Policy and agree to the practices
              described herein.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
