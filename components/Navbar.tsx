
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CATEGORIES } from '../constants';

interface NavbarProps {
  cartCount: number;
  onToggleTheme: () => void;
  isDarkMode: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ cartCount, onToggleTheme, isDarkMode }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className="sticky top-0 z-50 bg-slate-900 text-white shadow-xl">
      <div className="container mx-auto px-4">
        {/* Top Header */}
        <div className="flex items-center justify-between py-3 gap-4">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-primary p-2 rounded-lg group-hover:rotate-12 transition-transform">
              <span className="material-icons-round text-white">gamepad</span>
            </div>
            <span className="text-2xl font-bold tracking-tight">GAMIKEY<span className="text-primary">.</span></span>
          </Link>

          <div className="flex-1 max-w-2xl hidden md:block">
            <div className="relative group">
              <input 
                className="w-full bg-slate-800 border-none rounded-full py-2.5 px-5 pl-12 text-sm focus:ring-2 focus:ring-primary transition-all text-white" 
                placeholder="Nhập nội dung cần tìm..." 
                type="text" 
              />
              <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary">search</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button onClick={onToggleTheme} className="p-2 hover:bg-slate-800 rounded-full transition-colors">
              <span className="material-symbols-outlined">{isDarkMode ? 'light_mode' : 'dark_mode'}</span>
            </button>
            <Link to="/login" className="flex items-center gap-2 hover:text-primary transition-colors">
              <span className="material-icons-round text-xl">account_circle</span>
              <span className="hidden lg:inline text-sm font-medium">Đăng nhập</span>
            </Link>
            <div className="h-6 w-px bg-slate-700 hidden sm:block"></div>
            <button className="relative bg-primary hover:bg-orange-600 px-4 py-2 rounded-full flex items-center gap-2 transition-all shadow-lg shadow-primary/20">
              <span className="material-icons-round text-xl">shopping_cart</span>
              <span className="hidden sm:inline text-sm font-bold">Giỏ hàng</span>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-white text-primary text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center border-2 border-slate-900 animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Categories Bar */}
      <div className="bg-slate-800 border-t border-slate-700">
        <div className="container mx-auto px-4 py-2 flex items-center gap-6 overflow-x-auto hide-scrollbar whitespace-nowrap text-xs font-semibold uppercase tracking-wider">
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex items-center gap-2 bg-primary px-3 py-2 rounded-md hover:bg-orange-600 transition-colors"
          >
            <span className="material-icons-round text-sm">menu</span>
            Danh mục
          </button>
          
          {CATEGORIES.filter(c => c.id !== 'all').map(cat => (
            <Link 
              key={cat.id} 
              to={`/category/${cat.id}`}
              className="flex items-center gap-1.5 hover:text-primary transition-colors py-2"
            >
              <span className="material-icons-round text-sm">{cat.icon}</span>
              {cat.name}
            </Link>
          ))}
          <Link to="/wallet" className="ml-auto flex items-center gap-1.5 text-primary hover:brightness-110">
            <span className="material-icons-round text-sm">wallet</span>
            Nạp tiền
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
