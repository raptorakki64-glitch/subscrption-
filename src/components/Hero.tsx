import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Shield, Sparkles, Video, ArrowRight, CheckCircle2 } from 'lucide-react';

interface HeroProps {
  onExplorePlans: () => void;
  onViewDispatches: () => void;
  onViewCCTV: () => void;
}

export default function Hero({ onExplorePlans, onViewDispatches, onViewCCTV }: HeroProps) {
  return (
    <div className="relative overflow-hidden bg-brand-cream py-12 md:py-20 lg:py-28" id="hero-section">
      {/* Visual background details */}
      <div className="absolute inset-0 z-0">
        <motion.div 
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 15, ease: 'easeOut', repeat: Infinity, repeatType: 'reverse' }}
          className="w-full h-full relative"
        >
          {/* Unsplash Luxurious vineyard / orchard sunset */}
          <img 
            src="https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&q=80&w=1600" 
            alt="AK Premium Estate Groves" 
            className="w-full h-full object-cover brightness-[0.38] contrast-[1.05]"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        {/* Soft elegant gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-cream via-brand-deep/30 to-brand-charcoal/80"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-brand-charcoal/40 via-transparent to-brand-charcoal/40"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left h-full flex flex-col justify-center">
        
        {/* Trust Badge Indicator */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="inline-flex items-center gap-2 self-center sm:self-start bg-brand-cream/10 backdrop-blur-md border border-brand-cream/20 px-4 py-1.5 rounded-full text-brand-gold font-mono text-[11px] tracking-widest uppercase mb-6"
          id="hero-trust-badge"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>Sovereign Estate Licensure Active</span>
        </motion.div>

        {/* Master Heading */}
        <div className="max-w-3xl">
          <motion.h1 
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-serif tracking-tight text-white mb-6 leading-[1.1]"
            id="hero-main-title"
          >
            Premium Farm Membership, <br />
            <span className="font-serif italic text-brand-gold font-normal">Rooted in Absolute Trust.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="text-base sm:text-lg text-brand-cream/90 font-sans tracking-wide mb-8 leading-relaxed max-w-2xl"
            id="hero-subtitle"
          >
            Subscribe to curated weekly harvests, secure real-time farm CCTV audit, and customized elite agriculture from a designated, private, chemical-free reserve.
          </motion.p>
        </div>

        {/* CTA Placements */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-4 mb-14"
          id="hero-cta-group"
        >
          <button
            onClick={onExplorePlans}
            className="w-full sm:w-auto px-8 py-4 bg-brand-gold hover:bg-brand-gold/90 text-brand-charcoal text-xs font-semibold uppercase tracking-widest rounded-lg transition-all duration-300 shadow-xl flex items-center justify-center gap-2 cursor-pointer group"
          >
            Explore Memberships
            <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={onViewDispatches}
            className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/15 text-white text-xs font-semibold uppercase tracking-widest rounded-lg transition-all duration-300 border border-white/20 backdrop-blur-md flex items-center justify-center gap-2 cursor-pointer"
          >
            <Calendar className="h-4 w-4" />
            Weekly Dispatches
          </button>
        </motion.div>

        {/* Pillars of Luxury Integrity (Bento Footers) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-brand-cream/95 border border-brand-brown/10 rounded-2xl p-6 sm:p-8 mt-4 shadow-xl">
          
          <div className="flex gap-4" id="pillar-card-organic">
            <div className="h-10 w-10 shrink-0 rounded-full bg-brand-deep/10 text-brand-deep flex items-center justify-center">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-brand-charcoal uppercase tracking-wider mb-1 font-serif">
                100% Certified Soil
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed font-sans">
                Zero synthetic inputs, pesticides or genetic interference. Tested monthly for microbial mineral content.
              </p>
            </div>
          </div>

          <div className="flex gap-4" id="pillar-card-cctv">
            <div className="h-10 w-10 shrink-0 rounded-full bg-brand-olive/10 text-brand-olive flex items-center justify-center">
              <Video className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-brand-charcoal uppercase tracking-wider mb-1 font-serif">
                Real-Time CCTV Auditing
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed font-sans">
                Complete transparency through secure Mitglied stream access. Watch packing and canopy ripening live.
              </p>
            </div>
          </div>

          <div className="flex gap-4" id="pillar-card-logistics">
            <div className="h-10 w-10 shrink-0 rounded-full bg-brand-gold/15 text-brand-brown flex items-center justify-center">
              <Shield className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-brand-charcoal uppercase tracking-wider mb-1 font-serif">
                Cold Chain Sovereignty
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed font-sans">
                Nitrogen-inert custom shipping pods ensuring produce enters suspension. Delivered under absolute freshness.
              </p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
