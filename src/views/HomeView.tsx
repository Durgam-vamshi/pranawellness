import React from 'react';
import { ViewType, Product, Expert, Service } from '../types';
import { SERVICES_DATA, EXPERTS_DATA, WORKSHOPS_RETREATS_DATA, PRODUCTS_DATA, JOURNAL_ARTICLES_DATA, ASSET_IMAGES } from '../data/mockData';
import { ArrowRight, ShieldCheck, HeartHandshake, Sparkles, Check, Calendar, Video, MapPin, BookOpen, Clock, ShoppingBag } from 'lucide-react';

interface HomeViewProps {
  onNavigate: (view: ViewType) => void;
  onOpenBooking: (serviceId?: string, expertId?: string) => void;
  onAddToCart: (product: Product) => void;
  onSelectExpert: (expert: Expert) => void;
  onSelectArticle: (articleId: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigate,
  onOpenBooking,
  onAddToCart,
  onSelectExpert,
  onSelectArticle,
}) => {
  return (
    <div className="space-y-0">
      
      {/* 1. HERO SECTION: Editorial Split Layout */}
      <section className="relative overflow-hidden pt-8 pb-16 lg:py-20 border-b border-[#E8DFD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#24483A] tracking-wider uppercase bg-[#A8B8A0]/20 px-3.5 py-1.5 rounded-md">
                <span className="w-1.5 h-1.5 rounded-full bg-[#24483A]" />
                <span>A Calmer Mind. A More Balanced Life.</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-[#24483A] leading-[1.12] text-balance">
                Make space for a healthier mind.
              </h1>

              <p className="text-base sm:text-lg text-[#5A645C] max-w-xl leading-relaxed">
                Discover a more thoughtful approach to mental wellbeing with licensed psychologists, psychiatric consultations, restorative retreats, and daily wellness essentials designed around you.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <button
                  onClick={() => onOpenBooking()}
                  className="bg-[#24483A] hover:bg-[#1A342A] text-white px-7 py-3.5 rounded-xl text-sm font-semibold transition-all shadow-sm hover:shadow hover:-translate-y-0.5 flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <span>Book a Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => onNavigate('services')}
                  className="border border-[#24483A]/30 hover:border-[#24483A] text-[#24483A] bg-white/60 hover:bg-white px-6 py-3.5 rounded-xl text-sm font-semibold transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <span>Explore Our Services</span>
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="pt-6 border-t border-[#E8DFD0] grid grid-cols-3 gap-4 text-xs text-[#5A645C]">
                <div>
                  <span className="font-semibold text-[#24483A] block text-sm">RCI & Medical Board</span>
                  <span className="text-[11px]">Strictly verified clinicians</span>
                </div>
                <div>
                  <span className="font-semibold text-[#24483A] block text-sm">100% Confidential</span>
                  <span className="text-[11px]">Encrypted & HIPAA compliant</span>
                </div>
                <div>
                  <span className="font-semibold text-[#24483A] block text-sm">Dual Format</span>
                  <span className="text-[11px]">Online & In-Person Sanctuary</span>
                </div>
              </div>

            </div>

            {/* Right Hero Image Carrier */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-4/3 lg:aspect-5/6 bg-[#E8DFD0] border border-[#E8DFD0]">
                <img
                  src={ASSET_IMAGES.heroSanctuary}
                  alt="Praanawellcare contemporary peaceful mental health sanctuary"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-102"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#24483A]/70 via-transparent to-transparent" />
                
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-[#F7F4EC]/90 backdrop-blur-md border border-white/50 text-[#303832]">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#24483A]">
                    <span className="w-2 h-2 rounded-full bg-[#A8B8A0]" />
                    <span>The Indiranagar Sanctuary, Bengaluru</span>
                  </div>
                  <p className="text-xs text-[#5A645C] mt-1">
                    Biophilic design, soundproofed acoustic privacy suites, and tranquil consultation spaces.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* 2. BRAND INTRODUCTION & PHILOSOPHY PILLARS */}
      <section className="py-20 bg-[#FCFAF6] border-b border-[#E8DFD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-2xl mx-auto text-center space-y-3 mb-16">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#A86C53]">
              Our Philosophy
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#24483A] tracking-tight text-balance">
              Wellbeing is more than the absence of stress.
            </h2>
            <p className="text-sm text-[#5A645C] leading-relaxed">
              True emotional health is a living practice. Praanawellcare unites clinical excellence with everyday mindfulness, creating a continuum of care from acute relief to lifelong thriving.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Pillar 1 */}
            <div className="bg-[#F7F4EC] rounded-2xl p-8 border border-[#E8DFD0] hover:border-[#A8B8A0] transition-all space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#24483A] text-[#F7F4EC] flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-2xl font-medium text-[#24483A]">
                Professional Care
              </h3>
              <p className="text-xs text-[#5A645C] leading-relaxed">
                Connect with rigorously accredited clinical psychologists and psychiatrists. Evidence-based modalities including CBT, ACT, and trauma-informed somatic counselling.
              </p>
              <button
                onClick={() => onNavigate('services')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#24483A] hover:text-[#A86C53] transition-colors"
              >
                <span>Explore clinical modalities</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Pillar 2 */}
            <div className="bg-[#F7F4EC] rounded-2xl p-8 border border-[#E8DFD0] hover:border-[#A8B8A0] transition-all space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#24483A] text-[#F7F4EC] flex items-center justify-center">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-2xl font-medium text-[#24483A]">
                Everyday Wellbeing
              </h3>
              <p className="text-xs text-[#5A645C] leading-relaxed">
                Nurture your nervous system daily with clinical reflection journals, botanical pulse aromatherapies, and grounding meditation tools that integrate seamlessly into busy days.
              </p>
              <button
                onClick={() => onNavigate('shop')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#24483A] hover:text-[#A86C53] transition-colors"
              >
                <span>Browse wellness shop</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Pillar 3 */}
            <div className="bg-[#F7F4EC] rounded-2xl p-8 border border-[#E8DFD0] hover:border-[#A8B8A0] transition-all space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#24483A] text-[#F7F4EC] flex items-center justify-center">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-2xl font-medium text-[#24483A]">
                Meaningful Experiences
              </h3>
              <p className="text-xs text-[#5A645C] leading-relaxed">
                Step outside the digital noise. Join restorative nature retreats in Coorg and Rishikesh, or bring empathetic mental health workshops into your workplace or campus.
              </p>
              <button
                onClick={() => onNavigate('workshops')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#24483A] hover:text-[#A86C53] transition-colors"
              >
                <span>View retreat calendar</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>

        </div>
      </section>


      {/* 3. EXPLORE OUR SERVICES: 6 Comprehensive Cards */}
      <section className="py-20 border-b border-[#E8DFD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#A86C53]">
                Clinical & Preventive Offerings
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#24483A] tracking-tight mt-1">
                Care thoughtfully designed around you.
              </h2>
            </div>
            <button
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#24483A] hover:text-[#A86C53] transition-colors self-start md:self-auto"
            >
              <span>View detailed service guides</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_DATA.map((service) => (
              <div
                key={service.id}
                className="bg-[#FCFAF6] rounded-2xl border border-[#E8DFD0] overflow-hidden flex flex-col hover:border-[#A8B8A0] hover:shadow-md transition-all group"
              >
                <div className="h-44 bg-[#E8DFD0] overflow-hidden relative">
                  <img
                    src={service.imageFallback}
                    alt={service.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 bg-[#F7F4EC]/90 backdrop-blur-xs text-[11px] font-semibold text-[#24483A] px-2.5 py-1 rounded-md">
                    {service.formats.includes('in_person') ? 'Online & In-Person' : 'Online Only'}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-serif text-xl font-medium text-[#24483A]">
                      {service.title}
                    </h3>
                    <p className="text-xs text-[#5A645C] mt-1.5 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E8DFD0] flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase text-[#5A645C] block">Duration / Fee</span>
                      <span className="text-xs font-semibold text-[#303832]">
                        {service.sessionDuration} · From ₹{service.startingFee.toLocaleString('en-IN')}
                      </span>
                    </div>

                    <button
                      onClick={() => onOpenBooking(service.id)}
                      className="bg-[#24483A] hover:bg-[#1A342A] text-white px-3.5 py-2 rounded-lg text-xs font-medium transition-colors"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* 4. MEET OUR PROFESSIONALS */}
      <section className="py-20 bg-[#FCFAF6] border-b border-[#E8DFD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#A86C53]">
                Clinical Faculty
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#24483A] tracking-tight mt-1">
                Care begins with the right connection.
              </h2>
              <p className="text-xs text-[#5A645C] mt-2 max-w-xl">
                Every practitioner at Praanawellcare holds verified statutory registration, postgraduate credentials from premier institutions, and adheres to strict ethical non-judgment.
              </p>
            </div>
            <button
              onClick={() => onNavigate('experts')}
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#24483A] hover:text-[#A86C53] transition-colors self-start md:self-auto"
            >
              <span>View full directory & filters</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {EXPERTS_DATA.map((expert) => (
              <div
                key={expert.id}
                className="bg-[#F7F4EC] rounded-2xl border border-[#E8DFD0] overflow-hidden flex flex-col hover:border-[#24483A] transition-all group"
              >
                <div className="aspect-4/3 bg-[#E8DFD0] overflow-hidden relative">
                  <img
                    src={expert.imageUrl}
                    alt={expert.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
                  />
                  <div className="absolute top-2.5 right-2.5 bg-[#24483A] text-white text-[10px] font-medium px-2 py-0.5 rounded">
                    Verified
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <h3 className="font-serif text-lg font-medium text-[#24483A]">
                      {expert.name}
                    </h3>
                    <p className="text-xs font-medium text-[#A86C53] mt-0.5">
                      {expert.designation}
                    </p>
                    <p className="text-[11px] text-[#5A645C] mt-1">
                      {expert.qualifications}
                    </p>
                    <p className="text-[10px] text-[#5A645C] mt-0.5">
                      Reg: {expert.registrationNumber}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#E8DFD0] space-y-2">
                    <div className="text-[11px] text-[#5A645C]">
                      <span>Languages: </span>
                      <strong className="text-[#303832] font-normal">{expert.languages.join(', ')}</strong>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onSelectExpert(expert)}
                        className="flex-1 border border-[#24483A] text-[#24483A] hover:bg-[#24483A] hover:text-white py-2 rounded-lg text-xs font-semibold transition-colors"
                      >
                        Profile
                      </button>
                      <button
                        onClick={() => onOpenBooking(undefined, expert.id)}
                        className="flex-1 bg-[#24483A] hover:bg-[#1A342A] text-white py-2 rounded-lg text-xs font-semibold transition-colors"
                      >
                        Consult
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* 5. OUR APPROACH: 4-PILLAR JOURNEY */}
      <section className="py-20 border-b border-[#E8DFD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-2xl mx-auto text-center space-y-3 mb-16">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#A86C53]">
              The Praanawellcare Journey
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#24483A] tracking-tight">
              A thoughtful path to sustained equilibrium.
            </h2>
            <p className="text-xs sm:text-sm text-[#5A645C]">
              Every person's emotional blueprint is distinct. We replace rigid formulas with an unhurried, collaborative journey.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Step 1 */}
            <div className="p-6 bg-[#FCFAF6] rounded-2xl border border-[#E8DFD0] relative space-y-3">
              <span className="font-serif text-3xl font-semibold text-[#A8B8A0]">01</span>
              <h3 className="font-serif text-xl font-medium text-[#24483A]">
                Understand
              </h3>
              <p className="text-xs text-[#5A645C] leading-relaxed">
                We begin with a gentle, comprehensive intake to understand your personal context, biological indicators, and emotional goals without rushing to labels.
              </p>
            </div>

            {/* Step 2 */}
            <div className="p-6 bg-[#FCFAF6] rounded-2xl border border-[#E8DFD0] relative space-y-3">
              <span className="font-serif text-3xl font-semibold text-[#A8B8A0]">02</span>
              <h3 className="font-serif text-xl font-medium text-[#24483A]">
                Connect
              </h3>
              <p className="text-xs text-[#5A645C] leading-relaxed">
                Pair with an accredited psychologist or psychiatrist whose clinical expertise, communication cadence, and language align with your needs.
              </p>
            </div>

            {/* Step 3 */}
            <div className="p-6 bg-[#FCFAF6] rounded-2xl border border-[#E8DFD0] relative space-y-3">
              <span className="font-serif text-3xl font-semibold text-[#A8B8A0]">03</span>
              <h3 className="font-serif text-xl font-medium text-[#24483A]">
                Support
              </h3>
              <p className="text-xs text-[#5A645C] leading-relaxed">
                Engage in safe, evidence-grounded sessions, complemented by nervous system regulation tools, guided reflection, and practical micro-habits.
              </p>
            </div>

            {/* Step 4 */}
            <div className="p-6 bg-[#FCFAF6] rounded-2xl border border-[#E8DFD0] relative space-y-3">
              <span className="font-serif text-3xl font-semibold text-[#A8B8A0]">04</span>
              <h3 className="font-serif text-xl font-medium text-[#24483A]">
                Grow
              </h3>
              <p className="text-xs text-[#5A645C] leading-relaxed">
                Develop emotional resilience, autonomous coping architectures, and self-compassion that serve you far beyond the therapy room.
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* 6. RETREATS & WORKSHOPS HIGHLIGHT */}
      <section className="py-20 bg-[#FCFAF6] border-b border-[#E8DFD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-5 space-y-5">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#A86C53]">
                Upcoming Immersions
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#24483A] tracking-tight">
                Experiences that bring wellbeing into everyday life.
              </h2>
              <p className="text-xs sm:text-sm text-[#5A645C] leading-relaxed">
                Our restorative nature retreats and corporate programs offer deliberate spaces to step off the treadmill of hyper-productivity, re-ground in nature, and build emotional longevity.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#24483A] shrink-0 mt-0.5" />
                  <span className="text-xs text-[#303832]">
                    <strong>The Silent Canopy Retreat:</strong> 4 days in Coorg foothills with guided somatic sessions & digital detox.
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#24483A] shrink-0 mt-0.5" />
                  <span className="text-xs text-[#303832]">
                    <strong>Corporate Resiliency Masterclasses:</strong> Burnout prevention and psychological safety workshops for high-growth teams.
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#24483A] shrink-0 mt-0.5" />
                  <span className="text-xs text-[#303832]">
                    <strong>Student Exam Confidence:</strong> Academic emotional hygiene workshops for high school and university students.
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => onNavigate('workshops')}
                  className="bg-[#24483A] hover:bg-[#1A342A] text-white px-6 py-3 rounded-xl text-xs font-semibold inline-flex items-center gap-2 transition-colors"
                >
                  <span>Explore Upcoming Programs</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative rounded-3xl overflow-hidden shadow-lg aspect-16/9 bg-[#E8DFD0] border border-[#E8DFD0]">
                <img
                  src={ASSET_IMAGES.retreatNature}
                  alt="Coorg foothills nature retreat meditation deck"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#24483A]/80 via-black/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="text-[11px] font-semibold text-[#A8B8A0] uppercase tracking-wider">
                    Next Retreat Cohort · Nov 12–15, 2026
                  </span>
                  <h3 className="font-serif text-2xl font-medium mt-1">
                    The Silent Canopy: A Restorative Nervous System Retreat
                  </h3>
                  <p className="text-xs text-[#F7F4EC]/80 mt-1 max-w-lg">
                    Limited to 14 participants for deep somatic rest, cedar cottage accommodation, and mindful forest walks.
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>


      {/* 7. WELLNESS SHOP PREVIEW */}
      <section className="py-20 border-b border-[#E8DFD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#A86C53]">
                The Wellness Collection
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#24483A] tracking-tight mt-1">
                Bring a little wellbeing into your everyday.
              </h2>
              <p className="text-xs text-[#5A645C] mt-2 max-w-xl">
                Tactile, plastic-free essentials crafted to anchor mindful morning rituals and evening nervous system wind-down.
              </p>
            </div>
            <button
              onClick={() => onNavigate('shop')}
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#24483A] hover:text-[#A86C53] transition-colors self-start md:self-auto"
            >
              <span>Explore all products</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRODUCTS_DATA.slice(0, 3).map((product) => (
              <div
                key={product.id}
                className="bg-[#FCFAF6] rounded-2xl border border-[#E8DFD0] overflow-hidden flex flex-col hover:border-[#A8B8A0] transition-all group"
              >
                <div className="aspect-4/3 bg-[#E8DFD0] overflow-hidden relative">
                  {product.imageUrl ? (
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xs text-[#5A645C]">
                      Praanawellcare
                    </div>
                  )}
                  {product.badge && (
                    <div className="absolute top-3 left-3 bg-[#24483A] text-white text-[10px] font-medium px-2 py-0.5 rounded">
                      {product.badge}
                    </div>
                  )}
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <span className="text-[10px] text-[#A86C53] uppercase font-semibold">
                      {product.categoryLabel}
                    </span>
                    <h3 className="font-serif text-lg font-medium text-[#24483A] mt-0.5">
                      {product.name}
                    </h3>
                    <p className="text-xs text-[#5A645C] mt-1 line-clamp-2">
                      {product.shortDescription}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E8DFD0] flex items-center justify-between">
                    <div>
                      <span className="text-xs font-semibold text-[#303832]">
                        ₹{product.price.toLocaleString('en-IN')}
                      </span>
                      {product.originalPrice && (
                        <span className="text-[11px] text-[#5A645C] line-through ml-2">
                          ₹{product.originalPrice.toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => onAddToCart(product)}
                      className="bg-[#24483A] hover:bg-[#1A342A] text-white px-4 py-2 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Add to Basket</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* 8. THE PRAANAWELLCARE JOURNAL PREVIEW */}
      <section className="py-20 bg-[#FCFAF6] border-b border-[#E8DFD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#A86C53]">
                The Praanawellcare Journal
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#24483A] tracking-tight mt-1">
                A healthier perspective starts with understanding.
              </h2>
              <p className="text-xs text-[#5A645C] mt-2 max-w-xl">
                Essays, clinical explainers, and practical cognitive frameworks written and reviewed by licensed psychologists.
              </p>
            </div>
            <button
              onClick={() => onNavigate('journal')}
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#24483A] hover:text-[#A86C53] transition-colors self-start md:self-auto"
            >
              <span>Explore all articles</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {JOURNAL_ARTICLES_DATA.map((article) => (
              <article
                key={article.id}
                onClick={() => onSelectArticle(article.id)}
                className="bg-[#F7F4EC] rounded-2xl border border-[#E8DFD0] overflow-hidden flex flex-col hover:border-[#24483A] cursor-pointer transition-all group"
              >
                <div className="aspect-16/9 bg-[#E8DFD0] overflow-hidden">
                  <img
                    src={article.featuredImage}
                    alt={article.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center gap-2 text-[11px] text-[#5A645C]">
                      <span>{article.category}</span>
                      <span>·</span>
                      <span>{article.readingTimeMinutes} min read</span>
                    </div>

                    <h3 className="font-serif text-xl font-medium text-[#24483A] mt-2 group-hover:text-[#A86C53] transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-xs text-[#5A645C] mt-2 line-clamp-3 leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E8DFD0] text-[11px] text-[#5A645C] flex items-center justify-between">
                    <span>By {article.author}</span>
                    <span className="text-[#24483A] font-medium flex items-center gap-1">
                      Read Essay <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>


      {/* 9. FINAL REASSURING CALL TO ACTION */}
      <section className="py-24 bg-[#24483A] text-[#F7F4EC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#A8B8A0]">
            Begin Your Practice
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-balance">
            Your wellbeing deserves a little space.
          </h2>
          <p className="text-sm sm:text-base text-[#DCE5D8] max-w-xl mx-auto leading-relaxed">
            Whether you are taking your very first step into therapy, exploring psychiatric guidance, or seeking restorative retreat experiences, we are here to support your journey.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => onOpenBooking()}
              className="w-full sm:w-auto bg-[#F7F4EC] hover:bg-white text-[#24483A] px-8 py-3.5 rounded-xl text-xs font-semibold transition-all shadow-md"
            >
              Book a Consultation
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="w-full sm:w-auto border border-[#A8B8A0] hover:bg-[#1A342A] text-[#F7F4EC] px-8 py-3.5 rounded-xl text-xs font-semibold transition-colors"
            >
              Contact Our Concierge
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
