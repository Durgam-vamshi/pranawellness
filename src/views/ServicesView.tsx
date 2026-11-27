import React, { useState } from 'react';
import { ViewType, Service } from '../types';
import { SERVICES_DATA, ASSET_IMAGES } from '../data/mockData';
import { CheckCircle2, Video, MapPin, ArrowRight, Clock, HelpCircle, Shield, ChevronDown, ChevronUp } from 'lucide-react';

interface ServicesViewProps {
  onNavigate: (view: ViewType) => void;
  onOpenBooking: (serviceId?: string) => void;
  onOpenCorporateEnquiry: () => void;
}

export const ServicesView: React.FC<ServicesViewProps> = ({
  onNavigate,
  onOpenBooking,
  onOpenCorporateEnquiry,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'clinical' | 'psychiatry' | 'institutional'>('all');
  const [expandedFaqIndex, setExpandedFaqIndex] = useState<{ [key: string]: number | null }>({});

  const filteredServices = SERVICES_DATA.filter((s) => {
    if (selectedFilter === 'all') return true;
    return s.category === selectedFilter;
  });

  const toggleFaq = (serviceId: string, idx: number) => {
    setExpandedFaqIndex((prev) => ({
      ...prev,
      [serviceId]: prev[serviceId] === idx ? null : idx,
    }));
  };

  return (
    <div className="space-y-0">
      
      {/* Services Header */}
      <section className="py-16 sm:py-24 border-b border-[#E8DFD0] bg-[#FCFAF6]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#A86C53]">
            Care & Preventative Programs
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-[#24483A]">
            Comprehensive care, thoughtfully designed.
          </h1>
          <p className="text-base sm:text-lg text-[#5A645C] max-w-2xl mx-auto leading-relaxed pt-1">
            From confidential one-on-one psychotherapy to medical psychiatric assessment and institutional programs, explore care modalities anchored in evidence and empathy.
          </p>

          {/* Filter Tabs conforming to interactive button styling */}
          <div className="pt-6 flex flex-wrap items-center justify-center gap-2">
            <button
              onClick={() => setSelectedFilter('all')}
              className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors ${
                selectedFilter === 'all'
                  ? 'bg-[#24483A] text-white shadow-xs'
                  : 'bg-white border border-[#E8DFD0] text-[#5A645C] hover:text-[#303832]'
              }`}
            >
              All Offerings ({SERVICES_DATA.length})
            </button>
            <button
              onClick={() => setSelectedFilter('clinical')}
              className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors ${
                selectedFilter === 'clinical'
                  ? 'bg-[#24483A] text-white shadow-xs'
                  : 'bg-white border border-[#E8DFD0] text-[#5A645C] hover:text-[#303832]'
              }`}
            >
              Psychotherapy & Counselling
            </button>
            <button
              onClick={() => setSelectedFilter('psychiatry')}
              className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors ${
                selectedFilter === 'psychiatry'
                  ? 'bg-[#24483A] text-white shadow-xs'
                  : 'bg-white border border-[#E8DFD0] text-[#5A645C] hover:text-[#303832]'
              }`}
            >
              Medical Psychiatry
            </button>
            <button
              onClick={() => setSelectedFilter('institutional')}
              className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors ${
                selectedFilter === 'institutional'
                  ? 'bg-[#24483A] text-white shadow-xs'
                  : 'bg-white border border-[#E8DFD0] text-[#5A645C] hover:text-[#303832]'
              }`}
            >
              Workplace & Student Programs
            </button>
          </div>
        </div>
      </section>

      {/* Services List Detailed Deep-Dive */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {filteredServices.map((service, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <div
                key={service.id}
                id={service.id}
                className="bg-[#FCFAF6] rounded-3xl border border-[#E8DFD0] p-6 sm:p-10 scroll-mt-24 shadow-xs"
              >
                <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-start ${isReversed ? 'lg:flex-row-reverse' : ''}`}>
                  
                  {/* Left Service Content */}
                  <div className="lg:col-span-7 space-y-6">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#A86C53] uppercase tracking-wider">
                        <span>{service.sessionDuration}</span>
                        <span>·</span>
                        <span>Starts from ₹{service.startingFee.toLocaleString('en-IN')}</span>
                      </div>
                      <h2 className="font-serif text-3xl font-medium text-[#24483A] mt-1">
                        {service.title}
                      </h2>
                      <p className="text-sm text-[#5A645C] mt-2 leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    {/* Suitable For */}
                    <div className="space-y-2.5">
                      <h4 className="text-xs font-semibold text-[#303832] uppercase tracking-wider">
                        Who This Service Is Designed For
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {service.suitableFor.map((item, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs text-[#5A645C]">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#24483A] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* What to Expect */}
                    <div className="space-y-2.5 pt-2">
                      <h4 className="text-xs font-semibold text-[#303832] uppercase tracking-wider">
                        What To Expect During Your Journey
                      </h4>
                      <ul className="space-y-1.5 text-xs text-[#5A645C]">
                        {service.whatToExpect.map((exp, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-[#24483A] font-bold">·</span>
                            <span>{exp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* FAQs Accordion */}
                    {service.faqList && service.faqList.length > 0 && (
                      <div className="space-y-2 pt-2">
                        <h4 className="text-xs font-semibold text-[#303832] uppercase tracking-wider">
                          Frequently Asked Questions
                        </h4>
                        <div className="space-y-1.5">
                          {service.faqList.map((faq, fIdx) => {
                            const isExpanded = expandedFaqIndex[service.id] === fIdx;
                            return (
                              <div
                                key={fIdx}
                                className="bg-white rounded-xl border border-[#E8DFD0] overflow-hidden"
                              >
                                <button
                                  type="button"
                                  onClick={() => toggleFaq(service.id, fIdx)}
                                  className="w-full p-3 text-left flex items-center justify-between text-xs font-medium text-[#24483A]"
                                >
                                  <span>{faq.question}</span>
                                  {isExpanded ? (
                                    <ChevronUp className="w-4 h-4 text-[#5A645C] shrink-0" />
                                  ) : (
                                    <ChevronDown className="w-4 h-4 text-[#5A645C] shrink-0" />
                                  )}
                                </button>
                                {isExpanded && (
                                  <div className="p-3 pt-0 text-xs text-[#5A645C] border-t border-[#E8DFD0]/40 leading-relaxed bg-[#F7F4EC]/40">
                                    {faq.answer}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* CTAs */}
                    <div className="pt-4 flex flex-wrap items-center gap-3">
                      {service.category === 'institutional' ? (
                        <button
                          onClick={onOpenCorporateEnquiry}
                          className="bg-[#24483A] hover:bg-[#1A342A] text-white px-6 py-3 rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors shadow-sm"
                        >
                          <span>Request Institutional Proposal</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      ) : (
                        <button
                          onClick={() => onOpenBooking(service.id)}
                          className="bg-[#24483A] hover:bg-[#1A342A] text-white px-6 py-3 rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors shadow-sm"
                        >
                          <span>Book Consultation for this Service</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      )}

                      <button
                        onClick={() => onNavigate('experts')}
                        className="border border-[#24483A]/30 text-[#24483A] hover:bg-white px-5 py-3 rounded-xl text-xs font-semibold transition-colors"
                      >
                        View Specialists
                      </button>
                    </div>

                  </div>

                  {/* Right Service Visual & Meta */}
                  <div className="lg:col-span-5 space-y-4">
                    <div className="rounded-2xl overflow-hidden aspect-4/3 bg-[#E8DFD0] border border-[#E8DFD0] shadow-sm">
                      <img
                        src={service.imageFallback}
                        alt={service.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="p-4 bg-white rounded-2xl border border-[#E8DFD0] space-y-2 text-xs text-[#5A645C]">
                      <div className="flex items-center justify-between pb-2 border-b border-[#E8DFD0]">
                        <span className="font-semibold text-[#303832]">Session Format</span>
                        <span className="capitalize text-[#24483A] font-medium">
                          {service.formats.join(' & ')}
                        </span>
                      </div>
                      <div className="flex items-center justify-between pb-2 border-b border-[#E8DFD0]">
                        <span className="font-semibold text-[#303832]">Intake Lead Time</span>
                        <span>Typically within 24–48 hours</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-[#303832]">Confidentiality</span>
                        <span className="text-[#24483A] font-medium">RCI & APA Code of Ethics</span>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Online vs In-Person Comparison Table */}
      <section className="py-20 bg-[#FCFAF6] border-t border-[#E8DFD0]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#A86C53]">
              Consultation Formats
            </span>
            <h3 className="font-serif text-3xl font-medium text-[#24483A]">
              Online vs. In-Person Sanctuary Sessions
            </h3>
            <p className="text-xs text-[#5A645C] max-w-xl mx-auto">
              Both formats deliver equivalent clinical rigor. Choose what honors your comfort and daily schedule.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Online Box */}
            <div className="bg-[#F7F4EC] p-6 rounded-2xl border border-[#E8DFD0] space-y-4">
              <div className="flex items-center gap-2">
                <Video className="w-5 h-5 text-[#24483A]" />
                <h4 className="font-serif text-xl font-medium text-[#24483A]">
                  Encrypted Tele-health
                </h4>
              </div>
              <ul className="space-y-2 text-xs text-[#5A645C]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#24483A] shrink-0 mt-0.5" />
                  <span>Consult from your private home, bedroom, or quiet study anywhere in India or abroad.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#24483A] shrink-0 mt-0.5" />
                  <span>Zero commute fatigue; ideal for dense city traffic and international time zones.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#24483A] shrink-0 mt-0.5" />
                  <span>Browser-based encrypted video; no special software download required.</span>
                </li>
              </ul>
              <button
                onClick={() => onOpenBooking()}
                className="w-full bg-[#24483A] hover:bg-[#1A342A] text-white py-2.5 rounded-xl text-xs font-semibold transition-colors"
              >
                Schedule Online Session
              </button>
            </div>

            {/* In-Person Box */}
            <div className="bg-[#F7F4EC] p-6 rounded-2xl border border-[#E8DFD0] space-y-4">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-[#24483A]" />
                <h4 className="font-serif text-xl font-medium text-[#24483A]">
                  In-Person Sanctuary (Bengaluru)
                </h4>
              </div>
              <ul className="space-y-2 text-xs text-[#5A645C]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#24483A] shrink-0 mt-0.5" />
                  <span>Physical presence in Indiranagar, Bengaluru acoustic therapy suites.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#24483A] shrink-0 mt-0.5" />
                  <span>Neutral physical sanctuary providing spatial distance from home and work pressures.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#24483A] shrink-0 mt-0.5" />
                  <span>Herbal infusions, soothing biophilic elements, and embodied somatic presence.</span>
                </li>
              </ul>
              <button
                onClick={() => onOpenBooking()}
                className="w-full border border-[#24483A] text-[#24483A] hover:bg-[#24483A] hover:text-white py-2.5 rounded-xl text-xs font-semibold transition-colors"
              >
                Schedule In-Person Sanctuary
              </button>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};
