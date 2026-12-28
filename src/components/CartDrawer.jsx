import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { bakeryInfo } from '../data/bakeryData';

export const CartDrawer = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    subtotal,
    clearCart
  } = useCart();

  const [step, setStep] = useState('cart'); // 'cart' | 'checkout' | 'success'
  const [customer, setCustomer] = useState({ name: '', phone: '', email: '', pickupTime: '08:30' });
  const [orderId, setOrderId] = useState(null);

  if (!isCartOpen) return null;

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    const randomId = 'LPC-' + Math.floor(100000 + Math.random() * 900000);
    setOrderId(randomId);
    setStep('success');
    clearCart();
  };

  const closeModal = () => {
    setIsCartOpen(false);
    setTimeout(() => {
      setStep('cart');
    }, 300);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-bakery-dark/70 backdrop-blur-sm animate-fadeIn">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-cream shadow-2xl flex flex-col">
          
          {/* Header */}
          <div className="p-6 bg-bakery-900 text-cream flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <ShoppingBag className="w-5 h-5 text-gold" />
              <h2 className="font-serif font-bold text-lg">Votre Panier Artisan</h2>
            </div>
            <button
              onClick={closeModal}
              className="text-bakery-300 hover:text-white p-1 rounded-lg transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-grow overflow-y-auto p-6">
            {step === 'cart' && (
              <>
                {cart.length === 0 ? (
                  <div className="text-center py-16 space-y-4">
                    <span className="text-5xl">🥐</span>
                    <h3 className="font-serif text-xl font-bold text-bakery-900">Votre panier est vide</h3>
                    <p className="text-xs text-bakery-600 max-w-xs mx-auto">
                      Explorez notre carte et ajoutez de délicieuses viennoiseries ou pains au levain.
                    </p>
                    <button
                      onClick={() => setIsCartOpen(false)}
                      className="mt-4 bg-bakery-900 text-cream px-6 py-3 rounded-full text-xs font-semibold shadow"
                    >
                      Voir la carte
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cart.map((item) => (
                      <div key={item.id} className="flex items-center space-x-4 bg-white p-4 rounded-2xl shadow-sm border border-bakery-200">
                        <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover shrink-0" />
                        <div className="flex-grow">
                          <h4 className="font-serif font-bold text-bakery-900 text-sm">{item.name}</h4>
                          <span className="text-xs font-bold text-bakery-600">{(item.price * item.quantity).toFixed(2)} €</span>
                          
                          <div className="flex items-center space-x-3 mt-2">
                            <div className="flex items-center space-x-2 bg-bakery-100 px-2 py-1 rounded-lg">
                              <button onClick={() => updateQuantity(item.id, -1)} className="text-bakery-800 hover:text-bakery-900">
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                              <button onClick={() => updateQuantity(item.id, 1)} className="text-bakery-800 hover:text-bakery-900">
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            <button onClick={() => removeFromCart(item.id)} className="text-terracotta hover:text-red-700">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}

            {step === 'checkout' && (
              <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                <div className="bg-bakery-200/60 p-4 rounded-2xl mb-4">
                  <h4 className="font-serif font-bold text-bakery-900 text-sm">Retrait Click & Collect</h4>
                  <p className="text-xs text-bakery-700 mt-0.5">📍 {bakeryInfo.address}</p>
                  <p className="text-xs text-emerald-700 font-semibold mt-1">✨ Retrait prioritaire sans attente en boutique.</p>
                </div>

                <div>
                  <label className="block text-xs font-medium text-bakery-800 mb-1">Nom & Prénom</label>
                  <input
                    type="text"
                    required
                    value={customer.name}
                    onChange={(e) => setCustomer({...customer, name: e.target.value})}
                    placeholder="Marie Curie"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-bakery-300 text-sm focus:outline-none focus:border-bakery-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-bakery-800 mb-1">Téléphone mobile</label>
                  <input
                    type="tel"
                    required
                    value={customer.phone}
                    onChange={(e) => setCustomer({...customer, phone: e.target.value})}
                    placeholder="06 12 34 56 78"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-bakery-300 text-sm focus:outline-none focus:border-bakery-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-bakery-800 mb-1">Email pour le reçu</label>
                  <input
                    type="email"
                    required
                    value={customer.email}
                    onChange={(e) => setCustomer({...customer, email: e.target.value})}
                    placeholder="marie@exemple.fr"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-bakery-300 text-sm focus:outline-none focus:border-bakery-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-bakery-800 mb-1">Heure de retrait souhaitée</label>
                  <select
                    value={customer.pickupTime}
                    onChange={(e) => setCustomer({...customer, pickupTime: e.target.value})}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-bakery-300 text-sm focus:outline-none focus:border-bakery-600"
                  >
                    <option value="07:30">07:30 - 08:00 (Matin)</option>
                    <option value="08:30">08:30 - 09:00 (Matin)</option>
                    <option value="10:00">10:00 - 10:30 (Matin)</option>
                    <option value="12:30">12:30 - 13:00 (Midi)</option>
                    <option value="16:30">16:30 - 17:00 (Goûter)</option>
                    <option value="18:30">18:30 - 19:00 (Soir)</option>
                  </select>
                </div>

                <div className="pt-2 flex space-x-3">
                  <button
                    type="button"
                    onClick={() => setStep('cart')}
                    className="w-1/3 bg-bakery-200 text-bakery-900 py-3 rounded-xl text-xs font-semibold hover:bg-bakery-300 transition-colors"
                  >
                    Retour
                  </button>
                  <button
                    type="submit"
                    className="w-2/3 bg-bakery-900 text-cream py-3 rounded-xl text-xs font-semibold hover:bg-bakery-800 transition-colors shadow-lg"
                  >
                    Valider & Payer en Boutique
                  </button>
                </div>
              </form>
            )}

            {step === 'success' && (
              <div className="text-center py-12 space-y-6">
                <CheckCircle2 className="w-16 h-16 text-emerald-600 mx-auto animate-bounce" />
                <div className="space-y-2">
                  <h3 className="font-serif text-2xl font-bold text-bakery-900">Commande Validée !</h3>
                  <p className="text-xs text-bakery-600">
                    Référence : <strong className="text-bakery-900">{orderId}</strong>
                  </p>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-bakery-200 text-left space-y-3 text-xs">
                  <p className="font-semibold text-bakery-900">Récapitulatif de retrait :</p>
                  <p>📍 {bakeryInfo.address}</p>
                  <p className="flex items-center space-x-1 text-bakery-700">
                    <Clock className="w-4 h-4 text-bakery-600" />
                    <span>Heure estimée : <strong>{customer.pickupTime}</strong></span>
                  </p>
                  <p className="text-[11px] text-bakery-500 pt-2 border-t border-bakery-100">
                    Le paiement s'effectuera directement lors de votre retrait prioritaire en boulangerie.
                  </p>
                </div>

                <button
                  onClick={closeModal}
                  className="bg-bakery-900 text-cream px-8 py-3 rounded-full text-xs font-semibold shadow hover:bg-bakery-800 transition-colors"
                >
                  Fermer
                </button>
              </div>
            )}
          </div>

          {/* Footer Subtotal & Checkout */}
          {step === 'cart' && cart.length > 0 && (
            <div className="p-6 bg-white border-t border-bakery-200 space-y-4">
              <div className="flex justify-between items-center text-sm">
                <span className="text-bakery-600">Sous-total</span>
                <span className="font-serif text-xl font-bold text-bakery-900">{subtotal.toFixed(2)} €</span>
              </div>
              <p className="text-[11px] text-bakery-500">Taxes incluses. Retrait Click & Collect gratuit.</p>
              
              <button
                onClick={() => setStep('checkout')}
                className="w-full bg-bakery-900 hover:bg-bakery-800 text-cream py-4 rounded-2xl font-semibold shadow-lg transition-all flex items-center justify-center space-x-2 text-sm"
              >
                <span>Procéder au Click & Collect</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
