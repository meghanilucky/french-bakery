import React, { useState } from 'react';
import { categories, products } from '../data/bakeryData';
import { Star, ShoppingBag, Check, Plus, AlertCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [addedId, setAddedId] = useState(null);
  const { addToCart } = useCart();

  const filteredProducts = activeCategory === 'all'
    ? products
    : products.filter(p => p.category === activeCategory);

  const handleQuickAdd = (product, e) => {
    e.stopPropagation();
    addToCart(product);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1500);
  };

  return (
    <section id="menu" className="py-24 bg-cream relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <span className="text-xs font-semibold text-bakery-600 uppercase tracking-widest bg-bakery-200/70 px-3 py-1 rounded-full">
            Artisanal & Frais du Jour
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-bakery-900">
            Notre Carte & Délices
          </h2>
          <p className="text-bakery-700 text-sm md:text-base font-light">
            Découvrez nos créations fraîchement sorties du four, prêtes pour votre commande en ligne avec retrait prioritaire en boulangerie.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all shadow-sm ${
                activeCategory === cat.id
                  ? 'bg-bakery-900 text-cream shadow-md scale-105'
                  : 'bg-white text-bakery-800 hover:bg-bakery-200/60 border border-bakery-200'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              onClick={() => setSelectedProduct(product)}
              className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 border border-bakery-200/60 flex flex-col cursor-pointer transform hover:-translate-y-1"
            >
              {/* Image & Badges */}
              <div className="relative h-56 overflow-hidden bg-bakery-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 flex flex-wrap gap-1">
                  <span className="bg-bakery-900/90 backdrop-blur-md text-cream text-[11px] font-bold px-2.5 py-1 rounded-full shadow">
                    {product.badge}
                  </span>
                </div>
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full text-xs font-bold text-bakery-900 flex items-center space-x-1 shadow">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{product.rating}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col flex-grow justify-between">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-serif text-lg font-bold text-bakery-900 group-hover:text-bakery-600 transition-colors">
                      {product.name}
                    </h3>
                  </div>
                  <p className="text-bakery-600 text-xs line-clamp-2 mb-4 font-light leading-relaxed">
                    {product.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-bakery-100 mt-auto">
                  <span className="font-serif text-xl font-bold text-bakery-900">
                    {product.price.toFixed(2)} €
                  </span>
                  <button
                    onClick={(e) => handleQuickAdd(product, e)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-all shadow-sm ${
                      addedId === product.id
                        ? 'bg-emerald-600 text-white'
                        : 'bg-bakery-900 hover:bg-bakery-800 text-cream'
                    }`}
                  >
                    {addedId === product.id ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Ajouté !</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" />
                        <span>Ajouter</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-bakery-dark/70 backdrop-blur-sm animate-fadeIn">
          <div className="bg-cream rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl border border-bakery-200 relative">
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 z-10 bg-bakery-900/80 hover:bg-bakery-900 text-cream w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shadow-lg transition-colors"
            >
              ✕
            </button>
            <div className="relative h-72">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bakery-900/80 via-transparent to-transparent flex items-end p-6">
                <div>
                  <span className="bg-gold text-bakery-dark text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    {selectedProduct.badge}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-2">
                    {selectedProduct.name}
                  </h3>
                </div>
              </div>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="flex items-center justify-between">
                <span className="font-serif text-3xl font-bold text-bakery-900">
                  {selectedProduct.price.toFixed(2)} €
                </span>
                <div className="flex items-center space-x-1 text-sm font-semibold text-amber-500 bg-amber-50 px-3 py-1.5 rounded-full border border-amber-200">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span>{selectedProduct.rating} ({selectedProduct.reviews} avis vérifiés)</span>
                </div>
              </div>

              <p className="text-bakery-700 text-sm leading-relaxed font-light">
                {selectedProduct.description}
              </p>

              {/* Dietary & Allergens */}
              <div className="bg-bakery-100/70 p-4 rounded-2xl space-y-2 text-xs">
                <div className="flex items-center space-x-2 text-bakery-900 font-semibold">
                  <AlertCircle className="w-4 h-4 text-bakery-600" />
                  <span>Informations nutritionnelles & allergènes :</span>
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  {selectedProduct.dietary.map((d, i) => (
                    <span key={i} className="bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-md font-medium">
                      🌱 {d}
                    </span>
                  ))}
                  {selectedProduct.allergens.map((a, i) => (
                    <span key={i} className="bg-amber-100 text-amber-800 px-2.5 py-1 rounded-md font-medium">
                      ⚠️ Contient : {a}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex items-center space-x-4">
                <button
                  onClick={() => {
                    addToCart(selectedProduct);
                    setSelectedProduct(null);
                  }}
                  className="w-full bg-bakery-900 hover:bg-bakery-800 text-cream py-4 rounded-2xl font-semibold shadow-lg transition-all flex items-center justify-center space-x-2"
                >
                  <ShoppingBag className="w-5 h-5" />
                  <span>Ajouter au panier ({selectedProduct.price.toFixed(2)} €)</span>
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </section>
  );
};
