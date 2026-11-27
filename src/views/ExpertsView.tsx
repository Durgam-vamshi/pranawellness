import React, { useState } from 'react';
import { ViewType, Expert } from '../types';
import { EXPERTS_DATA } from '../data/mockData';
import { Search, Filter, CheckCircle2, ShieldCheck, Video, MapPin, ArrowRight, X, Calendar } from 'lucide-react';

interface ExpertsViewProps {
  onNavigate: (view: ViewType) => void;
  onOpenBooking: (serviceId?: string, expertId?: string) => void;
  selectedExpertModal: Expert | null;
  onSelectExpert: (expert: Expert | null) => void;
}

export const ExpertsView: React.FC<ExpertsViewProps> = ({
  onNavigate,
  onOpenBooking,
  selectedExpertModal,
  onSelectExpert,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedFormat, setSelectedFormat] = useState<string>('all');
  const [selectedLanguage, setSelectedLanguage] = useState<string>('all');

  const filteredExperts = EXPERTS_DATA.filter((exp) => {
    // Search
    const matchesSearch =
      exp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      exp.specialties.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
      exp.designation.toLowerCase().includes(searchQuery.toLowerCase());

    // Category
    const matchesCat = selectedCategory === 'all' || exp.category === selectedCategory;

    // Format
    const matchesFormat =
      selectedFormat === 'all' || exp.formats.includes(selectedFormat as 'online' | 'in_person');

    // Language
    const matchesLang =
      selectedLanguage === 'all' || exp.languages.includes(selectedLanguage);

    return matchesSearch && matchesCat && matchesFormat && matchesLang;
  });

  return (
    <div className="space-y-0">
      
      {/* Directory Header */}
      <section className="py-16 sm:py-20 border-b border-[#E8DFD0] bg-[#FCFAF6]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#A86C53]">
            Verified Clinical Team
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-[#24483A]">
            Our Clinical Faculty & Practitioners
          </h1>
          <p className="text-base text-[#5A645C] max-w-2xl mx-auto leading-relaxed">
            Every practitioner associated with Praanawellcare is independently verified with the Rehabilitation Council of India (RCI) or State Medical Council. No unverified qualifications or algorithmic replacements.
          </p>

          {/* Search bar */}
          <div className="pt-6 max-w-lg mx-auto">
            <div className="relative">
              <Search className="w-4 h-4 text-[#5A645C] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name, clinical specialty (e.g. ADHD, Anxiety, CBT)..."
                className="w-full bg-white border border-[#E8DFD0] rounded-xl pl-10 pr-4 py-3 text-xs text-[#303832] placeholder-[#5A645C]/60 focus:outline-none focus:border-[#24483A] shadow-xs"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-[#5A645C] hover:text-[#303832]"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Filter segment tabs */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-2">
            {[
              { id: 'all', label: 'All Specialties' },
              { id: 'psychiatrist', label: 'Psychiatrists (MD)' },
              { id: 'clinical_psychologist', label: 'Clinical Psychologists (RCI)' },
              { id: 'counselling_psychologist', label: 'Counselling Psychologists' },
              { id: 'mindfulness_expert', label: 'Mindfulness & Somatics' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedCategory(tab.id)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                  selectedCategory === tab.id
                    ? 'bg-[#24483A] text-white shadow-xs'
                    : 'bg-white border border-[#E8DFD0] text-[#5A645C] hover:text-[#303832]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Secondary filters: Format & Language */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4 text-xs text-[#5A645C]">
            <div className="flex items-center gap-1.5">
              <span>Format:</span>
              <select
                value={selectedFormat}
                onChange={(e) => setSelectedFormat(e.target.value)}
                className="bg-white border border-[#E8DFD0] rounded-md px-2 py-1 text-xs text-[#303832] focus:outline-none"
              >
                <option value="all">All Formats</option>
                <option value="online">Online Tele-health</option>
                <option value="in_person">In-Person Bengaluru Sanctuary</option>
              </select>
            </div>

            <div className="flex items-center gap-1.5">
              <span>Language:</span>
              <select
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                className="bg-white border border-[#E8DFD0] rounded-md px-2 py-1 text-xs text-[#303832] focus:outline-none"
              >
                <option value="all">All Languages</option>
                <option value="English">English</option>
                <option value="Hindi">Hindi</option>
                <option value="Malayalam">Malayalam</option>
                <option value="Bengali">Bengali</option>
                <option value="Tamil">Tamil</option>
              </select>
            </div>
          </div>

        </div>
      </section>

      {/* Experts Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredExperts.length === 0 ? (
            <div className="text-center py-16 p-8 bg-[#FCFAF6] rounded-2xl border border-[#E8DFD0] max-w-md mx-auto space-y-3">
              <h3 className="font-serif text-xl font-medium text-[#24483A]">
                No clinicians found matching your criteria
              </h3>
              <p className="text-xs text-[#5A645C]">
                Try resetting your specialty, language, or search keyword, or connect with our intake coordinator for a personalized match.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                  setSelectedFormat('all');
                  setSelectedLanguage('all');
                }}
                className="px-4 py-2 bg-[#24483A] text-white rounded-lg text-xs font-semibold"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredExperts.map((expert) => (
                <div
                  key={expert.id}
                  className="bg-[#FCFAF6] rounded-3xl border border-[#E8DFD0] overflow-hidden flex flex-col hover:border-[#24483A] hover:shadow-md transition-all group"
                >
                  {/* Photo & Badge */}
                  <div className="aspect-4/3 bg-[#E8DFD0] overflow-hidden relative">
                    <img
                      src={expert.imageUrl}
                      alt={expert.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
                    />
                    <div className="absolute top-3 right-3 bg-[#24483A] text-[#F7F4EC] text-[10px] font-semibold px-2.5 py-1 rounded-md flex items-center gap-1 shadow-sm">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#A8B8A0]" />
                      <span>Verified Practitioner</span>
                    </div>
                  </div>

                  {/* Content Details */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-semibold text-[#A86C53] uppercase tracking-wider">
                          {expert.experienceYears}+ Years Clinical Experience
                        </span>
                        <span className="text-xs font-semibold text-[#303832]">
                          ₹{expert.consultationFee.toLocaleString('en-IN')} / session
                        </span>
                      </div>

                      <h3 className="font-serif text-2xl font-medium text-[#24483A] mt-1">
                        {expert.name}
                      </h3>
                      <p className="text-xs font-semibold text-[#303832] mt-0.5">
                        {expert.designation}
                      </p>
                      <p className="text-xs text-[#5A645C] mt-1">
                        {expert.qualifications} · Reg: {expert.registrationNumber}
                      </p>

                      <p className="text-xs text-[#5A645C] mt-3 line-clamp-3 leading-relaxed">
                        {expert.bio}
                      </p>
                    </div>

                    {/* Specialties Tags (Unboxed text with separators per constitution) */}
                    <div className="pt-2 text-xs text-[#5A645C] leading-snug">
                      <span className="font-semibold text-[#303832]">Specialties: </span>
                      {expert.specialties.join(' · ')}
                    </div>

                    <div className="pt-3 border-t border-[#E8DFD0] space-y-2">
                      <div className="flex items-center justify-between text-[11px] text-[#5A645C]">
                        <span>Languages: {expert.languages.join(', ')}</span>
                        <span className="capitalize">{expert.formats.join(' & ')}</span>
                      </div>

                      <div className="flex items-center gap-2 pt-1">
                        <button
                          onClick={() => onSelectExpert(expert)}
                          className="flex-1 border border-[#24483A] text-[#24483A] hover:bg-[#24483A] hover:text-white py-2.5 rounded-xl text-xs font-semibold transition-colors text-center"
                        >
                          View Full Profile
                        </button>
                        <button
                          onClick={() => onOpenBooking(undefined, expert.id)}
                          className="flex-1 bg-[#24483A] hover:bg-[#1A342A] text-white py-2.5 rounded-xl text-xs font-semibold transition-colors text-center shadow-xs"
                        >
                          Book Session
                        </button>
                      </div>
                    </div>

                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Individual Expert Modal Profile */}
      {selectedExpertModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-[#1A342A]/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#F7F4EC] rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-[#E8DFD0] relative max-h-[90vh] overflow-y-auto">
            
            <button
              onClick={() => onSelectExpert(null)}
              className="absolute top-5 right-5 p-2 text-[#5A645C] hover:text-[#303832] rounded-lg transition-colors"
              aria-label="Close expert profile modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex flex-col sm:flex-row gap-6 items-start">
              <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl overflow-hidden bg-[#E8DFD0] shrink-0 border border-[#E8DFD0]">
                <img
                  src={selectedExpertModal.imageUrl}
                  alt={selectedExpertModal.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 space-y-1.5">
                <span className="text-[11px] font-semibold text-[#A86C53] uppercase tracking-wider">
                  Verified Practitioner
                </span>
                <h3 className="font-serif text-3xl font-medium text-[#24483A]">
                  {selectedExpertModal.name}
                </h3>
                <p className="text-xs font-semibold text-[#303832]">
                  {selectedExpertModal.designation}
                </p>
                <p className="text-xs text-[#5A645C]">
                  {selectedExpertModal.qualifications}
                </p>
                <p className="text-[11px] text-[#24483A] font-medium">
                  Statutory Registration: {selectedExpertModal.registrationNumber}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-4 text-xs text-[#5A645C] leading-relaxed border-t border-[#E8DFD0] pt-6">
              <div>
                <h4 className="text-xs font-semibold text-[#303832] uppercase tracking-wider mb-1">
                  About & Background
                </h4>
                <p>{selectedExpertModal.bio}</p>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-[#303832] uppercase tracking-wider mb-1">
                  Clinical & Therapeutic Approach
                </h4>
                <p>{selectedExpertModal.approach}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 p-4 bg-white rounded-2xl border border-[#E8DFD0]">
                <div>
                  <span className="font-semibold text-[#303832] block">Consultation Fee</span>
                  <span>₹{selectedExpertModal.consultationFee.toLocaleString('en-IN')} (50-minute clinical session)</span>
                </div>
                <div>
                  <span className="font-semibold text-[#303832] block">Available Days</span>
                  <span>{selectedExpertModal.availableDays.join(', ')}</span>
                </div>
                <div>
                  <span className="font-semibold text-[#303832] block">Spoken Languages</span>
                  <span>{selectedExpertModal.languages.join(', ')}</span>
                </div>
                <div>
                  <span className="font-semibold text-[#303832] block">Location</span>
                  <span>{selectedExpertModal.location}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between pt-4 border-t border-[#E8DFD0]">
              <button
                onClick={() => onSelectExpert(null)}
                className="text-xs text-[#5A645C] hover:text-[#303832]"
              >
                Close Profile
              </button>
              <button
                onClick={() => {
                  const expId = selectedExpertModal.id;
                  onSelectExpert(null);
                  onOpenBooking(undefined, expId);
                }}
                className="bg-[#24483A] hover:bg-[#1A342A] text-white px-6 py-3 rounded-xl text-xs font-semibold transition-colors shadow-sm"
              >
                Book with {selectedExpertModal.name.split(' ')[0]}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
