import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, ShieldCheck, Video, RefreshCw, Calendar, Eye, HeartHandshake, Leaf, Gift } from 'lucide-react';

// Subcomponents
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SubscriptionPlans from './components/SubscriptionPlans';
import CCTVAccess from './components/CCTVAccess';
import ProductListing from './components/ProductListing';
import WeeklyDispatch from './components/WeeklyDispatch';
import MemberDashboard from './components/MemberDashboard';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';

// Types
import { UserProfile, SubscriptionTier, Category, Product, DispatchItem, CCTVCamera, CartItem, Order } from './types';

export default function App() {
  // Navigation active tab: 'home' | 'memberships' | 'produce' | 'cctv' | 'dispatches' | 'dashboard'
  const [activeTab, setActiveTab] = useState<string>('home');
  
  // Data State synced from the Express fullstack API
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [plans, setPlans] = useState<SubscriptionTier[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [cameras, setCameras] = useState<CCTVCamera[]>([]);
  const [dispatches, setDispatches] = useState<DispatchItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  // Cart State (stored locally in React)
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState<boolean>(false);

  // Loaders
  const [isDataLoading, setIsDataLoading] = useState<boolean>(true);
  const [actionLoading, setActionLoading] = useState<boolean>(false);
  const [checkingOut, setCheckingOut] = useState<boolean>(false);
  const [updatingProfile, setUpdatingProfile] = useState<boolean>(false);

  // Parallel initial data gathering from fullstack APIs
  const fetchAllData = async () => {
    try {
      setIsDataLoading(true);
      const [profileRes, plansRes, catsRes, productsRes, cctvRes, dispatchesRes, ordersRes] = await Promise.all([
        fetch('/api/profile'),
        fetch('/api/plans'),
        fetch('/api/categories'),
        fetch('/api/products'),
        fetch('/api/cctv'),
        fetch('/api/dispatches'),
        fetch('/api/orders')
      ]);

      const [profile, plansData, cats, prods, cams, disp, ords] = await Promise.all([
        profileRes.json(),
        plansRes.json(),
        catsRes.json(),
        productsRes.json(),
        cctvRes.json(),
        dispatchesRes.json(),
        ordersRes.json()
      ]);

      setUserProfile(profile);
      setPlans(plansData);
      setCategories(cats);
      setProducts(prods);
      setCameras(cams);
      setDispatches(disp);
      setOrders(ords);
    } catch (error) {
      console.error('[Elite App] Load failure:', error);
    } finally {
      setIsDataLoading(false);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  // Sync back CCTV dynamic clocks every 30 seconds if desirable
  useEffect(() => {
    if (activeTab === 'cctv') {
      const interval = setInterval(async () => {
        try {
          const res = await fetch('/api/cctv');
          const cams = await res.json();
          setCameras(cams);
        } catch (err) {
          console.error(err);
        }
      }, 15000);
      return () => clearInterval(interval);
    }
  }, [activeTab]);

  // Action helper: Subscribe to an Elite license
  const handleSubscribe = async (tierId: string) => {
    try {
      setActionLoading(true);
      const res = await fetch('/api/profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tier: tierId })
      });
      const data = await res.json();
      if (data.success) {
        setUserProfile(data.profile);
        // Direct navigation to their custom Portal Dashboard
        setActiveTab('dashboard');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setActionLoading(false);
    }
  };

  // Action helper: Cancel / Suspend subscription
  const handleCancelSubscription = async () => {
    try {
      setActionLoading(true);
      const res = await fetch('/api/profile/cancel', {
        method: 'POST'
      });
      const data = await res.json();
      if (data.success) {
        setUserProfile(data.profile);
        setCartItems([]); // Clear any reserved items
        setActiveTab('memberships');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setActionLoading(false);
    }
  };

  // Action helper: Save updated security profile fields
  const handleUpdateProfile = async (updated: Partial<UserProfile>) => {
    try {
      setUpdatingProfile(true);
      const res = await fetch('/api/profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated)
      });
      const data = await res.json();
      if (data.success) {
        setUserProfile(data.profile);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setUpdatingProfile(false);
    }
  };

  // Action helper: Update delivery preference log
  const handleUpdatePreference = async (pref: string) => {
    try {
      setUpdatingProfile(true);
      const res = await fetch('/api/dispatches/preference', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ preference: pref })
      });
      const data = await res.json();
      if (data.success) {
        if (userProfile) {
          setUserProfile({ ...userProfile, dispatchPreference: pref });
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setUpdatingProfile(false);
    }
  };

  // Cart helper actions
  const handleAddToCart = (product: Product) => {
    setCartItems(prev => {
      const matchIdx = prev.findIndex(item => item.product.id === product.id);
      if (matchIdx > -1) {
        const next = [...prev];
        next[matchIdx].quantity += 1;
        return next;
      }
      return [...prev, { product, quantity: 1 }];
    });
    // Open the drawer automatically to show addition
    setCartOpen(true);
  };

  const handleChangeCartQuantity = (productId: string, quantity: number) => {
    setCartItems(prev => prev.map(item => 
      item.product.id === productId ? { ...item, quantity } : item
    ));
  };

  const handleRemoveCartItem = (productId: string) => {
    setCartItems(prev => prev.filter(item => item.product.id !== productId));
  };

  // Action helper: Checkout provisional cart booking
  const handleCheckout = async (address: string, phone: string, dispatchWeek: string) => {
    try {
      setCheckingOut(true);
      
      const subtotal = cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
      const deliveryFee = userProfile?.tier ? 0 : 2500;
      const totalAmount = subtotal + deliveryFee;

      // Make API POST
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: cartItems,
          totalAmount,
          dispatchWeek
        })
      });

      const data = await res.json();
      if (data.success) {
        // Also sync profile updates if address was updated
        if (address !== userProfile?.address || phone !== userProfile?.phone) {
          await handleUpdateProfile({ address, phone });
        }

        // Reset cart local state
        setCartItems([]);

        // Refetch dispatches list and orders list in background to reflect additions
        const [ordersRes, dispRes] = await Promise.all([
          fetch('/api/orders'),
          fetch('/api/dispatches')
        ]);
        const ords = await ordersRes.json();
        const disp = await dispRes.json();
        setOrders(ords);
        setDispatches(disp);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setCheckingOut(false);
    }
  };

  // Total cart counter
  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  if (isDataLoading) {
    return (
      <div className="min-h-screen bg-brand-cream flex flex-col justify-center items-center py-20 select-none">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
          className="h-10 w-10 border-4 border-brand-gold border-t-brand-deep rounded-full mb-4"
        ></motion.div>
        <p className="font-serif italic text-sm text-brand-charcoal uppercase tracking-widest text-[11px]">
          Synchronizing Security Vault...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-cream flex flex-col justify-between font-sans selection:bg-brand-deep selection:text-brand-cream">
      
      {/* Top sticky Navbar */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        profile={userProfile || { name: 'Guest', email: '', tier: null, billingFrequency: 'Annual', dispatchPreference: '' }}
        cartCount={totalCartCount}
        onCartToggle={() => setCartOpen(!cartOpen)}
      />

      {/* Main interactive layouts based on tabs */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div
              key="tab-home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Premium Parallax Hero Head */}
              <Hero 
                onExplorePlans={() => setActiveTab('memberships')}
                onViewDispatches={() => setActiveTab('dispatches')}
                onViewCCTV={() => setActiveTab('cctv')}
              />

              {/* Home Teaser: Categories and brand values */}
              <section className="py-20 bg-brand-white border-t border-brand-brown/10">
                <div className="max-w-7xl mx-auto px-4 md:px-8">
                  
                  {/* Category grids */}
                  <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="text-[10px] font-mono tracking-widest text-brand-gold uppercase block mb-3 font-semibold">
                      THE ESTATE SPECTRUM
                    </span>
                    <h2 className="text-2xl md:text-4xl font-serif text-brand-charcoal mb-4 tracking-tight">
                      Sovereign Varieties In Cultivation
                    </h2>
                    <div className="w-12 h-0.5 bg-brand-gold mx-auto"></div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
                    {categories.map((cat) => (
                      <div 
                        key={cat.id}
                        onClick={() => {
                          // Filter directly inside catalog
                          setActiveTab('produce');
                        }}
                        className="bg-brand-cream rounded-2xl border border-brand-brown/15 overflow-hidden group hover:shadow-lg transition-all duration-300 cursor-pointer text-center flex flex-col justify-between"
                        id={`home-category-${cat.id}`}
                      >
                        <div className="relative aspect-video overflow-hidden">
                          <img 
                            src={cat.imageUrl} 
                            alt={cat.name} 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-brand-deep/10"></div>
                        </div>
                        <div className="p-4 space-y-1 flex-grow flex flex-col justify-between">
                          <h4 className="font-serif text-xs font-semibold text-brand-charcoal tracking-wide uppercase">
                            {cat.name}
                          </h4>
                          <p className="text-[10px] text-stone-500 leading-relaxed max-w-[150px] mx-auto font-sans">
                            {cat.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Teaser Highlight: Direct live streaming call to actions */}
                  <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
                    
                    {/* Live cctv teaser box */}
                    <div className="rounded-3xl border border-brand-brown/10 p-8 sm:p-10 bg-brand-cream flex flex-col justify-between relative overflow-hidden shadow-inner">
                      <div className="absolute -right-10 -bottom-10 h-32 w-32 rounded-full bg-brand-olive/5 filter blur-lg"></div>
                      <div className="space-y-4">
                        <div className="h-9 w-9 rounded-full bg-brand-gold/15 flex items-center justify-center text-brand-brown">
                          <Video className="h-5 w-5" />
                        </div>
                        <h3 className="font-serif text-xl sm:text-2xl font-bold text-brand-charcoal tracking-tight leading-snug">
                          Unrestricted visual verification. <br />
                          <span className="italic font-normal text-brand-olive font-serif">A window into pristine soils.</span>
                        </h3>
                        <p className="text-xs text-stone-600 leading-relaxed font-sans max-w-sm">
                          Gain exclusive live viewing access of our washing bays, compost units, and logistics shipping. Check telemetry indicators in 4K resolution anytime.
                        </p>
                      </div>

                      <div className="pt-8">
                        <button 
                          onClick={() => setActiveTab('cctv')}
                          className="px-6 py-3 bg-brand-deep hover:bg-brand-charcoal text-white rounded-lg text-xs font-mono tracking-widest font-bold uppercase transition-transform cursor-pointer"
                        >
                          Launch Live Feeds
                        </button>
                      </div>
                    </div>

                    {/* Elite memberships invitation banner */}
                    <div className="rounded-3xl border border-brand-gold/40 p-8 sm:p-10 bg-brand-deep text-brand-cream flex flex-col justify-between relative overflow-hidden shadow-xl">
                      <div className="absolute -right-10 -bottom-10 h-32 w-32 rounded-full bg-brand-gold/10 filter blur-lg"></div>
                      <div className="space-y-4">
                        <div className="h-9 w-9 rounded-full bg-brand-gold flex items-center justify-center text-brand-charcoal">
                          <Sparkles className="h-5 w-5" />
                        </div>
                        <h3 className="font-serif text-xl sm:text-2xl font-bold text-brand-gold tracking-tight leading-snug">
                          Limited to 500 private licenses. <br />
                          <span className="italic font-normal text-brand-cream/80 font-serif">Pure, direct, exclusive.</span>
                        </h3>
                        <p className="text-xs text-brand-cream/70 leading-relaxed font-sans max-w-sm">
                          Plus, Pro, and Max levels define customized weekly harvests, automated logistics priority, and private agronomist support WhatsApp channels.
                        </p>
                      </div>

                      <div className="pt-8 flex items-center gap-4">
                        <button 
                          onClick={() => setActiveTab('memberships')}
                          className="px-6 py-3 bg-brand-gold text-brand-charcoal hover:bg-brand-gold/90 rounded-lg text-xs font-mono tracking-widest font-bold uppercase transition-transform cursor-pointer"
                        >
                          Explore Plans
                        </button>
                        <span className="text-[10px] uppercase text-brand-gold font-mono font-bold tracking-widest animate-pulse">
                          Only 42 Spots vacant
                        </span>
                      </div>
                    </div>

                  </div>

                </div>
              </section>
            </motion.div>
          )}

          {activeTab === 'memberships' && (
            <motion.div
              key="tab-memberships"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <SubscriptionPlans 
                tiers={plans} 
                currentProfile={userProfile || { name: '', email: '', tier: null, billingFrequency: 'Annual', dispatchPreference: '' }}
                onSubscribe={handleSubscribe}
                isLoading={actionLoading}
              />
            </motion.div>
          )}

          {activeTab === 'produce' && (
            <motion.div
              key="tab-produce"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <ProductListing 
                products={products}
                categories={categories}
                userProfile={userProfile || { name: '', email: '', tier: null, billingFrequency: 'Annual', dispatchPreference: '' }}
                onAddToCart={handleAddToCart}
                onExplorePlans={() => setActiveTab('memberships')}
              />
            </motion.div>
          )}

          {activeTab === 'cctv' && (
            <motion.div
              key="tab-cctv"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <CCTVAccess 
                cameras={cameras} 
                userProfile={userProfile || { name: '', email: '', tier: null, billingFrequency: 'Annual', dispatchPreference: '' }}
                onExplorePlans={() => setActiveTab('memberships')}
              />
            </motion.div>
          )}

          {activeTab === 'dispatches' && (
            <motion.div
              key="tab-dispatches"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <WeeklyDispatch 
                dispatches={dispatches}
                userProfile={userProfile || { name: '', email: '', tier: null, billingFrequency: 'Annual', dispatchPreference: '' }}
                onUpdatePreference={handleUpdatePreference}
                isUpdatingPref={updatingProfile}
              />
            </motion.div>
          )}

          {activeTab === 'dashboard' && (
            <motion.div
              key="tab-dashboard"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <MemberDashboard 
                profile={userProfile || { name: 'Guest', email: '', tier: null, billingFrequency: 'Annual', dispatchPreference: '' }}
                orders={orders}
                onUpdateProfile={handleUpdateProfile}
                onCancelSubscription={handleCancelSubscription}
                isUpdating={updatingProfile}
                onNavigateToTab={setActiveTab}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Slide-out Checkout Booking drawer */}
      <AnimatePresence>
        {cartOpen && (
          <CartDrawer 
            isOpen={cartOpen}
            onClose={() => setCartOpen(false)}
            cartItems={cartItems}
            userProfile={userProfile || { name: 'Guest User', email: '', tier: null, billingFrequency: 'Annual', dispatchPreference: '' }}
            onChangeQuantity={handleChangeCartQuantity}
            onRemoveItem={handleRemoveCartItem}
            onCheckout={handleCheckout}
            isCheckingOut={checkingOut}
            onExplorePlans={() => { setCartOpen(false); setActiveTab('memberships'); }}
          />
        )}
      </AnimatePresence>

      {/* Global standard Footer */}
      <Footer />

    </div>
  );
}
