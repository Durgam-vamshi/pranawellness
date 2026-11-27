import React, { useState } from 'react';
import { ViewType, WorkshopOrRetreat, GeneralEnquiry } from '../types';
import { WORKSHOPS_RETREATS_DATA, ASSET_IMAGES } from '../data/mockData';
import { Calendar, MapPin, Users, CheckCircle2, Clock, ArrowRight, X, AlertCircle } from 'lucide-react';

interface WorkshopsViewProps {
  onNavigate: (view: ViewType) => void;
  onRegisterInterest: (enquiry: GeneralEnquiry) => void;
}

export const WorkshopsView: React.FC<WorkshopsViewProps> = ({
  onNavigate,
  onRegisterInterest,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'retreat' | 'corporate' | 'student'>('all');
  const [selectedProgramModal, setSelectedProgramModal] = useState<WorkshopOrRetreat | null>(null);

  // Registration Form
  const [isRegistering, setIsRegistering] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [organization, setOrganization] = useState('');
  const [message, setMessage] = useState('');
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const filteredPrograms = WORKSHOPS_RETREATS_DATA.filter((p) => {
    if (selectedFilter === 'all') return true;
    return p.type === selectedFilter;
  });

  const handleRegistrationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email) return;

    const newEnquiry: GeneralEnquiry = {
      id: `ENQ-${Date.now()}`,
      createdAt: new Date().toISOString(),
      name: fullName,
      email,
      phone,
      organization,
      type: (selectedProgramModal?.type || 'retreat') as any,
      message: `Program Interest: ${selectedProgramModal?.title}. Note: ${message}`,
      status: 'new',
    };

    onRegisterInterest(newEnquiry);
    setSubmittedSuccess(true);
  };

  const handleCloseModal = () => {
    setSelectedProgramModal(null);
    setIsRegistering(false);
    setSubmittedSuccess(false);
    setFullName('');
    setEmail('');
    setPhone('');
    setOrganization('');
    setMessage('');
  };

  return (
    <div className="space-y-0">
      
      {/* Header */}
      <section className="py-16 sm:py-20 border-b border-[#E8DFD0] bg-[#FCFAF6]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#A86C53]">
            Curated Programs & Immersions
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-[#24483A]">
            Experiences that cultivate sustainable equilibrium.
          </h1>
          <p className="text-base text-[#5A645C] max-w-2xl mx-auto leading-relaxed">
            Deliberate spaces to step off the treadmill of chronic hyper-connectivity. From restorative Western Ghats retreats to corporate mental hygiene masterclasses and student resilience workshops.
          </p>

          {/* Interactive filter tabs */}
          <div className="pt-6 flex flex-wrap items-center justify-center gap-2">
            {[
              { id: 'all', label: 'All Programs' },
              { id: 'retreat', label: 'Nature Retreats' },
              { id: 'corporate', label: 'Corporate & Leadership' },
              { id: 'student', label: 'Student Programs' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedFilter(tab.id as any)}
                className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors ${
                  selectedFilter === tab.id
                    ? 'bg-[#24483A] text-white shadow-xs'
                    : 'bg-white border border-[#E8DFD0] text-[#5A645C] hover:text-[#303832]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Programs List */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {filteredPrograms.map((program) => (
            <div
              key={program.id}
              className="bg-[#FCFAF6] rounded-3xl border border-[#E8DFD0] overflow-hidden shadow-xs hover:border-[#A8B8A0] transition-all"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                
                {/* Visual Image Carrier */}
                <div className="lg:col-span-5 h-64 lg:h-auto bg-[#E8DFD0] relative overflow-hidden">
                  {program.imageUrl ? (
                    <img
                      src={program.imageUrl}
                      alt={program.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xs text-[#5A645C]">
                      Praanawellcare Retreat
                    </div>
                  )}
                  <div className="absolute top-4 left-4 bg-[#F7F4EC]/90 backdrop-blur-xs text-[11px] font-semibold text-[#24483A] px-3 py-1 rounded-md">
                    {program.categoryLabel}
                  </div>
                </div>

                {/* Content */}
                <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-[#5A645C] mb-2">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-[#24483A]" />
                        <span>{program.dateDisplay}</span>
                      </span>
                      <span>·</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#24483A]" />
                        <span>{program.duration}</span>
                      </span>
                      <span>·</span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#24483A]" />
                        <span>{program.location}</span>
                      </span>
                    </div>

                    <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#24483A]">
                      {program.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#5A645C] mt-2 leading-relaxed">
                      {program.fullDescription}
                    </p>
                  </div>

                  {/* Inclusions summary */}
                  <div className="space-y-2 pt-2 border-t border-[#E8DFD0]">
                    <span className="text-[11px] font-semibold text-[#303832] uppercase tracking-wider block">
                      Program Highlights & Inclusions:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      {program.inclusions.slice(0, 4).map((inc, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-[#5A645C]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#24483A] shrink-0 mt-0.5" />
                          <span>{inc}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions & Price */}
                  <div className="pt-4 border-t border-[#E8DFD0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <span className="text-[10px] text-[#5A645C] uppercase block">
                        Capacity: {program.capacity} · Facilitator: {program.facilitator}
                      </span>
                      <span className="text-sm font-semibold text-[#303832]">
                        {program.priceDisplay}
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => {
                          setSelectedProgramModal(program);
                          setIsRegistering(true);
                        }}
                        className="bg-[#24483A] hover:bg-[#1A342A] text-white px-6 py-3 rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors shadow-sm"
                      >
                        <span>Register Interest / Waitlist</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                </div>

              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Distinction Disclaimer Banner */}
      <section className="py-12 bg-[#E8DFD0]/40 border-t border-[#E8DFD0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-2">
          <div className="flex items-center justify-center gap-2 text-[#A86C53]">
            <AlertCircle className="w-4 h-4" />
            <span className="text-xs font-semibold uppercase tracking-wider">Clinical Distinction Note</span>
          </div>
          <p className="text-xs text-[#5A645C] leading-relaxed">
            Workshops and nature retreats are restorative educational and somatic wellness experiences designed for self-discovery and stress alleviation. They do not constitute or replace individualized clinical psychotherapy, psychiatric evaluation, or crisis care.
          </p>
        </div>
      </section>

      {/* Program Registration Modal */}
      {selectedProgramModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-[#1A342A]/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#F7F4EC] rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-[#E8DFD0] relative max-h-[90vh] overflow-y-auto">
            
            <button
              onClick={handleCloseModal}
              className="absolute top-5 right-5 p-2 text-[#5A645C] hover:text-[#303832] rounded-lg transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {submittedSuccess ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-[#A8B8A0]/30 text-[#24483A] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-2xl font-medium text-[#24483A]">
                  Registration of Interest Received
                </h3>
                <p className="text-xs text-[#5A645C] max-w-sm mx-auto leading-relaxed">
                  Thank you, <strong>{fullName}</strong>. Our program coordinator will reach out with the detailed cohort itinerary, logistics, and confirmation details.
                </p>
                <button
                  onClick={handleCloseModal}
                  className="bg-[#24483A] hover:bg-[#1A342A] text-white px-6 py-2.5 rounded-xl text-xs font-semibold transition-colors mt-2"
                >
                  Return to Programs
                </button>
              </div>
            ) : (
              <form onSubmit={handleRegistrationSubmit} className="space-y-4">
                <div>
                  <span className="text-[11px] font-semibold text-[#A86C53] uppercase tracking-wider">
                    {selectedProgramModal.categoryLabel}
                  </span>
                  <h3 className="font-serif text-2xl font-medium text-[#24483A] mt-0.5">
                    Register for {selectedProgramModal.title}
                  </h3>
                  <p className="text-xs text-[#5A645C] mt-1">
                    {selectedProgramModal.dateDisplay} · {selectedProgramModal.location}
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#303832] mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Varun Kapoor"
                    className="w-full bg-white border border-[#E8DFD0] px-3 py-2 rounded-lg text-xs focus:outline-none focus:border-[#24483A]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#303832] mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="varun@example.com"
                      className="w-full bg-white border border-[#E8DFD0] px-3 py-2 rounded-lg text-xs focus:outline-none focus:border-[#24483A]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#303832] mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98123 45678"
                      className="w-full bg-white border border-[#E8DFD0] px-3 py-2 rounded-lg text-xs focus:outline-none focus:border-[#24483A]"
                    />
                  </div>
                </div>

                {selectedProgramModal.type === 'corporate' && (
                  <div>
                    <label className="block text-xs font-medium text-[#303832] mb-1">
                      Company / Organization Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="Acme Technologies"
                      className="w-full bg-white border border-[#E8DFD0] px-3 py-2 rounded-lg text-xs focus:outline-none focus:border-[#24483A]"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-medium text-[#303832] mb-1">
                    Questions, dietary requirements, or specific focus areas (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us what you hope to experience from this program..."
                    className="w-full bg-white border border-[#E8DFD0] px-3 py-2 rounded-lg text-xs focus:outline-none focus:border-[#24483A]"
                  />
                </div>

                <div className="pt-2 flex items-center justify-between border-t border-[#E8DFD0]">
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    className="text-xs text-[#5A645C] hover:text-[#303832]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-[#24483A] hover:bg-[#1A342A] text-white px-6 py-2.5 rounded-xl text-xs font-semibold transition-colors"
                  >
                    Submit Registration Request
                  </button>
                </div>
              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
};
