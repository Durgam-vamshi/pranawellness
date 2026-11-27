import React, { useState } from 'react';
import { CartItem, Product } from '../types';
import { X, Trash2, Plus, Minus, ArrowRight, ShieldCheck, CheckCircle2, ShoppingBag } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onCompleteOrder: (order: { id: string; items: CartItem[]; total: number; customerName: string; customerEmail: string }) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onCompleteOrder,
}) => {
  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState<number>(0);
  const [promoMessage, setPromoMessage] = useState<string>('');
  
  // Checkout modal states
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [isOrderSubmitted, setIsOrderSubmitted] = useState(false);
  const [confirmedOrderId, setConfirmedOrderId] = useState('');

  // Form fields
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');

  if (!isOpen) return null;

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const freeShippingThreshold = 1500;
  const isFreeShipping = subtotal >= freeShippingThreshold || subtotal === 0;
  const shippingFee = isFreeShipping ? 0 : 120;
  const discountAmount = Math.round(subtotal * appliedDiscount);
  const finalTotal = Math.max(0, subtotal - discountAmount + shippingFee);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'PRAANA10') {
      setAppliedDiscount(0.10);
      setPromoMessage('10% Welcome Mindfulness discount applied!');
    } else {
      setPromoMessage('Invalid promo code. Try "PRAANA10" for 10% off.');
    }
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const orderId = `PRAANA-ORD-${Math.floor(100000 + Math.random() * 900000)}`;
    setConfirmedOrderId(orderId);
    onCompleteOrder({
      id: orderId,
      items: [...cartItems],
      total: finalTotal,
      customerName,
      customerEmail,
    });
    setIsOrderSubmitted(true);
    onClearCart();
  };

  const handleCloseAndReset = () => {
    setIsCheckingOut(false);
    setIsOrderSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-[#1A342A]/60 backdrop-blur-xs flex justify-end">
      <div className="w-full max-w-md bg-[#F7F4EC] h-full shadow-2xl flex flex-col border-l border-[#E8DFD0] animate-in slide-in-from-right duration-200">
        
        {/* Drawer Header */}
        <div className="p-5 border-b border-[#E8DFD0] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#24483A]" />
            <h3 className="font-serif text-xl font-semibold text-[#24483A]">
              Your Wellness Basket
            </h3>
            <span className="text-xs text-[#5A645C] ml-1">
              ({cartItems.reduce((acc, item) => acc + item.quantity, 0)} items)
            </span>
          </div>
          <button
            onClick={handleCloseAndReset}
            className="p-1.5 text-[#5A645C] hover:text-[#303832] rounded-lg transition-colors"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free shipping bar */}
        {subtotal > 0 && !isOrderSubmitted && (
          <div className="bg-[#E8DFD0]/60 px-5 py-2.5 text-xs text-[#303832] border-b border-[#E8DFD0]">
            {isFreeShipping ? (
              <span className="text-[#24483A] font-medium flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#24483A]" />
                You have qualified for complimentary pan-India eco-shipping!
              </span>
            ) : (
              <span>
                Add ₹{freeShippingThreshold - subtotal} more for complimentary eco-shipping.
              </span>
            )}
          </div>
        )}

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {isOrderSubmitted ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-4 space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#A8B8A0]/30 text-[#24483A] flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="font-serif text-2xl font-medium text-[#24483A]">
                Thank you for your order
              </h4>
              <p className="text-xs text-[#5A645C] max-w-xs leading-relaxed">
                Your order <strong className="text-[#303832]">{confirmedOrderId}</strong> has been registered. We are preparing your mindful essentials with plastic-free packaging.
              </p>
              <div className="p-3 bg-white/70 border border-[#E8DFD0] rounded-xl text-left w-full text-xs space-y-1">
                <p><strong>Deliver to:</strong> {customerName}</p>
                <p><strong>Email confirmation:</strong> {customerEmail}</p>
                <p><strong>Destination:</strong> {city} - {pincode}</p>
              </div>
              <button
                onClick={handleCloseAndReset}
                className="w-full bg-[#24483A] hover:bg-[#1A342A] text-white py-3 rounded-xl text-xs font-semibold transition-colors"
              >
                Continue Browsing
              </button>
            </div>
          ) : isCheckingOut ? (
            <form onSubmit={handleCheckoutSubmit} className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-[#E8DFD0]">
                <h4 className="text-sm font-semibold text-[#24483A]">Shipping Information</h4>
                <button
                  type="button"
                  onClick={() => setIsCheckingOut(false)}
                  className="text-xs text-[#A86C53] hover:underline"
                >
                  ← Back to cart
                </button>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#303832] mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Radhika Sharma"
                  className="w-full bg-white border border-[#E8DFD0] px-3 py-2 rounded-lg text-xs focus:outline-none focus:border-[#24483A]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-medium text-[#303832] mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="radhika@example.com"
                    className="w-full bg-white border border-[#E8DFD0] px-3 py-2 rounded-lg text-xs focus:outline-none focus:border-[#24483A]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#303832] mb-1">Phone *</label>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full bg-white border border-[#E8DFD0] px-3 py-2 rounded-lg text-xs focus:outline-none focus:border-[#24483A]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#303832] mb-1">Street Address *</label>
                <input
                  type="text"
                  required
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  placeholder="Apt, Suite, Street name"
                  className="w-full bg-white border border-[#E8DFD0] px-3 py-2 rounded-lg text-xs focus:outline-none focus:border-[#24483A]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-medium text-[#303832] mb-1">City *</label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Bengaluru"
                    className="w-full bg-white border border-[#E8DFD0] px-3 py-2 rounded-lg text-xs focus:outline-none focus:border-[#24483A]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#303832] mb-1">Pincode *</label>
                  <input
                    type="text"
                    required
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="560038"
                    className="w-full bg-white border border-[#E8DFD0] px-3 py-2 rounded-lg text-xs focus:outline-none focus:border-[#24483A]"
                  />
                </div>
              </div>

              <div className="p-3 bg-[#E8DFD0]/40 rounded-xl space-y-1 text-xs text-[#5A645C]">
                <p className="font-semibold text-[#24483A]">Pre-Launch Payment Method:</p>
                <p>Pre-launch test order hold. No card charge will occur until official dispatch confirmation.</p>
              </div>

              <button
                type="submit"
                className="w-full bg-[#24483A] hover:bg-[#1A342A] text-white py-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <span>Confirm Order (₹{finalTotal.toLocaleString('en-IN')})</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          ) : cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
              <ShoppingBag className="w-12 h-12 text-[#A8B8A0]" />
              <h4 className="font-serif text-lg font-medium text-[#24483A]">Your basket is empty</h4>
              <p className="text-xs text-[#5A645C]">
                Explore our curated reflection journals, aromatherapy pulse oils, and meditation tools.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.product.id}
                  className="flex gap-3 p-3 bg-white rounded-xl border border-[#E8DFD0]"
                >
                  <div className="w-16 h-16 rounded-lg bg-[#E8DFD0]/40 overflow-hidden shrink-0">
                    {item.product.imageUrl ? (
                      <img
                        src={item.product.imageUrl}
                        alt={item.product.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-xs text-[#A8B8A0]">
                        Praanawellcare
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h5 className="text-xs font-semibold text-[#303832] truncate">
                      {item.product.name}
                    </h5>
                    <p className="text-[11px] text-[#5A645C] mt-0.5">
                      ₹{item.product.price.toLocaleString('en-IN')}
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-[#E8DFD0] rounded-lg">
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, -1)}
                          className="p-1 text-[#5A645C] hover:text-[#303832]"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-medium text-[#303832]">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, 1)}
                          className="p-1 text-[#5A645C] hover:text-[#303832]"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <button
                        onClick={() => onRemoveItem(item.product.id)}
                        className="text-xs text-[#C58B72] hover:text-[#A86C53] flex items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Promo code box */}
              <form onSubmit={handleApplyPromo} className="pt-2">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Promo code (try PRAANA10)"
                    className="flex-1 bg-white border border-[#E8DFD0] px-3 py-2 rounded-lg text-xs focus:outline-none focus:border-[#24483A] uppercase"
                  />
                  <button
                    type="submit"
                    className="px-3 py-2 bg-[#E8DFD0] hover:bg-[#D4C7B3] text-[#303832] text-xs font-medium rounded-lg transition-colors"
                  >
                    Apply
                  </button>
                </div>
                {promoMessage && (
                  <p className="text-[11px] text-[#A86C53] mt-1.5">{promoMessage}</p>
                )}
              </form>
            </div>
          )}
        </div>

        {/* Drawer Footer with Totals */}
        {cartItems.length > 0 && !isCheckingOut && !isOrderSubmitted && (
          <div className="p-5 border-t border-[#E8DFD0] bg-white space-y-3">
            <div className="space-y-1.5 text-xs text-[#5A645C]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-medium text-[#303832]">
                  ₹{subtotal.toLocaleString('en-IN')}
                </span>
              </div>
              {appliedDiscount > 0 && (
                <div className="flex justify-between text-[#A86C53]">
                  <span>Mindfulness Discount (10%)</span>
                  <span>-₹{discountAmount.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Eco Shipping</span>
                <span className="font-medium text-[#303832]">
                  {shippingFee === 0 ? 'Complimentary' : `₹${shippingFee}`}
                </span>
              </div>
              <div className="flex justify-between text-sm font-semibold text-[#24483A] pt-2 border-t border-[#E8DFD0]">
                <span>Total Amount</span>
                <span>₹{finalTotal.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <button
              onClick={() => setIsCheckingOut(true)}
              className="w-full bg-[#24483A] hover:bg-[#1A342A] text-white py-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-colors shadow-sm"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#5A645C]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#24483A]" />
              <span>Ethically sourced · Plastic-free shipping · 14-day returns</span>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
