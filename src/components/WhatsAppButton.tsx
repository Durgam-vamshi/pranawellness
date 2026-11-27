import React, { useState } from 'react';
import { MessageCircle, X, ExternalLink, Sparkles } from 'lucide-react';

export const WhatsAppButton: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const phoneNumber = '+918049128820';
  const prefilledMessage = encodeURIComponent(
    'Hello Prana Wellness, I would like to know more about your services and upcoming programs.'
  );
  const waUrl = `https://wa.me/${phoneNumber.replace(/[^0-9]/g, '')}?text=${prefilledMessage}`;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      {/* Popover Card */}
      {isOpen && (
        <div className="mb-3 w-80 bg-[#F7F4EC] rounded-2xl shadow-xl border border-[#E8DFD0] p-4 text-[#303832] animate-in fade-in slide-in-from-bottom-3 duration-200">
          <div className="flex items-start justify-between pb-3 border-b border-[#E8DFD0]">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-[#24483A] text-[#F7F4EC] flex items-center justify-center">
                <MessageCircle className="w-4 h-4" />
              </span>
              <div>
                <h4 className="text-xs font-semibold text-[#24483A]">Prana Wellness Concierge</h4>
                <p className="text-[11px] text-[#5A645C]">Typical reply: under 15 mins</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 text-[#5A645C] hover:text-[#303832] rounded-md transition-colors"
              aria-label="Close WhatsApp chat prompt"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="py-3 text-xs text-[#5A645C] leading-relaxed">
            <p>
              Hello! Have a question about choosing between therapy and psychiatry, retreat dates, or in-person appointments in Bengaluru?
            </p>
            <p className="mt-1 text-[11px] text-[#A86C53]">
              *For urgent clinical emergencies, please use our 24/7 Helpline portal.
            </p>
          </div>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-[#24483A] hover:bg-[#1A342A] text-white py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-colors shadow-sm"
          >
            <span>Start WhatsApp Chat</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      )}

      {/* Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-13 h-13 rounded-full bg-[#24483A] text-white shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center border-2 border-[#A8B8A0]/40 group"
        aria-label="Chat on WhatsApp with Prana Wellness Concierge"
      >
        <MessageCircle className="w-6 h-6 transition-transform group-hover:rotate-6" />
      </button>
    </div>
  );
};
