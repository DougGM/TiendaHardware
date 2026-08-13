export type Category = 'Componentes' | 'Periféricos' | 'Monitores';

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  stock: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface FilterOptions {
  category?: Category;
  sortByPrice: 'asc' | 'desc' | 'none';
}
