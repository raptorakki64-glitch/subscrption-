import React from 'react';
import { Leaf, Shield } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-charcoal py-12 border-t border-brand-brown/20 text-white" id="app-footer">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        <div className="flex flex-col md:flex-row items-start justify-between gap-8 pb-8 border-b border-white/10">
          
          {/* Logo brand and subtitle */}
          <div className="space-y-3 max-w-sm">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-brand-gold rounded-full flex items-center justify-center">
                <div className="w-2.5 h-2.5 bg-brand-charcoal rotate-45"></div>
              </div>
              <span className="text-base tracking-wider font-bold text-brand-cream">
                AK FARMING <span className="font-light text-brand-gold">PREMIUM</span>
              </span>
            </div>
            
            <p className="text-xs text-stone-400 leading-relaxed font-sans">
              A sovereign private agricultural cooperative. Dedicated to chemical-free food stewardship, active cold-chain logistics, and absolute structural transparency for elite households.
            </p>
          </div>

          {/* Location and address block */}
          <div className="text-xs space-y-2 text-stone-400 font-sans">
            <span className="font-semibold uppercase tracking-wider block text-brand-gold text-[10px] font-mono">
              ESTATE PHYSICAL RESERVE
            </span>
            <p className="leading-relaxed">
              AK private Agricultural Reserves <br />
              Sohna Foothills, Gurugram Outskirts, <br />
              Haryana, 122103, India
            </p>
          </div>

          {/* Links details */}
          <div className="text-xs space-y-2 text-stone-400 font-sans font-medium">
            <span className="font-semibold uppercase tracking-wider block text-brand-gold text-[10px] font-mono">
              Covenants & Directives
            </span>
            <div className="flex flex-col gap-1.5">
              <span className="cursor-pointer hover:text-brand-gold transition-colors">Sovereign Soil Assay Lab Reports (2026)</span>
              <span className="cursor-pointer hover:text-brand-gold transition-colors">Encrypted Livestream Privacy Protocols</span>
              <span className="cursor-pointer hover:text-brand-gold transition-colors">Licensing Transfer Covenant Provisions</span>
            </div>
          </div>

        </div>

        {/* Lower row details */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-stone-500 font-mono">
          <p>© 2026 AK Farming Private Estate. All Sovereign Rights Reserved.</p>
          <div className="flex gap-2 items-center text-brand-gold">
            <Shield className="h-3.5 w-3.5" />
            <span className="uppercase tracking-wider">Certified Bio-Pure Soil Security</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
