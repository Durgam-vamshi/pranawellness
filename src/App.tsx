/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ViewType, Product, CartItem, Expert, BookingRequest, GeneralEnquiry } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { EmergencyBanner } from './components/EmergencyBanner';
import { WhatsAppButton } from './components/WhatsAppButton';
import { CartDrawer } from './components/CartDrawer';
import { BookingModal } from './components/BookingModal';
import { AdminDashboard } from './components/AdminDashboard';

// Views
import { HomeView } from './views/HomeView';
import { AboutView } from './views/AboutView';
import { ServicesView } from './views/ServicesView';
import { ExpertsView } from './views/ExpertsView';
import { WorkshopsView } from './views/WorkshopsView';
import { JournalView } from './views/JournalView';
import { ShopView } from './views/ShopView';
import { ContactView } from './views/ContactView';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [preselectedServiceId, setPreselectedServiceId] = useState<string | undefined>(undefined);
  const [preselectedExpertId, setPreselectedExpertId] = useState<string | undefined>(undefined);
  const [isEmergencyOpen, setIsEmergencyOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Selected modals
  const [selectedExpertModal, setSelectedExpertModal] = useState<Expert | null>(null);
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);

  // App data store (accumulates live simulated submissions)
  const [bookings, setBookings] = useState<BookingRequest[]>([
    {
      id: 'PRAANA-7412-2026',
      createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
      serviceId: 'individual-therapy',
      serviceTitle: 'Individual Therapy & Counselling',
      expertName: 'Aarav Sen, M.Phil',
      format: 'online',
      preferredDate: '2026-10-02',
      preferredTimeSlot: '11:00 AM',
      patientName: 'Devika Singhania',
      patientEmail: 'devika.s@example.com',
      patientPhone: '+91 98201 55432',
      patientCity: 'Bengaluru',
      notes: 'Navigating chronic work burnout and anxiety around career transitions.',
      status: 'confirmed',
    },
  ]);

  const [enquiries, setEnquiries] = useState<GeneralEnquiry[]>([
    {
      id: 'ENQ-901',
      createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
      name: 'Aditya Mehta',
      email: 'aditya.m@techscale.io',
      phone: '+91 99881 22334',
      type: 'corporate',
      organization: 'TechScale India',
      message: 'Interested in exploring the Sustainable Velocity workshop for our 45-person engineering leadership team.',
      status: 'in_review',
    },
  ]);

  const [orders, setOrders] = useState<
    Array<{ id: string; items: CartItem[]; total: number; customerName: string; customerEmail: string }>
  >([]);

  // Navigation helper
  const handleNavigate = (view: ViewType) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Open booking modal
  const handleOpenBooking = (serviceId?: string, expertId?: string) => {
    setPreselectedServiceId(serviceId);
    setPreselectedExpertId(expertId);
    setIsBookingOpen(true);
  };

  // Cart operations
  const handleAddToCart = (product: Product, quantity: number = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleCompleteOrder = (order: {
    id: string;
    items: CartItem[];
    total: number;
    customerName: string;
    customerEmail: string;
  }) => {
    setOrders((prev) => [order, ...prev]);
  };

  const handleBookingSubmitted = (booking: BookingRequest) => {
    setBookings((prev) => [booking, ...prev]);
  };

  const handleEnquirySubmitted = (enquiry: GeneralEnquiry) => {
    setEnquiries((prev) => [enquiry, ...prev]);
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F4EC] text-[#303832] selection:bg-[#A8B8A0] selection:text-[#1A342A]">
      
      {/* 3-Zone Header */}
      <Header
        currentView={currentView}
        onNavigate={handleNavigate}
        onOpenBooking={handleOpenBooking}
        onOpenCart={() => setIsCartOpen(true)}
        cartItemCount={totalCartCount}
        onOpenEmergency={() => setIsEmergencyOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />

      {/* Main Content Router */}
      <main className="flex-1">
        {currentView === 'home' && (
          <HomeView
            onNavigate={handleNavigate}
            onOpenBooking={handleOpenBooking}
            onAddToCart={handleAddToCart}
            onSelectExpert={(expert) => {
              setSelectedExpertModal(expert);
              setCurrentView('experts');
            }}
            onSelectArticle={(articleId) => {
              setSelectedArticleId(articleId);
              setCurrentView('journal');
            }}
          />
        )}

        {currentView === 'about' && (
          <AboutView
            onNavigate={handleNavigate}
            onOpenBooking={() => handleOpenBooking()}
          />
        )}

        {currentView === 'services' && (
          <ServicesView
            onNavigate={handleNavigate}
            onOpenBooking={handleOpenBooking}
            onOpenCorporateEnquiry={() => {
              setCurrentView('contact');
            }}
          />
        )}

        {currentView === 'experts' && (
          <ExpertsView
            onNavigate={handleNavigate}
            onOpenBooking={handleOpenBooking}
            selectedExpertModal={selectedExpertModal}
            onSelectExpert={setSelectedExpertModal}
          />
        )}

        {currentView === 'workshops' && (
          <WorkshopsView
            onNavigate={handleNavigate}
            onRegisterInterest={handleEnquirySubmitted}
          />
        )}

        {currentView === 'journal' && (
          <JournalView
            onNavigate={handleNavigate}
            onOpenBooking={handleOpenBooking}
            selectedArticleId={selectedArticleId}
            onSelectArticle={setSelectedArticleId}
          />
        )}

        {currentView === 'shop' && (
          <ShopView
            onNavigate={handleNavigate}
            onAddToCart={handleAddToCart}
            onOpenCart={() => setIsCartOpen(true)}
          />
        )}

        {currentView === 'contact' && (
          <ContactView
            onNavigate={handleNavigate}
            onOpenBooking={() => handleOpenBooking()}
            onOpenEmergency={() => setIsEmergencyOpen(true)}
            onSubmitEnquiry={handleEnquirySubmitted}
          />
        )}
      </main>

      {/* Editorial Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenEmergency={() => setIsEmergencyOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />

      {/* Persistent Floating WhatsApp Concierge */}
      <WhatsAppButton />

      {/* Modals & Overlays */}
      <EmergencyBanner
        isOpen={isEmergencyOpen}
        onClose={() => setIsEmergencyOpen(false)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={handleClearCart}
        onCompleteOrder={handleCompleteOrder}
      />

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        preselectedServiceId={preselectedServiceId}
        preselectedExpertId={preselectedExpertId}
        onBookingSubmitted={handleBookingSubmitted}
      />

      <AdminDashboard
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        bookings={bookings}
        enquiries={enquiries}
        orders={orders}
      />

    </div>
  );
}
