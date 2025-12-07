import React, { useState } from 'react';
import { CODE_SNIPPETS } from '../constants';
import { Copy, Check, Terminal } from 'lucide-react';

const Integration: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CODE_SNIPPETS[activeTab].code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.warn('Clipboard write failed:', err);
    }
  };

  return (
    <section id="integration" className="py-24 bg-dark-900 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mb-6">
               <Terminal className="text-white w-6 h-6" />
            </div>
            <h2 className="text-4xl font-bold mb-6">
              Implementasi Cepat dan Aman <br /> dengan <span className="text-indigo-400">OTPnesia SDK</span>
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Kami membangun API kami agar berfokus pada pengembang. Baik Anda menjalankan layanan mikro Node.js maupun skrip Python sederhana, integrasi hanya membutuhkan waktu kurang dari 5 menit. </p>
            <ul className="space-y-6">
              {[
                "Webhook untuk pembaruan status pengiriman ",
                "Logika percobaan ulang otomatis untuk pesan yang gagal ",
                "Pesan templat untuk persetujuan lebih cepat",
                "Dasbor log dan analitik terperinci"
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-4 group">
                  <div className="w-8 h-[1px] bg-indigo-500/50 group-hover:w-12 transition-all"></div>
                  <span className="text-gray-300">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-black border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
            {/* Tab Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-white/5 border-b border-white/5">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50"></div>
              </div>
              <div className="flex gap-1 bg-black/50 p-1 rounded-lg">
                {CODE_SNIPPETS.map((snippet, idx) => (
                  <button
                    key={snippet.language}
                    onClick={() => setActiveTab(idx)}
                    className={`px-4 py-1.5 rounded-md text-xs font-medium transition-all ${
                      activeTab === idx 
                        ? 'bg-indigo-600 text-white shadow-lg' 
                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {snippet.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Code Body */}
            <div className="p-6 relative group">
              <button 
                onClick={handleCopy}
                className="absolute top-4 right-4 p-2 bg-white/10 rounded-lg text-gray-400 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity"
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
              </button>
              
              <pre className="font-mono text-sm leading-relaxed overflow-x-auto">
                <code className="text-gray-300">
                  {CODE_SNIPPETS[activeTab].code}
                </code>
              </pre>
            </div>
            
            <div className="px-6 py-3 bg-indigo-900/20 border-t border-indigo-500/20 text-xs text-indigo-300 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse"></span>
             Soket Terhubung • Latensi: 45 ms 
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Integration;