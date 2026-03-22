import { useState, useRef, useEffect } from 'react';

type Step = 1 | 2 | 3 | 4;

interface TimeSlot {
  id: string;
  label: string;
  time: string;
  icon: string;
}

const COLORS = {
  charcoal: '#1C1917',
  gold: '#B8976A',
  goldLight: '#CBB08A',
  cream: '#F5F0EB',
  coolGray: '#78716C',
  emerald: '#059669',
};

const TIME_SLOTS: TimeSlot[] = [
  { id: 'morning', label: 'Morning', time: '10:00 AM — 12:00 PM', icon: 'M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z' },
  { id: 'afternoon', label: 'Afternoon', time: '12:00 PM — 2:00 PM', icon: 'M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z' },
  { id: 'evening', label: 'Evening', time: '2:00 PM — 5:00 PM', icon: 'M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z' },
  { id: 'weekend-special', label: 'Weekend Special', time: '10:00 AM — 1:00 PM', icon: 'M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z' },
];

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function getNext14Days(): Date[] {
  const days: Date[] = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  for (let i = 0; i < 14; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    days.push(d);
  }
  return days;
}

function isWeekend(date: Date): boolean {
  return date.getDay() === 0 || date.getDay() === 6;
}

function formatDateFull(date: Date): string {
  return `${DAY_NAMES[date.getDay()]}, ${date.getDate()} ${MONTH_NAMES[date.getMonth()]} ${date.getFullYear()}`;
}

