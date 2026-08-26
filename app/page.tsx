import { CursorGlow } from '@/components/decor/CursorGlow';
import { AnnouncementBar } from '@/components/site/AnnouncementBar';
import { Navbar } from '@/components/site/Navbar';
import { Hero } from '@/components/site/Hero';
import { QuickLinks } from '@/components/site/QuickLinks';
import { About } from '@/components/site/About';
import { Philosophy } from '@/components/site/Philosophy';
import { Curriculum } from '@/components/site/Curriculum';
import { Programs } from '@/components/site/Programs';
import { DayAtPreschool } from '@/components/site/DayAtPreschool';
import { WhyParentsLoveUs } from '@/components/site/WhyParentsLoveUs';
import { HappySpaces } from '@/components/site/HappySpaces';
import { Gallery } from '@/components/site/Gallery';
import { Testimonials } from '@/components/site/Testimonials';
import { Teachers } from '@/components/site/Teachers';
import { ParentInfo } from '@/components/site/ParentInfo';
import { Blog } from '@/components/site/Blog';
import { AdmissionCTA } from '@/components/site/AdmissionCTA';
import { Contact } from '@/components/site/Contact';
import { Footer } from '@/components/site/Footer';

export default function Home() {
  return (
    <>
      <CursorGlow />
      <AnnouncementBar />
      <Navbar />
      <main>
        <Hero />
        <QuickLinks />
        <About />
        <Philosophy />
        <Curriculum />
        <Programs />
        <DayAtPreschool />
        <WhyParentsLoveUs />
        <HappySpaces />
        <Gallery />
        <Testimonials />
        <Teachers />
        <ParentInfo />
        <Blog />
        <AdmissionCTA />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
