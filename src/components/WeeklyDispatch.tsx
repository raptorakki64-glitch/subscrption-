import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Truck, Calendar, ShieldCheck, Thermometer, UserCheck, Sparkles, Send, MapPin, ClipboardList, CheckCircle2 } from 'lucide-react';
import { DispatchItem, UserProfile } from '../types';

interface WeeklyDispatchProps {
  dispatches: DispatchItem[];
  userProfile: UserProfile;
  onUpdatePreference: (pref: string) => Promise<void>;
  isUpdatingPref: boolean;
}

export default function WeeklyDispatch({ dispatches, userProfile, onUpdatePreference, isUpdatingPref }: WeeklyDispatchProps) {
  const [instruction, setInstruction] = useState<string>(userProfile.dispatchPreference || '');
  const [successMsg, setSuccessMsg] = useState<string>('');

  const handlePrefSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!instruction.trim()) return;
    
    await onUpdatePreference(instruction);
    setSuccessMsg('Private courier instructions logged securely.');
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  const getStatusColor = (status: DispatchItem['status']) => {
    switch (status) {
      case 'Delivered':
        return 'bg-brand-deep/10 text-brand-deep border-brand-deep/20';
      case 'In Transit':
        return 'bg-brand-gold/15 text-brand-brown border-brand-gold/25';
      case 'Dispatched':
        return 'bg-brand-olive/10 text-brand-olive border-brand-olive/20';
      case 'Quality Check':
        return 'bg-[#7A5C3E]/10 text-brand-brown border-brand-brown/20';
      case 'Preparing':
        return 'bg-neutral-100 text-neutral-600 border-neutral-200';
      default:
        return 'bg-stone-100 text-stone-600';
    }
  };

  return (
    <section className="py-16 bg-brand-cream border-t border-brand-brown/10" id="dispatches-section">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Editorial Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[10px] font-mono tracking-widest text-brand-gold uppercase block mb-3 font-semibold">
            SEC COLD-CHAIN LOGISTICS TRACKER
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-brand-charcoal mb-4 tracking-tight">
            Weekly Estate Dispatches
          </h2>
          <div className="w-16 h-1 bg-brand-gold mx-auto mb-6"></div>
          <p className="text-stone-600 text-sm leading-relaxed">
            Harvesting is performed on precision cycles to guarantee items transition into an active natural biological hibernation during transit. Monitor your dispatch status below.
          </p>
        </div>

        {/* Workspace Timeline Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* TRACKING TIMELINE CONTAINER - 8 Columns */}
          <div className="lg:col-span-8 space-y-6" id="dispatch-timeline-track">
            <h3 className="font-serif text-xs font-semibold uppercase tracking-widest text-brand-olive flex items-center gap-2">
              <Truck className="h-4 w-4" />
              Active Dispatch Register
            </h3>

            {dispatches.map((disp, index) => (
              <motion.div
                key={disp.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-brand-white border border-brand-brown/10 rounded-2xl p-6 sm:p-8 hover:shadow-lg transition-transform duration-300"
                id={`dispatch-card-${disp.id}`}
              >
                {/* Header row */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-brand-brown/5 pb-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-brand-cream flex items-center justify-center text-brand-deep shrink-0">
                      <Calendar className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="text-[9px] font-mono tracking-widest uppercase text-brand-gold block font-semibold">
                        REGISTERED CRATE ID: {disp.id}
                      </span>
                      <h4 className="font-serif text-base font-semibold text-brand-charcoal">
                        {disp.weekName}
                      </h4>
                    </div>
                  </div>

                  {/* Status chip */}
                  <div className={`px-3 py-1 font-mono text-[10px] uppercase font-bold tracking-widest rounded-full border ${getStatusColor(disp.status)}`}>
                    ● {disp.status}
                  </div>
                </div>

                {/* Grid details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Left Column: List of items */}
                  <div>
                    <span className="text-[9px] font-mono tracking-widest uppercase text-stone-500 font-bold block mb-3">
                      Crate Inventory Specifications
                    </span>

                    <ul className="space-y-2">
                      {disp.items.map((item, iIdx) => (
                        <li key={iIdx} className="flex justify-between items-start text-xs border-b border-stone-100 pb-1.5 font-sans">
                          <span className="text-stone-800 font-medium">{item.name}</span>
                          <span className="font-mono text-stone-500 bg-brand-cream px-1.5 py-0.5 rounded text-[10px] shrink-0 ml-2">
                            {item.qty}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Right Column: Temperature and Farm notes */}
                  <div className="flex flex-col justify-between bg-brand-cream/50 p-4 rounded-xl border border-brand-brown/5 h-full">
                    <div>
                      <span className="text-[9px] font-mono tracking-widest uppercase text-brand-olive font-bold block mb-2">
                        Steward Farm Log Note
                      </span>
                      <p className="text-[11px] leading-relaxed text-stone-600 font-sans italic">
                        "{disp.farmNote}"
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-brand-brown/5 flex items-center justify-between text-[11px] font-mono text-brand-brown">
                      <div className="flex items-center gap-1.5">
                        <Thermometer className="h-4 w-4 text-brand-gold" />
                        <span className="text-stone-500 uppercase tracking-wider text-[9px]">Cold Log:</span>
                      </div>
                      <span className="font-bold">{disp.temperatureLog}</span>
                    </div>

                  </div>

                </div>

                {/* Progress bar simulation inside active / in-transit dispatches */}
                {disp.status === 'In Transit' && (
                  <div className="mt-6 pt-4 border-t border-stone-100">
                    <div className="flex justify-between items-center text-[10px] font-mono text-stone-500 mb-1.5">
                      <span>HARVEST SORTED</span>
                      <span>IN TRANSIT</span>
                      <span className="text-brand-deep font-bold">DESIRED COURIER HANDOFF</span>
                    </div>
                    <div className="w-full h-1.5 bg-stone-100 rounded-full overflow-hidden">
                      <div className="h-full bg-brand-deep w-2/3 rounded-full animate-pulse"></div>
                    </div>
                  </div>
                )}

              </motion.div>
            ))}

          </div>

          {/* DISPATCH PREFERENCES & ADDRESS - 4 Columns */}
          <div className="lg:col-span-4 space-y-6" id="dispatch-preferences-panel">
            <h3 className="font-serif text-xs font-semibold uppercase tracking-widest text-brand-olive">
              Handoff Directives
            </h3>

            {/* Courier instructions modifier */}
            <div className="bg-brand-white border border-brand-brown/10 rounded-2xl p-6 sm:p-8 space-y-5">
              <div className="h-10 w-10 bg-brand-gold/15 rounded-full flex items-center justify-center text-brand-brown">
                <UserCheck className="h-5 w-5" />
              </div>
              
              <div>
                <h4 className="font-serif text-sm font-semibold text-brand-charcoal">
                  Bespoke Delivery Preference
                </h4>
                <p className="text-xs text-stone-500 leading-normal mt-1">
                  Instruct our physical couriers regarding gate security permissions, access keypads, ring codes, or signature placement.
                </p>
              </div>

              <form onSubmit={handlePrefSubmit} className="space-y-4">
                <div>
                  <textarea
                    rows={4}
                    value={instruction}
                    onChange={(e) => setInstruction(e.target.value)}
                    placeholder="Enter gate ring, secure entry instructions, or handoff directions..."
                    className="w-full text-xs p-3.5 border border-brand-brown/20 bg-brand-cream/30 rounded-xl focus:border-brand-deep focus:ring-1 focus:ring-brand-deep focus:outline-none transition-colors"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isUpdatingPref || !userProfile.tier}
                  className="w-full py-3 bg-brand-deep hover:bg-brand-charcoal text-brand-cream rounded-lg text-[10px] font-mono font-bold tracking-widest uppercase transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>{isUpdatingPref ? 'Transmitting...' : 'Commit Preference'}</span>
                </button>
              </form>

              {/* Status responses */}
              {successMsg && (
                <div className="bg-green-50 border border-green-200 text-green-800 text-[11px] p-3 rounded-lg flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>{successMsg}</span>
                </div>
              )}

              {!userProfile.tier && (
                <p className="text-[10px] text-red-600 font-serif italic text-center">
                  ⚿ Private delivery is limited to subscribed licensees only.
                </p>
              )}
            </div>

            {/* Security Guarantee Box */}
            <div className="bg-brand-deep text-brand-cream rounded-2xl p-6 space-y-4 border border-brand-deep">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4.5 w-4.5 text-brand-gold shrink-0" />
                <span className="font-serif text-xs font-semibold uppercase tracking-wider text-brand-gold">
                  Vault cold Chain Security
                </span>
              </div>
              <p className="text-[10.5px] leading-relaxed text-brand-cream/80">
                Each delivery is dispatched inside locked custom polycarbonate cases. Our couriers are vetted security personnel, guaranteeing zero tampering from farm departure to arrival.
              </p>
              <div className="flex gap-2 items-center text-[10px] font-mono text-brand-gold">
                <MapPin className="h-3 w-3" />
                <span>Delhi NCR Secure Delivery Zone Enabled</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
