import React, { useState } from 'react';
import { bakeryInfo } from '../data/bakeryData';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';

export const ContactLocation = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: '', email: '', subject: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="py-24 bg-cream relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-semibold text-bakery-600 uppercase tracking-widest bg-bakery-200/70 px-3 py-1 rounded-full">
            Venez nous rendre visite
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-bakery-900">
            Contact & Accès
          </h2>
          <p className="text-bakery-700 text-sm md:text-base font-light">
            Une question, une commande spéciale pour un événement ou un mariage ? Écrivez-nous ou poussez la porte de notre boulangerie.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Info & Map simulation */}
          <div className="lg:col-span-6 space-y-8">
            <div className="bg-white p-8 rounded-3xl shadow-md border border-bakery-200 space-y-6">
              <h3 className="font-serif text-2xl font-bold text-bakery-900">Le Petit Croissant • Marais</h3>
              
              <div className="space-y-4 text-sm text-bakery-700">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-bakery-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-bakery-900">Adresse</strong>
                    <span>{bakeryInfo.address}</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Clock className="w-5 h-5 text-bakery-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-bakery-900">Horaires d'ouverture</strong>
                    {bakeryInfo.hours.map((h, i) => (
                      <div key={i} className="flex justify-between w-64 pt-1">
                        <span className="text-bakery-600">{h.days}</span>
                        <span className="font-semibold text-bakery-900">{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Phone className="w-5 h-5 text-bakery-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-bakery-900">Téléphone</strong>
                    <a href={`tel:${bakeryInfo.phone}`} className="hover:text-bakery-500">{bakeryInfo.phone}</a>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Mail className="w-5 h-5 text-bakery-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-bakery-900">Email</strong>
                    <a href={`mailto:${bakeryInfo.email}`} className="hover:text-bakery-500">{bakeryInfo.email}</a>
                  </div>
                </div>
              </div>
            </div>

            {/* Simulated Map Card */}
            <div className="rounded-3xl overflow-hidden shadow-md border border-bakery-200 h-64 relative bg-bakery-200 flex items-center justify-center">
              <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#86613C_1px,transparent_1px)] [background-size:16px_16px]" />
              <div className="relative z-10 text-center bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-bakery-200 max-w-xs">
                <span className="text-3xl">🥐</span>
                <p className="font-serif font-bold text-bakery-900 mt-2">Rue de Bretagne, Paris 3e</p>
                <p className="text-xs text-bakery-600 mt-1">Métro : Arts et Métiers / Filles du Calvaire</p>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-block bg-bakery-900 text-cream text-xs font-semibold px-4 py-2 rounded-xl hover:bg-bakery-800 transition-colors"
                >
                  Ouvrir dans Google Maps
                </a>
              </div>
            </div>

          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-6">
            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-bakery-200">
              <h3 className="font-serif text-2xl font-bold text-bakery-900 mb-2">Envoyez-nous un message</h3>
              <p className="text-xs text-bakery-600 mb-6 font-light">
                Commandes traiteur, mariages ou questions générales, nous vous répondrons sous 24h.
              </p>

              {submitted ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center space-y-3">
                  <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h4 className="font-serif font-bold text-emerald-900 text-lg">Message Envoyé !</h4>
                  <p className="text-xs text-emerald-700">Merci pour votre message. Notre équipe vous contactera très rapidement.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-bakery-800 mb-1">Votre Nom</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({...form, name: e.target.value})}
                      placeholder="Éléonore de Saint-Germain"
                      className="w-full px-4 py-3 rounded-xl bg-bakery-100/60 border border-bakery-300 text-sm focus:outline-none focus:border-bakery-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-bakery-800 mb-1">Votre Email</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({...form, email: e.target.value})}
                      placeholder="eleonore@exemple.fr"
                      className="w-full px-4 py-3 rounded-xl bg-bakery-100/60 border border-bakery-300 text-sm focus:outline-none focus:border-bakery-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-bakery-800 mb-1">Sujet</label>
                    <select
                      value={form.subject}
                      onChange={(e) => setForm({...form, subject: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl bg-bakery-100/60 border border-bakery-300 text-sm focus:outline-none focus:border-bakery-600"
                    >
                      <option value="general">Question générale</option>
                      <option value="event">Commande Événement / Mariage</option>
                      <option value="workshop">Ateliers de Boulangerie</option>
                      <option value="press">Presse & Partenariats</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-bakery-800 mb-1">Message</label>
                    <textarea
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => setForm({...form, message: e.target.value})}
                      placeholder="Bonjour, je souhaiterais commander 40 mini-viennoiseries pour..."
                      className="w-full px-4 py-3 rounded-xl bg-bakery-100/60 border border-bakery-300 text-sm focus:outline-none focus:border-bakery-600"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-bakery-900 hover:bg-bakery-800 text-cream py-4 rounded-xl font-semibold text-sm shadow-lg transition-all flex items-center justify-center space-x-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Envoyer le message</span>
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
