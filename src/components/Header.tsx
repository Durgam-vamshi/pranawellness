import React, { useState } from 'react';
import { ViewType } from '../types';
import { ShoppingBag, Menu, X, HeartHandshake, PhoneCall } from 'lucide-react';

interface HeaderProps {
  currentView: ViewType;
  onNavigate: (view: ViewType) => void;
  onOpenBooking: (serviceId?: string, expertId?: string) => void;
  onOpenCart: () => void;
  cartItemCount: number;
  onOpenEmergency: () => void;
  onOpenAdmin: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onNavigate,
  onOpenBooking,
  onOpenCart,
  cartItemCount,
  onOpenEmergency,
  onOpenAdmin,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks: { label: string; view: ViewType }[] = [
    { label: 'About', view: 'about' },
    { label: 'Services', view: 'services' },
    { label: 'Experts', view: 'experts' },
    { label: 'Retreats & Programs', view: 'workshops' },
    { label: 'Journal', view: 'journal' },
    { label: 'Shop', view: 'shop' },
    { label: 'Contact', view: 'contact' },
  ];

  const handleNavClick = (view: ViewType) => {
    onNavigate(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Top Quiet Utility / Crisis Awareness Bar */}
      <aside aria-label="Crisis notice" className="bg-[#24483A] text-[#F7F4EC] text-xs py-1.5 px-4 tracking-wide border-b border-[#2D5847]">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 text-[11px] text-[#A8B8A0]">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#A8B8A0]" />
            <span className="hidden sm:inline">Need immediate support? Free 24/7 National Helplines:</span>
            <span className="sm:hidden">Immediate support:</span>
            <button
              onClick={onOpenEmergency}
              className="text-[#F7F4EC] underline underline-offset-2 hover:text-[#DCE5D8] transition-colors"
            >
              Tele-MANAS 14416 / KIRAN
            </button>
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <button
              onClick={onOpenAdmin}
              className="text-[#A8B8A0] hover:text-[#F7F4EC] transition-colors"
              title="Open Pre-Launch Operational Checklist"
            >
              Admin Portal
            </button>
            <span className="text-[#A8B8A0]/60 hidden md:inline">·</span>
            <span className="text-[#A8B8A0] hidden md:inline">Bengaluru Clinic & Nationwide Telehealth</span>
          </div>
        </div>
      </aside>

      {/* Main Top Navigation conforming strictly to 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-[#F7F4EC]/95 backdrop-blur-md border-b border-[#E8DFD0] transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          
          {/* Zone 1: Single Brand Element */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2.5 text-left group focus:outline-none"
            aria-label="Praanawellcare Home"
          >
            {/* Minimal botanical emblem */}
            <span className="w-8 h-8 rounded-full bg-[#24483A] text-[#F7F4EC] flex items-center justify-center transition-transform group-hover:scale-105">
              <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 stroke-current stroke-[1.8]">
                <path d="M12 21C12 21 4 16 4 10C4 6 7 3 12 3C17 3 20 6 20 10C20 16 12 21 12 21Z" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M12 7V17M12 11C10 10 9 10 7 11M12 14C14 13 15 13 17 14" strokeLinecap="round" />
              </svg>
            </span>
            <span className="font-serif text-2xl font-semibold tracking-tight text-[#24483A]">
              Praanawellcare
            </span>
          </button>

          {/* Zone 2: 4-7 Clean Text Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#5A645C]">
            {navLinks.map((link) => {
              const isActive = currentView === link.view;
              return (
                <button
                  key={link.view}
                  onClick={() => handleNavClick(link.view)}
                  className={`relative py-1 transition-colors hover:text-[#24483A] ${
                    isActive ? 'text-[#24483A] font-semibold' : ''
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#24483A] rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1-2 Primary Actions */}
          <div className="flex items-center gap-3">
            {/* Cart trigger with dynamic count */}
            <button
              onClick={onOpenCart}
              className="relative p-2 text-[#303832] hover:text-[#24483A] hover:bg-[#E8DFD0]/40 rounded-lg transition-colors"
              aria-label={`Shopping Cart with ${cartItemCount} items`}
            >
              <ShoppingBag className="w-5 h-5" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#C58B72] text-white text-[10px] font-semibold rounded-full flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </button>

            {/* Primary CTA */}
            <button
              onClick={() => onOpenBooking()}
              className="hidden sm:inline-flex items-center gap-2 bg-[#24483A] hover:bg-[#1A342A] text-[#F7F4EC] px-4 py-2 text-xs font-semibold rounded-lg shadow-sm transition-all hover:shadow hover:translate-y-[-1px] whitespace-nowrap"
            >
              Book Consultation
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-[#303832] hover:bg-[#E8DFD0]/50 rounded-lg transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#E8DFD0] bg-[#F7F4EC] px-4 pt-3 pb-6 shadow-xl animate-in fade-in slide-in-from-top-2 duration-150">
            <div className="flex flex-col space-y-3">
              <button
                onClick={() => handleNavClick('home')}
                className={`text-left py-2 text-base font-medium ${
                  currentView === 'home' ? 'text-[#24483A] font-semibold' : 'text-[#303832]'
                }`}
              >
                Home
              </button>
              {navLinks.map((link) => (
                <button
                  key={link.view}
                  onClick={() => handleNavClick(link.view)}
                  className={`text-left py-2 text-base font-medium ${
                    currentView === link.view ? 'text-[#24483A] font-semibold' : 'text-[#303832]'
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <div className="pt-3 border-t border-[#E8DFD0] flex flex-col gap-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenBooking();
                  }}
                  className="w-full bg-[#24483A] text-white py-3 text-sm font-semibold rounded-lg text-center"
                >
                  Book a Consultation
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenEmergency();
                  }}
                  className="w-full border border-[#C58B72] text-[#A86C53] py-2 text-xs font-medium rounded-lg text-center flex items-center justify-center gap-1.5"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  Crisis Support Numbers
                </button>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
