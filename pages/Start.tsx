import React, { useState, useEffect } from 'react';
import { User, Phone, Lock, Building2, MapPin, CreditCard, CheckCircle2, ArrowRight, Wallet, BadgeCheck } from 'lucide-react';

interface StartProps {
  navigate: (path: string) => void;
}

const Start: React.FC<StartProps> = ({ navigate }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  // Scroll to top on step change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [step]);

  const handleNext = () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setStep(step + 1);
    }, 800);
  };

  const STEPS = [
    { id: 1, label: 'Identity', icon: User },
    { id: 2, label: 'Verification', icon: BadgeCheck },
    { id: 3, label: 'Business Info', icon: Building2 },
    { id: 4, label: 'Plan & Payment', icon: Wallet },
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 bg-[#050505]">
      <div className="max-w-6xl mx-auto px-6">
        
        <div className="grid lg:grid-cols-12 gap-8">
          
          {/* LEFT SIDEBAR - STEPPER */}
          <div className="lg:col-span-3">
            <div className="sticky top-24 space-y-2">
              <h2 className="text-2xl font-bold mb-6 px-4">Setup Account</h2>
              {STEPS.map((s) => (
                <div 
                  key={s.id}
                  className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${
                    step === s.id 
                      ? 'bg-white/10 text-white shadow-lg border border-white/5' 
                      : step > s.id 
                        ? 'text-brand-500' 
                        : 'text-gray-500'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    step === s.id 
                      ? 'bg-brand-600 text-white' 
                      : step > s.id 
                        ? 'bg-brand-900/20 text-brand-500' 
                        : 'bg-white/5'
                  }`}>
                    {step > s.id ? <CheckCircle2 size={20} /> : <s.icon size={20} />}
                  </div>
                  <div className="flex flex-col">
                    <span className={`text-sm font-semibold ${step === s.id ? 'text-white' : ''}`}>{s.label}</span>
                    {step === s.id && <span className="text-[10px] text-gray-400">In Progress</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT CONTENT - FORM */}
          <div className="lg:col-span-9">
            <div className="glass-card border border-white/10 rounded-3xl p-8 md:p-12 min-h-[600px] relative">
              
              {/* STEP 1: PERSONAL INFORMATION */}
              {step === 1 && (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <h3 className="text-2xl font-bold mb-2">Personal Information</h3>
                  <p className="text-gray-400 mb-8">Let's get to know you better.</p>
                  
                  <div className="space-y-6 max-w-2xl">
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-gray-300 uppercase">Username</label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                        <input type="text" className="w-full bg-black/40 border border-white/10 rounded-xl py-3.5 pl-12 text-white focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500" placeholder="johndoe" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-gray-300 uppercase">Phone Number</label>
                      <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                        <input type="tel" className="w-full bg-black/40 border border-white/10 rounded-xl py-3.5 pl-12 text-white focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500" placeholder="+62 812 3456 7890" />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-gray-300 uppercase">Password</label>
                        <div className="relative">
                          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                          <input type="password" className="w-full bg-black/40 border border-white/10 rounded-xl py-3.5 pl-12 text-white focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500" placeholder="••••••••" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-gray-300 uppercase">Rewrite Password</label>
                        <div className="relative">
                          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                          <input type="password" className="w-full bg-black/40 border border-white/10 rounded-xl py-3.5 pl-12 text-white focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500" placeholder="••••••••" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: OTP VERIFICATION */}
              {step === 2 && (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="text-center max-w-md mx-auto">
                    <div className="w-20 h-20 bg-brand-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                      <BadgeCheck className="w-10 h-10 text-brand-500" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">Verify your Number</h3>
                    <p className="text-gray-400 mb-8">
                      We've sent a WhatsApp code to <span className="text-white font-mono">+62 812 •••• 7890</span>
                    </p>

                    <div className="flex gap-4 justify-center mb-8">
                      {[1, 2, 3, 4].map((_, i) => (
                        <input 
                          key={i} 
                          type="text" 
                          maxLength={1}
                          className="w-16 h-20 bg-black/40 border border-white/10 rounded-xl text-center text-3xl font-bold text-white focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 transition-all"
                        />
                      ))}
                    </div>

                    <p className="text-sm text-gray-500">
                      Didn't receive code? <button className="text-brand-400 hover:text-brand-300 font-semibold">Resend via SMS</button>
                    </p>
                  </div>
                </div>
              )}

              {/* STEP 3: BUSINESS INFORMATION */}
              {step === 3 && (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <h3 className="text-2xl font-bold mb-2">Business Details</h3>
                  <p className="text-gray-400 mb-8">Tell us about your organization.</p>
                  
                  <div className="space-y-6 max-w-2xl">
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-gray-300 uppercase">Business Name</label>
                      <div className="relative">
                        <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                        <input type="text" className="w-full bg-black/40 border border-white/10 rounded-xl py-3.5 pl-12 text-white focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500" placeholder="Kopi Kenangan" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-gray-300 uppercase">Address</label>
                      <div className="relative">
                        <MapPin className="absolute left-4 top-3 text-gray-500 w-5 h-5" />
                        <textarea className="w-full bg-black/40 border border-white/10 rounded-xl py-3.5 pl-12 text-white focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 min-h-[100px]" placeholder="Jalan Jenderal Sudirman No. 1..." />
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-gray-300 uppercase">Postal Code</label>
                        <input type="text" className="w-full bg-black/40 border border-white/10 rounded-xl py-3.5 px-4 text-white focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500" placeholder="12190" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-gray-300 uppercase">Province</label>
                        <input type="text" className="w-full bg-black/40 border border-white/10 rounded-xl py-3.5 px-4 text-white focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500" placeholder="DKI Jakarta" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-gray-300 uppercase">City</label>
                        <input type="text" className="w-full bg-black/40 border border-white/10 rounded-xl py-3.5 px-4 text-white focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500" placeholder="South Jakarta" />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 4: PRICING & PAYMENT SUCCESS */}
              {step === 4 && (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <h3 className="text-2xl font-bold mb-2">Select your Plan</h3>
                  <p className="text-gray-400 mb-8">Choose the best plan for your needs.</p>
                  
                  <div className="grid md:grid-cols-3 gap-4 mb-8">
                    {['Starter', 'Growth', 'Enterprise'].map((plan, i) => (
                       <div key={plan} className={`p-6 rounded-2xl border cursor-pointer transition-all ${i === 1 ? 'bg-brand-900/20 border-brand-500 ring-1 ring-brand-500' : 'bg-black/40 border-white/10 hover:border-white/30'}`}>
                          <h4 className="font-bold text-lg mb-2">{plan}</h4>
                          <div className="text-2xl font-bold mb-4">
                            {i === 0 ? 'Free' : i === 1 ? 'Rp 180' : 'Custom'}
                            {i === 1 && <span className="text-xs text-gray-500 font-normal"> /OTP</span>}
                          </div>
                          <ul className="text-sm text-gray-400 space-y-2">
                             <li><CheckCircle2 size={12} className="inline mr-2 text-brand-500"/> Features included</li>
                             <li><CheckCircle2 size={12} className="inline mr-2 text-brand-500"/> Support 24/7</li>
                          </ul>
                       </div>
                    ))}
                  </div>

                  <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-6 flex items-start gap-4 mb-8">
                    <div className="bg-green-500 rounded-full p-1 mt-1">
                      <CheckCircle2 size={16} className="text-black" />
                    </div>
                    <div>
                      <h5 className="font-bold text-green-400">Payment Method Verified</h5>
                      <p className="text-sm text-green-300/70">Your card ending in 4242 has been successfully linked.</p>
                    </div>
                  </div>
                </div>
              )}

              {/* ACTIONS */}
              <div className="absolute bottom-8 left-8 right-8 flex justify-between items-center pt-8 border-t border-white/10">
                {step > 1 ? (
                  <button 
                    onClick={() => setStep(step - 1)}
                    className="text-gray-400 hover:text-white font-medium px-4 py-2"
                  >
                    Back
                  </button>
                ) : <div></div>}
                
                <button 
                  onClick={step === 4 ? () => navigate('/dashboard') : handleNext}
                  disabled={loading}
                  className="bg-brand-600 hover:bg-brand-500 text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Processing...' : step === 4 ? 'Complete Setup' : 'Continue'}
                  {!loading && <ArrowRight size={18} />}
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Start;