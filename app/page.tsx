import Hero from '@/components/Hero';
import ProcessSection from '@/components/ProcessSection';
import AboutSection from '@/components/AboutSection';
import QuoteBanner from '@/components/QuoteBanner';
import ContactForm from '@/components/ContactForm';

export default function Home() {
  return (
    <>
      <Hero />
      <ProcessSection />
      <AboutSection />
      <QuoteBanner />
      <ContactForm />
    </>
  );
}
