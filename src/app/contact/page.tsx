import ContactForm from '@/components/Contact';
import JsonLd from '@/components/JsonLd';
import SectionHead from '@/components/SectionHead';
import { FAQ_ITEMS } from '@/constants';
import { breadcrumbs, pageMeta } from '@/lib/site';

export const metadata = pageMeta('Contact: hire a full stack developer', 'Contact Krina Khunt in Ahmedabad about full stack roles, freelance React and Next.js projects or machine learning integrations.', '/contact');

const faq = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_ITEMS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export default function Contact() {
  return (
    <main className="wrap pt-32">
      <JsonLd data={breadcrumbs(['Contact', '/contact'])} />
      <JsonLd data={faq} />
      <SectionHead page title="Contact" />
      <ContactForm />
      <section className="max-w-3xl pt-24">
        <SectionHead title="Common questions" />
        <div className="border-t border-line">
          {FAQ_ITEMS.map((f, i) => (
            <details key={f.q} open={i === 0} className="border-b border-line py-4">
              <summary className="text-lg font-semibold">{f.q}</summary>
              <p className="mt-2 text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}
