import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ShoppingBag, Lock, ShieldCheck, Filter, ArrowRight, UserPlus } from 'lucide-react';
import { Product, Category, UserProfile } from '../types';

interface ProductListingProps {
  products: Product[];
  categories: Category[];
  userProfile: UserProfile;
  onAddToCart: (product: Product) => void;
  onExplorePlans: () => void;
}

export default function ProductListing({ products, categories, userProfile, onAddToCart, onExplorePlans }: ProductListingProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [filterEligible, setFilterEligible] = useState<boolean>(false);

  // Filter products by active category
  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    
    if (filterEligible && userProfile.tier) {
      // Show only products current tier is eligible for
      const isEligible = product.eligibleTiers.includes(userProfile.tier);
      return matchesCategory && isEligible;
    }
    
    return matchesCategory;
  });

  return (
    <section className="py-16 bg-brand-white border-t border-brand-brown/10" id="produce-section">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Header content */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-[10px] font-mono tracking-widest text-brand-gold uppercase block mb-3 font-semibold">
              SIGNATURE AGRICULTURAL REPERTOIRE
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-brand-charcoal tracking-tight leading-tight">
              Curated Crop Allocations
            </h2>
            <p className="text-stone-600 text-sm max-w-xl font-sans mt-3">
              Order extra provisions to complement your weekly default subscription baskets. Harvesting occur on mondays only, preserving mineral hydration.
            </p>
          </div>

          {/* Subscribed warning message */}
          {!userProfile.tier ? (
            <div className="bg-brand-cream border border-brand-brown/20 p-4 rounded-xl text-xs flex items-center gap-3 max-w-md shadow-sm">
              <Lock className="h-4 w-4 text-brand-gold shrink-0" />
              <div>
                <span className="font-bold text-brand-charcoal block uppercase font-mono text-[9px] tracking-wider">Browsing Mode (Guest)</span>
                <p className="text-stone-600 text-[11px] mt-0.5">Please activate an estate membership to authorize custom order allocations and packing requests.</p>
              </div>
            </div>
          ) : (
            <div className="bg-brand-deep/5 border border-brand-olive/20 p-4 rounded-xl text-xs flex items-center gap-3 shadow-inner">
              <ShieldCheck className="h-4 w-4 text-brand-olive shrink-0" />
              <div>
                <span className="font-bold text-brand-charcoal block uppercase font-mono text-[9px] tracking-wider">Authorized Covenants</span>
                <p className="text-stone-600 text-[11px] mt-0.5">Your <strong className="text-brand-deep">{userProfile.tier}</strong> license authorizes customized harvesting of selected tiers.</p>
              </div>
            </div>
          )}
        </div>

        {/* Category filters layout */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-brand-brown/10 pb-6">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-widest transition-all duration-300 ${
                selectedCategory === 'all'
                  ? 'bg-brand-deep text-brand-cream font-bold'
                  : 'bg-brand-cream text-brand-charcoal hover:bg-brand-deep/5'
              }`}
              id="category-filter-all"
            >
              All Provisions
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-widest transition-all duration-300 ${
                  selectedCategory === cat.id
                    ? 'bg-brand-deep text-brand-cream font-bold'
                    : 'bg-brand-cream text-brand-charcoal hover:bg-brand-deep/5'
                }`}
                id={`category-filter-${cat.id}`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Toggle Member Exclusives */}
          {userProfile.tier && (
            <button
              onClick={() => setFilterEligible(!filterEligible)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-mono uppercase tracking-wider transition-all border ${
                filterEligible
                  ? 'bg-brand-olive text-brand-cream border-brand-olive font-semibold'
                  : 'bg-white border-brand-brown/20 text-brand-charcoal hover:bg-brand-cream'
              }`}
              id="filter-eligibility-toggle"
            >
              <Filter className="h-3.5 w-3.5" />
              <span>{filterEligible ? 'Showing Eligible Only' : 'Show All Tiers'}</span>
            </button>
          )}
        </div>

        {/* Responsive Product grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" id="product-grid-display">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((prod) => {
              // Check user tier matching for privilege flags
              const userTier = userProfile.tier;
              const isEligible = userTier ? prod.eligibleTiers.includes(userTier) : false;
              const hasAccessToBuy = userTier && isEligible;

              return (
                <motion.div
                  key={prod.id}
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="bg-brand-white rounded-xl border border-brand-brown/10 overflow-hidden flex flex-col justify-between group hover:shadow-xl transition-all duration-300"
                  id={`product-card-${prod.id}`}
                >
                  
                  {/* Product Image and tags */}
                  <div className="relative aspect-square overflow-hidden bg-brand-cream shrink-0">
                    <img 
                      src={prod.imageUrl} 
                      alt={prod.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />

                    {/* Gradient shading */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>

                    {/* Exclusivity Badge */}
                    <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
                      {prod.eligibleTiers.length < 3 ? (
                        <span className="bg-brand-charcoal/90 backdrop-blur-md text-brand-gold font-mono text-[9px] tracking-wider uppercase px-2.5 py-1 rounded border border-brand-gold/10">
                          👑 Pro / Max Elite Reserve
                        </span>
                      ) : (
                        <span className="bg-brand-cream/90 backdrop-blur-md text-brand-olive font-mono text-[9px] tracking-wider uppercase px-2.5 py-1 rounded border border-brand-olive/10">
                          ✦ Open All Tiers
                        </span>
                      )}
                      
                      {/* Availability Tag */}
                      <span className={`text-[8.5px] font-mono tracking-widest uppercase px-2 py-0.5 rounded ${
                        prod.availability === 'Available'
                          ? 'bg-brand-deep text-brand-cream'
                          : prod.availability === 'Reserved'
                          ? 'bg-brand-gold text-brand-charcoal'
                          : 'bg-stone-300 text-stone-600'
                      }`}>
                        {prod.availability}
                      </span>
                    </div>

                  </div>

                  {/* Info block */}
                  <div className="p-5 flex flex-col justify-between flex-grow">
                    <div>
                      {/* Quantity specs */}
                      <span className="text-[10px] uppercase font-mono tracking-widest text-stone-500 block mb-1">
                        {prod.unit}
                      </span>

                      {/* Product Name */}
                      <h4 className="font-serif text-sm font-semibold text-brand-charcoal tracking-wide mb-2 line-clamp-1 group-hover:text-brand-deep transition-colors">
                        {prod.name}
                      </h4>

                      {/* Decription */}
                      <p className="text-[11px] leading-relaxed text-stone-600 font-sans line-clamp-2 h-8">
                        {prod.description}
                      </p>
                    </div>

                    {/* Price and Cart checkout trigger */}
                    <div className="mt-4 pt-3 border-t border-brand-brown/5 flex items-center justify-between">
                      <div className="flex flex-col">
                        <span className="text-[8px] font-mono text-stone-400 uppercase tracking-widest leading-none block mb-1">Crate Provision Value</span>
                        <span className="text-sm font-semibold font-mono text-brand-charcoal">
                          ₹{prod.price.toLocaleString('en-IN')}
                        </span>
                      </div>

                      {/* Cart CTA depends on privilege validation */}
                      {!userTier ? (
                        /* Locked Guest state */
                        <button
                          onClick={onExplorePlans}
                          className="px-3 py-2 bg-brand-brown/10 hover:bg-brand-gold text-brand-charcoal rounded-lg text-[9px] font-mono tracking-wider font-bold uppercase transition-all duration-300 flex items-center gap-1 cursor-pointer"
                        >
                          <Lock className="h-3 w-3" />
                          <span>Unlock License</span>
                        </button>
                      ) : !isEligible ? (
                        /* Subscribed but lower tier than eligible */
                        <button
                          onClick={onExplorePlans}
                          className="px-3 py-2 bg-red-50 text-red-700 hover:bg-red-100 rounded-lg text-[9px] font-mono tracking-wider font-bold uppercase transition-all duration-300 flex items-center gap-1 cursor-pointer"
                          title="Your membership is insufficient for this tier reserve. Click to upgrade license."
                        >
                          <Lock className="h-3 w-3" />
                          <span>Upgrade</span>
                        </button>
                      ) : (
                        /* Eligible subscriber - Add to Cart */
                        <button
                          onClick={() => onAddToCart(prod)}
                          className="px-3 py-2 bg-brand-deep hover:bg-brand-charcoal text-brand-cream rounded-lg text-[10px] font-mono tracking-widest font-bold uppercase transition-all duration-300 flex items-center gap-1 cursor-pointer"
                          id={`add-to-cart-btn-${prod.id}`}
                        >
                          <ShoppingBag className="h-3.5 w-3.5" />
                          <span>Book</span>
                        </button>
                      )}
                    </div>

                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Dynamic empty fallback warnings */}
        {filteredProducts.length === 0 && (
          <div className="py-20 text-center bg-brand-cream/50 rounded-2xl border border-dashed border-brand-brown/15" id="product-empty-state">
            <span className="text-3xl">🧺</span>
            <p className="font-serif italic text-sm text-stone-500 mt-2">No boutique harvests qualify for this filters.</p>
            <button 
              onClick={() => { setSelectedCategory('all'); setFilterEligible(false); }}
              className="mt-4 px-4 py-2 bg-brand-deep text-brand-cream text-xs font-mono uppercase tracking-widest rounded-lg"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
