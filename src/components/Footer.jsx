import React from 'react';
import { bakeryInfo } from '../data/bakeryData';
import { MapPin, Phone, Mail, Heart } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-bakery-dark text-bakery-200 pt-16 pb-12 border-t border-bakery-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Col 1 */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <span className="text-3xl">🥐</span>
              <span className="font-serif text-2xl font-bold text-white">Le Petit Croissant</span>
            </div>
            <p className="text-xs text-bakery-400 leading-relaxed font-light">
              {bakeryInfo.subDescription}
            </p>
            <div className="pt-2">
              <span className="inline-block bg-bakery-800 text-gold text-[11px] font-bold px-3 py-1 rounded-full border border-bakery-700">
                ⭐ Élu Meilleur Croissant de Paris 2024
              </span>
            </div>
          </div>

          {/* Col 2 */}
          <div className="space-y-4">
            <h4 className="font-serif font-bold text-white text-base">Liens Rapides</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#accueil" className="hover:text-gold transition-colors">Accueil</a></li>
              <li><a href="#histoire" className="hover:text-gold transition-colors">Notre Histoire</a></li>
              <li><a href="#menu" className="hover:text-gold transition-colors">La Carte & Menu</a></li>
              <li><a href="#ateliers" className="hover:text-gold transition-colors">Ateliers Boulangers</a></li>
              <li><a href="#avis" className="hover:text-gold transition-colors">Avis & Presse</a></li>
              <li><a href="#contact" className="hover:text-gold transition-colors">Contact & Accès</a></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div className="space-y-4">
            <h4 className="font-serif font-bold text-white text-base">Horaires</h4>
            <div className="space-y-2 text-xs text-bakery-300">
              {bakeryInfo.hours.map((h, i) => (
                <div key={i}>
                  <p className="text-white font-medium">{h.days}</p>
                  <p>{h.time}</p>
                </div>
              ))}
              <p className="text-gold pt-2">✨ Ouvert 7 jours sur 7</p>
            </div>
          </div>

          {/* Col 4 */}
          <div className="space-y-4">
            <h4 className="font-serif font-bold text-white text-base">Contact & Adresse</h4>
            <div className="space-y-3 text-xs text-bakery-300">
              <p className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span>{bakeryInfo.address}</span>
              </p>
              <p className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <span>{bakeryInfo.phone}</span>
              </p>
              <p className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-gold shrink-0" />
                <span>{bakeryInfo.email}</span>
              </p>
            </div>
          </div>

        </div>

        <div className="pt-8 border-t border-bakery-800 flex flex-col sm:flex-row items-center justify-between text-xs text-bakery-400">
          <p>© {new Date().getFullYear()} Le Petit Croissant. Tous droits réservés.</p>
          <p className="flex items-center space-x-1 mt-4 sm:mt-0">
            <span>Fait avec</span>
            <Heart className="w-3.5 h-3.5 text-terracotta fill-terracotta" />
            <span>pour l'art de la boulangerie française.</span>
          </p>
        </div>

      </div>
    </footer>
  );
};
