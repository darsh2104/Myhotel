import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, Receipt, ShoppingBag, ArrowRight, User, Hash, Utensils, Sparkles } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (itemId: string, change: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
  customerName: string;
  setCustomerName: (name: string) => void;
  tableNumber: string;
  setTableNumber: (table: string) => void;
  orderType: 'Dine-In' | 'Takeaway';
  setOrderType: (type: 'Dine-In' | 'Takeaway') => void;
  onPlaceOrder: (notes?: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  customerName,
  setCustomerName,
  tableNumber,
  setTableNumber,
  orderType,
  setOrderType,
  onPlaceOrder,
}) => {
  const [orderNotes, setOrderNotes] = useState('');
  const [includeGst, setIncludeGst] = useState(false);

  if (!isOpen) return null;

  const subtotal = cart.reduce(
    (sum, item) => sum + item.menuItem.price * item.quantity,
    0
  );
  const gstAmount = includeGst ? Math.round(subtotal * 0.05) : 0;
  const finalTotal = subtotal + gstAmount;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm flex justify-end animate-fadeIn">
      {/* Backdrop overlay click */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Cart Drawer Panel */}
      <div className="relative w-full max-w-md bg-[#FDFBF7] h-full shadow-2xl flex flex-col border-l border-[#E5D5C5] text-[#2C1A11] z-10">
        
        {/* Header */}
        <div className="p-5 bg-[#2C1A11] text-[#F5EBE1] flex items-center justify-between border-b border-[#4A3022]">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 bg-[#3A2419] rounded-xl text-[#FBBF24] border border-[#523626]">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold font-serif text-[#FFFBEB]">Your SVP Order</h2>
              <p className="text-xs text-[#D4B89A]">
                {cart.length === 0 ? 'Empty Cart' : `${cart.reduce((a, c) => a + c.quantity, 0)} Items Selected`}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {cart.length > 0 && (
              <button
                onClick={onClearCart}
                className="text-xs text-[#D4B89A] hover:text-red-300 underline px-2 py-1"
                title="Clear all items"
              >
                Clear
              </button>
            )}
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-[#D4B89A] hover:text-white hover:bg-[#3A2419] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Customer & Order Details Form */}
        <div className="p-4 bg-[#F8F3EC] border-b border-[#E5D5C5] space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[11px] font-bold text-[#735746] flex items-center gap-1 mb-1">
                <User className="w-3 h-3 text-[#D97706]" /> Customer Name
              </label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="e.g. Guest / Rahul"
                className="w-full px-3 py-1.5 bg-white border border-[#E5D5C5] rounded-lg text-xs text-[#2C1A11] focus:outline-none focus:ring-1 focus:ring-[#D97706]"
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-[#735746] flex items-center gap-1 mb-1">
                <Utensils className="w-3 h-3 text-[#D97706]" /> Order Mode
              </label>
              <div className="flex rounded-lg overflow-hidden border border-[#E5D5C5] bg-white p-0.5">
                <button
                  type="button"
                  onClick={() => setOrderType('Dine-In')}
                  className={`flex-1 py-1 text-[11px] font-bold rounded ${
                    orderType === 'Dine-In'
                      ? 'bg-[#2C1A11] text-white'
                      : 'text-[#735746] hover:bg-[#F8F3EC]'
                  }`}
                >
                  Dine-In
                </button>
                <button
                  type="button"
                  onClick={() => setOrderType('Takeaway')}
                  className={`flex-1 py-1 text-[11px] font-bold rounded ${
                    orderType === 'Takeaway'
                      ? 'bg-[#2C1A11] text-white'
                      : 'text-[#735746] hover:bg-[#F8F3EC]'
                  }`}
                >
                  Takeaway
                </button>
              </div>
            </div>
          </div>

          {orderType === 'Dine-In' && (
            <div>
              <label className="text-[11px] font-bold text-[#735746] flex items-center gap-1 mb-1">
                <Hash className="w-3 h-3 text-[#D97706]" /> Select Table Number
              </label>
              <select
                value={tableNumber}
                onChange={(e) => setTableNumber(e.target.value)}
                className="w-full px-3 py-1.5 bg-white border border-[#E5D5C5] rounded-lg text-xs font-bold text-[#2C1A11] focus:outline-none focus:ring-1 focus:ring-[#D97706]"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15].map((num) => (
                  <option key={num} value={`Table ${num}`}>
                    Table {num}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Item List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-[#8C6D58]">
              <div className="w-16 h-16 rounded-2xl bg-[#F8F3EC] flex items-center justify-center mb-3 border border-[#E5D5C5]">
                <Utensils className="w-8 h-8 text-[#C4A892]" />
              </div>
              <h3 className="text-base font-bold text-[#2C1A11]">Your cart is empty</h3>
              <p className="text-xs text-[#735746] max-w-xs mt-1">
                Select delicious Veg or Non-Veg Fried Rice & Noodles from SVP Hotel menu to build your order.
              </p>
            </div>
          ) : (
            cart.map((item) => {
              const itemTotal = item.menuItem.price * item.quantity;
              const isVeg = item.menuItem.category === 'VEG';

              return (
                <div
                  key={item.menuItem.id}
                  className="bg-white p-3.5 rounded-xl border border-[#E5D5C5] shadow-sm flex items-center justify-between gap-3"
                >
                  {/* Veg/Non-Veg Dot & Details */}
                  <div className="flex items-start space-x-3 flex-1 min-w-0">
                    <div
                      className={`w-3.5 h-3.5 border-2 ${
                        isVeg ? 'border-[#15803D]' : 'border-[#B91C1C]'
                      } p-0.5 flex items-center justify-center rounded-sm bg-white shrink-0 mt-1`}
                    >
                      <div
                        className={`w-1.5 h-1.5 rounded-full ${
                          isVeg ? 'bg-[#15803D]' : 'bg-[#B91C1C]'
                        }`}
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h4 className="text-xs sm:text-sm font-bold text-[#2C1A11] truncate">
                        {item.menuItem.name}
                      </h4>
                      <p className="text-[11px] text-[#735746]">
                        Rs. {item.menuItem.price} × {item.quantity}
                      </p>
                    </div>
                  </div>

                  {/* Quantity Stepper & Price */}
                  <div className="flex items-center space-x-3 shrink-0">
                    <div className="flex items-center bg-[#F8F3EC] border border-[#E5D5C5] rounded-lg p-0.5">
                      <button
                        onClick={() => onUpdateQuantity(item.menuItem.id, -1)}
                        className="w-6 h-6 flex items-center justify-center bg-white hover:bg-amber-100 text-[#2C1A11] rounded transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-6 text-center text-xs font-black text-[#2C1A11]">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.menuItem.id, 1)}
                        className="w-6 h-6 flex items-center justify-center bg-[#D97706] hover:bg-[#B45309] text-white rounded transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <span className="text-xs sm:text-sm font-black text-[#2C1A11] w-14 text-right">
                      Rs.{itemTotal}
                    </span>

                    <button
                      onClick={() => onRemoveItem(item.menuItem.id)}
                      className="text-[#8C6D58] hover:text-red-600 p-1 transition-colors"
                      title="Remove item"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Calculation & Place Order CTA */}
        {cart.length > 0 && (
          <div className="p-5 bg-white border-t border-[#E5D5C5] space-y-3">
            {/* Optional Special Instructions */}
            <div>
              <input
                type="text"
                value={orderNotes}
                onChange={(e) => setOrderNotes(e.target.value)}
                placeholder="Kitchen notes (e.g. Extra spicy, no onions)..."
                className="w-full px-3 py-1.5 bg-[#F8F3EC] border border-[#E5D5C5] rounded-lg text-xs text-[#2C1A11] focus:outline-none focus:ring-1 focus:ring-[#D97706]"
              />
            </div>

            {/* Calculations Breakdown */}
            <div className="space-y-1.5 text-xs text-[#735746] pt-1">
              <div className="flex justify-between">
                <span>Items Subtotal:</span>
                <span className="font-semibold text-[#2C1A11]">Rs. {subtotal}</span>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeGst}
                    onChange={(e) => setIncludeGst(e.target.checked)}
                    className="accent-[#D97706] rounded"
                  />
                  <span>Include 5% GST tax</span>
                </label>
                <span className="font-semibold text-[#2C1A11]">
                  {includeGst ? `Rs. ${gstAmount}` : 'Rs. 0'}
                </span>
              </div>

              <div className="flex justify-between text-sm font-black text-[#2C1A11] pt-2 border-t border-[#F0E4D8]">
                <span>Total Payable Amt:</span>
                <span className="text-base text-[#D97706]">Rs. {finalTotal}/-</span>
              </div>
            </div>

            {/* Place Order CTA */}
            <button
              onClick={() => onPlaceOrder(orderNotes)}
              className="w-full py-3.5 px-4 bg-gradient-to-r from-[#2C1A11] to-[#4A3022] hover:from-[#3A2419] hover:to-[#523626] text-[#FFFBEB] font-extrabold text-sm rounded-xl shadow-lg flex items-center justify-center space-x-2 transition-all transform active:scale-98 border border-[#D97706]/40"
            >
              <Receipt className="w-5 h-5 text-[#FBBF24]" />
              <span>Generate Official Receipt</span>
              <ArrowRight className="w-4 h-4 text-[#FBBF24]" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
