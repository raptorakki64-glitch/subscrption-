import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, ShoppingBag, CreditCard, ShieldCheck, HelpCircle, Sparkles, MapPin, Check } from 'lucide-react';
import { CartItem, UserProfile } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  userProfile: UserProfile;
  onChangeQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onCheckout: (address: string, phone: string, dispatchWeek: string) => Promise<void>;
  isCheckingOut: boolean;
  onExplorePlans: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  userProfile,
  onChangeQuantity,
  onRemoveItem,
  onCheckout,
  isCheckingOut,
  onExplorePlans
}: CartDrawerProps) {
  const [address, setAddress] = useState(userProfile.address || '');
  const [phone, setPhone] = useState(userProfile.phone || '');
  const [selectedWeek, setSelectedWeek] = useState('Week 22 Estate Harvest Crate');
  const [checkedOutSuccess, setCheckedOutSuccess] = useState(false);
  const [generatedOrderId, setGeneratedOrderId] = useState('');

  const subtotal = cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const deliveryFee = userProfile.tier ? 0 : 2500; // Subscribed members get 100% free elite logistics
  const total = subtotal + deliveryFee;

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0) return;

    setCheckedOutSuccess(false);
    await onCheckout(address, phone, selectedWeek);
    
    // Simulate luxury order matching ID
    const randomOrderId = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
    setGeneratedOrderId(randomOrderId);
    setCheckedOutSuccess(true);
  };

  const handleCloseAndReset = () => {
    setCheckedOutSuccess(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" id="cart-drawer-layer">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-brand-charcoal/40 backdrop-blur-sm transition-opacity"
        onClick={handleCloseAndReset}
      ></div>

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <motion.div 
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="w-screen max-w-md bg-brand-cream border-l border-brand-brown/10 shadow-2xl flex flex-col justify-between"
          id="cart-drawer-shelf"
        >
          {/* Drawer Header */}
          <div className="px-6 py-5 bg-brand-white border-b border-brand-brown/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="h-5 w-5 text-brand-deep" />
              <h3 className="font-serif text-lg font-bold text-brand-charcoal uppercase tracking-wider">
                Harvest Crate Booker
              </h3>
            </div>
            
            <button 
              onClick={handleCloseAndReset}
              className="p-2 -mr-2 rounded-full text-stone-500 hover:text-brand-charcoal hover:bg-neutral-100 transition-colors"
              id="close-cart-btn"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-6">
            
            {/* SUCCESS SHEET IF CHECKED OUT */}
            {checkedOutSuccess ? (
              <div className="py-8 text-center space-y-6" id="checkout-receipt-panel">
                <div className="h-16 w-16 bg-brand-deep text-brand-cream border border-brand-gold/40 rounded-full flex items-center justify-center mx-auto shadow-lg animate-bounce">
                  <Check className="h-8 w-8" />
                </div>
                
                <div className="space-y-2">
                  <span className="text-[10px] font-mono tracking-widest text-[#D9A441] uppercase font-bold block">
                    Bespoke Allocation Registered
                  </span>
                  <h4 className="font-serif text-xl font-bold text-brand-charcoal">
                    Sovereign Produce Reserved
                  </h4>
                  <p className="text-stone-600 text-xs font-serif italic">
                    Receipt details transmitted to your encrypted profile wallet.
                  </p>
                </div>

                {/* Receipt Specs Box */}
                <div className="bg-brand-white border border-brand-brown/10 rounded-xl p-5 text-left text-xs font-sans space-y-3 shadow-inner">
                  <div className="flex justify-between border-b border-stone-100 pb-2">
                    <span className="text-stone-500">Order Serial:</span>
                    <strong className="font-mono text-brand-charcoal">{generatedOrderId}</strong>
                  </div>
                  <div className="flex justify-between border-b border-stone-100 pb-2">
                    <span className="text-stone-500">Dispatch Target:</span>
                    <strong className="text-brand-deep">{selectedWeek}</strong>
                  </div>
                  <div className="flex justify-between border-b border-stone-100 pb-2">
                    <span className="text-stone-500">Consignment Destination:</span>
                    <span className="text-stone-700 font-semibold truncate max-w-[200px]">{address}</span>
                  </div>
                  <div className="flex justify-between pt-1 font-bold text-brand-charcoal">
                    <span>Total Booked:</span>
                    <span>₹{total.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="text-[10px] text-stone-500 leading-relaxed max-w-sm mx-auto font-sans">
                    Our harvest teams will carefully select, pre-cool, and wrap these specimens early Monday morning. Live telemetry logging will go active upon packing completion.
                  </p>
                  
                  <button
                    onClick={handleCloseAndReset}
                    className="w-full py-3 bg-brand-deep hover:bg-neutral-800 text-brand-cream text-xs font-mono font-bold tracking-widest uppercase rounded-lg transition-transform cursor-pointer"
                  >
                    Return to Reserve
                  </button>
                </div>
              </div>
            ) : cartItems.length === 0 ? (
              /* EMPTY CART VIEW */
              <div className="py-20 text-center space-y-4" id="empty-cart-display">
                <span className="text-5xl block animate-pulse">🍇</span>
                <p className="font-serif italic text-sm text-stone-500">Your harvest bookings are currently empty.</p>
                <p className="text-[11px] text-stone-400 font-sans max-w-xs mx-auto">
                  Browse our certified-organic Grand Reserve Alphonso boxes or glasshouse collections to secure additional items.
                </p>
                <button
                  onClick={onClose}
                  className="px-6 py-2 bg-brand-deep hover:bg-brand-charcoal text-brand-cream text-[10px] uppercase font-mono tracking-widest rounded-lg transition-colors cursor-pointer"
                >
                  Explore Crop Allocations
                </button>
              </div>
            ) : (
              /* CART ACTIVE LIST */
              <div className="space-y-6">
                
                {/* Product items loop */}
                <div className="space-y-4" id="cart-items-loop">
                  <span className="text-[9px] font-mono tracking-widest uppercase font-bold text-stone-500 block">
                    Your Selected Provisions ({cartItems.length})
                  </span>

                  {cartItems.map((item) => (
                    <div 
                      key={item.product.id}
                      className="flex gap-4 p-4 bg-brand-white border border-brand-brown/10 rounded-xl"
                      id={`cart-item-row-${item.product.id}`}
                    >
                      <div className="h-16 w-16 shrink-0 rounded-lg overflow-hidden bg-brand-cream border border-neutral-100">
                        <img 
                          src={item.product.imageUrl} 
                          alt={item.product.name} 
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex-1 space-y-1">
                        <span className="text-[8px] font-mono text-stone-400 uppercase tracking-widest">{item.product.unit}</span>
                        <h4 className="font-serif text-xs font-bold text-brand-charcoal line-clamp-1">{item.product.name}</h4>
                        
                        <div className="flex items-center justify-between pt-1">
                          <span className="text-xs font-semibold font-mono text-brand-charcoal">₹{item.product.price.toLocaleString('en-IN')}</span>
                          
                          {/* Quantity control */}
                          <div className="flex items-center border border-neutral-200 rounded-md bg-neutral-50 px-1 py-0.5 scale-90">
                            <button 
                              onClick={() => onChangeQuantity(item.product.id, Math.max(1, item.quantity - 1))}
                              className="px-2 text-xs font-bold hover:text-brand-deep hover:bg-neutral-100 rounded"
                            >
                              -
                            </button>
                            <span className="px-2 text-xs font-mono font-bold text-brand-charcoal">{item.quantity}</span>
                            <button 
                              onClick={() => onChangeQuantity(item.product.id, item.quantity + 1)}
                              className="px-2 text-xs font-bold hover:text-brand-deep hover:bg-neutral-100 rounded"
                            >
                              +
                            </button>
                          </div>

                          <button 
                            onClick={() => onRemoveItem(item.product.id)}
                            className="p-1 text-stone-400 hover:text-red-600 transition-colors cursor-pointer"
                            title="Remove provisional booking item"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Subsidized Cold Chain Banner */}
                {userProfile.tier ? (
                  <div className="p-4 bg-brand-deep/5 border border-brand-olive/10 rounded-xl text-xs flex gap-3 text-brand-deep shadow-sm">
                    <ShieldCheck className="h-5 w-5 text-brand-olive shrink-0" />
                    <div>
                      <strong className="font-mono text-[9px] uppercase tracking-wider block">Elite Member Privilege Active</strong>
                      <p className="text-[11px] text-stone-600 leading-normal mt-0.5">As a registered <span className="font-semibold">{userProfile.tier}</span> licenser, you receive completely subsidized Nitrogen logistics & packaging.</p>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 bg-brand-brown/5 border border-brand-brown/10 rounded-xl text-xs flex gap-3 text-[#7A5C3E]">
                    <Trash2 className="h-5 w-5 shrink-0" />
                    <div>
                      <strong className="font-mono text-[9px] tracking-wider uppercase block">Guest Carriage Handling Fee</strong>
                      <p className="text-[11px] text-stone-600 leading-normal mt-0.5">₹2,500 cold insulated delivery surcharge applied. Activate an estate license to enjoy free allocations.</p>
                    </div>
                  </div>
                )}

                {/* Shipping Form & Directives */}
                <form onSubmit={handleCheckoutSubmit} className="space-y-4 pt-4 border-t border-brand-brown/10">
                  <span className="text-[9px] font-mono tracking-widest uppercase font-bold text-stone-500 block">
                    Estate Consignment Directives
                  </span>

                  {/* Dispatch target week dropdown */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono tracking-wider text-brand-charcoal font-semibold uppercase">Target Dispatch Week</label>
                    <select
                      value={selectedWeek}
                      onChange={(e) => setSelectedWeek(e.target.value)}
                      className="w-full text-xs p-3.5 border border-brand-brown/20 bg-white rounded-lg focus:outline-none focus:border-brand-deep focus:ring-1 focus:ring-brand-deep transition-colors"
                    >
                      <option value="Week 22 Estate Harvest Crate">Week 22 Estate Crate (Delivering Wednesday June 3rd)</option>
                      <option value="Week 23 Elite Selection (Next Harvest)">Week 23 Estate Crate (Delivering Wednesday June 10th)</option>
                    </select>
                  </div>

                  {/* Shipping credentials */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono tracking-wider text-brand-charcoal font-semibold uppercase">Consignment Address</label>
                    <div className="relative">
                      <MapPin className="absolute left-3.5 top-3.5 h-4 w-4 text-stone-400" />
                      <input 
                        type="text" 
                        required
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Establishment, block, street, region..."
                        className="w-full text-xs p-3 py-3.5 pl-10 border border-brand-brown/20 bg-white rounded-lg focus:outline-none focus:border-brand-deep focus:ring-1 focus:ring-brand-deep transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono tracking-wider text-brand-charcoal font-semibold uppercase">Security Contact Phone</label>
                    <input 
                      type="tel" 
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full text-xs p-3.5 border border-brand-brown/20 bg-white rounded-lg focus:outline-none"
                    />
                  </div>

                  {/* Checkout calculations summary */}
                  <div className="pt-4 border-t border-brand-brown/15 text-xs font-sans space-y-2">
                    <div className="flex justify-between text-stone-500">
                      <span>Provisions Value:</span>
                      <strong className="font-mono text-brand-charcoal">₹{subtotal.toLocaleString('en-IN')}</strong>
                    </div>
                    <div className="flex justify-between text-stone-500">
                      <span>Insulated Logistics & Nitrogen Pods:</span>
                      <strong className="font-mono text-brand-charcoal">
                        {deliveryFee === 0 ? <span className="text-brand-deep uppercase text-[10px]">SUBSIDIZED (₹0)</span> : `₹${deliveryFee.toLocaleString('en-IN')}`}
                      </strong>
                    </div>
                    <hr className="border-brand-brown/5 my-2" />
                    <div className="flex justify-between font-bold text-brand-charcoal text-sm">
                      <span>Total Invoice Amount:</span>
                      <strong className="font-mono">₹{total.toLocaleString('en-IN')}</strong>
                    </div>
                  </div>

                  {/* Payment execution button */}
                  <div className="pt-2">
                    {userProfile.tier ? (
                      <button
                        type="submit"
                        disabled={isCheckingOut}
                        className="w-full py-4 bg-brand-deep hover:bg-black text-brand-cream text-xs font-mono font-bold tracking-widest uppercase rounded-lg shadow-xl flex items-center justify-center gap-2 cursor-pointer transition-transform duration-300"
                        id="submit-reserve-btn"
                      >
                        <CreditCard className="h-4 w-4 text-[#D9A441]" />
                        <span>{isCheckingOut ? 'Transmitting allocation...' : 'Conclude Reserve Booking'}</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={onExplorePlans}
                        className="w-full py-4 bg-brand-gold hover:bg-brand-gold/90 text-brand-charcoal text-xs font-mono font-bold tracking-widest uppercase rounded-lg shadow-xl flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <span>Acquire Estate License to Order</span>
                      </button>
                    )}
                    <span className="text-[9px] text-center block text-stone-500 mt-2 font-mono uppercase">
                      Invoiced to Annual License Ledger • Vetted Couriers
                    </span>
                  </div>

                </form>

              </div>
            )}

          </div>
        </motion.div>
      </div>
    </div>
  );
}
