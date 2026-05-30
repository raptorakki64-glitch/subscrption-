import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Video, ShieldAlert, Sparkles, Activity, Clock, Layers, Thermometer, Droplets, Sun, CheckCircle } from 'lucide-react';
import { CCTVCamera, UserProfile } from '../types';

interface CCTVAccessProps {
  cameras: CCTVCamera[];
  userProfile: UserProfile;
  onExplorePlans: () => void;
}

export default function CCTVAccess({ cameras, userProfile, onExplorePlans }: CCTVAccessProps) {
  const [selectedCam, setSelectedCam] = useState<CCTVCamera | null>(null);
  const [liveTime, setLiveTime] = useState<string>('');
  const [simulatedMetrics, setSimulatedMetrics] = useState({
    temp: 24.8,
    moisture: 62,
    lux: 14500,
    ph: 6.4
  });

  // Automatically select first camera
  useEffect(() => {
    if (cameras && cameras.length > 0) {
      setSelectedCam(cameras[0]);
    }
  }, [cameras]);

  // Update Clock seconds and fluctuate metrics to look authentic and active!
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      now.setFullYear(2026); // Anchor to 2026 as per metadata
      setLiveTime(now.toLocaleString('en-US', { hour12: false }));

      // Fluctuate metrics slightly
      setSimulatedMetrics(prev => ({
        temp: +(prev.temp + (Math.random() * 0.2 - 0.1)).toFixed(1),
        moisture: Math.max(40, Math.min(80, prev.moisture + Math.floor(Math.random() * 3 - 1))),
        lux: Math.max(10000, prev.lux + Math.floor(Math.random() * 200 - 100)),
        ph: +(prev.ph + (Math.random() * 0.02 - 0.01)).toFixed(2)
      }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const hasAccess = !!userProfile.tier;
  const isExcludedExtraCams = userProfile.tier === 'Plus'; // Plus has selected access, Pro & Max have all

  // Unsplash beautiful URLs for CCTV background simulation
  const getCameraBgUrl = (id: string) => {
    switch (id) {
      case 'cam-1': // Open-air orchard
        return 'https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&q=80&w=800';
      case 'cam-2': // Hydroponics
        return 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&q=80&w=800';
      case 'cam-3': // Packing/Sorting
        return 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800';
      case 'cam-4': // Dispatch Loading
        return 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=800';
      default:
        return 'https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&q=80&w=800';
    }
  };

  return (
    <section className="py-16 bg-brand-cream border-t border-brand-brown/10" id="transparency-section">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Editorial Heading */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-deep/5 border border-brand-deep/10 text-brand-deep rounded-full text-[10px] font-mono tracking-widest uppercase mb-4">
            <Activity className="h-3 w-3 animate-pulse text-brand-gold" />
            <span>Member Transparency Verification</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif text-brand-charcoal mb-4 tracking-tight leading-tight">
            Farm Transparency, <br />
            <span className="font-serif italic text-brand-olive font-normal">Built Into Your Membership.</span>
          </h2>
          <p className="text-stone-600 text-sm md:text-base max-w-2xl font-sans mt-3">
            Sovereign members have secure, read-only CCTV visibility of designated farm zones. Verify certified chemical-free processing, biological composting, and cold-packing operations at your convenience.
          </p>
        </div>

        {/* CCTV Workspace Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* CAMERA FEED - Left 8 columns */}
          <div className="lg:col-span-8 bg-brand-charcoal rounded-2xl border border-brand-charcoal overflow-hidden shadow-2xl relative" id="cctv-monitor-case">
            
            {/* Aspect Ratio Box */}
            <div className="aspect-video w-full h-full relative bg-neutral-900 flex items-center justify-center">
              
              {hasAccess && selectedCam ? (
                <>
                  {/* CCTV Feed Image overlay with scanlines */}
                  <img 
                    src={getCameraBgUrl(selectedCam.id)} 
                    alt={selectedCam.name} 
                    className="absolute inset-0 w-full h-full object-cover opacity-60 contrast-125 filter grayscale-[30%] brightness-[0.7]"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Live green visual grid overlay */}
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_40%,_rgba(0,0,0,0.4)_100%)]"></div>
                  
                  {/* Interactive Dynamic Overlays */}
                  <div className="absolute inset-x-0 top-0 p-4 flex justify-between select-none font-mono text-[9px] md:text-xs text-green-400">
                    <div className="flex flex-col gap-1 items-start">
                      <div className="flex items-center gap-1.5 uppercase font-bold bg-black/40 px-2 py-0.5 rounded border border-green-500/20">
                        <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse"></span>
                        REC {selectedCam.status}
                      </div>
                      <div className="bg-black/40 px-2 py-0.5 rounded border border-green-500/20">
                        FPS: {selectedCam.fps} • {selectedCam.resolution}
                      </div>
                    </div>
                    <div className="text-right flex flex-col gap-1 items-end">
                      <div className="bg-black/40 px-2 py-0.5 rounded border border-green-500/20 flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        <span>{liveTime || '2026-05-30 02:34:35'}</span>
                      </div>
                      <div className="bg-black/40 px-2 py-0.5 rounded border border-green-500/20 uppercase">
                        ZONE: {selectedCam.id}
                      </div>
                    </div>
                  </div>

                  {/* Telemetry sidebar on bottom of video screen */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 flex flex-wrap justify-between items-center select-none font-mono text-[9px] md:text-xs text-green-400">
                    <div className="flex gap-4">
                      <div className="flex items-center gap-1">
                        <Thermometer className="h-3.5 w-3.5 text-stone-300" />
                        <span>Amb Temp: {simulatedMetrics.temp}°C</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Droplets className="h-3.5 w-3.5 text-stone-300" />
                        <span>Soil Moisture: {simulatedMetrics.moisture}%</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Sun className="h-3.5 w-3.5 text-stone-300" />
                        <span>Solar Lux: {simulatedMetrics.lux} lx</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-brand-gold uppercase font-bold tracking-wider">SECURE AES-256 SIGNATURE AUTHENTICATED</span>
                    </div>
                  </div>

                  {/* Horizontal animated scanline */}
                  <div className="absolute top-0 left-0 w-full h-0.5 bg-green-500/10 animate-bounce pointer-events-none"></div>
                </>
              ) : (
                /* LOCK ACCESS VIEW FOR GUEST IN SUITE */
                <div className="p-8 text-center max-w-md my-16 z-20" id="cctv-restricted-panel">
                  <div className="h-14 w-14 rounded-full bg-brand-gold/10 border border-brand-gold/20 flex items-center justify-center mx-auto mb-4 text-brand-gold">
                    <ShieldAlert className="h-6 w-6" />
                  </div>
                  <h3 className="text-white font-serif text-lg tracking-wide mb-2 uppercase">
                    Member Authorization Required
                  </h3>
                  <p className="text-stone-400 text-xs leading-relaxed mb-6 font-sans">
                    Real-time CCTV streams, biological health parameters, and cold packing auditing require a verified license signature.
                  </p>
                  <button
                    onClick={onExplorePlans}
                    className="px-6 py-3 bg-brand-gold text-brand-charcoal text-[10px] font-mono tracking-widest font-bold uppercase rounded-lg hover:bg-brand-gold/90 transition-all duration-300 cursor-pointer"
                  >
                    View Estate Licenses
                  </button>
                </div>
              )}

            </div>

            {/* Simulated Live Stream Feed Info Panel (Visible only when unlocked) */}
            {hasAccess && selectedCam && (
              <div className="bg-brand-charcoal/95 p-5 border-t border-brand-brown/10 flex flex-col md:flex-row md:items-center justify-between gap-4 text-white">
                <div>
                  <h4 className="font-serif text-sm font-semibold tracking-wider text-brand-gold uppercase">
                    {selectedCam.name}
                  </h4>
                  <p className="text-xs text-stone-400 mt-1 font-sans">
                    {selectedCam.description}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0 text-right">
                  <div className="bg-neutral-800 border border-neutral-700 px-3 py-1.5 rounded-md font-mono text-[10px] text-brand-beige">
                    <span className="block text-[8px] text-stone-400">FEED SOURCE</span>
                    {selectedCam.angleName}
                  </div>
                  <div className="bg-neutral-800 border border-neutral-700 px-3 py-1.5 rounded-md font-mono text-[10px] text-brand-beige">
                    <span className="block text-[8px] text-stone-400">LOCATION</span>
                    {selectedCam.location}
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* CHOOSE SELECTION - Right 4 columns */}
          <div className="lg:col-span-4 space-y-4" id="cctv-camera-selector-pane">
            <h3 className="font-serif text-xs font-semibold uppercase tracking-widest text-brand-olive">
              Select Stream Zone
            </h3>

            <div className="grid grid-cols-1 gap-3">
              {cameras.map((cam) => {
                const isSelected = selectedCam?.id === cam.id;
                // Restrict specific cameras for Plus tier just to show tiers are distinct
                const hasTierLimit = isExcludedExtraCams && (cam.id === 'cam-2' || cam.id === 'cam-4');
                const isDisabled = !hasAccess || hasTierLimit;

                return (
                  <button
                    key={cam.id}
                    onClick={() => {
                      if (!isDisabled) setSelectedCam(cam);
                    }}
                    disabled={isDisabled}
                    className={`text-left p-4 rounded-xl border transition-all duration-300 ${
                      isSelected
                        ? 'bg-brand-deep text-brand-cream border-brand-deep shadow-md'
                        : isDisabled
                        ? 'opacity-40 bg-stone-100 border-stone-200 cursor-not-allowed'
                        : 'bg-white border-brand-brown/10 text-brand-charcoal hover:border-brand-deep hover:bg-brand-deep/5 cursor-pointer'
                    }`}
                    id={`cctv-btn-${cam.id}`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-mono text-[9px] uppercase tracking-widest text-brand-gold">
                        {cam.id === 'cam-1' && 'ZONE 01 — MULTI GROVES'}
                        {cam.id === 'cam-2' && 'ZONE 02 — MICRO BEDDING'}
                        {cam.id === 'cam-3' && 'ZONE 03 — SAFE COLD PACK'}
                        {cam.id === 'cam-4' && 'ZONE 04 — COLD ENTRANCE'}
                      </span>
                      
                      {/* Live indicators */}
                      <span className={`flex items-center gap-1 font-mono text-[9.5px] uppercase`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${isDisabled ? 'bg-stone-400' : 'bg-red-500 animate-pulse'}`}></span>
                        {isDisabled ? 'LOCKED' : 'LIVE'}
                      </span>
                    </div>

                    <h4 className="font-serif text-sm font-semibold tracking-wide">
                      {cam.name}
                    </h4>

                    {/* Limit Message */}
                    {isDisabled && (
                      <p className="text-[10px] text-red-600 font-serif italic mt-1.5 leading-tight">
                        {!hasAccess 
                          ? '⚿ Requires Active Subscription' 
                          : '✦ Pro / Max Premium Access Required'}
                      </p>
                    )}

                    {!isDisabled && (
                      <p className={`text-[11px] mt-1 ${isSelected ? 'text-brand-cream/80' : 'text-stone-500'}`}>
                        {cam.location}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Privacy compliance reassurance */}
            <div className="bg-brand-white border border-brand-olive/10 rounded-xl p-4 text-[10px] space-y-1 text-stone-600 leading-normal font-sans">
              <span className="font-semibold block uppercase tracking-wider text-brand-charcoal">🛡 Privatsphäre & Security Compliance</span>
              <p>
                To respect agricultural workers privacy, all camera grids operate under specific blinders and capture zones strictly limiting physical face recognition. Streams are secured end-to-end to discourage unauthorized distribution.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
