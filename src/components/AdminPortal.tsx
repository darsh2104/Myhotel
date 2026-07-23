import React, { useState } from 'react';
import { MenuItem, Order, TableInfo, TableStatus } from '../types';
import { ShieldCheck, UserCheck, KeyRound, LayoutGrid, ShoppingBag, Utensils, DollarSign, CheckCircle2, XCircle, Edit3, Power, RefreshCw, Lock } from 'lucide-react';

interface AdminPortalProps {
  adminUsername: string;
  setAdminUsername: (name: string) => void;
  isAdminLoggedIn: boolean;
  setIsAdminLoggedIn: (status: boolean) => void;
  tables: TableInfo[];
  onUpdateTableStatus: (tableId: string, status: TableStatus, customerName?: string) => void;
  orders: Order[];
  onUpdateOrderStatus: (orderId: string, status: 'Preparing' | 'Served' | 'Completed' | 'Cancelled') => void;
  menuItems: MenuItem[];
  onToggleDishAvailability: (dishId: string) => void;
  onUpdateDishPrice: (dishId: string, newPrice: number) => void;
}

export const AdminPortal: React.FC<AdminPortalProps> = ({
  adminUsername,
  setAdminUsername,
  isAdminLoggedIn,
  setIsAdminLoggedIn,
  tables,
  onUpdateTableStatus,
  orders,
  onUpdateOrderStatus,
  menuItems,
  onToggleDishAvailability,
  onUpdateDishPrice,
}) => {
  const [usernameInput, setUsernameInput] = useState(adminUsername || '');
  const [passwordInput, setPasswordInput] = useState('');
  const [activeTab, setActiveTab] = useState<'overview' | 'tables' | 'orders' | 'menu'>('overview');
  const [editingPriceDishId, setEditingPriceDishId] = useState<string | null>(null);
  const [newPriceValue, setNewPriceValue] = useState<number>(0);
  const [dishSearch, setDishSearch] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (usernameInput.trim()) {
      setAdminUsername(usernameInput.trim());
      setIsAdminLoggedIn(true);
    }
  };

  const handleLogout = () => {
    setIsAdminLoggedIn(false);
  };

  const totalSalesToday = orders
    .filter((o) => o.status !== 'Cancelled')
    .reduce((sum, o) => sum + o.totalAmount, 0);

  const completedOrdersCount = orders.filter((o) => o.status === 'Completed' || !o.status).length;
  const pendingOrdersCount = orders.filter((o) => o.status === 'Preparing' || o.status === 'Served').length;

  // Filter menu items for dish manager
  const filteredDishes = menuItems.filter((m) =>
    m.name.toLowerCase().includes(dishSearch.toLowerCase()) ||
    m.foodSection.toLowerCase().includes(dishSearch.toLowerCase())
  );

  if (!isAdminLoggedIn) {
    return (
      <div className="max-w-md mx-auto my-8 bg-white p-6 sm:p-8 rounded-2xl shadow-xl border border-[#E5D5C5]">
        <div className="text-center mb-6">
          <div className="w-14 h-14 bg-[#3A2218] text-amber-400 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-md">
            <Lock className="w-7 h-7" />
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[#2C1A11]">
            Admin & Staff Login
          </h2>
          <p className="text-xs text-[#8C6D58] mt-1">
            Access hotel management, table floor controls, menu pricing, and order live tracking.
          </p>
        </div>

        {/* Quick Credentials Preset for Customers / Demo */}
        <div className="bg-[#FFFBEB] border border-[#FDE68A] p-3.5 rounded-xl mb-6 text-xs text-[#B45309]">
          <p className="font-bold flex items-center space-x-1 mb-1">
            <ShieldCheck className="w-4 h-4 text-amber-600" />
            <span>Customer & Demo Admin Usernames:</span>
          </p>
          <div className="flex flex-wrap gap-1.5 mt-2">
            {['svpadmin', 'manager', 'cashier1', 'chef_kumar'].map((uname) => (
              <button
                key={uname}
                type="button"
                onClick={() => {
                  setUsernameInput(uname);
                  setPasswordInput('1234');
                }}
                className="bg-white hover:bg-amber-100 text-[#2C1A11] px-2.5 py-1 rounded-lg font-mono font-bold border border-[#FCD34D] transition-all"
              >
                @{uname}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#523A2B] uppercase tracking-wider mb-1">
              Admin / Staff Username
            </label>
            <input
              type="text"
              required
              placeholder="e.g. svpadmin or manager"
              value={usernameInput}
              onChange={(e) => setUsernameInput(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#F9F6F0] border border-[#E5D5C5] rounded-xl text-sm font-semibold text-[#2C1A11] focus:outline-none focus:ring-2 focus:ring-[#D97706]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#523A2B] uppercase tracking-wider mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter password (e.g. 1234)"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#F9F6F0] border border-[#E5D5C5] rounded-xl text-sm font-semibold text-[#2C1A11] focus:outline-none focus:ring-2 focus:ring-[#D97706]"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#3A2218] hover:bg-[#2A170F] text-[#FFFBEB] py-3 rounded-xl font-bold text-sm shadow-md transition-all flex items-center justify-center space-x-2"
          >
            <KeyRound className="w-4 h-4 text-amber-400" />
            <span>Login to Admin Portal</span>
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Admin Header Bar */}
      <div className="bg-[#2A170F] text-[#FFFBEB] p-5 sm:p-6 rounded-2xl shadow-lg border border-[#4A3022] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            <span>Authenticated Hotel Staff Portal</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white mt-1">
            Admin Management Console
          </h2>
          <p className="text-xs text-[#D4B89A]">
            Logged in as Admin User: <span className="text-amber-300 font-mono font-bold">@{adminUsername}</span>
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="bg-rose-900/60 hover:bg-rose-800 text-rose-200 border border-rose-700/50 px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-2 self-start md:self-auto"
        >
          <Power className="w-4 h-4 text-rose-400" />
          <span>Logout Admin</span>
        </button>
      </div>

      {/* Admin Nav Tabs */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-1 no-scrollbar border-b border-[#E5D5C5]">
        <button
          onClick={() => setActiveTab('overview')}
          className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all shrink-0 ${
            activeTab === 'overview'
              ? 'bg-[#3A2218] text-[#FFFBEB] shadow-sm'
              : 'bg-white text-[#523A2B] hover:bg-[#F9F6F0] border border-[#E5D5C5]'
          }`}
        >
          <DollarSign className="w-4 h-4 text-amber-400" />
          <span>Sales & Revenue Summary</span>
        </button>

        <button
          onClick={() => setActiveTab('tables')}
          className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all shrink-0 ${
            activeTab === 'tables'
              ? 'bg-[#3A2218] text-[#FFFBEB] shadow-sm'
              : 'bg-white text-[#523A2B] hover:bg-[#F9F6F0] border border-[#E5D5C5]'
          }`}
        >
          <LayoutGrid className="w-4 h-4 text-emerald-400" />
          <span>Table Floor Override ({tables.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('orders')}
          className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all shrink-0 ${
            activeTab === 'orders'
              ? 'bg-[#3A2218] text-[#FFFBEB] shadow-sm'
              : 'bg-white text-[#523A2B] hover:bg-[#F9F6F0] border border-[#E5D5C5]'
          }`}
        >
          <ShoppingBag className="w-4 h-4 text-amber-400" />
          <span>Orders Live Status ({orders.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('menu')}
          className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all shrink-0 ${
            activeTab === 'menu'
              ? 'bg-[#3A2218] text-[#FFFBEB] shadow-sm'
              : 'bg-white text-[#523A2B] hover:bg-[#F9F6F0] border border-[#E5D5C5]'
          }`}
        >
          <Utensils className="w-4 h-4 text-rose-400" />
          <span>Dish Availability & Prices ({menuItems.length})</span>
        </button>
      </div>

      {/* TAB 1: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-[#E5D5C5] shadow-sm">
              <p className="text-xs font-bold text-[#8C6D58] uppercase">Today's Revenue</p>
              <p className="text-2xl font-black text-[#15803D] mt-1">₹{totalSalesToday}</p>
              <p className="text-[11px] text-[#523A2B] mt-1">Total revenue from all settled orders</p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-[#E5D5C5] shadow-sm">
              <p className="text-xs font-bold text-[#8C6D58] uppercase">Total Orders Served</p>
              <p className="text-2xl font-black text-[#2C1A11] mt-1">{orders.length}</p>
              <p className="text-[11px] text-[#523A2B] mt-1">{completedOrdersCount} completed, {pendingOrdersCount} active</p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-[#E5D5C5] shadow-sm">
              <p className="text-xs font-bold text-[#8C6D58] uppercase">Active Tables Occupancy</p>
              <p className="text-2xl font-black text-[#B91C1C] mt-1">
                {tables.filter((t) => t.status === 'Occupied').length} / {tables.length}
              </p>
              <p className="text-[11px] text-[#523A2B] mt-1">
                {tables.filter((t) => t.status === 'Free').length} tables currently free
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-[#E5D5C5] shadow-sm">
              <p className="text-xs font-bold text-[#8C6D58] uppercase">Average Order Value</p>
              <p className="text-2xl font-black text-[#D97706] mt-1">
                ₹{orders.length ? Math.round(totalSalesToday / orders.length) : 0}
              </p>
              <p className="text-[11px] text-[#523A2B] mt-1">Per dining bill average</p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: TABLES OVERRIDE */}
      {activeTab === 'tables' && (
        <div className="bg-white p-5 rounded-2xl border border-[#E5D5C5] shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-black text-[#2C1A11]">
              Instant Table Status Control
            </h3>
            <span className="text-xs text-[#8C6D58] font-semibold">
              Admin override permission active
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {tables.map((t) => (
              <div key={t.id} className="p-3.5 bg-[#F9F6F0] rounded-xl border border-[#E5D5C5] space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-extrabold text-sm text-[#2C1A11]">{t.number}</span>
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-black/10">
                    {t.status}
                  </span>
                </div>
                <p className="text-xs text-[#8C6D58]">{t.section} • {t.capacity} seats</p>

                <div className="grid grid-cols-3 gap-1 pt-1">
                  <button
                    onClick={() => onUpdateTableStatus(t.id, 'Free')}
                    className={`py-1 text-[10px] font-bold rounded-lg border ${
                      t.status === 'Free' ? 'bg-emerald-700 text-white border-emerald-800' : 'bg-white text-emerald-800 border-emerald-300 hover:bg-emerald-50'
                    }`}
                  >
                    Free
                  </button>

                  <button
                    onClick={() => onUpdateTableStatus(t.id, 'Occupied', 'Admin Set Guest')}
                    className={`py-1 text-[10px] font-bold rounded-lg border ${
                      t.status === 'Occupied' ? 'bg-rose-700 text-white border-rose-800' : 'bg-white text-rose-800 border-rose-300 hover:bg-rose-50'
                    }`}
                  >
                    Occupied
                  </button>

                  <button
                    onClick={() => onUpdateTableStatus(t.id, 'Reserved', 'Admin Booking')}
                    className={`py-1 text-[10px] font-bold rounded-lg border ${
                      t.status === 'Reserved' ? 'bg-amber-700 text-white border-amber-800' : 'bg-white text-amber-800 border-amber-300 hover:bg-amber-50'
                    }`}
                  >
                    Reserved
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: ORDERS MONITOR */}
      {activeTab === 'orders' && (
        <div className="bg-white p-5 rounded-2xl border border-[#E5D5C5] shadow-sm space-y-4">
          <h3 className="text-base font-black text-[#2C1A11]">
            Live Orders Management
          </h3>

          {orders.length === 0 ? (
            <p className="text-xs text-[#8C6D58] py-8 text-center italic">
              No orders placed yet. Orders will show up here in real-time.
            </p>
          ) : (
            <div className="space-y-3">
              {orders.map((ord) => (
                <div key={ord.id} className="p-4 bg-[#F9F6F0] rounded-xl border border-[#E5D5C5] flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-mono font-black text-sm text-[#2C1A11]">{ord.id}</span>
                      <span className="text-xs font-bold text-[#D97706]">{ord.orderType}</span>
                      {ord.tableNumber && (
                        <span className="text-xs font-extrabold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900">
                          {ord.tableNumber}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#8C6D58] mt-0.5">
                      Customer: <span className="font-bold text-[#2C1A11]">{ord.customerName || 'Guest'}</span> • Time: {ord.timestamp}
                    </p>
                    <div className="text-xs text-[#523A2B] mt-1">
                      Items: {ord.items.map((i) => `${i.quantity}x ${i.menuItem.name}`).join(', ')}
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 self-end md:self-auto">
                    <span className="text-base font-black text-[#15803D]">
                      ₹{ord.totalAmount}
                    </span>

                    <div className="flex items-center space-x-1">
                      <button
                        onClick={() => onUpdateOrderStatus(ord.id, 'Preparing')}
                        className={`px-2.5 py-1 text-xs font-bold rounded-lg border ${
                          ord.status === 'Preparing' ? 'bg-amber-600 text-white' : 'bg-white text-amber-800 border-amber-300'
                        }`}
                      >
                        Preparing
                      </button>
                      <button
                        onClick={() => onUpdateOrderStatus(ord.id, 'Served')}
                        className={`px-2.5 py-1 text-xs font-bold rounded-lg border ${
                          ord.status === 'Served' ? 'bg-blue-600 text-white' : 'bg-white text-blue-800 border-blue-300'
                        }`}
                      >
                        Served
                      </button>
                      <button
                        onClick={() => onUpdateOrderStatus(ord.id, 'Completed')}
                        className={`px-2.5 py-1 text-xs font-bold rounded-lg border ${
                          ord.status === 'Completed' || !ord.status ? 'bg-emerald-600 text-white' : 'bg-white text-emerald-800 border-emerald-300'
                        }`}
                      >
                        Completed
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 4: MENU MANAGEMENT */}
      {activeTab === 'menu' && (
        <div className="bg-white p-5 rounded-2xl border border-[#E5D5C5] shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h3 className="text-base font-black text-[#2C1A11]">
              Manage Dish Prices & Availability
            </h3>
            <input
              type="text"
              placeholder="Search dishes to edit..."
              value={dishSearch}
              onChange={(e) => setDishSearch(e.target.value)}
              className="px-3.5 py-1.5 bg-[#F9F6F0] border border-[#E5D5C5] rounded-xl text-xs font-medium text-[#2C1A11]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredDishes.map((dish) => {
              const isAvailable = dish.isAvailable !== false;
              const isEditing = editingPriceDishId === dish.id;

              return (
                <div key={dish.id} className="p-3.5 bg-[#F9F6F0] rounded-xl border border-[#E5D5C5] flex items-center justify-between gap-3">
                  <div className="flex items-center space-x-3">
                    <img src={dish.image} alt={dish.name} className="w-12 h-12 rounded-lg object-cover" />
                    <div>
                      <h4 className="font-bold text-xs text-[#2C1A11]">{dish.name}</h4>
                      <p className="text-[10px] text-[#8C6D58]">{dish.foodSection} • {dish.category}</p>
                      <span className="font-extrabold text-xs text-[#15803D]">
                        ₹{dish.price}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    {/* Price editor */}
                    {isEditing ? (
                      <div className="flex items-center space-x-1">
                        <input
                          type="number"
                          value={newPriceValue}
                          onChange={(e) => setNewPriceValue(Number(e.target.value))}
                          className="w-16 px-2 py-1 text-xs border border-[#D97706] rounded-lg bg-white"
                        />
                        <button
                          onClick={() => {
                            if (newPriceValue > 0) {
                              onUpdateDishPrice(dish.id, newPriceValue);
                              setEditingPriceDishId(null);
                            }
                          }}
                          className="bg-[#15803D] text-white text-[10px] px-2 py-1 rounded-lg font-bold"
                        >
                          Save
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => {
                          setEditingPriceDishId(dish.id);
                          setNewPriceValue(dish.price);
                        }}
                        className="p-1.5 rounded-lg bg-white border border-[#E5D5C5] text-[#523A2B] hover:text-[#D97706]"
                        title="Edit Price"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                    )}

                    {/* Stock toggle */}
                    <button
                      onClick={() => onToggleDishAvailability(dish.id)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all ${
                        isAvailable
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                          : 'bg-rose-100 text-rose-800 border border-rose-300'
                      }`}
                    >
                      {isAvailable ? 'In Stock' : 'Out of Stock'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
