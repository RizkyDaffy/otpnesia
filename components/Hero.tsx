import React from 'react';
import { ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen pt-32 pb-20 overflow-hidden flex items-center justify-center">
      {/* Background Blobs - Toned down for elegance */}
      <div className="absolute top-0 -left-4 w-96 h-96 bg-brand-900/20 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-96 h-96 bg-blue-900/20 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-32 left-20 w-96 h-96 bg-purple-900/20 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

      <div className="max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-16 items-center z-10">
        
        {/* Left Content */}
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-6">
            <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse"></span>
            <span className="text-xs font-medium text-brand-300 tracking-wide uppercase">Sekarang Live di Indonesia</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            <span className="text-white">Otentikasi itu</span> <br />
            <span className="text-gradient">terkirim secara instan.</span>
          </h1>
          
          <p className="text-lg text-gray-400 mb-8 max-w-lg leading-relaxed">
            Solusi OTP WhatsApp yang dirancang untuk kecepatan dan keterjangkauan. Sempurna untuk UMKM dan perusahaan yang menginginkan autentikasi yang sederhana, menyenangkan, dan aman. </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <button className="bg-brand-600 hover:bg-brand-500 text-white px-8 py-4 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 group shadow-lg shadow-brand-900/20">
              Coba Trial Gratis
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="bg-white/5 hover:bg-white/10 border border-white/10 text-white px-8 py-4 rounded-xl font-semibold transition-all">
              Lihat Dokumentasi
            </button>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm text-gray-400">
              <CheckCircle2 className="w-4 h-4 text-brand-500" />
              <span>Tidak diperlukan kartu kredit untuk sandbox</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-400">
              <CheckCircle2 className="w-4 h-4 text-brand-500" />
              <span>Kompatibel dengan Node, Python, cURL </span>
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-400">
              <CheckCircle2 className="w-4 h-4 text-brand-500" />
              <span>Harga bayar sesuai pemakaian </span>
            </div>
          </div>
        </div>

        {/* Right Visual (Professional Phone Mockup) */}
        <div className="relative flex justify-center">
          {/* Phone Frame */}
          <div className="relative border-gray-900 bg-black border-[8px] rounded-[3rem] h-[650px] w-[320px] shadow-2xl flex flex-col overflow-hidden ring-1 ring-white/10">
            {/* Dynamic Island Area */}
            <div className="absolute top-0 left-0 right-0 h-8 z-50 flex justify-center">
                <div className="w-24 h-6 bg-black rounded-b-xl"></div>
            </div>

            {/* Screen Content: The User's App */}
            <div className="w-full h-full bg-dark-800 flex flex-col relative">
                {/* Simulated App Header */}
                <div className="pt-12 px-6 pb-4">
                    <div className="flex items-center gap-2 text-white/50 text-sm mb-8">
                        <div className="w-4 h-4 rounded-full border border-white/20"></div>
                        <span>KlyroSoft.</span>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">Verify Account</h3>
                    <p className="text-gray-500 text-sm">Masukkan kode yang dikirim ke +62 812 •••• 7890 </p>
                </div>

                {/* OTP Inputs */}
                <div className="px-6 flex gap-3 mt-4">
                    {[1, 2, 3, 4].map((_, i) => (
                        <div key={i} className="h-12 w-10 rounded-lg bg-white/5 border border-white/10 animate-pulse"></div>
                    ))}
                    <div className="h-12 w-10 rounded-lg bg-white/5 border border-white/10"></div>
                    <div className="h-12 w-10 rounded-lg bg-white/5 border border-white/10"></div>
                </div>

                <div className="px-6 mt-8">
                    <div className="h-10 w-full bg-brand-600/20 rounded-lg flex items-center justify-center text-brand-500 font-medium text-sm">
                       Kirim Ulang Kode (28s)
                    </div>
                </div>

                {/* Keyboard Placeholder at bottom */}
                <div className="mt-auto bg-dark-900/50 p-4 pb-8">
                    <div className="grid grid-cols-3 gap-4 place-items-center">
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => (
                            <span key={n} className="text-white font-medium text-xl">{n}</span>
                        ))}
                        <div></div>
                        <span className="text-white font-medium text-xl">0</span>
                        <div className="text-white"><ArrowRight className="w-5 h-5"/></div>
                    </div>
                </div>

                {/* NOTIFICATION OVERLAY - The "Professional" Part */}
                <div className="absolute top-4 left-3 right-3 z-40 animate-[slideDown_0.5s_ease-out_1s_forwards] -translate-y-32 opacity-0" style={{ animationFillMode: 'forwards', animationDelay: '1s' }}>
                    <div className="bg-white backdrop-blur-xl border border-white/10 rounded-2xl p-3 shadow-2xl">
                        <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                                <div className="w-5 h-5 bg-[#25D366] rounded-md flex items-center justify-center">
                                    <MessageCircle size={12} className="text-white" fill="white" />
                                </div>
                                <span className="text-[10px] font-bold text-green-500 uppercase tracking-wide">WhatsApp</span>
                            </div>
                            <span className="text-[10px] text-black">now</span>
                        </div>
                        <div className="px-1">
                            <div className="font-semibold text-sm text-black mb-0.5">OTPnesia Secure</div>
                            <div className="text-xs text-black leading-snug">
                                Kode verifikasi Anda adalah: <span className="font-mono font-bold text-green-500 text-sm">492-105</span>.
                                <br/>Jangan bagikan ini dengan siapa pun. 
                            </div>
                        </div>
                    </div>
                </div>

            </div>
          </div>
          
          {/* Subtle Glow behind phone */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[600px] bg-brand-500/10 filter blur-[80px] -z-10 rounded-full"></div>
        </div>
      </div>

      <style>{`
        @keyframes slideDown {
          0% { transform: translateY(-100px); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
      `}</style>
    </section>
  );
};

export default Hero;