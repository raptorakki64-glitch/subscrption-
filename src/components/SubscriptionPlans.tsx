import React from 'react';
import { motion } from 'motion/react';
import { Check, ShieldCheck, Crown, HeartHandshake, Zap, HelpCircle } from 'lucide-react';
import { SubscriptionTier, UserProfile } from '../types';

interface SubscriptionPlansProps {
  tiers: SubscriptionTier[];
  currentProfile: UserProfile;
  onSubscribe: (tierId: string) => void;
  isLoading: boolean;
}

export default function SubscriptionPlans({ tiers, currentProfile, onSubscribe, isLoading }: SubscriptionPlansProps) {
  return (
    <section className="py-16 bg-brand-white border-t border-brand-brown/10" id="memberships-section">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Editorial Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[10px] font-mono tracking-widest text-brand-gold uppercase block mb-3 font-semibold">
            ESTATE COVENANTS & RESERVES
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-brand-charcoal mb-4 tracking-tight">
            Exclusive Farm Memberships
          </h2>
          <div className="w-16 h-1 bg-brand-gold mx-auto mb-6"></div>
          <p className="text-stone-600 text-sm md:text-base leading-relaxed">
            Annual agricultural licenses designed for private households seeking flawless quality, absolute chemical security, and direct physical verification. Limited availability.
          </p>
        </div>

        {/* Pricing Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-12">
          {tiers.map((tier) => {
            const isCurrent = currentProfile.tier === tier.id;
            
            // Tier-specific styles
            let tierBorderClass = "border-neutral-200/80";
            let tierBgClass = "bg-[#FFFDF8]";
            let headerBtnClass = "bg-[#1F4D3A] text-brand-cream hover:bg-[#6D8B5A]";
            let glowClass = "hover:shadow-lg";

            if (tier.id === 'Plus') {
              glowClass = "premium-glow-plus hover:shadow-xl";
              tierBorderClass = "border-brand-olive/30";
            } else if (tier.id === 'Pro') {
              glowClass = "premium-glow-pro hover:shadow-2xl translate-y-0";
              tierBorderClass = "border-brand-gold/60 border-2";
              tierBgClass = "bg-white relative";
            } else if (tier.id === 'Max') {
              glowClass = "premium-glow-max hover:shadow-2xl border-brand-deep/70";
              tierBorderClass = "border-brand-deep/80 border-2 relative";
              tierBgClass = "bg-brand-deep text-brand-cream";
              headerBtnClass = "bg-brand-gold text-brand-charcoal hover:bg-brand-gold/90";
            }

            return (
              <motion.div
                key={tier.id}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className={`flex flex-col justify-between rounded-2xl p-8 border ${tierBorderClass} ${tierBgClass} transition-shadow duration-300 ${glowClass}`}
                id={`tier-card-${tier.id}`}
              >
                {/* Pro popular banner / Max elite indicator */}
                {tier.id === 'Pro' && (
                  <div className="absolute -top-3.5 right-6 bg-brand-gold text-brand-charcoal text-[9px] font-mono tracking-widest uppercase font-bold py-1 px-3 rounded-full border border-brand-cream shadow-md">
                    RESERVE PREFERRED
                  </div>
                )}
                {tier.id === 'Max' && (
                  <div className="absolute -top-3.5 right-6 bg-brand-cream text-brand-deep text-[9px] font-mono tracking-widest uppercase font-bold py-1 px-3 rounded-full border border-brand-gold/55 shadow-md">
                    APEX LUXURY
                  </div>
                )}

                <div>
                  {/* Category Level & Icon */}
                  <div className="flex items-center justify-between mb-4">
                    <span className={`text-[10px] font-mono tracking-widest uppercase font-semibold ${tier.id === 'Max' ? 'text-brand-gold' : 'text-brand-olive'}`}>
                      {tier.tagline}
                    </span>
                    {tier.id === 'Max' ? (
                      <Crown className="h-5 w-5 text-brand-gold" />
                    ) : (
                      <ShieldCheck className="h-5 w-5 text-brand-olive" />
                    )}
                  </div>

                  {/* Plan Name */}
                  <h3 className="text-2xl font-serif tracking-tight font-semibold mb-2">
                    {tier.name}
                  </h3>

                  {/* Pricing */}
                  <div className="my-5 flex items-baseline gap-1">
                    <span className="text-3xl sm:text-4xl font-serif font-bold text-brand-charcoal tracking-tight">
                      <span className={tier.id === 'Max' ? 'text-brand-cream' : 'text-brand-charcoal'}>{tier.priceFormatted}</span>
                    </span>
                    <span className="text-xs font-mono tracking-wider text-stone-500 uppercase">
                      / year
                    </span>
                  </div>

                  <p className={`text-xs leading-relaxed mb-6 ${tier.id === 'Max' ? 'text-brand-cream/80' : 'text-stone-600'}`}>
                    {tier.description}
                  </p>

                  <hr className={`my-6 ${tier.id === 'Max' ? 'border-brand-cream/10' : 'border-brand-brown/10'}`} />

                  {/* Details block */}
                  <div className="space-y-4 mb-2">
                    <h4 className="font-serif text-xs font-semibold uppercase tracking-wider">
                      Covenant Benefits:
                    </h4>
                    
                    <ul className="space-y-2.5">
                      {tier.keyBenefits.map((benefit, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5 text-xs">
                          <Check className={`h-4 w-4 shrink-0 mt-0.5 ${tier.id === 'Max' ? 'text-brand-gold' : 'text-brand-olive'}`} />
                          <span className={tier.id === 'Max' ? 'text-brand-cream/90' : 'text-stone-700'}>
                            {benefit}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <hr className={`my-6 border-dashed ${tier.id === 'Max' ? 'border-brand-cream/10' : 'border-brand-brown/10'}`} />

                  {/* Highlight specifics */}
                  <div className="space-y-3.5 mb-8 text-[11px] leading-relaxed">
                    <div>
                      <span className="font-semibold uppercase tracking-wider block text-brand-gold">CCTV Verification Level:</span>
                      <span className={tier.id === 'Max' ? 'text-brand-cream/80' : 'text-stone-600'}>{tier.transparencyAccess}</span>
                    </div>
                    <div>
                      <span className="font-semibold uppercase tracking-wider block text-brand-gold">Ordering Limit / Scope:</span>
                      <span className={tier.id === 'Max' ? 'text-brand-cream/80' : 'text-stone-600'}>{tier.orderingPrivileges}</span>
                    </div>
                    <div>
                      <span className="font-semibold uppercase tracking-wider block text-brand-gold">Support:</span>
                      <span className={tier.id === 'Max' ? 'text-brand-cream/80' : 'text-stone-600'}>{tier.supportLevel}</span>
                    </div>
                  </div>
                </div>

                {/* Subscribe Action Button */}
                <div>
                  {isCurrent ? (
                    <div className="w-full text-center py-3.5 bg-brand-gold/20 text-brand-gold border border-brand-gold/40 rounded-lg text-xs font-mono font-bold tracking-widest uppercase">
                      ✓ Active Elite Licence
                    </div>
                  ) : (
                    <button
                      onClick={() => onSubscribe(tier.id)}
                      disabled={isLoading}
                      className={`w-full py-3.5 rounded-lg text-xs font-mono font-bold tracking-widest uppercase transition-all duration-300 transform active:scale-95 cursor-pointer text-center ${
                        tier.id === 'Max'
                          ? 'bg-brand-gold text-brand-charcoal hover:bg-brand-gold/95 shadow-md'
                          : 'bg-brand-deep text-brand-cream hover:bg-brand-charcoal'
                      }`}
                      id={`subscribe-btn-${tier.id}`}
                    >
                      {isLoading ? 'Processing License...' : `Enact ${tier.id} Membership`}
                    </button>
                  )}
                  <p className="text-[9px] text-center text-stone-500 mt-2 font-mono uppercase tracking-wide">
                    Indian Sovereign Residents Only • Safe KYC verification
                  </p>
                </div>

              </motion.div>
            );
          })}
        </div>

        {/* High-trust security footer */}
        <div className="bg-brand-cream border border-brand-brown/10 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-brand-deep/5 flex items-center justify-center text-brand-deep">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h4 className="font-serif text-sm font-semibold text-brand-charcoal">
                Subscribing with Integrity
              </h4>
              <p className="text-xs text-stone-600">
                Plan payments are processed securely. Your membership details are protected via dual signature encryption keys.
              </p>
            </div>
          </div>
          <div className="text-xs text-brand-brown font-mono font-bold border border-brand-brown/20 bg-brand-beige rounded-lg px-4 py-2 uppercase tracking-widest text-center self-stretch flex items-center justify-center md:self-auto shrink-0">
            👑 Fully Bonded agricultural Assurance
          </div>
        </div>

      </div>
    </section>
  );
}
