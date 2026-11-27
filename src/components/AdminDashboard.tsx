import React, { useState } from 'react';
import { BookingRequest, GeneralEnquiry, CartItem } from '../types';
import { LAUNCH_CHECKLIST_DATA } from '../data/mockData';
import { X, CheckCircle2, Clock, FileText, ShoppingBag, Users, CalendarCheck, Settings, ShieldCheck } from 'lucide-react';

interface OrderRecord {
  id: string;
  items: CartItem[];
  total: number;
  customerName: string;
  customerEmail: string;
}

interface AdminDashboardProps {
  isOpen: boolean;
  onClose: () => void;
  bookings: BookingRequest[];
  enquiries: GeneralEnquiry[];
  orders: OrderRecord[];
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  isOpen,
  onClose,
  bookings,
  enquiries,
  orders,
}) => {
  const [activeTab, setActiveTab] = useState<'checklist' | 'bookings' | 'enquiries' | 'orders'>('checklist');

  if (!isOpen) return null;

  const completedCount = LAUNCH_CHECKLIST_DATA.filter((i) => i.completed).length;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#1A342A]/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#F7F4EC] rounded-2xl max-w-4xl w-full p-6 sm:p-8 shadow-2xl border border-[#E8DFD0] relative max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#E8DFD0]">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#A8B8A0]" />
              <span className="text-[11px] font-semibold text-[#A86C53] uppercase tracking-wider">
                Praanawellcare Pre-Launch Operations
              </span>
            </div>
            <h3 className="font-serif text-2xl font-semibold text-[#24483A] mt-0.5">
              Launch Readiness & Clinical Concierge
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-[#5A645C] hover:text-[#303832] rounded-lg transition-colors"
            aria-label="Close admin dashboard"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-[#E8DFD0] pt-4 gap-4 text-xs font-medium">
          <button
            onClick={() => setActiveTab('checklist')}
            className={`pb-2.5 border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === 'checklist'
                ? 'border-[#24483A] text-[#24483A] font-semibold'
                : 'border-transparent text-[#5A645C] hover:text-[#303832]'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Launch Checklist ({completedCount}/{LAUNCH_CHECKLIST_DATA.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('bookings')}
            className={`pb-2.5 border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === 'bookings'
                ? 'border-[#24483A] text-[#24483A] font-semibold'
                : 'border-transparent text-[#5A645C] hover:text-[#303832]'
            }`}
          >
            <CalendarCheck className="w-4 h-4" />
            <span>Bookings ({bookings.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('enquiries')}
            className={`pb-2.5 border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === 'enquiries'
                ? 'border-[#24483A] text-[#24483A] font-semibold'
                : 'border-transparent text-[#5A645C] hover:text-[#303832]'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Enquiries ({enquiries.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`pb-2.5 border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === 'orders'
                ? 'border-[#24483A] text-[#24483A] font-semibold'
                : 'border-transparent text-[#5A645C] hover:text-[#303832]'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Shop Orders ({orders.length})</span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto py-5 pr-1">
          {activeTab === 'checklist' && (
            <div className="space-y-4">
              <div className="p-4 bg-white rounded-xl border border-[#E8DFD0]">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-[#24483A]">
                    Overall Launch Progress: {Math.round((completedCount / LAUNCH_CHECKLIST_DATA.length) * 100)}%
                  </span>
                  <span className="text-xs text-[#5A645C]">
                    Pre-Launch Mode Active (Guards against unauthorized medical or payment claims)
                  </span>
                </div>
                <div className="w-full bg-[#E8DFD0] h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-[#24483A] h-full transition-all"
                    style={{ width: `${(completedCount / LAUNCH_CHECKLIST_DATA.length) * 100}%` }}
                  />
                </div>
              </div>

              <div className="space-y-2">
                {LAUNCH_CHECKLIST_DATA.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 bg-white/70 border border-[#E8DFD0] rounded-xl flex items-start gap-3"
                  >
                    <div className="mt-0.5">
                      {item.completed ? (
                        <CheckCircle2 className="w-4 h-4 text-[#24483A]" />
                      ) : (
                        <Clock className="w-4 h-4 text-[#C58B72]" />
                      )}
                    </div>
                    <div className="flex-1 text-xs">
                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold text-[#303832]">{item.item}</h4>
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded font-medium ${
                            item.completed
                              ? 'bg-[#A8B8A0]/20 text-[#24483A]'
                              : 'bg-[#C58B72]/20 text-[#A86C53]'
                          }`}
                        >
                          {item.completed ? 'Ready' : 'Pending API Onboarding'}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#5A645C] mt-0.5">{item.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'bookings' && (
            <div className="space-y-3">
              {bookings.length === 0 ? (
                <div className="p-8 text-center text-xs text-[#5A645C]">
                  No consultations registered yet. Use the "Book Consultation" button to test the intake flow.
                </div>
              ) : (
                bookings.map((b) => (
                  <div key={b.id} className="p-4 bg-white rounded-xl border border-[#E8DFD0] text-xs space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-[#24483A]">{b.id} · {b.serviceTitle}</span>
                      <span className="text-[10px] bg-[#E8DFD0] px-2 py-0.5 rounded font-medium text-[#303832]">
                        {b.status.replace('_', ' ')}
                      </span>
                    </div>
                    <p className="text-[#303832]">
                      <strong>Client:</strong> {b.patientName} ({b.patientEmail}, {b.patientPhone}, {b.patientCity})
                    </p>
                    <p className="text-[#5A645C]">
                      <strong>Practitioner:</strong> {b.expertName} · <strong>Format:</strong> {b.format}
                    </p>
                    <p className="text-[#5A645C]">
                      <strong>Slot:</strong> {b.preferredDate} at {b.preferredTimeSlot}
                    </p>
                    {b.notes && (
                      <p className="text-[11px] text-[#A86C53] italic">"{b.notes}"</p>
                    )}
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'enquiries' && (
            <div className="space-y-3">
              {enquiries.length === 0 ? (
                <div className="p-8 text-center text-xs text-[#5A645C]">
                  No general or corporate enquiries received yet.
                </div>
              ) : (
                enquiries.map((enq) => (
                  <div key={enq.id} className="p-4 bg-white rounded-xl border border-[#E8DFD0] text-xs space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-[#24483A]">{enq.name} ({enq.email})</span>
                      <span className="text-[10px] bg-[#A8B8A0]/20 text-[#24483A] px-2 py-0.5 rounded font-medium capitalize">
                        {enq.type}
                      </span>
                    </div>
                    {enq.organization && (
                      <p className="text-[#303832]"><strong>Organization:</strong> {enq.organization}</p>
                    )}
                    <p className="text-[#5A645C] mt-1">{enq.message}</p>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="space-y-3">
              {orders.length === 0 ? (
                <div className="p-8 text-center text-xs text-[#5A645C]">
                  No product orders in queue. Visit the Shop to test cart and checkout.
                </div>
              ) : (
                orders.map((ord) => (
                  <div key={ord.id} className="p-4 bg-white rounded-xl border border-[#E8DFD0] text-xs space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-[#24483A]">{ord.id}</span>
                      <span className="font-semibold text-[#303832]">₹{ord.total.toLocaleString('en-IN')}</span>
                    </div>
                    <p className="text-[#303832]">
                      <strong>Customer:</strong> {ord.customerName} ({ord.customerEmail})
                    </p>
                    <div className="text-[11px] text-[#5A645C]">
                      {ord.items.map((i) => (
                        <div key={i.product.id}>
                          • {i.product.name} (x{i.quantity})
                        </div>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-[#E8DFD0] flex items-center justify-between text-xs text-[#5A645C]">
          <span>Praanawellcare Clinical Governance Platform v1.0.0</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#24483A] text-white rounded-lg hover:bg-[#1A342A] transition-colors"
          >
            Close Dashboard
          </button>
        </div>

      </div>
    </div>
  );
};
