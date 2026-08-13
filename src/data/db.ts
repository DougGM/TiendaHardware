import { Product, Category } from '../types/hardware';

export const CATEGORIES: Category[] = ['Componentes', 'Periféricos', 'Monitores'];

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'NVIDIA GeForce RTX 4080',
    description: 'Tarjeta gráfica de alto rendimiento con arquitectura Ada Lovelace y 16GB GDDR6X.',
    price: 1199.99,
    category: 'Componentes',
    image: 'https://images.unsplash.com/photo-1631553127988-348420603f90?q=80&w=800&auto=format&fit=crop',
    stock: 5
  },
  {
    id: 2,
    name: 'AMD Ryzen 9 7950X',
    description: 'Procesador de 16 núcleos y 32 hilos, ideal para gaming y creación de contenido pesado.',
    price: 549.00,
    category: 'Componentes',
    image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?q=80&w=800&auto=format&fit=crop',
    stock: 12
  },
  {
    id: 3,
    name: 'Corsair Vengeance RGB DDR5 32GB',
    description: 'Memoria RAM de alta velocidad (6000MHz) con iluminación RGB dinámica.',
    price: 125.50,
    category: 'Componentes',
    image: 'https://images.unsplash.com/photo-1562976540-1502c2145186?q=80&w=800&auto=format&fit=crop',
    stock: 20
  },
  {
    id: 4,
    name: 'ASUS ROG Swift OLED PG27AQDM',
    description: 'Monitor gaming OLED de 27 pulgadas, 240Hz y tiempo de respuesta de 0.03ms.',
    price: 899.00,
    category: 'Monitores',
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=800&auto=format&fit=crop',
    stock: 8
  },
  {
    id: 5,
    name: 'Samsung Odyssey G7',
    description: 'Monitor curvo 1000R de 32 pulgadas, QLED, 240Hz y resolución QHD.',
    price: 699.99,
    category: 'Monitores',
    image: 'https://images.unsplash.com/photo-1616763355548-1b606f439f86?q=80&w=800&auto=format&fit=crop',
    stock: 10
  },
  {
    id: 6,
    name: 'LG UltraGear 27GP850-B',
    description: 'Monitor Nano IPS de 27 pulgadas, 165Hz (OC 180Hz) y compatible con G-Sync.',
    price: 349.00,
    category: 'Monitores',
    image: 'https://images.unsplash.com/photo-1547115941-b5459cd30fd5?q=80&w=800&auto=format&fit=crop',
    stock: 15
  },
  {
    id: 7,
    name: 'Logitech G Pro X Superlight',
    description: 'Ratón inalámbrico ultra ligero diseñado con profesionales de eSports.',
    price: 139.00,
    category: 'Periféricos',
    image: 'https://images.unsplash.com/photo-1527698266440-12104e498b76?q=80&w=800&auto=format&fit=crop',
    stock: 25
  },
  {
    id: 8,
    name: 'Razer BlackWidow V4 Pro',
    description: 'Teclado mecánico premium con switches verdes, iluminación Chroma y teclas macro.',
    price: 229.99,
    category: 'Periféricos',
    image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?q=80&w=800&auto=format&fit=crop',
    stock: 18
  },
  {
    id: 9,
    name: 'SteelSeries Arctis Nova Pro Wireless',
    description: 'Auriculares inalámbricos de alta fidelidad con cancelación activa de ruido.',
    price: 349.99,
    category: 'Periféricos',
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=800&auto=format&fit=crop',
    stock: 7
  }
];
