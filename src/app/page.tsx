import Header from '@/components/header';
import Hero from '@/components/hero';
import About from '@/components/about';
import Services from '@/components/services';
import Collections from '@/components/collections';
import Pricing from '@/components/pricing';
import Testimonials from '@/components/testimonials';
import Partners from '@/components/partners';
import Events from '@/components/events';
import FAQ from '@/components/faq';
import Careers from '@/components/careers';
import Contact from '@/components/contact';
import Footer from '@/components/footer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        <Hero />
        <About />
        <Services />
        <Collections />
        <Pricing />
        <Testimonials />
        <Partners />
        <Events />
        <FAQ />
        <Careers />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
