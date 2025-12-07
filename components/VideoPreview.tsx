import React, { useState } from 'react';
import { CheckCircle2, Play } from 'lucide-react';

const VideoPreview: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="py-24 bg-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side Content */}
          <div className="z-10">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
              Kirim satu kali  <br/>
              kode sandi melalui <br/>
              <span className="text-brand-500">WhatsApp</span>
            </h2>

            <div className="space-y-4">
              {[
                "Bekerja dengan kunci sandi, SMS, dan email fallback ",
                "Lencana pengirim terverifikasi membangun kepercayaan ",
                "Pesan terenkripsi (E2EE)",
                "Dipercaya oleh 3 miliar pengguna di seluruh dunia "
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/5 hover:border-brand-500/30 transition-colors">
                  <div className="w-6 h-6 rounded-full bg-brand-500 flex items-center justify-center shrink-0">
                    <CheckCircle2 size={14} className="text-black font-bold" />
                  </div>
                  <span className="text-gray-200 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side Video */}
          <div className="relative group">
             <div className="absolute inset-0 bg-brand-500/20 blur-3xl rounded-full opacity-0 group-hover:opacity-50 transition-opacity duration-700"></div>
            
            <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-dark-800 aspect-video flex items-center justify-center group-hover:scale-[1.02] transition-transform duration-500">
               {/* Video Player or Placeholder */}
               {isPlaying ? (
                 <iframe 
                   width="100%" 
                   height="100%" 
                   src="https://www.youtube.com/embed/pUr4WQ8zCFg?autoplay=1" 
                   title="WhatsApp OTP Authentication" 
                   frameBorder="0" 
                   allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                   allowFullScreen
                   className="absolute inset-0 w-full h-full"
                 ></iframe>
               ) : (
                 <button 
                   onClick={() => setIsPlaying(true)}
                   className="absolute inset-0 w-full h-full flex items-center justify-center group cursor-pointer focus:outline-none"
                 >
                   <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center opacity-40"></div>
                   <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                   
                   <div className="z-10 text-center">
                     <div className="w-20 h-20 bg-brand-500 rounded-full flex items-center justify-center pl-1 mx-auto mb-4 shadow-lg shadow-brand-500/30 group-hover:scale-110 transition-transform">
                       <Play fill="white" className="text-white w-8 h-8" />
                     </div>
                     <p className="text-white font-semibold tracking-wide">Tonton Panduan dan Demo</p>
                     <p className="text-brand-300 text-sm mt-1">1 min 45 sec</p>
                   </div>
                 </button>
               )}
            </div>
            
            {/* SDK Badge removed as requested */}

          </div>

        </div>
      </div>
    </section>
  );
};

export default VideoPreview;