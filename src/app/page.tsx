'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import FilterBar from '@/components/FilterBar';
import ProductGrid from '@/components/ProductGrid';
import CartDrawer from '@/components/CartDrawer';
import { getFilteredProducts } from '@/services/productService';
import { FilterOptions } from '@/types/hardware';

export default function Home() {
  const [filters, setFilters] = useState<FilterOptions>({
    sortByPrice: 'none',
  });

  const filteredProducts = getFilteredProducts(filters);

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50">
        {/* Banner principal */}
        <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12 px-4">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">ByteMarket</h1>
            <p className="text-lg md:text-xl">
              Descubre los mejores componentes, periféricos y monitores para tu computadora
            </p>
          </div>
        </section>

        {/* Contenedor principal */}
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Filtros */}
          <div className="mb-8">
            <FilterBar filters={filters} onFilterChange={setFilters} />
          </div>

          {/* Catálogo de productos */}
          <section>
            <div className="mb-6">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                Productos ({filteredProducts.length})
              </h2>
            </div>
            <ProductGrid products={filteredProducts} />
          </section>
        </div>
      </main>

      {/* Panel del carrito */}
      <CartDrawer />

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 px-4 mt-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-lg font-bold mb-4">ByteMarket</h3>
              <p className="text-gray-400">
                Tu tienda confiable de hardware y componentes para computadoras.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Categorías</h4>
              <ul className="text-gray-400 space-y-2">
                <li><a href="#" className="hover:text-white transition">Componentes</a></li>
                <li><a href="#" className="hover:text-white transition">Periféricos</a></li>
                <li><a href="#" className="hover:text-white transition">Monitores</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Información</h4>
              <ul className="text-gray-400 space-y-2">
                <li><a href="#" className="hover:text-white transition">Sobre nosotros</a></li>
                <li><a href="#" className="hover:text-white transition">Contacto</a></li>
                <li><a href="#" className="hover:text-white transition">Términos de servicio</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8">
            <p className="text-center text-gray-400">
              © 2024 ByteMarket. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