export default function AppointmentScheduler() {
  const [step, setStep] = useState<Step>(1);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: '', phone: '', email: '' });
  const [direction, setDirection] = useState<'forward' | 'back'>('forward');
  const scrollRef = useRef<HTMLDivElement>(null);

  const dates = getNext14Days();

  const updateField = (field: string, value: string) =>
    setFormData((prev) => ({ ...prev, [field]: value }));

  const goToStep = (target: Step) => {
    setDirection(target > step ? 'forward' : 'back');
    setStep(target);
  };

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    // Small delay for visual feedback before advancing
    setTimeout(() => goToStep(2), 200);
  };

  const handleSlotSelect = (slotId: string) => {
    setSelectedSlot(slotId);
    setTimeout(() => goToStep(3), 200);
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.phone) return;
    goToStep(4);
  };

  const getWhatsAppLink = () => {
    const slot = TIME_SLOTS.find((s) => s.id === selectedSlot);
    const dateStr = selectedDate ? formatDateFull(selectedDate) : '';
    const message = encodeURIComponent(
      `Hi, I'd like to schedule a site visit.\n\nDate: ${dateStr}\nTime: ${slot?.label} (${slot?.time})\nName: ${formData.name}\nPhone: ${formData.phone}${formData.email ? `\nEmail: ${formData.email}` : ''}`
    );
    return `https://wa.me/919921007956?text=${message}`;
  };

  // Auto-scroll the date picker to show today centered
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollLeft = 0;
    }
  }, []);

  const stepLabels = ['Date', 'Time', 'Details', 'Confirm'];

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
      {/* Header */}
      <div style={{ backgroundColor: COLORS.charcoal }} className="px-6 py-5">
        <div className="flex items-center justify-between mb-4">
          <h3
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            className="text-white text-xl"
          >
            {step === 4 ? 'Visit Confirmed!' : 'Schedule a Site Visit'}
          </h3>
          {step < 4 && (
            <span
              style={{ fontFamily: "'DM Mono', monospace", color: COLORS.gold }}
              className="text-sm"
            >
              Step {step}/3
            </span>
          )}
        </div>

        {/* Step indicators */}
        {step < 4 && (
          <div className="flex items-center gap-1">
            {stepLabels.slice(0, 3).map((label, i) => (
              <div key={label} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className="h-1.5 w-full rounded-full transition-all duration-500"
                    style={{
                      backgroundColor:
                        i + 1 <= step ? COLORS.gold : 'rgba(255,255,255,0.1)',
                    }}
                  />
                  <span
                    className="text-[10px] mt-1.5 transition-colors duration-300"
                    style={{
                      color: i + 1 <= step ? COLORS.gold : 'rgba(255,255,255,0.4)',
                    }}
                  >
                    {label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6 md:p-8">
        <div
          className="transition-all duration-400 ease-in-out"
          style={{
            animation: `${direction === 'forward' ? 'slideInRight' : 'slideInLeft'} 0.3s ease-out`,
          }}
          key={step}
        >
          {/* Step 1: Date Picker */}
          {step === 1 && (
            <div>
              <p
                className="font-medium mb-1"
                style={{ color: COLORS.charcoal }}
              >
                Pick a date for your visit
              </p>
              <p className="text-sm mb-5" style={{ color: COLORS.coolGray }}>
                Choose from the next 14 days
              </p>

              <div
                ref={scrollRef}
                className="flex gap-2.5 overflow-x-auto pb-3 -mx-2 px-2 scrollbar-hide"
                style={{
                  scrollbarWidth: 'none',
                  msOverflowStyle: 'none',
                }}
              >
                {dates.map((date) => {
                  const isSelected =
                    selectedDate?.toDateString() === date.toDateString();
                  const weekend = isWeekend(date);
                  const isToday =
                    date.toDateString() === new Date().toDateString();

                  return (
                    <button
                      key={date.toISOString()}
                      onClick={() => handleDateSelect(date)}
                      className="flex-shrink-0 flex flex-col items-center justify-center rounded-xl transition-all duration-200 cursor-pointer border-2"
                      style={{
                        width: '72px',
                        height: '88px',
                        backgroundColor: isSelected
                          ? COLORS.gold
                          : weekend
                          ? `${COLORS.cream}`
                          : '#FFFFFF',
                        borderColor: isSelected
                          ? COLORS.gold
                          : weekend
                          ? COLORS.goldLight
                          : '#E5E7EB',
                        color: isSelected ? '#FFFFFF' : COLORS.charcoal,
                      }}
                    >
                      <span
                        className="text-[11px] font-semibold uppercase tracking-wide"
                        style={{
                          color: isSelected
                            ? '#FFFFFF'
                            : weekend
                            ? COLORS.gold
                            : COLORS.coolGray,
                        }}
                      >
                        {DAY_NAMES[date.getDay()]}
                      </span>
                      <span
                        className="text-2xl font-bold leading-tight"
                        style={{
                          color: isSelected ? '#FFFFFF' : COLORS.charcoal,
                        }}
                      >
                        {date.getDate()}
                      </span>
                      <span
                        className="text-[10px]"
                        style={{
                          color: isSelected
                            ? 'rgba(255,255,255,0.8)'
                            : COLORS.coolGray,
                        }}
                      >
                        {isToday ? 'Today' : MONTH_NAMES[date.getMonth()]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 2: Time Slot */}
          {step === 2 && (
            <div>
              <p
                className="font-medium mb-1"
                style={{ color: COLORS.charcoal }}
              >
                Choose a time slot
              </p>
              <p className="text-sm mb-5" style={{ color: COLORS.coolGray }}>
                {selectedDate && formatDateFull(selectedDate)}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {TIME_SLOTS.map((slot) => {
                  const isSelected = selectedSlot === slot.id;
                  return (
                    <button
                      key={slot.id}
                      onClick={() => handleSlotSelect(slot.id)}
                      className="flex items-center gap-4 p-4 rounded-xl border-2 transition-all duration-200 cursor-pointer text-left"
                      style={{
                        backgroundColor: isSelected
                          ? `${COLORS.gold}10`
                          : '#FFFFFF',
                        borderColor: isSelected ? COLORS.gold : '#E5E7EB',
                      }}
                    >
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{
                          backgroundColor: isSelected
                            ? COLORS.gold
                            : COLORS.cream,
                        }}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="w-5 h-5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke={isSelected ? '#FFFFFF' : COLORS.gold}
                          strokeWidth={1.5}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d={slot.icon}
                          />
                        </svg>
                      </div>
                      <div>
                        <p
                          className="font-semibold text-sm"
                          style={{
                            color: isSelected ? COLORS.gold : COLORS.charcoal,
                          }}
                        >
                          {slot.label}
                        </p>
                        <p
                          className="text-xs"
                          style={{ color: COLORS.coolGray }}
                        >
                          {slot.time}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => goToStep(1)}
                className="text-sm mt-4 cursor-pointer hover:underline"
                style={{ color: COLORS.coolGray }}
              >
                &larr; Change date
              </button>
            </div>
          )}

          {/* Step 3: Contact Details */}
          {step === 3 && (
            <div>
              <p
                className="font-medium mb-1"
                style={{ color: COLORS.charcoal }}
              >
                Your details
              </p>
              <p className="text-sm mb-5" style={{ color: COLORS.coolGray }}>
                We&apos;ll send you a confirmation via WhatsApp
              </p>

              <div className="space-y-3">
                <div>
                  <label
                    htmlFor="sched-name"
                    className="block text-sm font-medium mb-1"
                    style={{ color: COLORS.charcoal }}
                  >
                    Full Name <span style={{ color: '#EF4444' }}>*</span>
                  </label>
                  <input
                    id="sched-name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full px-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 transition-all"
                    style={{
                      borderColor: '#E5E7EB',
                      // @ts-expect-error CSS custom properties
                      '--tw-ring-color': `${COLORS.gold}80`,
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = COLORS.gold;
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#E5E7EB';
                    }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="sched-phone"
                    className="block text-sm font-medium mb-1"
                    style={{ color: COLORS.charcoal }}
                  >
                    Phone Number <span style={{ color: '#EF4444' }}>*</span>
                  </label>
                  <input
                    id="sched-phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="+91 99210 07956"
                    className="w-full px-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 transition-all"
                    style={{ borderColor: '#E5E7EB' }}
                    onFocus={(e) => {
                      e.target.style.borderColor = COLORS.gold;
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#E5E7EB';
                    }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="sched-email"
                    className="block text-sm font-medium mb-1"
                    style={{ color: COLORS.charcoal }}
                  >
                    Email <span className="text-xs" style={{ color: COLORS.coolGray }}>(optional)</span>
                  </label>
                  <input
                    id="sched-email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 transition-all"
                    style={{ borderColor: '#E5E7EB' }}
                    onFocus={(e) => {
                      e.target.style.borderColor = COLORS.gold;
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#E5E7EB';
                    }}
                  />
                </div>
              </div>

              {/* Summary bar */}
              <div
                className="mt-4 p-3 rounded-lg flex items-center gap-3 text-xs"
                style={{ backgroundColor: COLORS.cream }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4 flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke={COLORS.gold}
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5"
                  />
                </svg>
                <span style={{ color: COLORS.coolGray }}>
                  {selectedDate && formatDateFull(selectedDate)} &bull;{' '}
                  {TIME_SLOTS.find((s) => s.id === selectedSlot)?.label}
                </span>
              </div>

              <div className="flex gap-3 mt-5">
                <button
                  onClick={() => goToStep(2)}
                  className="px-5 py-3 border rounded-xl text-sm font-medium cursor-pointer transition-colors hover:bg-gray-50"
                  style={{ borderColor: '#E5E7EB', color: COLORS.charcoal }}
                >
                  Back
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={!formData.name || !formData.phone}
                  className="flex-1 px-6 py-3 rounded-xl text-sm font-semibold cursor-pointer transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{
                    backgroundColor: COLORS.gold,
                    color: '#FFFFFF',
                  }}
                  onMouseEnter={(e) => {
                    if (!e.currentTarget.disabled)
                      e.currentTarget.style.backgroundColor = COLORS.goldLight;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = COLORS.gold;
                  }}
                >
                  Confirm Visit
                </button>
              </div>

              <button
                onClick={() => goToStep(1)}
                className="text-xs mt-3 cursor-pointer hover:underline block"
                style={{ color: COLORS.coolGray }}
              >
                &larr; Start over
              </button>
            </div>
          )}

          {/* Step 4: Confirmation */}
          {step === 4 && (
            <div className="text-center py-4">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: `${COLORS.emerald}15` }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-8 h-8"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke={COLORS.emerald}
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>

              <h4
                style={{ fontFamily: "'Playfair Display', Georgia, serif", color: COLORS.charcoal }}
                className="text-2xl mb-2"
              >
                Visit Scheduled!
              </h4>
              <p className="text-sm mb-6" style={{ color: COLORS.coolGray }}>
                Please confirm via WhatsApp to finalize your appointment.
              </p>

              {/* Summary Card */}
              <div
                className="rounded-xl p-5 mb-6 text-left"
                style={{ backgroundColor: COLORS.cream }}
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-5 h-5 flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke={COLORS.gold}
                      strokeWidth={1.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5"
                      />
                    </svg>
                    <div>
                      <p className="text-xs" style={{ color: COLORS.coolGray }}>
                        Date
                      </p>
                      <p
                        className="text-sm font-semibold"
                        style={{ color: COLORS.charcoal }}
                      >
                        {selectedDate && formatDateFull(selectedDate)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-5 h-5 flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke={COLORS.gold}
                      strokeWidth={1.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <div>
                      <p className="text-xs" style={{ color: COLORS.coolGray }}>
                        Time
                      </p>
                      <p
                        className="text-sm font-semibold"
                        style={{ color: COLORS.charcoal }}
                      >
                        {TIME_SLOTS.find((s) => s.id === selectedSlot)?.label} (
                        {TIME_SLOTS.find((s) => s.id === selectedSlot)?.time})
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-5 h-5 flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke={COLORS.gold}
                      strokeWidth={1.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                      />
                    </svg>
                    <div>
                      <p className="text-xs" style={{ color: COLORS.coolGray }}>
                        Name
                      </p>
                      <p
                        className="text-sm font-semibold"
                        style={{ color: COLORS.charcoal }}
                      >
                        {formData.name}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-5 h-5 flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke={COLORS.gold}
                      strokeWidth={1.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                      />
                    </svg>
                    <div>
                      <p className="text-xs" style={{ color: COLORS.coolGray }}>
                        Phone
                      </p>
                      <p
                        className="text-sm font-semibold"
                        style={{ color: COLORS.charcoal }}
                      >
                        {formData.phone}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-white rounded-xl font-semibold transition-colors cursor-pointer flex-1 text-sm"
                  style={{ backgroundColor: COLORS.emerald }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.opacity = '0.9';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.opacity = '1';
                  }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Confirm on WhatsApp
                </a>
                <button
                  onClick={() => {
                    setStep(1);
                    setSelectedDate(null);
                    setSelectedSlot(null);
                    setFormData({ name: '', phone: '', email: '' });
                  }}
                  className="px-6 py-3 border rounded-xl text-sm font-medium cursor-pointer transition-colors hover:bg-gray-50"
                  style={{ borderColor: '#E5E7EB', color: COLORS.charcoal }}
                >
                  Schedule Another
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Inline styles for animations and scrollbar hiding */}
      <style>{`
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
      `}</style>
    </div>
  );
}
