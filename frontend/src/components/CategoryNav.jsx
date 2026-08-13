import React from 'react';
import { Search, Filter, Coffee, GlassWater, Croissant, Utensils, Sparkles, X } from 'lucide-react';

const categoryIcons = {
  'coffee': Coffee,
  'cold-drinks': GlassWater,
  'bakery': Croissant,
  'sandwiches': Utensils
};

const pillClass = (isActive) =>
  `inline-flex items-center gap-2 whitespace-nowrap border font-bold transition-all duration-200 ${
    isActive
      ? 'border-cafegold bg-cafeamber text-cafebg shadow-cafe-btn'
      : 'border-cafeborder bg-cafesurface text-cafemuted hover:border-cafeamber/50 hover:bg-cafeamber/10 hover:text-cafetext'
  }`;

export const CategoryNav = ({
  categories,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  dietaryFilter,
  onDietaryChange
}) => {
  const dietaryOptions = ['All', 'Bestseller', 'Vegan', 'Gluten-Free'];

  return (
    <div className="flex flex-col gap-4 my-6">
      
      {/* Search & Dietary Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        
        {/* Search Input */}
        <div className="relative w-full sm:w-80">
          <Search size={16} className="absolute left-3.5 top-3 text-cafeamber/80" />
          <input
            type="text"
            placeholder="Search espresso, croissant, cold brew..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="input-field pl-9 pr-8"
          />
          {searchQuery && (
            <button 
              onClick={() => onSearchChange('')} 
              className="absolute right-2.5 top-2.5 text-cafemuted hover:text-cafetext p-0.5 rounded-md transition-colors"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Dietary Tag Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 scrollbar-none">
          <span className="text-xs text-cafeamber font-bold mr-1 flex items-center gap-1 whitespace-nowrap">
            <Filter size={13} className="text-cafeamber" /> Filter:
          </span>
          {dietaryOptions.map((tag) => {
            const isActive = (tag === 'All' && !dietaryFilter) || dietaryFilter === tag;
            return (
              <button
                key={tag}
                onClick={() => onDietaryChange(tag === 'All' ? '' : tag)}
                className={`${pillClass(isActive)} rounded-full px-3 py-1.5 text-xs`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2.5 overflow-x-auto pb-2 scrollbar-none">
        
        {/* All Items Button */}
        <button
          onClick={() => onSelectCategory('all')}
          className={`${pillClass(selectedCategory === 'all')} rounded-xl px-4 py-2.5 text-xs`}
        >
          <Sparkles size={15} />
          All Menu Items
        </button>

        {/* Dynamic Categories */}
        {categories.map((cat) => {
          const IconComp = categoryIcons[cat.slug] || Coffee;
          const isSelected = String(selectedCategory) === String(cat.id);

          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`${pillClass(isSelected)} rounded-xl px-4 py-2.5 text-xs`}
            >
              <IconComp size={15} />
              {cat.name}
            </button>
          );
        })}
      </div>
    </div>
  );
};
