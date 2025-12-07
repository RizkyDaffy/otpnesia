import React, { useState } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { APP_NAME } from '../constants';

interface NavbarProps {
  navigate: (path: string) => void;
  transparent?: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ navigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (path: string, e: React.MouseEvent) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    navigate(path);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#050505]/90 backdrop-blur-xl border-b border-white/10 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <a href="/" onClick={(e) => handleNav('/', e)} className="flex items-center gap-3 cursor-pointer group">
          <div className="w-9 h-9 bg-brand-600 rounded-xl flex items-center justify-center shadow-lg shadow-brand-900/20 group-hover:scale-105 transition-transform">
            <MessageCircle className="text-white w-5 h-5" />
          </div>
          <span className="font-bold text-xl tracking-tight text-white">{APP_NAME}</span>
        </a>

        {/* Desktop Links - Improved typography and spacing */}
        <div className="hidden md:flex items-center gap-10">
          <a href="/#features" onClick={(e) => handleNav('/', e)} className="text-[15px] font-medium text-gray-400 hover:text-white transition-colors">Features</a>
          <a href="/#integration" onClick={(e) => handleNav('/', e)} className="text-[15px] font-medium text-gray-400 hover:text-white transition-colors">Developers</a>
          <a href="/#pricing" onClick={(e) => handleNav('/', e)} className="text-[15px] font-medium text-gray-400 hover:text-white transition-colors">Pricing</a>
          <a href="#" className="text-[15px] font-medium text-gray-400 hover:text-white transition-colors">Docs</a>
        </div>

        {/* CTA - More substantial buttons */}
        <div className="hidden md:flex items-center gap-4">
          <button onClick={(e) => handleNav('/login', e)} className="text-[15px] font-medium text-white hover:text-brand-400 px-4 py-2">Sign In</button>
          <button onClick={(e) => handleNav('/start', e)} className="bg-white hover:bg-gray-100 text-black px-6 py-2.5 rounded-lg text-[15px] font-bold transition-all transform hover:scale-[1.02] shadow-lg shadow-white/5">
            Get Started
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-gray-300 p-2 hover:bg-white/5 rounded-lg transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#050505] border-b border-white/10 absolute w-full px-6 py-6 flex flex-col gap-4 shadow-2xl animate-in slide-in-from-top-2">
          <a href="/" onClick={(e) => handleNav('/', e)} className="text-lg font-medium text-gray-300 hover:text-white">Beranda</a>
          <a href="/#features" className="text-lg font-medium text-gray-300 hover:text-white" onClick={() => setMobileMenuOpen(false)}>Fitur</a>
          <a href="/#integration" className="text-lg font-medium text-gray-300 hover:text-white" onClick={() => setMobileMenuOpen(false)}>Developers</a>
          <a href="/#pricing" className="text-lg font-medium text-gray-300 hover:text-white" onClick={() => setMobileMenuOpen(false)}>Harga</a>
          <hr className="border-white/10 my-2" />
          <button onClick={(e) => handleNav('/login', e)} className="text-lg font-medium text-gray-300 hover:text-white text-left">Masuk</button>
          <button onClick={(e) => handleNav('/start', e)} className="bg-brand-600 text-white w-full py-3.5 rounded-xl font-bold text-lg shadow-lg shadow-brand-900/20">Memulai</button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;