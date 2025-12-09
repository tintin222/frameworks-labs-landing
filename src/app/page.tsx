import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ClientLogos from '@/components/ClientLogos';
import About from '@/components/About';
import Services from '@/components/Services';
import Projects from '@/components/Projects';
import Blog from '@/components/Blog';
import Testimonials from '@/components/Testimonials';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <ClientLogos />
      <About />
      <Services />
      <Projects />
      <Blog />
      <Testimonials />
      <Footer />
    </main>
  );
}
