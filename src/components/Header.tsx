import React from 'react';
import { ShoppingBag, History, UtensilsCrossed, Sparkles, Clock, LayoutGrid, ShieldCheck, User, UserCheck } from 'lucide-react';
import { ViewMode } from '../types';

interface HeaderProps {
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  cartCount: number;
  openCart: () => void;
  tableNumber: string;
  setTableNumber: (table: string) => void;
  orderType: 'Dine-In' | 'Takeaway';
  setOrderType: (type: 'Dine-In' | 'Takeaway') => void;
  customerName: string;
  setCustomerName: (name: string) => void;
  occupiedTablesCount: number;
  totalTablesCount: number;
  adminUsername: string;
  isAdminLoggedIn: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  viewMode,
  setViewMode,
  cartCount,
  openCart,
  tableNumber,
  setTableNumber,
  orderType,
  setOrderType,
  customerName,
  setCustomerName,
  occupiedTablesCount,
  totalTablesCount,
  adminUsername,
  isAdminLoggedIn,
}) => {
  const [time, setTime] = React.useState<string>('');

  React.useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="bg-[#2C1A11] text-[#F5EBE1] border-b border-[#4A3022] sticky top-0 z-30 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-2">
          
          {/* Logo & Brand Name */}
          <div className="flex items-center space-x-3 cursor-pointer shrink-0" onClick={() => setViewMode('pos')}>
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-[#D97706] to-[#78350F] flex items-center justify-center shadow-inner border border-[#F59E0B]/30">
              <UtensilsCrossed className="w-6 h-6 text-[#FFFBEB]" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-lg sm:text-2xl font-black tracking-tight text-[#FFFBEB] font-serif">
                  SVP HOTEL
                </span>
                <span className="hidden xl:inline-block px-2 py-0.5 text-xs font-semibold rounded bg-[#D97706]/20 text-[#FBBF24] border border-[#D97706]/40">
                  ESTD. 1998
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-[#D4B89A] font-medium flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-[#FBBF24]" />
                Multi-Section Food & Table Management
              </p>
            </div>
          </div>

          {/* Table / Order Type / Customer Name Bar */}
          <div className="hidden lg:flex items-center space-x-3 bg-[#3A2419] p-1.5 rounded-xl border border-[#523626]">
            {/* Customer Username / Name */}
            <div className="flex items-center space-x-1.5 bg-[#25150E] px-2.5 py-1 rounded-lg border border-[#523626]">
              <User className="w-3.5 h-3.5 text-[#D97706]" />
              <input
                type="text"
                placeholder="Customer Name..."
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="bg-transparent text-xs text-[#FFFBEB] placeholder-[#D4B89A]/60 font-semibold focus:outline-none w-28"
              />
            </div>

            {/* Dine-In vs Takeaway */}
            <div className="flex rounded-lg overflow-hidden p-0.5 bg-[#25150E]">
              <button
                onClick={() => setOrderType('Dine-In')}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all ${
                  orderType === 'Dine-In'
                    ? 'bg-[#D97706] text-white shadow-sm'
                    : 'text-[#D4B89A] hover:text-white'
                }`}
              >
                Dine-In
              </button>
              <button
                onClick={() => setOrderType('Takeaway')}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all ${
                  orderType === 'Takeaway'
                    ? 'bg-[#D97706] text-white shadow-sm'
                    : 'text-[#D4B89A] hover:text-white'
                }`}
              >
                Takeaway
              </button>
            </div>

            {/* Table Selector */}
            {orderType === 'Dine-In' && (
              <div className="flex items-center space-x-1.5 text-xs text-[#D4B89A] pl-1 pr-2">
                <span>Table:</span>
                <select
                  value={tableNumber}
                  onChange={(e) => setTableNumber(e.target.value)}
                  className="bg-[#25150E] text-[#FFFBEB] text-xs font-bold rounded-lg px-2 py-1 border border-[#523626] focus:outline-none focus:border-[#D97706]"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                    <option key={num} value={`Table 0${num}`}>
                      Table 0{num}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* Nav View Modes & Cart Button */}
          <div className="flex items-center space-x-1.5 sm:space-x-2">
            {/* Nav Modes */}
            <nav className="flex bg-[#3A2419] p-1 rounded-xl border border-[#523626]">
              {/* POS Menu */}
              <button
                onClick={() => setViewMode('pos')}
                className={`flex items-center space-x-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                  viewMode === 'pos'
                    ? 'bg-[#F5EBE1] text-[#2C1A11] shadow-sm font-bold'
                    : 'text-[#D4B89A] hover:text-white hover:bg-[#4A3022]/50'
                }`}
                title="POS Menu"
              >
                <UtensilsCrossed className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Menu</span>
              </button>

              {/* Table Floor */}
              <button
                onClick={() => setViewMode('tables')}
                className={`flex items-center space-x-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                  viewMode === 'tables'
                    ? 'bg-[#F5EBE1] text-[#2C1A11] shadow-sm font-bold'
                    : 'text-[#D4B89A] hover:text-white hover:bg-[#4A3022]/50'
                }`}
                title="Table Status Floor"
              >
                <LayoutGrid className="w-3.5 h-3.5 text-emerald-400" />
                <span className="hidden md:inline">Tables</span>
                <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-emerald-500/20 text-emerald-300 font-extrabold border border-emerald-500/40">
                  {occupiedTablesCount}/{totalTablesCount}
                </span>
              </button>

              {/* Order History */}
              <button
                onClick={() => setViewMode('history')}
                className={`flex items-center space-x-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                  viewMode === 'history'
                    ? 'bg-[#F5EBE1] text-[#2C1A11] shadow-sm font-bold'
                    : 'text-[#D4B89A] hover:text-white hover:bg-[#4A3022]/50'
                }`}
                title="Order History"
              >
                <History className="w-3.5 h-3.5 text-amber-400" />
                <span className="hidden md:inline">Orders</span>
              </button>

              {/* Admin Portal */}
              <button
                onClick={() => setViewMode('admin')}
                className={`flex items-center space-x-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                  viewMode === 'admin'
                    ? 'bg-[#D97706] text-white shadow-sm font-bold'
                    : 'text-[#D4B89A] hover:text-white hover:bg-[#4A3022]/50'
                }`}
                title="Admin & Staff Portal"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-amber-300" />
                <span className="hidden md:inline">
                  {isAdminLoggedIn ? `@${adminUsername}` : 'Admin'}
                </span>
              </button>
            </nav>

            {/* Cart Button */}
            <button
              onClick={openCart}
              className="relative flex items-center justify-center p-2 sm:px-3.5 sm:py-2 bg-gradient-to-r from-[#D97706] to-[#B45309] hover:from-[#B45309] hover:to-[#78350F] text-white rounded-xl shadow-lg transition-all transform active:scale-95 font-semibold text-xs border border-[#F59E0B]/30"
            >
              <ShoppingBag className="w-4 h-4 sm:mr-1.5" />
              <span className="hidden sm:inline">Cart</span>
              {cartCount > 0 && (
                <span className="ml-1 bg-[#FFFBEB] text-[#78350F] font-black text-xs px-1.5 py-0.2 rounded-full shadow-inner animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

        </div>
      </div>

      {/* Sub-bar for mobile Customer Name / Table selection & Live Time */}
      <div className="lg:hidden bg-[#22140D] px-4 py-2 flex flex-wrap items-center justify-between gap-2 text-xs border-t border-[#3A2419] text-[#D4B89A]">
        <div className="flex items-center space-x-2">
          <input
            type="text"
            placeholder="Customer Name"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            className="bg-[#3A2419] text-[#FFFBEB] font-semibold rounded px-2 py-0.5 border border-[#523626] w-28 text-xs"
          />
          <span>Table:</span>
          <select
            value={tableNumber}
            onChange={(e) => setTableNumber(e.target.value)}
            className="bg-[#3A2419] text-[#FFFBEB] font-bold rounded px-1.5 py-0.5 border border-[#523626]"
          >
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
              <option key={num} value={`Table 0${num}`}>
                T-0{num}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center space-x-1 text-[11px]">
          <Clock className="w-3 h-3 text-[#D97706]" />
          <span>{time || 'SVP Hotel'}</span>
        </div>
      </div>
    </header>
  );
};
