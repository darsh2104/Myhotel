import React from 'react';
import { Search, X, Sparkles, Filter, Utensils, Flame, Coffee, ConciergeBell, Layers } from 'lucide-react';
import { Category, FoodSection } from '../types';

interface CategoryFilterProps {
  activeSection: FoodSection;
  setActiveSection: (section: FoodSection) => void;
  activeCategory: Category | 'ALL';
  setActiveCategory: (cat: Category | 'ALL') => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  sortBy: 'recommended' | 'price-asc' | 'price-desc';
  setSortBy: (sort: 'recommended' | 'price-asc' | 'price-desc') => void;
  vegCount: number;
  nonVegCount: number;
  totalItemsCount: number;
}

const FOOD_SECTIONS: { id: FoodSection; label: string; icon: string }[] = [
  { id: 'All', label: 'All Sections', icon: '🍽️' },
  { id: 'Starters & Soups', label: 'Starters & Soups', icon: '🍲' },
  { id: 'Fried Rice & Noodles', label: 'Fried Rice & Noodles', icon: '🍚' },
  { id: 'Biryani Specials', label: 'Biryani Specials', icon: '🥘' },
  { id: 'Curries & Breads', label: 'Curries & Breads', icon: '🫓' },
  { id: 'Desserts & Beverages', label: 'Desserts & Drinks', icon: '🍧' },
];

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  activeSection,
  setActiveSection,
  activeCategory,
  setActiveCategory,
  searchQuery,
  setSearchQuery,
  sortBy,
  setSortBy,
  vegCount,
  nonVegCount,
  totalItemsCount,
}) => {
  return (
    <div className="bg-[#FFFFFF] rounded-2xl p-4 sm:p-5 shadow-sm border border-[#E5D5C5] mb-6">
      {/* Top bar: Search input & Sorting */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
        {/* Search Bar */}
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8C6D58]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Starters, Biryani, Rice, Noodles, Paneer, Chicken, Drinks..."
            className="w-full pl-10 pr-10 py-2.5 bg-[#F9F6F0] border border-[#E5D5C5] rounded-xl text-sm text-[#2C1A11] placeholder-[#8C6D58]/70 focus:outline-none focus:ring-2 focus:ring-[#D97706]/50 focus:bg-white transition-all font-medium"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8C6D58] hover:text-[#2C1A11] p-1 rounded-full hover:bg-black/5"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Sort Selector */}
        <div className="flex items-center space-x-2 text-xs font-semibold text-[#523A2B] self-end md:self-auto">
          <Filter className="w-4 h-4 text-[#D97706]" />
          <span>Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="bg-[#F9F6F0] text-[#2C1A11] border border-[#E5D5C5] rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#D97706] font-semibold text-xs cursor-pointer"
          >
            <option value="recommended">Menu Default</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Row 2: Food Sections Chips (All, Starters, Rice/Noodles, Biryani, Curries, Desserts) */}
      <div className="mb-4">
        <div className="flex items-center space-x-1.5 mb-2 text-xs font-bold text-[#8C6D58] uppercase tracking-wider">
          <Layers className="w-3.5 h-3.5 text-[#D97706]" />
          <span>Select Food Section:</span>
        </div>
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 no-scrollbar">
          {FOOD_SECTIONS.map((sec) => (
            <button
              key={sec.id}
              onClick={() => setActiveSection(sec.id)}
              className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold shrink-0 transition-all ${
                activeSection === sec.id
                  ? 'bg-[#3A2218] text-[#FFFBEB] shadow-sm border border-[#3A2218] scale-[1.02]'
                  : 'bg-[#F9F6F0] text-[#523A2B] hover:bg-[#EFE5D9] border border-[#E5D5C5]'
              }`}
            >
              <span>{sec.icon}</span>
              <span>{sec.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Row 3: Dietary Filter (All, Veg, Non-Veg) */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#F0E4D8]">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setActiveCategory('ALL')}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeCategory === 'ALL'
                ? 'bg-[#D97706] text-white shadow-sm border border-[#D97706]'
                : 'bg-[#F8F3EC] text-[#523A2B] hover:bg-[#EFE5D9] border border-[#E5D5C5]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-200" />
            <span>ALL DIETS</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-black/10 font-extrabold">
              {totalItemsCount}
            </span>
          </button>

          <button
            onClick={() => setActiveCategory('VEG')}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeCategory === 'VEG'
                ? 'bg-[#15803D] text-[#FFFFFF] shadow-sm border border-[#15803D]'
                : 'bg-[#F0FDF4] text-[#166534] hover:bg-[#DCFCE7] border border-[#BBF7D0]'
            }`}
          >
            <div className="w-3 h-3 border-2 border-[#166534] p-0.5 flex items-center justify-center rounded-sm bg-white">
              <div className="w-1 h-1 rounded-full bg-[#166534]" />
            </div>
            <span>VEG DISHES</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-white/20 font-extrabold">
              {vegCount}
            </span>
          </button>

          <button
            onClick={() => setActiveCategory('NON-VEG')}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeCategory === 'NON-VEG'
                ? 'bg-[#B91C1C] text-[#FFFFFF] shadow-sm border border-[#B91C1C]'
                : 'bg-[#FEF2F2] text-[#991B1B] hover:bg-[#FEE2E2] border border-[#FECACA]'
            }`}
          >
            <div className="w-3 h-3 border-2 border-[#991B1B] p-0.5 flex items-center justify-center rounded-sm bg-white">
              <div className="w-1 h-1 rounded-full bg-[#991B1B]" />
            </div>
            <span>NON-VEG DISHES</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-white/20 font-extrabold">
              {nonVegCount}
            </span>
          </button>
        </div>

        {/* Active Filter Indicator */}
        {(activeSection !== 'All' || activeCategory !== 'ALL' || searchQuery) && (
          <button
            onClick={() => {
              setActiveSection('All');
              setActiveCategory('ALL');
              setSearchQuery('');
            }}
            className="text-xs font-semibold text-[#B91C1C] hover:underline flex items-center space-x-1"
          >
            <X className="w-3.5 h-3.5" />
            <span>Reset Filters</span>
          </button>
        )}
      </div>
    </div>
  );
};
