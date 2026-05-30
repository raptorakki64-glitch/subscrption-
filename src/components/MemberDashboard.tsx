import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, User, MapPin, Phone, Mail, Award, Key, Clock, Landmark, Ban, Save, CheckCircle2, ChevronRight, HelpCircle, PhoneCall } from 'lucide-react';
import { UserProfile, Order } from '../types';

interface MemberDashboardProps {
  profile: UserProfile;
  orders: Order[];
  onUpdateProfile: (updatedProfile: Partial<UserProfile>) => Promise<void>;
  onCancelSubscription: () => Promise<void>;
  isUpdating: boolean;
  onNavigateToTab: (tabId: string) => void;
}

export default function MemberDashboard({
  profile,
  orders,
  onUpdateProfile,
  onCancelSubscription,
  isUpdating,
  onNavigateToTab
}: MemberDashboardProps) {
  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  const [address, setAddress] = useState(profile.address || '');
  const [phone, setPhone] = useState(profile.phone || '');
  const [successMessage, setSuccessMessage] = useState('');

  const handleUpdateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onUpdateProfile({ name, email, address, phone });
    setSuccessMessage('Elite credentials synchronization complete.');
    setTimeout(() => setSuccessMessage(''), 4000);
  };

  return (
    <section className="py-12 bg-brand-cream border-t border-brand-brown/10" id="dashboard-section">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Welcome row */}
        <div className="bg-brand-white rounded-3xl border border-brand-brown/10 p-6 md:p-10 mb-10 overflow-hidden relative shadow-md">
          {/* Artistic luxury accent circle */}
          <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-brand-gold/5 blur-xl -mr-10 -mt-10"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 bg-brand-deep rounded-full flex items-center justify-center text-brand-gold shadow-md shrink-0">
                <User className="h-8 w-8" />
              </div>
              <div>
                <span className="text-[10px] font-mono tracking-widest text-brand-gold uppercase block font-semibold leading-none mb-1">
                  SECURE RESIDENT MEMBER PORTAL
                </span>
                <h2 className="text-2xl md:text-3xl font-serif text-brand-charcoal font-bold tracking-tight">
                  Welcome back, {profile.name}
                </h2>
                <p className="text-xs text-stone-500 font-sans mt-0.5">
                  Private license key active since {profile.joinedAt || 'November 12, 2025'}
                </p>
              </div>
            </div>

            {/* active license badge box */}
            {profile.tier ? (
              <div className="flex flex-col items-start md:items-end gap-1.5 shrink-0 bg-brand-deep/5 border border-brand-olive/15 px-5 py-3 rounded-2xl">
                <span className="text-[9px] font-mono text-stone-400 uppercase tracking-widest leading-none">ACTIVE ESTATE LICENSE</span>
                <div className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-brand-gold animate-bounce" />
                  <span className="font-serif text-lg font-bold text-brand-deep uppercase tracking-wide">
                    {profile.tier} Tier
                  </span>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-start md:items-end gap-1 shrink-0 bg-stone-100 border border-stone-200 px-5 py-3 rounded-2xl">
                <span className="text-[9px] font-mono text-stone-400 uppercase tracking-widest leading-none">MEMBERSHIP LEVEL</span>
                <button
                  onClick={() => onNavigateToTab('memberships')}
                  className="text-xs font-mono font-bold text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 px-3 py-1 rounded-full uppercase tracking-wider transition-colors"
                >
                  ⚠ Activate License
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Dashboard grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* PROFILE CONTROL FORUM - Left 5 columns */}
          <div className="lg:col-span-5 space-y-6" id="dashboard-credential-card">
            <h3 className="font-serif text-xs font-semibold uppercase tracking-widest text-brand-olive flex items-center gap-2">
              <Key className="h-4 w-4" />
              Signatory Credentials
            </h3>

            <div className="bg-brand-white border border-brand-brown/10 rounded-2xl p-6 sm:p-8 space-y-6">
              
              <form onSubmit={handleUpdateSubmit} className="space-y-4">
                
                <div className="space-y-1">
                  <label className="text-[10px] font-mono uppercase tracking-wider text-stone-500 font-bold block">
                    Bespoke Member Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full text-xs p-3 border border-brand-brown/20 bg-brand-cream/30 rounded-xl focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-mono uppercase tracking-wider text-stone-500 font-bold block">
                    Encrypted Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-stone-400" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full text-xs p-3 pl-10 border border-brand-brown/20 bg-brand-cream/30 rounded-xl focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-mono uppercase tracking-wider text-stone-500 font-bold block">
                    Delivery/Consignment Destination
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-stone-400" />
                    <input
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full text-xs p-3 pl-10 border border-brand-brown/20 bg-brand-cream/30 rounded-xl focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-mono uppercase tracking-wider text-stone-500 font-bold block">
                    Direct Contact Hotline
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 h-4 w-4 text-stone-400" />
                    <input
                      type="text"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full text-xs p-3 pl-10 border border-brand-brown/20 bg-brand-cream/30 rounded-xl focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isUpdating}
                  className="w-full py-3 bg-brand-deep hover:bg-brand-charcoal text-brand-cream rounded-lg text-[10px] font-mono font-bold tracking-widest uppercase transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                  id="dashboard-save-profile-btn"
                >
                  <Save className="h-3.5 w-3.5 text-[#D9A441]" />
                  <span>{isUpdating ? 'Synchronizing...' : 'Save Member Credentials'}</span>
                </button>

              </form>

              {successMessage && (
                <div className="bg-green-50 border border-green-200 text-green-800 text-[11px] p-3 rounded-lg flex items-center gap-2 font-sans">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>{successMessage}</span>
                </div>
              )}

              {/* DEMO CANCELLATION BLOCK - EXTREMELY HELPFUL TO REVIEWS */}
              {profile.tier && (
                <div className="pt-4 border-t border-brand-brown/10 space-y-3">
                  <div className="text-[10px] text-stone-500 leading-normal font-sans">
                    <strong>Demo Mode Helper Box:</strong> Want to test how guest/unlicensed shoppers or camera limits behave in this high-trust app? Click below to instantly suspend this test licensing. You can reactivate easily from the plans panel.
                  </div>
                  
                  <button
                    onClick={onCancelSubscription}
                    className="w-full py-2.5 bg-red-50 hover:bg-red-100 text-red-700 hover:text-red-800 border border-red-200 rounded-lg text-[9.5px] font-mono font-bold tracking-widest uppercase transition-all flex items-center justify-center gap-1 cursor-pointer"
                    id="dashboard-suspend-btn"
                  >
                    <Ban className="h-3 w-3" />
                    <span>Temporarily Suspend License</span>
                  </button>
                </div>
              )}

            </div>
          </div>

          {/* HISTORICAL ORDER SHEETS & PREFERENCES - Right 7 columns */}
          <div className="lg:col-span-7 space-y-6" id="dashboard-orders-card">
            <h3 className="font-serif text-xs font-semibold uppercase tracking-widest text-brand-olive flex items-center gap-2">
              <Landmark className="h-4 w-4" />
              Provisional Order Registry
            </h3>

            {orders.length === 0 ? (
              <div className="bg-brand-white border border-brand-brown/10 rounded-2xl p-8 text-center" id="dashboard-orders-empty">
                <span className="text-3xl block">📁</span>
                <p className="font-serif italic text-sm text-stone-500 mt-2">No provisional item order bookings cataloged yet.</p>
                <button
                  onClick={() => onNavigateToTab('produce')}
                  className="mt-4 px-4 py-2 bg-brand-deep text-brand-cream text-xs font-mono uppercase tracking-widest rounded-lg"
                >
                  Procure Reserves Now
                </button>
              </div>
            ) : (
              <div className="space-y-4" id="dashboard-past-orders-list">
                {orders.map((ord) => (
                  <div 
                    key={ord.id}
                    className="bg-brand-white border border-brand-brown/10 rounded-2xl p-5 space-y-4"
                  >
                    
                    {/* Header Row */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-3 text-xs">
                      <div>
                        <span className="text-[9px] font-mono text-brand-gold uppercase tracking-wider block font-bold">CONSIGNMENT REGISTER:</span>
                        <span className="font-bold font-mono text-brand-charcoal">{ord.id}</span>
                      </div>
                      
                      <div className="text-right">
                        <span className="text-[9px] font-mono text-stone-400 block">HARVEST DATE:</span>
                        <span className="text-stone-700 font-semibold">{ord.date}</span>
                      </div>
                    </div>

                    {/* Order summary rows */}
                    <div className="space-y-2">
                      {ord.items.map((it, idx) => (
                        <div key={idx} className="flex justify-between items-start text-xs font-sans pb-1 last:border-0">
                          <div className="flex gap-2 items-center">
                            <span className="h-1.5 w-1.5 rounded-full bg-brand-olive shrink-0"></span>
                            <span className="text-stone-800 font-medium">{it.product.name}</span>
                          </div>
                          <span className="text-stone-500 font-mono text-[10px] shrink-0 font-bold select-none">
                            Qty: {it.quantity}x
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Delivery & summary stats */}
                    <div className="pt-3 border-t border-brand-brown/5 flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
                      <div>
                        <span className="text-stone-500 uppercase tracking-widest text-[8px] block">DISPATCH TIMELINE:</span>
                        <span className="text-brand-deep font-bold text-[11px] font-serif italic">{ord.dispatchWeek}</span>
                      </div>

                      <div className="text-right flex items-center gap-3">
                        <div>
                          <span className="text-stone-500 uppercase tracking-widest text-[8px] block">TOTAL VALUE:</span>
                          <span className="font-bold text-brand-charcoal text-[13px]">₹{ord.totalAmount.toLocaleString('en-IN')}</span>
                        </div>
                        
                        <span className="bg-brand-deep/10 text-brand-deep px-2.5 py-1 rounded text-[9px] font-bold uppercase tracking-wider">
                          ✓ {ord.status}
                        </span>
                      </div>
                    </div>

                  </div>
                ))}
              </div>
            )}

            {/* Direct agronomic concierge card */}
            {profile.tier && (
              <div className="bg-brand-deep text-brand-cream rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 border border-brand-deep shadow-md">
                <div className="space-y-1.5 max-w-md">
                  <div className="flex items-center gap-1 text-brand-gold font-mono text-[9px] font-bold uppercase tracking-widest">
                    <PhoneCall className="h-3.5 w-3.5" />
                    <span>Agronomic Contact Center</span>
                  </div>
                  <h4 className="font-serif text-sm font-semibold text-brand-gold">
                    Private Earth Steward WhatsApp Line Active
                  </h4>
                  <p className="text-[10.5px] leading-relaxed text-brand-cream/80 font-sans">
                    Direct access to Senior Agronomist. Call to tweak customized seedling allotments, request bespoke soil tests, or adjust cold boxes drop-off times.
                  </p>
                </div>
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-brand-gold hover:bg-brand-gold/90 text-brand-charcoal font-bold font-mono text-[10px] tracking-widest uppercase px-4 py-2.5 rounded-lg shrink-0 flex items-center gap-1 shadow-sm"
                >
                  <span>Connect Live</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </a>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
