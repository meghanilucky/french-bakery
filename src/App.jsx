import React from 'react';
import { CartProvider } from './context/CartContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Story } from './components/Story';
import { Menu } from './components/Menu';
import { Workshops } from './components/Workshops';
import { Testimonials } from './components/Testimonials';
import { ContactLocation } from './components/ContactLocation';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';

export function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-cream font-sans text-bakery-900 selection:bg-bakery-400 selection:text-white">
        <Navbar />
        <main>
          <Hero />
          <Story />
          <Menu />
          <Workshops />
          <Testimonials />
          <ContactLocation />
        </main>
        <Footer />
        <CartDrawer />
      </div>
    </CartProvider>
  );
}

export default App;
