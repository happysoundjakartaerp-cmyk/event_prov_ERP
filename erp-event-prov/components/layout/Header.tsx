
import React from 'react';
import Icon from '../ui/Icon';

interface HeaderProps {
  onMenuToggle?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuToggle }) => {
  const logoUrl = "https://drive.google.com/thumbnail?id=1RWx-sXhQm12tvHYtB1jD-fogUdKbNT67&sz=w1000";

  return (
    <header className="bg-zinc-950/80 backdrop-blur-md z-30 border-b border-zinc-800 sticky top-0">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo dan Title Section */}
          <div className="flex items-center space-x-4">
             {/* Mobile Menu Button */}
             <button 
               onClick={onMenuToggle}
               className="lg:hidden p-2 rounded-xl text-zinc-400 hover:bg-zinc-900 transition-colors border border-zinc-800"
             >
               <Icon name="Menu" className="w-5 h-5" />
             </button>

             <div className="relative group cursor-pointer hidden sm:block">
                <div className="absolute -inset-1 bg-gradient-to-r from-emerald-600 to-green-500 rounded-lg blur opacity-25 group-hover:opacity-60 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative bg-zinc-900 ring-1 ring-zinc-800 rounded-lg p-1.5 flex items-center justify-center overflow-hidden">
                   <img 
                     src={logoUrl} 
                     alt="Happy Sound Jakarta Logo" 
                     className="h-10 w-auto object-contain brightness-0 invert"
                     onError={(e) => {
                       const target = e.currentTarget as HTMLImageElement;
                       target.style.display = 'none';
                       const parent = target.parentElement;
                       if (parent) {
                         parent.innerHTML = '<div class="h-8 w-8 flex items-center justify-center text-emerald-500 font-black text-xl">H</div>';
                       }
                     }}
                   />
                </div>
             </div>
             <div className="flex flex-col">
                <h1 className="text-sm sm:text-lg font-black text-zinc-100 tracking-tighter leading-none">
                   HAPPY SOUND <span className="text-emerald-500">JAKARTA</span>
                </h1>
                <span className="text-[7px] sm:text-[9px] font-mono text-zinc-500 uppercase tracking-[0.25em] mt-1">Enterprise Resource Planning</span>
             </div>
          </div>
          
          {/* Right Section Actions */}
          <div className="flex items-center space-x-2 sm:space-x-6">
            <div className="hidden lg:flex items-center px-4 py-1.5 bg-emerald-500/5 border border-emerald-500/10 rounded-full">
               <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse mr-2 shadow-[0_0_8px_#10b981]"></div>
               <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest font-bold">System Secure: Online</span>
            </div>
            
            <div className="flex items-center space-x-1 sm:space-x-2">
              <button
                type="button"
                className="p-2 rounded-xl text-zinc-400 hover:bg-zinc-900 hover:text-emerald-400 transition-all border border-transparent hover:border-zinc-800"
              >
                <Icon name="Bell" className="h-4 w-4 sm:h-5 sm:w-5" />
              </button>
            </div>
            
            <div className="flex items-center space-x-2 sm:space-x-3 border-l border-zinc-800 pl-3 sm:pl-6">
               <div className="flex flex-col text-right hidden md:block">
                  <p className="text-xs sm:text-sm font-bold text-zinc-200 leading-none">Super Admin</p>
                  <p className="text-[8px] sm:text-[10px] text-zinc-500 font-mono mt-1">ID: HSJ-MASTER</p>
               </div>
               <div className="w-8 h-8 sm:w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600/20 to-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-black text-xs sm:text-sm shadow-inner transform hover:scale-105 transition-transform cursor-pointer">
                 HS
               </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
