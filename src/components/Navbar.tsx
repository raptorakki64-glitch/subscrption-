import React from 'react';
import { Leaf, ShoppingCart, User, ShieldCheck, Video, MapPin, Menu, X, Landmark } from 'lucide-react';
import { UserProfile } from '../types';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  profile: UserProfile;
  cartCount: number;
  onCartToggle: () => void;
}

export default function Navbar({ activeTab, setActiveTab, profile, cartCount, onCartToggle }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navItems = [
    { id: 'home', label: 'Reserve' },
    { id: 'memberships', label: 'Memberships' },
    { id: 'produce', label: 'Premium Produce' },
    { id: 'cctv', label: 'Live CCTV' },
    { id: 'dispatches', label: 'Weekly Dispatches' },
    { id: 'dashboard', label: 'Member Portal' },
  ];

  return (
    <nav className="sticky top-0 z-40 bg-brand-cream/95 backdrop-blur-md border-b border-brand-brown/10 w-full px-4 md:px-8 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Brand Identity */}
        <div 
          onClick={() => setActiveTab('home')} 
          className="flex items-center gap-2 cursor-pointer group"
          id="nav-brand-logo"
        >
          <div className="w-8 h-8 bg-brand-deep rounded-full flex items-center justify-center group-hover:bg-brand-olive transition-colors duration-300">
            <div className="w-3 h-3 bg-brand-gold rotate-45"></div>
          </div>
          <span className="text-xl font-bold tracking-tight text-brand-deep">
            AK FARMING <span className="font-light text-brand-brown">PREMIUM</span>
          </span>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`px-4 py-2 text-xs font-medium uppercase tracking-widest rounded-full transition-all duration-300 ${
                  isActive
                    ? 'bg-brand-deep text-brand-cream font-semibold'
                    : 'text-brand-charcoal hover:bg-brand-deep/5'
                }`}
                id={`nav-item-${item.id}`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Active Member Badge & Cart Controls */}
        <div className="flex items-center gap-3">
          {/* VIP Badge */}
          {profile.tier ? (
            <div 
              onClick={() => setActiveTab('dashboard')}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1 bg-brand-deep text-brand-cream border border-brand-gold/30 rounded-full text-xs font-medium cursor-pointer hover:bg-brand-charcoal transition-all duration-300 shadow-sm"
              id="vip-badge-pill"
            >
              <div className="h-1.5 w-1.5 rounded-full bg-brand-gold animate-pulse"></div>
              <span className="font-mono text-[10px] tracking-widest text-brand-gold uppercase">
                {profile.tier} MEMBER
              </span>
            </div>
          ) : (
            <button 
              onClick={() => setActiveTab('memberships')}
              className="hidden sm:flex items-center gap-1 px-3 py-1 bg-brand-brown/10 text-brand-brown hover:bg-brand-brown/20 rounded-full text-[10px] uppercase font-mono tracking-wider transition-all duration-300"
              id="guest-badge-pill"
            >
              <span>GUEST VIEW</span>
            </button>
          )}

          {/* Cart Icon */}
          <button
            onClick={onCartToggle}
            className="relative p-2 rounded-full border border-brand-brown/10 hover:border-brand-deep hover:bg-brand-deep/5 transition-all duration-300 cursor-pointer"
            id="cart-navbar-btn"
          >
            <ShoppingCart className="h-5 w-5 text-brand-charcoal" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-brand-gold text-brand-charcoal text-[9px] font-mono font-bold h-5 w-5 rounded-full flex items-center justify-center border-2 border-brand-cream animation-pulse">
                {cartCount}
              </span>
            )}
          </button>

          {/* User Profile Access */}
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`p-2 rounded-full border transition-all duration-300 ${
              activeTab === 'dashboard'
                ? 'bg-brand-deep border-brand-deep text-brand-cream'
                : 'border-brand-brown/10 text-brand-charcoal hover:bg-brand-deep/5'
            }`}
            id="profile-navbar-btn"
          >
            <User className="h-5 w-5" />
          </button>

          {/* Mobile Menu Icon */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-full text-brand-charcoal cursor-pointer"
            id="mobile-menu-toggle"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-brand-cream border-t border-brand-brown/10 mt-3 absolute top-full left-0 w-full p-4 space-y-2 shadow-xl z-55">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left px-4 py-3 rounded-lg text-xs font-semibold uppercase tracking-widest transition-all ${
                  isActive
                    ? 'bg-brand-deep text-brand-cream'
                    : 'text-brand-charcoal hover:bg-brand-deep/5'
                }`}
                id={`mobile-nav-item-${item.id}`}
              >
                {item.label}
              </button>
            );
          })}
          {profile.tier && (
            <div className="border-t border-brand-brown/10 pt-3 mt-1 flex justify-between items-center px-4 text-xs font-mono">
              <span className="text-gray-500">MEMBER STATUS</span>
              <span className="text-brand-gold font-bold uppercase">{profile.tier} ACTIVE</span>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
