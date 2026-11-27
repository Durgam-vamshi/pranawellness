import React from 'react';
import { ViewType } from '../types';
import { ASSET_IMAGES } from '../data/mockData';
import { ShieldCheck, Heart, Award, Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';

interface AboutViewProps {
  onNavigate: (view: ViewType) => void;
  onOpenBooking: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onNavigate, onOpenBooking }) => {
  const coreValues = [
    {
      title: 'Compassion Without Judgment',
      description: 'We believe human vulnerability is not a pathology to be fixed, but a natural dimension of living that deserves empathy and deep respect.',
    },
    {
      title: 'Rigorous Professional Integrity',
      description: 'Every clinician holds certified statutory registrations (RCI, Medical Council, APA). We hold ourselves to uncompromising clinical standards and continuous supervision.',
    },
    {
      title: 'Respect for Individual Autonomy',
      description: 'There are no universal formulas for emotional wellbeing. We co-design treatment plans that respect your culture, lived values, and personal cadence.',
    },
    {
      title: 'Sacred Confidentiality & Safety',
      description: 'From encrypted tele-health systems to acoustic soundproofing in our physical sanctuaries, your privacy is inviolable.',
    },
    {
      title: 'Integrated Mind-Body Understanding',
      description: 'Mental health is biological, emotional, and relational. We integrate neurobiology, somatic grounding, and reflective practices into a coherent continuum.',
    },
    {
      title: 'Continuous Supervision & Ethics',
      description: 'Our clinicians engage in regular peer consultation and peer-reviewed supervision to ensure ethical, culturally attuned, and updated clinical care.',
    },
  ];

  return (
    <div className="space-y-0">
      
      {/* Editorial Header */}
      <section className="py-16 sm:py-24 border-b border-[#E8DFD0] bg-[#FCFAF6]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#A86C53]">
            About Praanawellcare
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-[#24483A] text-balance">
            A sanctuary where clinical rigor meets human warmth.
          </h1>
          <p className="text-base sm:text-lg text-[#5A645C] max-w-2xl mx-auto leading-relaxed pt-2">
            Praanawellcare was founded on a simple observation: conventional mental healthcare is often fragmented, sterile, and intimidating, while superficial lifestyle trends lack therapeutic depth. We exist to unite both.
          </p>
        </div>
      </section>

      {/* Story & Genesis Split */}
      <section className="py-20 border-b border-[#E8DFD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#A86C53]">
                Our Genesis
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#24483A] tracking-tight">
                Why we created Praanawellcare
              </h2>
              <div className="space-y-4 text-sm text-[#5A645C] leading-relaxed">
                <p>
                  In ancient traditions, <em>Prana</em> represents the vital life force—the steady breath that sustains conscious existence. In modern urban life, this breath is frequently constricted by relentless deadlines, sensory overload, and emotional isolation.
                </p>
                <p>
                  Too often, seeking mental healthcare in India feels like navigating a medical labyrinth of cold waiting rooms, hurried prescriptions, and persistent social stigma. Alternatively, people turn to generic wellness apps that offer temporary relief without professional clinical guidance.
                </p>
                <p>
                  Praanawellcare bridges this divide. We built a welcoming, nature-inspired ecosystem where individuals can consult top-tier clinical psychologists and psychiatrists with the same dignity and aesthetic care as stepping into a restorative retreat.
                </p>
              </div>

              <div className="p-4 bg-[#FCFAF6] rounded-xl border border-[#E8DFD0] text-xs text-[#24483A] space-y-1">
                <strong>Our Proposed Mission:</strong>
                <p className="text-[#5A645C]">
                  To make professional mental healthcare and everyday wellbeing practices approachable, dignified, and enduring.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden shadow-lg aspect-4/3 bg-[#E8DFD0] border border-[#E8DFD0]">
                <img
                  src={ASSET_IMAGES.therapyRoom}
                  alt="Praanawellcare consultation room"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Mission & Vision Cards */}
      <section className="py-20 bg-[#FCFAF6] border-b border-[#E8DFD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 rounded-2xl bg-[#F7F4EC] border border-[#E8DFD0] space-y-4">
              <div className="w-10 h-10 rounded-xl bg-[#24483A] text-white flex items-center justify-center">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-2xl font-medium text-[#24483A]">
                Our Clinical Mission
              </h3>
              <p className="text-xs sm:text-sm text-[#5A645C] leading-relaxed">
                To dismantle stigma through evidence-based psychotherapy, compassionate psychiatric evaluations, and preventative education—creating safe spaces where people develop lasting emotional sovereignty.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-[#F7F4EC] border border-[#E8DFD0] space-y-4">
              <div className="w-10 h-10 rounded-xl bg-[#24483A] text-white flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-2xl font-medium text-[#24483A]">
                Our Long-Term Vision
              </h3>
              <p className="text-xs sm:text-sm text-[#5A645C] leading-relaxed">
                To create a society where tending to mental wellbeing is viewed with the same natural ease and cultural reverence as honoring physical fitness, nutrition, and restorative rest.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Core Values Grid */}
      <section className="py-20 border-b border-[#E8DFD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-2xl mx-auto text-center space-y-3 mb-16">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#A86C53]">
              Ethical Foundations
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#24483A] tracking-tight">
              Values that anchor our care
            </h2>
            <p className="text-xs text-[#5A645C]">
              These non-negotiable principles govern every session, workshop, and retreat we deliver.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreValues.map((val, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#FCFAF6] border border-[#E8DFD0] hover:border-[#A8B8A0] transition-all space-y-3"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#24483A]" />
                  <h3 className="font-serif text-lg font-medium text-[#24483A]">
                    {val.title}
                  </h3>
                </div>
                <p className="text-xs text-[#5A645C] leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Clinical Governance Section */}
      <section className="py-20 bg-[#24483A] text-[#F7F4EC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#A8B8A0]">
            Clinical Governance & Safety
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight">
            Practicing with unwavering ethical boundaries
          </h2>
          <p className="text-xs sm:text-sm text-[#DCE5D8] leading-relaxed max-w-2xl mx-auto">
            We do not use automated bots to assess clients. Every clinical consultation is conducted one-on-one by appropriately registered mental health professionals. We hold clear protocols for escalation, crisis referral, and inter-clinician case supervision.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => onNavigate('experts')}
              className="bg-[#F7F4EC] hover:bg-white text-[#24483A] px-7 py-3 rounded-xl text-xs font-semibold transition-colors"
            >
              Meet Our Clinical Faculty
            </button>
            <button
              onClick={onOpenBooking}
              className="border border-[#A8B8A0] hover:bg-[#1A342A] text-[#F7F4EC] px-7 py-3 rounded-xl text-xs font-semibold transition-colors"
            >
              Book a Consultation
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
