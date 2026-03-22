import { useState } from 'react';

type Step = 1 | 2 | 3 | 4;

export default function InquiryForm({ projectName }: { projectName?: string }) {
  const [step, setStep] = useState<Step>(1);
  const [formData, setFormData] = useState({ interest: '', budget: '', name: '', phone: '', email: '', visitDate: '' });

  const updateField = (field: string, value: string) => setFormData((prev) => ({ ...prev, [field]: value }));

  const interests = ['1 BHK', '2 BHK', '3 BHK', 'Commercial', 'Construction Service'];
  const budgets = ['\u20B930-50 Lakh', '\u20B950-80 Lakh', '\u20B980L-1.2 Cr', '\u20B91.2 Cr+'];

  const handleSubmit = () => { console.log('Form submitted:', formData); setStep(4); };

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
      <div className="bg-[#1C1917] px-6 py-4">
        <div className="flex items-center justify-between mb-3">
          <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif" }} className="text-white text-xl">
            {step === 4 ? 'Thank You!' : 'Enquire Now'}
          </h3>
          {step < 4 && <span style={{ fontFamily: "'DM Mono', monospace" }} className="text-[#B8976A] text-sm">Step {step}/3</span>}
        </div>
        {step < 4 && (
          <div className="w-full bg-white/10 rounded-full h-1.5">
            <div className="bg-[#B8976A] h-1.5 rounded-full transition-all duration-300" style={{ width: `${(step / 3) * 100}%` }}></div>
          </div>
        )}
      </div>

      <div className="p-6 md:p-8">
        {step === 1 && (
          <div className="space-y-4">
            <p className="text-[#1A1A2E] font-medium mb-4">I&apos;m looking for...</p>
            <div className="grid grid-cols-2 gap-3">
              {interests.map((item) => (
                <button key={item} onClick={() => { updateField('interest', item); setStep(2); }}
                  className={`p-4 rounded-xl border-2 text-sm font-medium transition-all duration-200 cursor-pointer ${formData.interest === item ? 'border-[#B8976A] bg-[#B8976A]/5 text-[#1C1917]' : 'border-gray-200 hover:border-[#B8976A]/50 text-[#1A1A2E]'}`}>
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <p className="text-[#1A1A2E] font-medium mb-4">My budget range is...</p>
            <div className="grid grid-cols-2 gap-3">
              {budgets.map((item) => (
                <button key={item} onClick={() => { updateField('budget', item); setStep(3); }}
                  className={`p-4 rounded-xl border-2 text-sm font-medium transition-all duration-200 cursor-pointer ${formData.budget === item ? 'border-[#B8976A] bg-[#B8976A]/5 text-[#1C1917]' : 'border-gray-200 hover:border-[#B8976A]/50 text-[#1A1A2E]'}`}>
                  {item}
                </button>
              ))}
            </div>
            <button onClick={() => setStep(1)} className="text-sm text-[#6B7280] hover:text-[#1C1917] cursor-pointer mt-2">&larr; Back</button>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-[#1A1A2E] mb-1.5">Full Name</label>
              <input id="name" type="text" value={formData.name} onChange={(e) => updateField('name', e.target.value)}
                placeholder="Enter your full name" className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#B8976A]/50 focus:border-[#B8976A] transition-all" />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-[#1A1A2E] mb-1.5">Phone Number</label>
              <input id="phone" type="tel" value={formData.phone} onChange={(e) => updateField('phone', e.target.value)}
                placeholder="+91 99210 07956" className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#B8976A]/50 focus:border-[#B8976A] transition-all" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-[#1A1A2E] mb-1.5">Email</label>
              <input id="email" type="email" value={formData.email} onChange={(e) => updateField('email', e.target.value)}
                placeholder="you@example.com" className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#B8976A]/50 focus:border-[#B8976A] transition-all" />
            </div>
            <div>
              <label htmlFor="visitDate" className="block text-sm font-medium text-[#1A1A2E] mb-1.5">Preferred Visit Date</label>
              <input id="visitDate" type="date" value={formData.visitDate} onChange={(e) => updateField('visitDate', e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#B8976A]/50 focus:border-[#B8976A] transition-all" />
            </div>
            <div className="flex gap-3 pt-2">
              <button onClick={() => setStep(2)} className="px-6 py-3 border border-gray-200 text-[#1A1A2E] rounded-xl text-sm font-medium hover:bg-gray-50 cursor-pointer transition-colors">Back</button>
              <button onClick={handleSubmit} disabled={!formData.name || !formData.phone}
                className="flex-1 px-6 py-3 bg-[#B8976A] text-[#1C1917] rounded-xl text-sm font-semibold hover:bg-[#CBB08A] cursor-pointer transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                Submit Enquiry
              </button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-[#059669]/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-[#059669]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h4 style={{ fontFamily: "'Playfair Display', Georgia, serif" }} className="text-2xl text-[#1C1917] mb-2">Thank You!</h4>
            <p className="text-[#6B7280] mb-6">Our team will contact you within 2 hours.{projectName && ` We'll share ${projectName} details with you.`}</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href="https://wa.me/919921007956" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#059669] text-white rounded-xl font-medium hover:bg-[#059669]/90 cursor-pointer transition-colors">
                Chat on WhatsApp
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
