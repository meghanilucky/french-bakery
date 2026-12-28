import React from 'react';
import { storyMilestones } from '../data/bakeryData';
import { Utensils, HeartHandshake, Sparkles } from 'lucide-react';

export const Story = () => {
  return (
    <section id="histoire" className="py-24 bg-bakery-100/40 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Images */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="rounded-2xl overflow-hidden shadow-lg h-64 border-2 border-white">
                <img
                  src="https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=600&q=80"
                  alt="Pétrissage de la pâte"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-lg h-44 border-2 border-white bg-bakery-800 p-6 flex flex-col justify-center text-cream">
                <Sparkles className="w-8 h-8 text-gold mb-2" />
                <p className="font-serif text-lg font-bold">100% Artisanal</p>
                <p className="text-xs text-bakery-200 mt-1">Pétrissage lent, levain naturel et respect des temps de repos.</p>
              </div>
            </div>
            
            <div className="space-y-4 pt-8">
              <div className="rounded-2xl overflow-hidden shadow-lg h-44 border-2 border-white bg-bakery-900 text-cream p-6 flex flex-col justify-center">
                <span className="text-3xl font-serif font-bold text-gold">35 Ans</span>
                <p className="text-xs text-bakery-200 mt-1">De passion au cœur du 3ème arrondissement de Paris.</p>
              </div>
              <div className="rounded-2xl overflow-hidden shadow-lg h-64 border-2 border-white">
                <img
                  src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80"
                  alt="Boulanger au fournil"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>

          {/* Right Text & Timeline */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-bakery-200/60 text-bakery-800 px-3 py-1 rounded-md text-xs font-semibold uppercase tracking-wider">
              Notre Héritage
            </div>
            
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-bakery-900">
              Une passion transmise de génération en génération.
            </h2>
            
            <p className="text-bakery-700 leading-relaxed font-light">
              Fondée en 1988 sur les pavés de la rue de Bretagne, <strong className="font-semibold text-bakery-900">Le Petit Croissant</strong> perpétue les gestes ancestraux de la boulangerie française. Nos maîtres boulangers se lèvent chaque nuit avant l'aube pour façonner avec amour chaque baguette et chaque viennoiserie, en sélectionnant uniquement les meilleurs ingrédients du terroir français.
            </p>

            {/* Milestones timeline */}
            <div className="space-y-4 pt-4 border-t border-bakery-200">
              {storyMilestones.map((milestone, idx) => (
                <div key={idx} className="flex items-start space-x-4">
                  <div className="bg-bakery-900 text-cream font-serif font-bold text-sm px-3 py-1 rounded-lg shrink-0">
                    {milestone.year}
                  </div>
                  <div>
                    <h4 className="font-semibold text-bakery-900 text-sm">{milestone.title}</h4>
                    <p className="text-xs text-bakery-600 mt-0.5">{milestone.desc}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
