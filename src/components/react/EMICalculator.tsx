import { useState, useMemo } from 'react';

export default function EMICalculator() {
  const [loanAmount, setLoanAmount] = useState(5000000);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenure, setTenure] = useState(20);

  const { emi, totalInterest, totalAmount } = useMemo(() => {
    const r = interestRate / 12 / 100;
    const n = tenure * 12;
    const emiVal = (loanAmount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const totalAmt = emiVal * n;
    return { emi: Math.round(emiVal), totalInterest: Math.round(totalAmt - loanAmount), totalAmount: Math.round(totalAmt) };
  }, [loanAmount, interestRate, tenure]);

  const principalPercent = Math.round((loanAmount / totalAmount) * 100);
  const interestPercent = 100 - principalPercent;

  const fmt = (val: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);

  const quickAmounts = [
    { label: '\u20B935L', value: 3500000 },
    { label: '\u20B954L', value: 5400000 },
    { label: '\u20B978L', value: 7800000 },
    { label: '\u20B91Cr', value: 10000000 },
    { label: '\u20B91.5Cr', value: 15000000 },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
      <div className="bg-[#1C1917] p-6 md:p-8">
        <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif" }} className="text-2xl md:text-3xl text-white mb-2">EMI Calculator</h3>
        <p className="text-white/60 text-sm">Plan your home loan with confidence</p>
      </div>
      <div className="p-6 md:p-8">
        <div className="flex flex-wrap gap-2 mb-8">
          {quickAmounts.map((q) => (
            <button key={q.value} onClick={() => setLoanAmount(q.value)}
              className={`px-4 py-2 text-sm rounded-lg font-medium transition-all duration-200 cursor-pointer ${loanAmount === q.value ? 'bg-[#B8976A] text-[#1C1917]' : 'bg-[#FAF9F6] text-[#1A1A2E] hover:bg-[#B8976A]/10'}`}>
              {q.label}
            </button>
          ))}
        </div>

        <div className="space-y-8">
          <div>
            <div className="flex justify-between items-center mb-3">
              <label className="text-sm font-medium text-[#1A1A2E]">Loan Amount</label>
              <span style={{ fontFamily: "'DM Mono', monospace" }} className="text-lg font-semibold text-[#1C1917]">{fmt(loanAmount)}</span>
            </div>
            <input type="range" min={1000000} max={20000000} step={100000} value={loanAmount}
              onChange={(e) => setLoanAmount(Number(e.target.value))}
              className="w-full h-2 bg-[#FAF9F6] rounded-lg appearance-none cursor-pointer accent-[#B8976A]" />
            <div className="flex justify-between text-xs text-[#6B7280] mt-1"><span>10L</span><span>2Cr</span></div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-3">
              <label className="text-sm font-medium text-[#1A1A2E]">Interest Rate</label>
              <span style={{ fontFamily: "'DM Mono', monospace" }} className="text-lg font-semibold text-[#1C1917]">{interestRate}%</span>
            </div>
            <input type="range" min={6} max={15} step={0.1} value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              className="w-full h-2 bg-[#FAF9F6] rounded-lg appearance-none cursor-pointer accent-[#B8976A]" />
            <div className="flex justify-between text-xs text-[#6B7280] mt-1"><span>6%</span><span>15%</span></div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-3">
              <label className="text-sm font-medium text-[#1A1A2E]">Loan Tenure</label>
              <span style={{ fontFamily: "'DM Mono', monospace" }} className="text-lg font-semibold text-[#1C1917]">{tenure} years</span>
            </div>
            <input type="range" min={5} max={30} step={1} value={tenure}
              onChange={(e) => setTenure(Number(e.target.value))}
              className="w-full h-2 bg-[#FAF9F6] rounded-lg appearance-none cursor-pointer accent-[#B8976A]" />
            <div className="flex justify-between text-xs text-[#6B7280] mt-1"><span>5 yrs</span><span>30 yrs</span></div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-100">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="relative w-40 h-40 flex-shrink-0">
              <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#FAF9F6" strokeWidth="3" />
                <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#1C1917" strokeWidth="3"
                  strokeDasharray={`${principalPercent} ${interestPercent}`} strokeLinecap="round" />
                <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#B8976A" strokeWidth="3"
                  strokeDasharray={`${interestPercent} ${principalPercent}`} strokeDashoffset={`-${principalPercent}`} strokeLinecap="round" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xs text-[#6B7280]">Monthly EMI</span>
                <span style={{ fontFamily: "'DM Mono', monospace" }} className="text-lg font-bold text-[#1C1917]">{fmt(emi)}</span>
              </div>
            </div>
            <div className="flex-1 w-full space-y-4">
              <div className="flex justify-between items-center p-4 bg-[#FAF9F6] rounded-xl">
                <div className="flex items-center gap-3"><div className="w-3 h-3 rounded-full bg-[#1C1917]"></div><span className="text-sm">Principal</span></div>
                <span style={{ fontFamily: "'DM Mono', monospace" }} className="font-semibold text-[#1C1917]">{fmt(loanAmount)}</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-[#FAF9F6] rounded-xl">
                <div className="flex items-center gap-3"><div className="w-3 h-3 rounded-full bg-[#B8976A]"></div><span className="text-sm">Interest</span></div>
                <span style={{ fontFamily: "'DM Mono', monospace" }} className="font-semibold text-[#1C1917]">{fmt(totalInterest)}</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-[#1C1917]/5 rounded-xl border border-[#1C1917]/10">
                <span className="text-sm font-medium">Total Payment</span>
                <span style={{ fontFamily: "'DM Mono', monospace" }} className="font-bold text-[#1C1917] text-lg">{fmt(totalAmount)}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 p-6 bg-gradient-to-r from-[#1C1917] to-[#57534E] rounded-xl text-center">
          <p className="text-white text-lg mb-3">This EMI fits your budget?</p>
          <a href="/contact" className="inline-block px-8 py-3 bg-[#B8976A] text-[#1C1917] font-semibold rounded-lg hover:bg-[#CBB08A] transition-colors duration-200 cursor-pointer">
            Schedule a Site Visit Today
          </a>
        </div>
      </div>
    </div>
  );
}
