import React, { useState, useMemo } from 'react';
import { Calculator as CalcIcon } from 'lucide-react';

const Calculator: React.FC = () => {
  const [messages, setMessages] = useState(5000);
  
  // Pricing Logic (Example)
  // Competitor avg: ~Rp 600
  // OTPnesia: Rp 250
  const competitorCost = useMemo(() => messages * 600, [messages]);
  const OTPnesiaCost = useMemo(() => messages * 250, [messages]);
  const savings = competitorCost - OTPnesiaCost;

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val);
  };

  return (
    <div className="max-w-4xl mx-auto my-20 px-6">
      <div className="glass-card rounded-3xl p-8 md:p-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-brand-500/20 rounded-lg text-brand-400">
                <CalcIcon size={24} />
              </div>
              <h3 className="text-2xl font-bold">Perkirakan penghematan Anda </h3>
            </div>
            <p className="text-gray-400 mb-8">
             Lihat berapa banyak yang bisa Anda hemat dengan mengganti penyedia OTP Anda ke OTPnesia. Dirancang untuk anggaran UMKM. </p>

            <div className="space-y-6">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium text-gray-300">Volume OTP Bulanan </span>
                  <span className="text-sm font-bold text-white">{messages.toLocaleString()} Pesan</span>
                </div>
                <input 
                  type="range" 
                  min="500" 
                  max="100000" 
                  step="500" 
                  value={messages}
                  onChange={(e) => setMessages(parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-brand-500"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-2">
                  <span>500</span>
                  <span>100 ribu+</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 w-full">
            <div className="bg-black/40 rounded-2xl p-6 border border-white/5 space-y-4">
              <div className="flex justify-between items-center pb-4 border-b border-white/10">
                <span className="text-gray-400">Penyedia SMS Tradisional </span>
                <span className="text-gray-400 line-through decoration-red-500">{formatCurrency(competitorCost)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-white font-medium">OTPnesia (Ramah UMKM))</span>
                <span className="text-xl font-bold text-white">{formatCurrency(OTPnesiaCost)}</span>
              </div>
              
              <div className="mt-6 pt-4 bg-brand-900/20 rounded-xl p-4 border border-brand-500/20 text-center">
                <span className="text-brand-300 text-sm block mb-1">Kamu Menghemat Sekitar</span>
                <span className="text-3xl font-bold text-brand-400">{formatCurrency(savings)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calculator;