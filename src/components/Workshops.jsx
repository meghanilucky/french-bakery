import React, { useState } from 'react';
import { Calendar, Users, Award, Clock, CheckCircle } from 'lucide-react';

export const Workshops = () => {
  const [selectedWorkshop, setSelectedWorkshop] = useState(null);
  const [bookingForm, setBookingForm] = useState({ name: '', email: '', date: '', guests: 1 });
  const [isBooked, setIsBooked] = useState(false);

  const workshopsList = [
    {
      id: 1,
      title: "L'Art du Croissant & Feuilletage",
      duration: "3 heures",
      level: "Tous niveaux",
      price: "95 €",
      description: "Apprenez les secrets de la détrempe, du tourage au beurre AOP et du façonnage pour obtenir des croissants aériens et croustillants.",
      image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 2,
      title: "Masterclass Pains au Levain Naturel",
      duration: "4 heures",
      level: "Intermédiaire",
      price: "120 €",
      description: "Maîtrisez la culture du levain, l'autolyse, les pétrissages et la cuisson en fournil professionnel.",
      image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 3,
      title: "Pâtisserie Française : Éclairs & Tartes",
      duration: "3h30",
      level: "Tous niveaux",
      price: "110 €",
      description: "Confectionnez de A à Z pâte à choux, crème pâtissière vanille de Madagascar et sablés bretons parfaits.",
      image: "https://images.unsplash.com/photo-1612204051568-a8360636387e?auto=format&fit=crop&w=600&q=80"
    }
  ];

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    setIsBooked(true);
    setTimeout(() => {
      setIsBooked(false);
      setSelectedWorkshop(null);
      setBookingForm({ name: '', email: '', date: '', guests: 1 });
    }, 3000);
  };

  return (
    <section id="ateliers" className="py-24 bg-bakery-900 text-cream relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-bakery-800 rounded-full blur-3xl pointer-events-none opacity-50" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-semibold text-gold uppercase tracking-widest bg-bakery-800 px-3 py-1 rounded-full border border-bakery-700">
            Immersion au Fournil
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold">
            Ateliers & Masterclasses Boulangères
          </h2>
          <p className="text-bakery-200 text-sm md:text-base font-light">
            Enfilez votre tablier aux côtés de nos chefs boulangers et repartez avec vos créations faites main.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {workshopsList.map((ws) => (
            <div
              key={ws.id}
              className="bg-bakery-800/80 backdrop-blur-md rounded-3xl overflow-hidden border border-bakery-700 flex flex-col shadow-xl hover:border-gold/50 transition-all group"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={ws.image}
                  alt={ws.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 bg-bakery-900/90 text-gold font-serif font-bold px-3 py-1 rounded-full text-sm">
                  {ws.price}
                </div>
              </div>

              <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
                <div>
                  <div className="flex items-center space-x-4 text-xs text-bakery-300 mb-2">
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5 text-gold" />
                      <span>{ws.duration}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Award className="w-3.5 h-3.5 text-gold" />
                      <span>{ws.level}</span>
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-cream mb-2">
                    {ws.title}
                  </h3>
                  <p className="text-bakery-300 text-xs font-light leading-relaxed">
                    {ws.description}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedWorkshop(ws)}
                  className="w-full bg-gold hover:bg-amber-400 text-bakery-dark font-semibold py-3 rounded-xl transition-colors text-sm shadow-md"
                >
                  Réserver ma place
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Workshop Booking Modal */}
      {selectedWorkshop && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-bakery-dark/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-cream text-bakery-900 rounded-3xl max-w-lg w-full p-8 shadow-2xl relative border border-bakery-200">
            <button
              onClick={() => setSelectedWorkshop(null)}
              className="absolute top-4 right-4 bg-bakery-200 hover:bg-bakery-300 text-bakery-900 w-8 h-8 rounded-full flex items-center justify-center font-bold"
            >
              ✕
            </button>

            {isBooked ? (
              <div className="text-center py-8 space-y-4">
                <CheckCircle className="w-16 h-16 text-emerald-600 mx-auto animate-bounce" />
                <h3 className="font-serif text-2xl font-bold">Inscription Confirmée !</h3>
                <p className="text-xs text-bakery-600">
                  Un email de confirmation avec les détails de l'atelier a été envoyé à {bookingForm.email}.
                </p>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="space-y-4">
                <div>
                  <span className="text-xs text-gold font-bold uppercase tracking-wider">Réservation d'Atelier</span>
                  <h3 className="font-serif text-2xl font-bold mt-1">{selectedWorkshop.title}</h3>
                  <p className="text-xs text-bakery-600 mt-1">Tarif : <strong className="text-bakery-900">{selectedWorkshop.price}</strong> par personne</p>
                </div>

                <div>
                  <label className="block text-xs font-medium text-bakery-800 mb-1">Votre Nom & Prénom</label>
                  <input
                    type="text"
                    required
                    value={bookingForm.name}
                    onChange={(e) => setBookingForm({...bookingForm, name: e.target.value})}
                    placeholder="Jean Dupont"
                    className="w-full px-4 py-3 rounded-xl bg-bakery-100 border border-bakery-300 text-sm focus:outline-none focus:border-bakery-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-bakery-800 mb-1">Email</label>
                  <input
                    type="email"
                    required
                    value={bookingForm.email}
                    onChange={(e) => setBookingForm({...bookingForm, email: e.target.value})}
                    placeholder="jean@exemple.fr"
                    className="w-full px-4 py-3 rounded-xl bg-bakery-100 border border-bakery-300 text-sm focus:outline-none focus:border-bakery-600"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-bakery-800 mb-1">Date souhaitée</label>
                    <input
                      type="date"
                      required
                      value={bookingForm.date}
                      onChange={(e) => setBookingForm({...bookingForm, date: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl bg-bakery-100 border border-bakery-300 text-sm focus:outline-none focus:border-bakery-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-bakery-800 mb-1">Nombre de participants</label>
                    <input
                      type="number"
                      min="1"
                      max="6"
                      required
                      value={bookingForm.guests}
                      onChange={(e) => setBookingForm({...bookingForm, guests: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl bg-bakery-100 border border-bakery-300 text-sm focus:outline-none focus:border-bakery-600"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-bakery-900 hover:bg-bakery-800 text-cream py-4 rounded-xl font-semibold text-sm shadow-lg transition-all mt-4"
                >
                  Confirmer la Réservation
                </button>
              </form>
            )}
          </div>
        </div>
      )}

    </section>
  );
};
