import Header from '@/components/Header';
import Hero from '@/components/Hero';
import AboutUs from '@/components/AboutUs';
import Programs from '@/components/Programs';
import Impact from '@/components/Impact';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

export default function MainLayout() {
  return (
    <div>
      <Header />
      <main>
        <Hero />
        <AboutUs />
        <Programs />
        <Impact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
