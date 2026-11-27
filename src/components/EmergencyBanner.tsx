import React from 'react';
import { X, Phone, HeartHandshake, ShieldAlert, ExternalLink } from 'lucide-react';

interface EmergencyBannerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EmergencyBanner: React.FC<EmergencyBannerProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const helplines = [
    {
      name: 'Tele-MANAS (Govt. of India)',
      number: '14416 / 1800-891-4416',
      hours: '24/7 · Toll-Free · 20+ Languages',
      desc: 'National tele-mental health programme providing immediate psychological support and psychiatric referrals.',
      primary: true,
    },
    {
      name: 'KIRAN Helpline',
      number: '1800-599-0019',
      hours: '24/7 · Toll-Free · 13 Languages',
      desc: 'Ministry of Social Justice 24/7 mental health rehabilitation and crisis helpline.',
      primary: true,
    },
    {
      name: 'Vandrevala Foundation',
      number: '+91 9999 666 555',
      hours: '24/7 · Free & Confidential',
      desc: 'Immediate crisis intervention and empathetic listening for emotional distress.',
      primary: false,
    },
    {
      name: 'AASRA Crisis Line',
      number: '+91 98204 66726',
      hours: '24/7 · Confidential Support',
      desc: 'Suicide prevention and acute emotional distress telephone intervention.',
      primary: false,
    },
    {
      name: 'iCall Psychosocial Helpline (TISS)',
      number: '+91 91529 87821',
      hours: 'Mon–Sat (8:00 AM – 10:00 PM)',
      desc: 'Professional counselling by trained psychologists.',
      primary: false,
    },
    {
      name: 'International (US & Canada)',
      number: 'Dial 988',
      hours: '24/7 · Free & Confidential',
      desc: 'Suicide & Crisis Lifeline.',
      primary: false,
    }
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#1A342A]/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#F7F4EC] rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-[#E8DFD0] relative animate-in fade-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-[#5A645C] hover:text-[#303832] rounded-lg transition-colors"
          aria-label="Close emergency support modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#C58B72]/15 text-[#A86C53] flex items-center justify-center shrink-0">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[#A86C53] text-xs font-semibold uppercase tracking-wider">
              Immediate Care & Crisis Support
            </span>
            <h3 className="font-serif text-2xl font-medium text-[#24483A] mt-0.5">
              You are not alone. Help is available right now.
            </h3>
            <p className="text-[#5A645C] text-sm mt-1 leading-relaxed">
              Praanawellcare is an outpatient and elective wellness practice, not an emergency facility. If you or someone you care about is experiencing thoughts of suicide, acute distress, or imminent danger, please reach out to one of these free, confidential helplines immediately.
            </p>
          </div>
        </div>

        {/* Helplines List */}
        <div className="mt-6 space-y-3 max-h-[50vh] overflow-y-auto pr-1">
          {helplines.map((line, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-xl border transition-all ${
                line.primary
                  ? 'bg-[#FCFAF6] border-[#A8B8A0] shadow-xs'
                  : 'bg-white/60 border-[#E8DFD0]'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold text-sm text-[#303832]">{line.name}</h4>
                    {line.primary && (
                      <span className="text-[10px] bg-[#24483A] text-[#F7F4EC] px-2 py-0.5 rounded font-medium">
                        Recommended
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#5A645C] mt-0.5">{line.desc}</p>
                  <p className="text-[11px] text-[#A86C53] font-medium mt-1">{line.hours}</p>
                </div>
                
                <a
                  href={`tel:${line.number.replace(/[^0-9+]/g, '')}`}
                  className="inline-flex items-center justify-center gap-2 bg-[#24483A] hover:bg-[#1A342A] text-white px-4 py-2 rounded-lg text-xs font-semibold tracking-wide whitespace-nowrap transition-colors self-start sm:self-center"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{line.number}</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Action Steps */}
        <div className="mt-6 p-4 bg-[#E8DFD0]/40 rounded-xl text-xs text-[#5A645C] space-y-1">
          <p className="font-medium text-[#303832]">Immediate grounding steps while reaching out:</p>
          <ul className="list-disc list-inside space-y-0.5">
            <li>Reach out to a trusted family member, close friend, or mentor to be with you physically.</li>
            <li>If you are in acute physical danger, visit the nearest hospital emergency room.</li>
            <li>Take slow, deliberate breaths: 4 seconds in through the nose, 6 seconds gentle out through mouth.</li>
          </ul>
        </div>

        {/* Dismiss Button */}
        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-[#24483A] hover:bg-[#1A342A] text-white text-xs font-medium rounded-lg transition-colors"
          >
            I understand, return to website
          </button>
        </div>

      </div>
    </div>
  );
};
