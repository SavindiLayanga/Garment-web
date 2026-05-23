import Header from './components/Header';
import Hero from './components/Hero';
import ApparelBuilder from './components/ApparelBuilder';
import Services from './components/Services';
import Process from './components/Process';
import CapacityTracker from './components/CapacityTracker';
import WhyChooseUs from './components/WhyChooseUs';
import Gallery from './components/Gallery';
import QuoteForm from './components/QuoteForm';
import CtaBanner from './components/CtaBanner';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section with animated counters */}
        <Hero />
        
        {/* Interactive Custom Garment & Fabric Designer */}
        <ApparelBuilder />
        
        {/* Core Manufacturing Capabilities Grid */}
        <Services />
        
        {/* Workflow Timeline Accordion */}
        <Process />
        
        {/* Live Factory Production Dashboard and AQL Stats */}
        <CapacityTracker />
        
        {/* Compliance, Labor, and Global Standard Features */}
        <WhyChooseUs />
        
        {/* High-Resolution Infrastructure Gallery & Lightbox */}
        <Gallery />
        
        {/* Interactive Quotation Calculator & Sizing Spec Sheet */}
        <QuoteForm />
        
        {/* CTA Lead Conversion Banner */}
        <CtaBanner />
      </main>
      
      <Footer />
    </>
  );
}
