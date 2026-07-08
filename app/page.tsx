import Navigation from '@/components/navigation';
import Hero from '@/components/hero';
import About from '@/components/about';
import Rooms from '@/components/rooms';
import Amenities from '@/components/amenities';
import Attractions from '@/components/attractions';
import Gallery from '@/components/gallery';
import Testimonials from '@/components/testimonials';
import Contact from '@/components/contact';
import Footer from '@/components/footer';
import FloatingButtons from '@/components/floating-buttons';

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <About />
        <Rooms />
        <Amenities />
        <Attractions />
        <Gallery />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
}
