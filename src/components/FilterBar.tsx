'use client';

import React from 'react';
import { CATEGORIES } from '@/data/db';
import { FilterOptions, Category } from '@/types/hardware';

interface FilterBarProps {
  filters: FilterOptions;
  onFilterChange: (newFilters: FilterOptions) => void;
}

const FilterBar: React.FC<FilterBarProps> = ({ filters, onFilterChange }) => {
  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value as Category | 'all';
    onFilterChange({
      ...filters,
      category: value === 'all' ? undefined : value,
    });
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onFilterChange({
      ...filters,
      sortByPrice: e.target.value as FilterOptions['sortByPrice'],
    });
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 mb-8 flex flex-col md:flex-row gap-4 items-center justify-between">
      <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
        {/* Category Filter */}
        <div className="flex flex-col gap-1 w-full sm:w-64">
          <label htmlFor="category" className="text-xs font-semibold text-slate-500 uppercase px-1">
            Categoría
          </label>
          <select
            id="category"
            value={filters.category || 'all'}
            onChange={handleCategoryChange}
            className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block p-2.5 outline-none transition-all"
          >
            <option value="all">Todas las categorías</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Price Sort */}
        <div className="flex flex-col gap-1 w-full sm:w-64">
          <label htmlFor="sort" className="text-xs font-semibold text-slate-500 uppercase px-1">
            Ordenar por
          </label>
          <select
            id="sort"
            value={filters.sortByPrice}
            onChange={handleSortChange}
            className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block p-2.5 outline-none transition-all"
          >
            <option value="none">Sin ordenar</option>
            <option value="asc">Precio: Menor a Mayor</option>
            <option value="desc">Precio: Mayor a Menor</option>
          </select>
        </div>
      </div>

      <div className="text-sm text-slate-400 italic">
        ByteMarket &copy; 2024
      </div>
    </div>
  );
};

export default FilterBar;
