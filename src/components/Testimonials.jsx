import React from 'react';
import { testimonials } from '../data/bakeryData';
import { Star, Quote } from 'lucide-react';

export const Testimonials = () => {
  return (
    <section id="avis" className="py-24 bg-bakery-100/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-semibold text-bakery-600 uppercase tracking-widest bg-bakery-200 px-3 py-1 rounded-full">
            Témoignages & Presse
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-bakery-900">
            Ce que l'on dit de nous
          </h2>
          <p className="text-bakery-700 text-sm md:text-base font-light">
            De nos fidèles voisins du Marais aux critiques gastronomiques internationaux.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl p-8 shadow-md border border-bakery-200 flex flex-col justify-between relative group hover:shadow-xl transition-shadow"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-bakery-200/80 -rotate-12" />
              
              <div className="space-y-4">
                <div className="flex items-center space-x-1 text-amber-500">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-bakery-800 text-sm leading-relaxed font-serif italic">
                  "{item.comment}"
                </p>
              </div>

              <div className="flex items-center space-x-4 pt-6 mt-6 border-t border-bakery-100">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-bakery-400"
                />
                <div>
                  <h4 className="font-serif font-bold text-bakery-900 text-sm">{item.name}</h4>
                  <p className="text-xs text-bakery-600">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
