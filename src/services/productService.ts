import { PRODUCTS } from '../data/db';
import { Product, FilterOptions } from '../types/hardware';

export const getFilteredProducts = (filters: FilterOptions): Product[] => {
  let filteredProducts = [...PRODUCTS];

  // Filtrar por categoría
  if (filters.category) {
    filteredProducts = filteredProducts.filter(
      (product) => product.category === filters.category
    );
  }

  // Ordenar por precio
  if (filters.sortByPrice !== 'none') {
    filteredProducts.sort((a, b) => {
      if (filters.sortByPrice === 'asc') {
        return a.price - b.price;
      } else {
        return b.price - a.price;
      }
    });
  }

  return filteredProducts;
};
