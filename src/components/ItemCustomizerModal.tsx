import React, { useState } from 'react';
import { X, Flame, Plus, Minus, ShoppingBag, Star } from 'lucide-react';
import { MenuItem } from '../types';

interface ItemCustomizerModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAddToCart: (item: MenuItem, quantity: number, notes?: string) => void;
}

export const ItemCustomizerModal: React.FC<ItemCustomizerModalProps> = ({
  item,
  onClose,
  onAddToCart,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [spice, setSpice] = useState<'Mild' | 'Medium' | 'Spicy'>('Medium');
  const [notes, setNotes] = useState('');

  if (!item) return null;

  const isVeg = item.category === 'VEG';
  const totalPrice = item.price * quantity;

  const handleAdd = () => {
    onAddToCart(item, quantity, notes ? `Spice: ${spice}. ${notes}` : `Spice: ${spice}`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
      <div className="relative w-full max-w-lg bg-white rounded-3xl overflow-hidden shadow-2xl border border-[#E5D5C5]">
        
        {/* Header Image */}
        <div className="relative h-56 w-full bg-[#F3EBE2]">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-md transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-4 right-4 text-white">
            <div className="flex items-center space-x-2 mb-1">
              <span
                className={`text-[10px] font-black uppercase px-2 py-0.5 rounded ${
                  isVeg ? 'bg-green-600' : 'bg-red-600'
                }`}
              >
                {item.category}
              </span>
              <span className="text-xs bg-white/20 backdrop-blur-sm px-2 py-0.5 rounded font-medium">
                {item.subCategory}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black">{item.name}</h2>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5 text-[#2C1A11]">
          <p className="text-sm text-[#735746] leading-relaxed">
            {item.description}
          </p>

          {/* Spice Level Preference */}
          <div>
            <label className="text-xs font-bold text-[#735746] flex items-center gap-1 mb-2">
              <Flame className="w-4 h-4 text-[#D97706]" /> Choose Spice Level
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['Mild', 'Medium', 'Spicy'] as const).map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setSpice(level)}
                  className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all ${
                    spice === level
                      ? 'bg-[#2C1A11] text-[#FFFBEB] border-[#2C1A11] shadow-sm'
                      : 'bg-[#F8F3EC] text-[#523A2B] border-[#E5D5C5] hover:bg-[#EFE5D9]'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          {/* Special Kitchen Notes */}
          <div>
            <label className="text-xs font-bold text-[#735746] block mb-1">
              Special Instructions
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Less oil, extra spring onions..."
              className="w-full px-3.5 py-2 bg-[#F8F3EC] border border-[#E5D5C5] rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#D97706]/50"
            />
          </div>

          {/* Quantity Stepper & Price Footer */}
          <div className="pt-4 border-t border-[#F0E4D8] flex items-center justify-between">
            <div className="flex items-center bg-[#F8F3EC] border border-[#E5D5C5] rounded-xl p-1">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-8 h-8 flex items-center justify-center bg-white hover:bg-amber-100 rounded-lg text-[#2C1A11] font-bold"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-10 text-center font-black text-sm text-[#2C1A11]">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-8 h-8 flex items-center justify-center bg-[#D97706] hover:bg-[#B45309] text-white rounded-lg font-bold"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              onClick={handleAdd}
              className="flex-1 ml-4 py-3 px-5 bg-gradient-to-r from-[#2C1A11] to-[#4A3022] hover:from-[#3A2419] text-white rounded-xl font-extrabold text-sm shadow-md flex items-center justify-between transition-all"
            >
              <span className="flex items-center space-x-1">
                <ShoppingBag className="w-4 h-4 text-[#FBBF24]" />
                <span>Add To Order</span>
              </span>
              <span className="text-[#FBBF24]">Rs. {totalPrice}/-</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
