import React, { useState, useEffect } from 'react';
import { Expert, Service, BookingRequest } from '../types';
import { SERVICES_DATA, EXPERTS_DATA } from '../data/mockData';
import { X, CheckCircle2, Calendar, Clock, Video, MapPin, User, ArrowRight, ArrowLeft, Shield } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedServiceId?: string;
  preselectedExpertId?: string;
  onBookingSubmitted: (booking: BookingRequest) => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  preselectedServiceId,
  preselectedExpertId,
  onBookingSubmitted,
}) => {
  const [step, setStep] = useState<number>(1);
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    preselectedServiceId || 'individual-therapy'
  );
  const [selectedFormat, setSelectedFormat] = useState<'online' | 'in_person'>('online');
  const [selectedExpertId, setSelectedExpertId] = useState<string>(
    preselectedExpertId || 'auto_match'
  );
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedSlot, setSelectedSlot] = useState<string>('11:00 AM');
  
  // Patient details
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [notes, setNotes] = useState('');
  const [attendedTherapyBefore, setAttendedTherapyBefore] = useState<'yes' | 'no'>('no');
  const [hasConsent, setHasConsent] = useState(false);

  // Completed booking
  const [confirmedBooking, setConfirmedBooking] = useState<BookingRequest | null>(null);

  useEffect(() => {
    if (preselectedServiceId) setSelectedServiceId(preselectedServiceId);
    if (preselectedExpertId) setSelectedExpertId(preselectedExpertId);
  }, [preselectedServiceId, preselectedExpertId]);

  if (!isOpen) return null;

  const currentService = SERVICES_DATA.find((s) => s.id === selectedServiceId) || SERVICES_DATA[0];
  const chosenExpert = EXPERTS_DATA.find((e) => e.id === selectedExpertId);

  const availableSlots = [
    '09:30 AM',
    '11:00 AM',
    '02:30 PM',
    '04:00 PM',
    '05:30 PM',
    '07:00 PM',
  ];

  // Generate 7 upcoming dates
  const upcomingDates = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i + 1);
    return {
      iso: d.toISOString().split('T')[0],
      displayDay: d.toLocaleDateString('en-US', { weekday: 'short' }),
      displayDate: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    };
  });

  const handleNextStep = () => {
    if (step === 3 && !selectedDate) {
      setSelectedDate(upcomingDates[0].iso);
    }
    setStep(step + 1);
  };

  const handlePreviousStep = () => {
    setStep(Math.max(1, step - 1));
  };

  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone) return;

    const newBooking: BookingRequest = {
      id: `PRAANA-${Math.floor(1000 + Math.random() * 9000)}-${new Date().getFullYear()}`,
      createdAt: new Date().toISOString(),
      serviceId: selectedServiceId,
      serviceTitle: currentService.title,
      expertId: selectedExpertId === 'auto_match' ? undefined : selectedExpertId,
      expertName: chosenExpert ? chosenExpert.name : 'Best Fit Clinician Assigned by Intake Lead',
      format: selectedFormat,
      preferredDate: selectedDate || upcomingDates[0].iso,
      preferredTimeSlot: selectedSlot,
      patientName: name,
      patientEmail: email,
      patientPhone: phone,
      patientCity: city || 'Bengaluru',
      notes,
      status: 'pending_confirmation',
    };

    onBookingSubmitted(newBooking);
    setConfirmedBooking(newBooking);
    setStep(5); // Success confirmation step
  };

  const handleResetAndClose = () => {
    setStep(1);
    setConfirmedBooking(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#1A342A]/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#F7F4EC] rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-[#E8DFD0] relative animate-in fade-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          onClick={handleResetAndClose}
          className="absolute top-5 right-5 p-2 text-[#5A645C] hover:text-[#303832] rounded-lg transition-colors"
          aria-label="Close booking modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        {!confirmedBooking && (
          <div className="mb-6 pb-4 border-b border-[#E8DFD0]">
            <span className="text-[#A86C53] text-xs font-semibold uppercase tracking-wider">
              Step {step} of 4 · Consultation Intake
            </span>
            <h3 className="font-serif text-2xl font-medium text-[#24483A] mt-0.5">
              Make space for your wellbeing
            </h3>
            <p className="text-xs text-[#5A645C] mt-1">
              Select your consultation preferences. All scheduling is handled with strict medical confidentiality.
            </p>
          </div>
        )}

        {/* Step 1: Service & Format */}
        {step === 1 && (
          <div className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-[#303832] uppercase tracking-wider mb-2">
                1. Select Consultation Service
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SERVICES_DATA.map((srv) => (
                  <button
                    key={srv.id}
                    type="button"
                    onClick={() => setSelectedServiceId(srv.id)}
                    className={`p-3.5 rounded-xl border text-left transition-all ${
                      selectedServiceId === srv.id
                        ? 'bg-white border-[#24483A] ring-1 ring-[#24483A] shadow-xs'
                        : 'bg-white/60 border-[#E8DFD0] hover:border-[#A8B8A0]'
                    }`}
                  >
                    <div className="font-semibold text-xs text-[#24483A]">{srv.title}</div>
                    <p className="text-[11px] text-[#5A645C] mt-1 line-clamp-2">{srv.subtitle}</p>
                    <div className="text-[11px] font-medium text-[#A86C53] mt-2">
                      Starting at ₹{srv.startingFee.toLocaleString('en-IN')}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#303832] uppercase tracking-wider mb-2">
                2. Choose Consultation Format
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedFormat('online')}
                  className={`p-3.5 rounded-xl border text-left flex items-start gap-3 transition-all ${
                    selectedFormat === 'online'
                      ? 'bg-white border-[#24483A] ring-1 ring-[#24483A]'
                      : 'bg-white/60 border-[#E8DFD0]'
                  }`}
                >
                  <Video className="w-5 h-5 text-[#24483A] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-xs text-[#303832]">Online Tele-health</div>
                    <p className="text-[11px] text-[#5A645C] mt-0.5">
                      Encrypted HD video call from any quiet, private space.
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedFormat('in_person')}
                  className={`p-3.5 rounded-xl border text-left flex items-start gap-3 transition-all ${
                    selectedFormat === 'in_person'
                      ? 'bg-white border-[#24483A] ring-1 ring-[#24483A]'
                      : 'bg-white/60 border-[#E8DFD0]'
                  }`}
                >
                  <MapPin className="w-5 h-5 text-[#24483A] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-xs text-[#303832]">In-Person Sanctuary</div>
                    <p className="text-[11px] text-[#5A645C] mt-0.5">
                      Indiranagar Sanctuary, Bengaluru (Acoustic privacy).
                    </p>
                  </div>
                </button>
              </div>
            </div>

            <div className="flex justify-end pt-3">
              <button
                type="button"
                onClick={handleNextStep}
                className="bg-[#24483A] hover:bg-[#1A342A] text-white px-5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors"
              >
                <span>Continue to Practitioner</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Practitioner Selection */}
        {step === 2 && (
          <div className="space-y-4">
            <label className="block text-xs font-semibold text-[#303832] uppercase tracking-wider mb-2">
              Select Qualified Practitioner
            </label>

            <button
              type="button"
              onClick={() => setSelectedExpertId('auto_match')}
              className={`w-full p-4 rounded-xl border text-left transition-all ${
                selectedExpertId === 'auto_match'
                  ? 'bg-white border-[#24483A] ring-1 ring-[#24483A] shadow-xs'
                  : 'bg-white/60 border-[#E8DFD0] hover:border-[#A8B8A0]'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-semibold text-[#24483A]">
                    Recommend the best match for me (Intake Triage)
                  </span>
                  <p className="text-xs text-[#5A645C] mt-0.5">
                    Our Clinical Director reviews your primary concerns and pairs you with the practitioner with optimal specialization.
                  </p>
                </div>
                <span className="text-[11px] bg-[#A8B8A0]/20 text-[#24483A] px-2.5 py-1 rounded-md font-medium">
                  Recommended
                </span>
              </div>
            </button>

            <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
              {EXPERTS_DATA.map((exp) => (
                <button
                  key={exp.id}
                  type="button"
                  onClick={() => setSelectedExpertId(exp.id)}
                  className={`w-full p-3.5 rounded-xl border text-left flex items-start gap-3 transition-all ${
                    selectedExpertId === exp.id
                      ? 'bg-white border-[#24483A] ring-1 ring-[#24483A]'
                      : 'bg-white/60 border-[#E8DFD0] hover:border-[#A8B8A0]'
                  }`}
                >
                  <img
                    src={exp.imageUrl}
                    alt={exp.name}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-full object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-semibold text-[#303832]">{exp.name}</h4>
                      <span className="text-[11px] font-medium text-[#A86C53]">
                        ₹{exp.consultationFee.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#5A645C]">{exp.designation}</p>
                    <p className="text-[10px] text-[#24483A] mt-1 font-medium">
                      Languages: {exp.languages.join(', ')} · Reg: {exp.registrationNumber}
                    </p>
                  </div>
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-[#E8DFD0]">
              <button
                type="button"
                onClick={handlePreviousStep}
                className="text-xs text-[#5A645C] hover:text-[#303832] flex items-center gap-1.5"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>
              <button
                type="button"
                onClick={handleNextStep}
                className="bg-[#24483A] hover:bg-[#1A342A] text-white px-5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors"
              >
                <span>Continue to Date & Time</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Date & Slot */}
        {step === 3 && (
          <div className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-[#303832] uppercase tracking-wider mb-2">
                Select Preferred Date
              </label>
              <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                {upcomingDates.map((item) => (
                  <button
                    key={item.iso}
                    type="button"
                    onClick={() => setSelectedDate(item.iso)}
                    className={`p-2.5 rounded-xl border text-center transition-all ${
                      (selectedDate || upcomingDates[0].iso) === item.iso
                        ? 'bg-[#24483A] text-white border-[#24483A]'
                        : 'bg-white/60 border-[#E8DFD0] text-[#303832] hover:border-[#A8B8A0]'
                    }`}
                  >
                    <div className="text-[10px] uppercase font-medium">{item.displayDay}</div>
                    <div className="text-xs font-semibold mt-0.5">{item.displayDate}</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#303832] uppercase tracking-wider mb-2">
                Select Time Slot (IST)
              </label>
              <div className="grid grid-cols-3 gap-2">
                {availableSlots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedSlot(slot)}
                    className={`py-2 px-3 rounded-lg border text-xs font-medium transition-all ${
                      selectedSlot === slot
                        ? 'bg-[#24483A] text-white border-[#24483A]'
                        : 'bg-white/60 border-[#E8DFD0] text-[#303832] hover:border-[#A8B8A0]'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-3 bg-[#E8DFD0]/40 rounded-xl text-xs text-[#5A645C] flex items-start gap-2">
              <Clock className="w-4 h-4 text-[#24483A] shrink-0 mt-0.5" />
              <span>
                Standard consultation is 50 minutes. You may reschedule up to 24 hours in advance with zero penalty.
              </span>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-[#E8DFD0]">
              <button
                type="button"
                onClick={handlePreviousStep}
                className="text-xs text-[#5A645C] hover:text-[#303832] flex items-center gap-1.5"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>
              <button
                type="button"
                onClick={handleNextStep}
                className="bg-[#24483A] hover:bg-[#1A342A] text-white px-5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors"
              >
                <span>Continue to Your Details</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Contact & Intake info */}
        {step === 4 && (
          <form onSubmit={handleSubmitBooking} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-[#303832] mb-1">
                  Full Legal Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Ananya Rao"
                  className="w-full bg-white border border-[#E8DFD0] px-3 py-2 rounded-lg text-xs focus:outline-none focus:border-[#24483A]"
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
                  placeholder="ananya@example.com"
                  className="w-full bg-white border border-[#E8DFD0] px-3 py-2 rounded-lg text-xs focus:outline-none focus:border-[#24483A]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-[#303832] mb-1">
                  WhatsApp Mobile Number *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98450 12345"
                  className="w-full bg-white border border-[#E8DFD0] px-3 py-2 rounded-lg text-xs focus:outline-none focus:border-[#24483A]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#303832] mb-1">
                  City of Residence *
                </label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Bengaluru"
                  className="w-full bg-white border border-[#E8DFD0] px-3 py-2 rounded-lg text-xs focus:outline-none focus:border-[#24483A]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#303832] mb-1">
                Have you attended therapy before?
              </label>
              <div className="flex gap-4 text-xs">
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="radio"
                    name="therapyBefore"
                    checked={attendedTherapyBefore === 'no'}
                    onChange={() => setAttendedTherapyBefore('no')}
                  />
                  <span>No, this will be my first time</span>
                </label>
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="radio"
                    name="therapyBefore"
                    checked={attendedTherapyBefore === 'yes'}
                    onChange={() => setAttendedTherapyBefore('yes')}
                  />
                  <span>Yes, I have attended previously</span>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#303832] mb-1">
                What brings you to seek support today? (Optional & confidential)
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Work stress, sleep disruption, anxiety around life transition..."
                className="w-full bg-white border border-[#E8DFD0] px-3 py-2 rounded-lg text-xs focus:outline-none focus:border-[#24483A]"
              />
            </div>

            <div className="flex items-start gap-2 pt-1">
              <input
                type="checkbox"
                id="booking-consent"
                required
                checked={hasConsent}
                onChange={(e) => setHasConsent(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-[#E8DFD0] text-[#24483A] focus:ring-0 cursor-pointer"
              />
              <label htmlFor="booking-consent" className="text-[11px] text-[#5A645C] leading-snug cursor-pointer select-none">
                I understand this is an appointment reservation subject to clinical confirmation. I acknowledge the privacy notice and medical disclaimer.
              </label>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-[#E8DFD0]">
              <button
                type="button"
                onClick={handlePreviousStep}
                className="text-xs text-[#5A645C] hover:text-[#303832] flex items-center gap-1.5"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>
              <button
                type="submit"
                disabled={!hasConsent}
                className="bg-[#24483A] hover:bg-[#1A342A] disabled:opacity-50 text-white px-6 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors"
              >
                <span>Confirm Consultation Request</span>
                <CheckCircle2 className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}

        {/* Step 5: Confirmation Success Screen */}
        {step === 5 && confirmedBooking && (
          <div className="py-4 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#A8B8A0]/30 text-[#24483A] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div>
              <span className="text-xs font-semibold text-[#A86C53] uppercase tracking-wider">
                Consultation Request Received
              </span>
              <h3 className="font-serif text-2xl font-medium text-[#24483A] mt-1">
                Your space has been held
              </h3>
              <p className="text-xs text-[#5A645C] max-w-md mx-auto mt-1 leading-relaxed">
                Reference ID: <strong className="text-[#24483A] font-semibold">{confirmedBooking.id}</strong>. Our clinical intake coordinator will confirm your session link and calendar invite via WhatsApp and email.
              </p>
            </div>

            <div className="p-4 bg-white rounded-xl border border-[#E8DFD0] text-left max-w-md mx-auto text-xs space-y-2">
              <div className="flex justify-between border-b border-[#E8DFD0]/60 pb-1.5">
                <span className="text-[#5A645C]">Service:</span>
                <span className="font-semibold text-[#303832]">{confirmedBooking.serviceTitle}</span>
              </div>
              <div className="flex justify-between border-b border-[#E8DFD0]/60 pb-1.5">
                <span className="text-[#5A645C]">Format:</span>
                <span className="font-semibold text-[#303832] capitalize">
                  {confirmedBooking.format === 'online' ? 'Online Tele-health' : 'Indiranagar Sanctuary'}
                </span>
              </div>
              <div className="flex justify-between border-b border-[#E8DFD0]/60 pb-1.5">
                <span className="text-[#5A645C]">Practitioner:</span>
                <span className="font-semibold text-[#303832]">{confirmedBooking.expertName}</span>
              </div>
              <div className="flex justify-between border-b border-[#E8DFD0]/60 pb-1.5">
                <span className="text-[#5A645C]">Slot:</span>
                <span className="font-semibold text-[#303832]">
                  {confirmedBooking.preferredDate} at {confirmedBooking.preferredTimeSlot} IST
                </span>
              </div>
              <div className="flex justify-between pt-0.5">
                <span className="text-[#5A645C]">Client:</span>
                <span className="font-medium text-[#303832]">{confirmedBooking.patientName} ({confirmedBooking.patientEmail})</span>
              </div>
            </div>

            <div className="p-3 bg-[#E8DFD0]/30 rounded-xl text-[11px] text-[#5A645C] max-w-md mx-auto">
              No immediate card charge is processed during pre-launch hold. You will receive instructions 24 hours prior to your session.
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="bg-[#24483A] hover:bg-[#1A342A] text-white px-8 py-3 rounded-xl text-xs font-semibold transition-colors"
              >
                Return to Sanctuary
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
