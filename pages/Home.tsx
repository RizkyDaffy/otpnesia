import React from 'react';
import Hero from '../components/Hero';
import VideoPreview from '../components/VideoPreview';
import TrustedBy from '../components/TrustedBy';
import Integration from '../components/Integration';
import Calculator from '../components/Calculator';
import FAQ from '../components/FAQ';
import { FEATURES, PRICING_TIERS } from '../constants';
import { Check } from 'lucide-react';

interface HomeProps {
  navigate: (path: string) => void;
}

const Home: React.FC<HomeProps> = ({ navigate }) => {
  return (
    <>
      <Hero />

      {/* Trusted By / Marquee */}
      <TrustedBy />

      {/* Video Preview Section */}
      <VideoPreview />
      
      {/* Features Grid */}
      <section id="features" className="py-24 bg-dark-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Mengapa UMKM menyukai OTPnesia</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Kami menghilangkan kerumitan dan beban perusahaan untuk memberi Anda apa yang Anda butuhkan: autentikasi yang cepat, murah, dan andal</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {FEATURES.map((feature, index) => (
              <div key={index} className="p-8 rounded-2xl bg-white/5 border border-white/5 hover:border-brand-500/30 transition-all hover:-translate-y-1 group">
                <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center mb-6 group-hover:bg-brand-500/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-gray-300 group-hover:text-brand-400" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Integration />
      
      <Calculator />

      {/* Pricing */}
      <section id="pricing" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Harga Sederhana dan Transparan </h2>
            <p className="text-gray-400">Tanpa biaya pengaturan. Tanpa minimum bulanan. Bayar saja sesuai pemakaian Anda. </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 items-start">
            {PRICING_TIERS.map((tier, idx) => (
              <div 
                key={idx} 
                className={`relative p-8 rounded-3xl border ${tier.highlight ? 'bg-white/5 border-brand-500 shadow-2xl shadow-brand-900/20' : 'bg-transparent border-white/10'}`}
              >
                {tier.highlight && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-500 text-black text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    Paling Populer
                  </div>
                )}
                <h3 className="text-xl font-bold mb-2">{tier.name}</h3>
                <div className="flex items-end gap-1 mb-4">
                  <span className="text-4xl font-bold">{tier.price}</span>
                  <span className="text-gray-500 text-sm mb-1">{tier.price !== 'Custom' ? '/OTP' : ''}</span>
                </div>
                <p className="text-gray-400 text-sm mb-8">{tier.description}</p>
                
                <button 
                  onClick={() => navigate('/start')}
                  className={`w-full py-3 rounded-xl font-semibold mb-8 transition-colors ${tier.highlight ? 'bg-brand-600 hover:bg-brand-500 text-white' : 'bg-white text-black hover:bg-gray-200'}`}
                >
                  {tier.cta}
                </button>

                <ul className="space-y-4">
                  {tier.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-3 text-sm text-gray-300">
                      <Check className="w-5 h-5 text-brand-500 shrink-0" />
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQ />

      {/* CTA Footer */}
      <section className="py-20 border-t border-white/10">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">Siap untuk menyederhanakan autentikasi Anda? </h2>
          <p className="text-gray-400 mb-10">Bergabunglah dengan 5.000+ bisnis yang menghadirkan kebahagiaan melalui WhatsApp hari ini. </p>
          <div className="flex justify-center gap-4">
             <button onClick={() => navigate('/start')} className="bg-white text-black px-8 py-4 rounded-xl font-bold hover:bg-gray-200 transition-colors">
              Mulai Gratis
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;