import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu as MenuIcon, X, Clock, MapPin, Phone } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { bakeryInfo } from '../data/bakeryData';

export const Navbar = () => {
  const { totalItems, setIsCartOpen } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Accueil', href: '#accueil' },
    { name: 'Notre Histoire', href: '#histoire' },
    { name: 'La Carte & Menu', href: '#menu' },
    { name: 'Ateliers', href: '#ateliers' },
    { name: 'Avis', href: '#avis' },
    { name: 'Contact & Accès', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top bar */}
      <div className="bg-bakery-900 text-bakery-100 text-xs py-2 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <span className="flex items-center space-x-1.5">
              <MapPin className="w-3.5 h-3.5 text-bakery-400" />
              <span>{bakeryInfo.address}</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <Clock className="w-3.5 h-3.5 text-bakery-400" />
              <span>Ouvert 7j/7 dès 06h30</span>
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <a href={`tel:${bakeryInfo.phone}`} className="flex items-center space-x-1.5 hover:text-bakery-300 transition-colors">
              <Phone className="w-3.5 h-3.5 text-bakery-400" />
              <span>{bakeryInfo.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <nav className={`transition-all duration-300 ${isScrolled ? 'bg-cream/95 backdrop-blur-md shadow-md py-3' : 'bg-gradient-to-b from-cream/90 to-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo */}
          <a href="#accueil" className="flex items-center space-x-2 group">
            <span className="text-2xl md:text-3xl group-hover:scale-110 transition-transform">🥐</span>
            <div className="flex flex-col">
              <span className="font-serif text-xl md:text-2xl font-bold tracking-tight text-bakery-900">
                Le Petit Croissant
              </span>
              <span className="text-[10px] tracking-widest uppercase text-bakery-600 font-semibold">
                Boulangerie • Paris
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-bakery-800 hover:text-bakery-500 transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-bakery-500 hover:after:w-full after:transition-all"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative bg-bakery-800 text-cream p-2.5 rounded-full hover:bg-bakery-700 transition-all shadow-sm flex items-center space-x-2 px-4"
              aria-label="Panier d'achat"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="text-xs font-semibold hidden sm:inline">Commander</span>
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-terracotta text-white text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center animate-pulse">
                  {totalItems}
                </span>
              )}
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden text-bakery-900 p-2 rounded-lg hover:bg-bakery-200/50 transition-colors"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-cream border-b border-bakery-200 shadow-xl py-6 px-6 animate-fadeIn">
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-medium text-bakery-900 hover:text-bakery-500 border-b border-bakery-200/40 pb-2 transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-2 text-xs text-bakery-600 space-y-1">
                <p>📍 {bakeryInfo.address}</p>
                <p>📞 {bakeryInfo.phone}</p>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
