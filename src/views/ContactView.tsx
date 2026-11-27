import React, { useState } from 'react';
import { ViewType, GeneralEnquiry } from '../types';
import { Mail, Phone, MapPin, Clock, CheckCircle2, ChevronDown, ChevronUp, AlertCircle, ArrowRight } from 'lucide-react';

interface ContactViewProps {
  onNavigate: (view: ViewType) => void;
  onOpenBooking: () => void;
  onOpenEmergency: () => void;
  onSubmitEnquiry: (enquiry: GeneralEnquiry) => void;
}

export const ContactView: React.FC<ContactViewProps> = ({
  onNavigate,
  onOpenBooking,
  onOpenEmergency,
  onSubmitEnquiry,
}) => {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  
  // Form fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [type, setType] = useState<'general' | 'corporate' | 'student' | 'retreat'>('general');
  const [organization, setOrganization] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const faqs = [
    {
      q: 'How do I decide between booking a Psychologist or a Psychiatrist?',
      a: 'If you want to talk through life challenges, anxiety, relationships, grief, or behavioral habits through conversational modalities (CBT, ACT, Somatic), start with a Clinical or Counselling Psychologist. If you suspect a neurobiological condition (such as adult ADHD, bipolar variations, or severe clinical depression) or wish to discuss whether psychotropic medication is appropriate, schedule with an MD Psychiatrist. If unsure, our Clinical Intake Coordinator can guide you.'
    },
    {
      q: 'What is your confidentiality policy?',
      a: 'Your sessions, personal records, and notes are strictly protected under statutory clinical privacy laws and the Rehabilitation Council of India (RCI) code of ethics. Nothing disclosed in sessions is shared with employers, family, or insurance providers without your explicit written authorization—except under legally mandated emergencies where there is imminent physical risk to yourself or others.'
    },
    {
      q: 'Can therapy and psychiatric consultations be reimbursed by insurance in India?',
      a: 'Under the Mental Healthcare Act 2017 and IRDAI directives, comprehensive health insurance policies in India are legally mandated to cover mental health conditions on par with physical ailments. We provide itemized clinical consultation receipts with practitioner registration numbers (RCI/KMC) for filing insurance claims with your provider.'
    },
    {
      q: 'What is your cancellation and rescheduling policy?',
      a: 'We understand that emergencies arise. You may reschedule or cancel your appointment with zero penalty up to 24 hours prior to the scheduled start time. Cancellations with less than 24 hours notice or missed sessions may incur the full consultation fee, as our clinicians reserve that uninterrupted hour exclusively for you.'
    },
    {
      q: 'What technology do I need for online tele-health sessions?',
      a: 'Online sessions take place over an end-to-end encrypted, browser-based clinical video portal. You only require a stable internet connection, a quiet private room where you cannot be overheard, and headphones with a microphone. No third-party software installation is required.'
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    const newEnquiry: GeneralEnquiry = {
      id: `ENQ-${Date.now()}`,
      createdAt: new Date().toISOString(),
      name,
      email,
      phone,
      type,
      organization: organization || undefined,
      message,
      status: 'new',
    };

    onSubmitEnquiry(newEnquiry);
    setIsSubmitted(true);
  };

  return (
    <div className="space-y-0">
      
      {/* Header */}
      <section className="py-16 sm:py-20 border-b border-[#E8DFD0] bg-[#FCFAF6]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#A86C53]">
            Get In Touch
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-[#24483A]">
            We are here to support your journey.
          </h1>
          <p className="text-base text-[#5A645C] max-w-2xl mx-auto leading-relaxed">
            Have questions regarding consultation formats, corporate partnerships, or retreat registrations? Our concierge team responds with care within 24 hours.
          </p>
        </div>
      </section>

      {/* Contact Split */}
      <section className="py-16 border-b border-[#E8DFD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left: Contact Info */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#24483A]">
                  Praanawellcare Concierge
                </h2>
                <p className="text-xs text-[#5A645C] mt-1 leading-relaxed">
                  Connect with our clinical intake team for confidential scheduling assistance and general enquiries.
                </p>
              </div>

              <div className="space-y-4 text-xs text-[#5A645C]">
                <div className="flex items-start gap-3 p-4 bg-[#FCFAF6] rounded-2xl border border-[#E8DFD0]">
                  <MapPin className="w-5 h-5 text-[#24483A] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-sm font-semibold text-[#303832] block">
                      The Indiranagar Sanctuary (Physical Clinic)
                    </strong>
                    <p className="mt-1 leading-relaxed">
                      14/B, 100 Feet Road, HAL 2nd Stage, Indiranagar, Bengaluru, Karnataka 560038
                    </p>
                    <span className="text-[11px] text-[#A86C53] block mt-1">
                      Acoustic Privacy Suites · By Appointment Only
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 bg-[#FCFAF6] rounded-2xl border border-[#E8DFD0]">
                  <Phone className="w-5 h-5 text-[#24483A] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-sm font-semibold text-[#303832] block">
                      Telephone & WhatsApp Concierge
                    </strong>
                    <p className="mt-1">General: +91 80 4912 8820</p>
                    <p>WhatsApp Concierge: +91 80 4912 8820</p>
                    <span className="text-[11px] text-[#5A645C] block mt-1">
                      Mon–Sat: 9:00 AM – 7:30 PM IST
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 bg-[#FCFAF6] rounded-2xl border border-[#E8DFD0]">
                  <Mail className="w-5 h-5 text-[#24483A] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-sm font-semibold text-[#303832] block">
                      Electronic Inquiries
                    </strong>
                    <p className="mt-1">Appointments: care@praanawellcare.in</p>
                    <p>Workplace & Corporate: partnerships@praanawellcare.in</p>
                  </div>
                </div>
              </div>

              {/* Emergency reminder box */}
              <div className="p-4 bg-[#E8DFD0]/40 rounded-2xl border border-[#E8DFD0] space-y-2">
                <div className="flex items-center gap-2 text-[#A86C53] text-xs font-semibold">
                  <AlertCircle className="w-4 h-4" />
                  <span>Immediate Crisis Support</span>
                </div>
                <p className="text-[11px] text-[#5A645C] leading-relaxed">
                  Praanawellcare is not an acute emergency hospital. If you are experiencing suicidal thoughts or severe distress, please use our 24/7 National Crisis portal.
                </p>
                <button
                  onClick={onOpenEmergency}
                  className="text-xs text-[#24483A] font-semibold underline underline-offset-2 hover:text-[#1A342A]"
                >
                  View 24/7 Helplines (Tele-MANAS & KIRAN) →
                </button>
              </div>

            </div>

            {/* Right: Enquiry Form */}
            <div className="lg:col-span-7">
              <div className="bg-[#FCFAF6] p-6 sm:p-10 rounded-3xl border border-[#E8DFD0] shadow-xs">
                {isSubmitted ? (
                  <div className="py-12 text-center space-y-4">
                    <div className="w-14 h-14 rounded-full bg-[#A8B8A0]/30 text-[#24483A] flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="font-serif text-2xl font-medium text-[#24483A]">
                      Message Received
                    </h3>
                    <p className="text-xs text-[#5A645C] max-w-sm mx-auto leading-relaxed">
                      Thank you, <strong>{name}</strong>. Your inquiry has been routed to our clinical coordination team. We will review and respond within one business day.
                    </p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="bg-[#24483A] text-white px-6 py-2.5 rounded-xl text-xs font-semibold hover:bg-[#1A342A] transition-colors"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <h3 className="font-serif text-2xl font-medium text-[#24483A]">
                        Send an Enquiry
                      </h3>
                      <p className="text-xs text-[#5A645C] mt-1">
                        Please do not submit detailed medical history or confidential clinical disclosures in this initial contact form.
                      </p>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#303832] uppercase tracking-wider mb-1">
                        Enquiry Nature *
                      </label>
                      <select
                        value={type}
                        onChange={(e) => setType(e.target.value as any)}
                        className="w-full bg-white border border-[#E8DFD0] rounded-xl px-3 py-2.5 text-xs text-[#303832] focus:outline-none focus:border-[#24483A]"
                      >
                        <option value="general">General Consultation Enquiry</option>
                        <option value="corporate">Workplace / Corporate Wellness Partnership</option>
                        <option value="student">Student Mental Wellness Program</option>
                        <option value="retreat">Nature Retreat Enquiry & Waitlist</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-medium text-[#303832] mb-1">
                          Your Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Maya Iyer"
                          className="w-full bg-white border border-[#E8DFD0] rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-[#24483A]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-[#303832] mb-1">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="maya@example.com"
                          className="w-full bg-white border border-[#E8DFD0] rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-[#24483A]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-medium text-[#303832] mb-1">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98765 12345"
                          className="w-full bg-white border border-[#E8DFD0] rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-[#24483A]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-[#303832] mb-1">
                          Organization (Optional)
                        </label>
                        <input
                          type="text"
                          value={organization}
                          onChange={(e) => setOrganization(e.target.value)}
                          placeholder="Company, University or Group"
                          className="w-full bg-white border border-[#E8DFD0] rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-[#24483A]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#303832] mb-1">
                        How may we assist you? *
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Please share details about your inquiry, preferred schedule, or workshop requirements..."
                        className="w-full bg-white border border-[#E8DFD0] rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-[#24483A]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-[#24483A] hover:bg-[#1A342A] text-white py-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-colors shadow-sm"
                    >
                      <span>Submit Confidential Message</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Comprehensive FAQs Section */}
      <section className="py-20 bg-[#FCFAF6]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#A86C53]">
              Common Questions
            </span>
            <h2 className="font-serif text-3xl font-medium text-[#24483A]">
              Everything you need to know about care at Praanawellcare
            </h2>
            <p className="text-xs text-[#5A645C]">
              Transparent answers to help you begin your journey with clarity and confidence.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-[#F7F4EC] rounded-2xl border border-[#E8DFD0] overflow-hidden transition-all"
                >
                  <button
                    type="button"
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full p-5 text-left flex items-center justify-between text-xs sm:text-sm font-semibold text-[#24483A]"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#5A645C] shrink-0 ml-2" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#5A645C] shrink-0 ml-2" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="p-5 pt-0 text-xs text-[#5A645C] leading-relaxed border-t border-[#E8DFD0]/40">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="text-center pt-6">
            <p className="text-xs text-[#5A645C]">
              Have a question not addressed here?
            </p>
            <button
              onClick={onOpenBooking}
              className="mt-2 bg-[#24483A] hover:bg-[#1A342A] text-white px-6 py-2.5 rounded-xl text-xs font-semibold transition-colors"
            >
              Book an Intake Consultation
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
