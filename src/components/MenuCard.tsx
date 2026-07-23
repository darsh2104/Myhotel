import React from 'react';
import { Plus, Minus, Flame, Star } from 'lucide-react';
import { MenuItem } from '../types';

interface MenuCardProps {
  item: MenuItem;
  cartQuantity: number;
  onAddToCart: (item: MenuItem) => void;
  onUpdateQuantity: (itemId: string, change: number) => void;
  onOpenDetail?: (item: MenuItem) => void;
}

export const MenuCard: React.FC<MenuCardProps> = ({
  item,
  cartQuantity,
  onAddToCart,
  onUpdateQuantity,
  onOpenDetail,
}) => {
  const isVeg = item.category === 'VEG';

  return (
    <div className="group bg-[#FFFFFF] rounded-2xl overflow-hidden border border-[#E5D5C5] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full hover:-translate-y-1">
      {/* Image Container with Badges */}
      <div className="relative h-44 sm:h-48 w-full overflow-hidden bg-[#F3EBE2]">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />

        {/* Veg/Non-Veg Icon Badge */}
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-lg flex items-center space-x-1.5 shadow-md border border-white/50">
          <div
            className={`w-3.5 h-3.5 border-2 ${
              isVeg ? 'border-[#15803D]' : 'border-[#B91C1C]'
            } p-0.5 flex items-center justify-center rounded-sm bg-white`}
          >
            <div
              className={`w-1.5 h-1.5 rounded-full ${
                isVeg ? 'bg-[#15803D]' : 'bg-[#B91C1C]'
              }`}
            />
          </div>
          <span
            className={`text-[10px] font-black uppercase tracking-wider ${
              isVeg ? 'text-[#15803D]' : 'text-[#B91C1C]'
            }`}
          >
            {item.category}
          </span>
        </div>

        {/* Popular Tag */}
        {item.isPopular && (
          <div className="absolute top-3 right-3 bg-gradient-to-r from-[#D97706] to-[#B45309] text-white text-[10px] font-bold px-2.5 py-1 rounded-lg shadow-md flex items-center gap-1">
            <Star className="w-3 h-3 fill-white text-white" />
            <span>Popular</span>
          </div>
        )}

        {/* Price Floating Overlay */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
          <span className="text-xs font-medium px-2 py-0.5 rounded bg-black/40 backdrop-blur-sm text-[#F5EBE1]">
            {item.subCategory}
          </span>
          <span className="text-lg font-black text-[#FEF3C7] tracking-tight drop-shadow">
            Rs. {item.price}/-
          </span>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between bg-[#FFFFFF]">
        <div>
          <div className="flex items-start justify-between gap-2 mb-1.5">
            <h3
              onClick={() => onOpenDetail?.(item)}
              className="text-base font-bold text-[#2C1A11] hover:text-[#D97706] transition-colors cursor-pointer line-clamp-1"
            >
              {item.name}
            </h3>
            {item.spiceLevel && (
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-0.5 shrink-0 ${
                  item.spiceLevel === 'Spicy'
                    ? 'bg-red-100 text-red-700'
                    : item.spiceLevel === 'Medium'
                    ? 'bg-amber-100 text-amber-800'
                    : 'bg-green-100 text-green-800'
                }`}
              >
                <Flame className="w-2.5 h-2.5" />
                {item.spiceLevel}
              </span>
            )}
          </div>

          <p className="text-xs text-[#735746] line-clamp-2 leading-relaxed mb-4">
            {item.description}
          </p>
        </div>

        {/* Action Controls Footer */}
        <div className="pt-3 border-t border-[#F0E4D8] flex items-center justify-between">
          <div className="text-xs text-[#8C6D58] font-medium">
            Choice #{item.choiceNumber}
          </div>

          {cartQuantity === 0 ? (
            <button
              onClick={() => onAddToCart(item)}
              className="flex items-center space-x-1.5 px-3.5 py-2 bg-[#2C1A11] hover:bg-[#4A3022] text-[#FFFBEB] text-xs font-bold rounded-xl shadow transition-all active:scale-95 group-hover:bg-[#D97706]"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add to Order</span>
            </button>
          ) : (
            <div className="flex items-center bg-[#F8F3EC] border border-[#D97706] rounded-xl p-0.5 shadow-sm">
              <button
                onClick={() => onUpdateQuantity(item.id, -1)}
                className="w-7 h-7 flex items-center justify-center bg-white hover:bg-amber-100 text-[#2C1A11] rounded-lg transition-colors font-bold"
                aria-label="Decrease quantity"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-8 text-center font-black text-xs text-[#2C1A11]">
                {cartQuantity}
              </span>
              <button
                onClick={() => onUpdateQuantity(item.id, 1)}
                className="w-7 h-7 flex items-center justify-center bg-[#D97706] hover:bg-[#B45309] text-white rounded-lg transition-colors font-bold"
                aria-label="Increase quantity"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
