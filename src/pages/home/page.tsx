import { useState, useEffect } from 'react';
import Hero from './components/Hero';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import MapSection from './components/MapSection';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import Navbar from './components/Navbar';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Testimonials />
        <MapSection />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
