import React, { useState } from 'react';
import { ViewType } from '../types';
import { ArrowRight, CheckCircle2, ShieldCheck, Heart, AlertCircle } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: ViewType) => void;
  onOpenEmergency: () => void;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenEmergency,
  onOpenAdmin,
}) => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [hasConsent, setHasConsent] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!hasConsent) {
      setErrorMsg('Please confirm your consent to receive wellness resources.');
      return;
    }
    setErrorMsg('');
    setIsSubscribed(true);
  };

  return (
    <footer className="bg-[#24483A] text-[#F7F4EC] border-t border-[#1A342A]">
      {/* Newsletter Section */}
      <div className="border-b border-[#2D5847] py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-2">
            <span className="text-[#A8B8A0] text-xs font-semibold tracking-wider uppercase">
              The Praanawellcare Community
            </span>
            <h3 className="font-serif text-3xl font-medium tracking-tight text-[#F7F4EC]">
              A little wellbeing in your inbox.
            </h3>
            <p className="text-[#A8B8A0] text-sm max-w-xl leading-relaxed">
              Receive thoughtful mental health articles, workshop announcements, and practical micro-habits for everyday nervous system regulation. No spam, ever.
            </p>
          </div>

          <div className="lg:col-span-6">
            {isSubscribed ? (
              <div className="bg-[#1A342A] border border-[#A8B8A0]/40 rounded-xl p-6 flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#A8B8A0] shrink-0" />
                <div>
                  <h4 className="text-sm font-semibold text-[#F7F4EC]">Welcome to the sanctuary community</h4>
                  <p className="text-xs text-[#A8B8A0] mt-0.5">
                    We've sent a gentle welcome note to your email. You can adjust preferences or unsubscribe at any time.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-3">
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="flex-1 bg-[#1A342A] border border-[#2D5847] text-[#F7F4EC] placeholder-[#A8B8A0]/60 px-4 py-3 rounded-lg text-sm focus:outline-none focus:border-[#A8B8A0] transition-colors"
                  />
                  <button
                    type="submit"
                    className="bg-[#A8B8A0] hover:bg-[#DCE5D8] text-[#1A342A] font-semibold px-6 py-3 rounded-lg text-sm transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                  >
                    <span>Join Community</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex items-start gap-2 pt-1">
                  <input
                    type="checkbox"
                    id="newsletter-consent"
                    checked={hasConsent}
                    onChange={(e) => setHasConsent(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-[#2D5847] bg-[#1A342A] text-[#A8B8A0] focus:ring-0 cursor-pointer"
                  />
                  <label htmlFor="newsletter-consent" className="text-xs text-[#A8B8A0] leading-snug cursor-pointer select-none">
                    I consent to receiving thoughtful wellness resources and announcements from Praanawellcare in accordance with the Privacy Policy.
                  </label>
                </div>
                {errorMsg && (
                  <p className="text-xs text-[#C58B72]">{errorMsg}</p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-full bg-[#1A342A] border border-[#2D5847] text-[#A8B8A0] flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 stroke-current stroke-[1.8]">
                  <path d="M12 21C12 21 4 16 4 10C4 6 7 3 12 3C17 3 20 6 20 10C20 16 12 21 12 21Z" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M12 7V17M12 11C10 10 9 10 7 11M12 14C14 13 15 13 17 14" strokeLinecap="round" />
                </svg>
              </span>
              <span className="font-serif text-2xl font-semibold text-[#F7F4EC]">
                Praanawellcare
              </span>
            </div>
            <p className="text-[#A8B8A0] text-sm leading-relaxed max-w-sm">
              A calmer mind. A more balanced life. Bringing together clinical mental healthcare, evidence-based therapy, mindful retreats, and daily wellness rituals.
            </p>
            <div className="pt-2 text-xs text-[#A8B8A0] space-y-1">
              <p>Physical Sanctuary: Indiranagar, Bengaluru, KA 560038</p>
              <p>Email: care@praanawellcare.in · Concierge: +91 80 4912 8820</p>
            </div>
            <div className="pt-2 flex items-center gap-3">
              <button
                onClick={onOpenEmergency}
                className="inline-flex items-center gap-1.5 text-xs text-[#C58B72] hover:text-[#DCE5D8] transition-colors"
              >
                <AlertCircle className="w-3.5 h-3.5" />
                <span>Emergency 24/7 Helpline Support</span>
              </button>
            </div>
          </div>

          {/* Services Column */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#A8B8A0]">
              Clinical Care
            </h4>
            <ul className="space-y-2 text-sm text-[#F7F4EC]/80">
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-[#F7F4EC] transition-colors text-left">
                  Individual Therapy
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-[#F7F4EC] transition-colors text-left">
                  Psychiatric Consultations
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-[#F7F4EC] transition-colors text-left">
                  Online Encrypted Sessions
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-[#F7F4EC] transition-colors text-left">
                  In-Person Sanctuary Care
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('experts')} className="hover:text-[#F7F4EC] transition-colors text-left">
                  Our Expert Directory
                </button>
              </li>
            </ul>
          </div>

          {/* Programs & Shop */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#A8B8A0]">
              Programs & Living
            </h4>
            <ul className="space-y-2 text-sm text-[#F7F4EC]/80">
              <li>
                <button onClick={() => onNavigate('workshops')} className="hover:text-[#F7F4EC] transition-colors text-left">
                  Restorative Nature Retreats
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('workshops')} className="hover:text-[#F7F4EC] transition-colors text-left">
                  Corporate Resiliency
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('workshops')} className="hover:text-[#F7F4EC] transition-colors text-left">
                  Student Mental Wellness
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('shop')} className="hover:text-[#F7F4EC] transition-colors text-left">
                  Guided Reflection Journals
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('shop')} className="hover:text-[#F7F4EC] transition-colors text-left">
                  Aromatherapy & Zafus
                </button>
              </li>
            </ul>
          </div>

          {/* Company & Editorial */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#A8B8A0]">
              About & Resources
            </h4>
            <ul className="space-y-2 text-sm text-[#F7F4EC]/80">
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-[#F7F4EC] transition-colors text-left">
                  Our Philosophy & Story
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('journal')} className="hover:text-[#F7F4EC] transition-colors text-left">
                  The Praanawellcare Journal
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-[#F7F4EC] transition-colors text-left">
                  Contact & FAQs
                </button>
              </li>
              <li>
                <button onClick={onOpenAdmin} className="hover:text-[#F7F4EC] transition-colors text-left text-xs text-[#A8B8A0]">
                  Pre-Launch Ops Dashboard
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Ethical Medical Disclaimer */}
        <div className="mt-12 pt-8 border-t border-[#2D5847] text-xs text-[#A8B8A0] leading-relaxed">
          <p className="mb-2">
            <strong className="text-[#F7F4EC] font-medium">Medical & Clinical Disclaimer: </strong>
            Praanawellcare provides mental health and wellbeing services through qualified, appropriately registered professionals, subject to availability and individual clinical assessment. Information on this website is provided solely for general educational and informational purposes and is not a substitute for professional medical advice, clinical diagnosis, or individualized psychiatric treatment.
          </p>
          <p>
            <strong className="text-[#F7F4EC] font-medium">Emergency Notice: </strong>
            Praanawellcare and this booking portal are not emergency crisis services. If you or someone you know is experiencing acute distress, thoughts of self-harm, or an emergency, please contact local emergency services or call <strong>Tele-MANAS (14416)</strong> or <strong>KIRAN (1800-599-0019)</strong> immediately.
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-6 border-t border-[#1A342A] flex flex-col sm:flex-row items-center justify-between text-xs text-[#A8B8A0] gap-4">
          <p>© {new Date().getFullYear()} Praanawellcare Private Limited. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <button onClick={() => onNavigate('contact')} className="hover:text-[#F7F4EC] transition-colors">
              Privacy Policy
            </button>
            <span>·</span>
            <button onClick={() => onNavigate('contact')} className="hover:text-[#F7F4EC] transition-colors">
              Terms & Conditions
            </button>
            <span>·</span>
            <button onClick={() => onNavigate('contact')} className="hover:text-[#F7F4EC] transition-colors">
              Cancellation & Refund Policy
            </button>
            <span>·</span>
            <button onClick={() => onNavigate('contact')} className="hover:text-[#F7F4EC] transition-colors">
              Shipping & Returns
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
