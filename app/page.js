import { SiteStateProvider } from '@/components/SiteState';
import SiteHeader from '@/components/SiteHeader';
import Hero from '@/components/Hero';
import Coasts from '@/components/Coasts';
import Stay from '@/components/Stay';
import Springs from '@/components/Springs';
import Dive from '@/components/Dive';
import Experiences from '@/components/Experiences';
import Book from '@/components/Book';
import SiteFooter from '@/components/SiteFooter';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import Motion from '@/components/Motion';

export default function Home() {
  return (
    <SiteStateProvider>
      <a className="skip-link" href="#coasts">Skip to content</a>
      <SiteHeader />
      <main>
        <Hero />
        <Coasts />
        <Stay />
        <Springs />
        <Dive />
        <Experiences />
        <Book />
      </main>
      <SiteFooter />
      <WhatsAppFloat />
      <Motion />
    </SiteStateProvider>
  );
}
