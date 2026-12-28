import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Award, Heart } from 'lucide-react';
import { bakeryInfo } from '../data/bakeryData';

export const Hero = () => {
  return (
    <section id="accueil" className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden bg-gradient-to-b from-bakery-100/60 via-cream to-cream">
      {/* Background Decorative Blobs */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-bakery-200/30 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Announcement Banner */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center space-x-2 bg-bakery-200/80 border border-bakery-300 text-bakery-800 px-4 py-1.5 rounded-full text-xs md:text-sm font-medium shadow-sm">
            <Sparkles className="w-4 h-4 text-bakery-600 animate-spin" style={{ animationDuration: '6s' }} />
            <span>{bakeryInfo.announcement}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Content */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-bakery-900 leading-[1.1]">
              Le véritable goût du <span className="italic text-bakery-600 font-normal">fait-maison</span> parisien.
            </h1>
            
            <p className="text-lg md:text-xl text-bakery-700 max-w-2xl mx-auto lg:mx-0 font-light leading-relaxed">
              {bakeryInfo.subDescription}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <a
                href="#menu"
                className="w-full sm:w-auto bg-bakery-900 hover:bg-bakery-800 text-cream px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all flex items-center justify-center space-x-3 group"
              >
                <span>Découvrir la Carte</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              
              <a
                href="#ateliers"
                className="w-full sm:w-auto bg-bakery-200/70 hover:bg-bakery-300 text-bakery-900 border border-bakery-300/60 px-8 py-4 rounded-full font-semibold transition-all flex items-center justify-center space-x-2"
              >
                <span>Réserver un Atelier</span>
              </a>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-bakery-200/60 mt-8 max-w-lg mx-auto lg:mx-0">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-5 h-5 text-bakery-600 shrink-0" />
                <span className="text-xs font-medium text-bakery-800">100% Beurre AOP</span>
              </div>
              <div className="flex items-center space-x-2">
                <Award className="w-5 h-5 text-bakery-600 shrink-0" />
                <span className="text-xs font-medium text-bakery-800">Artisan Boulanger</span>
              </div>
              <div className="flex items-center space-x-2">
                <Heart className="w-5 h-5 text-terracotta shrink-0" />
                <span className="text-xs font-medium text-bakery-800">Fait frais du jour</span>
              </div>
            </div>

          </div>

          {/* Right Imagery Collage */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Main Image */}
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/5]">
                <img
                  src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1000&q=80"
                  alt="Croissants frais et viennoiseries"
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Floating Badge Card */}
              <div className="absolute -bottom-6 -left-6 z-20 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-bakery-200 flex items-center space-x-3 max-w-[220px]">
                <div className="w-12 h-12 bg-bakery-100 rounded-xl flex items-center justify-center text-2xl shrink-0">
                  🥐
                </div>
                <div>
                  <div className="flex items-center space-x-1 text-amber-500 text-xs font-bold">
                    <span>★ 4.9</span>
                    <span className="text-bakery-400 font-normal">(1,200+ avis)</span>
                  </div>
                  <p className="text-xs font-semibold text-bakery-900 mt-0.5">Élu Meilleur Croissant 2024</p>
                </div>
              </div>

              {/* Secondary floating element */}
              <div className="absolute -top-6 -right-6 z-20 bg-bakery-900 text-cream p-4 rounded-2xl shadow-xl hidden sm:block">
                <p className="font-serif italic text-sm">"Le pain croustillant comme nulle part ailleurs."</p>
                <p className="text-[10px] text-bakery-300 mt-1 uppercase tracking-widest">— Le Figaro Gastronomie</p>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
