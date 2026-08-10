import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, User, Globe } from 'lucide-react';
import { useStore } from '../../lib/store';

export default function Navbar() {
  const { getCartCount, setCartOpen } = useStore();
  const location = useLocation();

  return (
    <div className="fixed top-6 left-0 right-0 w-full z-50 flex justify-center px-4">
      {/* Outer rounded glass container */}
      <nav className="relative flex items-center justify-between w-full max-w-5xl rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 px-6 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
        
        {/* Left: Logo */}
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full border border-[#6dede6]/50 flex items-center justify-center bg-[#080a13]/80 shadow-[0_0_15px_rgba(109,237,230,0.3)]">
            <span className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-br from-[#6dede6] to-[#a87bf0]">
              A
            </span>
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-lg font-black tracking-widest text-[#6dede6]">AURA</span>
            <span className="text-[10px] tracking-widest text-gray-300">ESSENTIALS</span>
          </div>
        </Link>

        {/* Center: Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          <Link 
            to="/" 
            className={`text-xs font-semibold tracking-widest transition-all ${location.pathname === '/' && location.hash !== '#products' ? 'text-[#6dede6] drop-shadow-[0_0_8px_rgba(109,237,230,0.6)]' : 'text-gray-300 hover:text-white'}`}
          >
            STORE
            {location.pathname === '/' && location.hash !== '#products' && (
              <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-[2px] bg-[#6dede6] shadow-[0_0_10px_#6dede6]" />
            )}
          </Link>
          <a 
            href="/#products" 
            className={`text-xs font-semibold tracking-widest transition-all ${location.hash === '#products' ? 'text-[#6dede6] drop-shadow-[0_0_8px_rgba(109,237,230,0.6)]' : 'text-gray-300 hover:text-white'}`}
          >
            COLLECTIONS
            {location.hash === '#products' && (
              <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-[2px] bg-[#6dede6] shadow-[0_0_10px_#6dede6]" />
            )}
          </a>
          <a href="/#about" className="text-xs font-semibold tracking-widest text-gray-300 hover:text-white transition-all">ABOUT</a>
          <a href="/#community" className="text-xs font-semibold tracking-widest text-gray-300 hover:text-white transition-all">COMMUNITY</a>
        </div>

        {/* Right: Icons */}
        <div className="flex items-center gap-5">
          <button 
            onClick={() => setCartOpen(true)}
            className="relative text-[#6dede6] hover:text-white transition-all drop-shadow-[0_0_5px_rgba(109,237,230,0.4)]"
          >
            <ShoppingCart size={20} strokeWidth={2} />
            {getCartCount() > 0 && (
              <span className="absolute -top-1.5 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#a87bf0] border border-[#080a13] text-[9px] text-white font-bold shadow-[0_0_10px_rgba(168,123,240,0.6)]">
                {getCartCount()}
              </span>
            )}
          </button>
          
          <Link to="/admin" className={`transition-all ${location.pathname.startsWith('/admin') ? 'text-[#a87bf0] drop-shadow-[0_0_5px_rgba(168,123,240,0.8)]' : 'text-[#a87bf0] hover:text-white drop-shadow-[0_0_5px_rgba(168,123,240,0.4)]'}`}>
            <User size={20} strokeWidth={2} />
          </Link>
          
          <button className="text-[#6dede6] hover:text-white transition-all drop-shadow-[0_0_5px_rgba(109,237,230,0.4)]">
            <Globe size={20} strokeWidth={2} />
          </button>
        </div>
      </nav>
    </div>
  );
}
