# ByteMarket - Tienda de Hardware 🖥️

## Introducción

**ByteMarket** es una tienda de hardware moderna y responsiva desarrollada con **Next.js**, **React**, **TypeScript** y **Tailwind CSS**. Esta aplicación proporciona una experiencia de compra fluida permitiendo a los usuarios explorar, filtrar y comprar componentes de computadora, periféricos y monitores.

El proyecto implementa una arquitectura en capas bien estructurada que garantiza escalabilidad, mantenibilidad y separación de responsabilidades.

---

## 📐 Arquitectura en Capas

ByteMarket está organizado siguiendo el patrón de arquitectura en capas, separando las responsabilidades en diferentes módulos:

### 1. **Capa de Presentación** (`src/app/`)
```
app/
├── layout.tsx      # Layout raíz con CartProvider
└── page.tsx        # Página principal de la tienda
```
- **Responsabilidad**: Renderizar la interfaz de usuario y manejar la estructura general de la aplicación
- Integra `CartProvider` para disponibilidad global del carrito
- Gestiona el estado local de filtros y coordina componentes

### 2. **Capa de Componentes** (`src/components/`)
```
components/
├── Header.tsx         # Encabezado con logo y botón del carrito
├── FilterBar.tsx      # Controles de filtrado por categoría y ordenamiento
├── ProductGrid.tsx    # Grid responsivo de productos
├── ProductCard.tsx    # Tarjeta individual de producto
└── CartDrawer.tsx     # Panel lateral del carrito con opciones de edición
```
- **Responsabilidad**: Componentes reutilizables y modulares de UI
- Componentes presentacionales que reciben props y emiten eventos
- Estilos personalizados con Tailwind CSS

### 3. **Capa de Contexto (Estado Global)** (`src/context/`)
```
context/
└── CartContext.tsx    # Context API para estado global del carrito
```
- **Responsabilidad**: Gestionar el estado global de la aplicación
- Proporciona funciones para agregar, remover y actualizar productos en el carrito
- Calcula totales (precio total e ítems totales) de forma eficiente con `useMemo`
- Expone el hook `useCart()` para acceso desde cualquier componente

### 4. **Capa de Servicios** (`src/services/`)
```
services/
└── productService.ts  # Lógica de negocio para filtrado y ordenamiento
```
- **Responsabilidad**: Encapsular la lógica de negocio
- Función `getFilteredProducts()` que aplica filtros y ordena productos
- Mantiene la lógica separada de los componentes UI
- Facilita testing unitario de la lógica de negocio

### 5. **Capa de Datos** (`src/data/`)
```
data/
└── db.ts            # Base de datos estática con catálogo de productos
```
- **Responsabilidad**: Almacenar y proveer datos
- Contiene array de productos con información completa
- En producción, podría reemplazarse con llamadas a una API REST o GraphQL

### 6. **Capa de Tipos** (`src/types/`)
```
types/
└── hardware.ts      # Definiciones TypeScript para type safety
```
- **Responsabilidad**: Asegurar type safety en toda la aplicación
- Define interfaces: `Product`, `CartItem`, `Category`, `FilterOptions`
- Facilita autocompletado en IDEs y previene errores en tiempo de compilación

---

## ✨ Funcionalidades Clave

### 🛍️ Catálogo Dinámico
- Visualización de todos los productos organizados en un grid responsivo
- Información detallada de cada producto (nombre, descripción, precio, categoría, imagen)
- Contador de productos disponibles en tiempo real

### 🔍 Sistema de Filtros Avanzado
- **Filtro por Categoría**: Componentes, Periféricos, Monitores
- **Ordenamiento por Precio**:
  - Sin ordenar (todas las categorías)
  - Precio ascendente (menor a mayor)
  - Precio descendente (mayor a menor)
- Actualización instantánea del catálogo al cambiar filtros

### 🛒 Carrito Interactivo
- Panel desplegable del carrito (CartDrawer)
- Funcionalidades:
  - Agregar productos al carrito
  - Aumentar/disminuir cantidad de ítems
  - Remover productos individuales
  - Visualizar carrito vacío con mensaje
- Cálculo dinámico del:
  - Precio total de la compra
  - Cantidad total de ítems
  - Subtotal por producto

### 📱 Responsive Design
- Diseño completamente responsivo con Tailwind CSS
- Optimizado para:
  - Dispositivos móviles (< 640px)
  - Tablets (640px - 1024px)
  - Desktops (> 1024px)
- Grid adaptable que ajusta número de columnas según pantalla
- Navegación y componentes optimizados para touch en móviles

### 🎨 Interfaz Moderna
- Paleta de colores profesional con Tailwind CSS
- Animaciones y transiciones suaves
- Feedback visual en interacciones (hover, active states)
- Footer informativo con múltiples secciones

---

## 🚀 Instalación y Ejecución

### Requisitos Previos
- **Node.js** 18.17 o superior
- **npm** o **yarn**
- Git (opcional, para clonar el repositorio)

### Pasos de Instalación

#### 1. Clonar o descargar el proyecto
```bash
# Si tienes acceso al repositorio
git clone <URL-del-repositorio>
cd TiendaHardware

# O navega a la carpeta del proyecto descargado
cd TiendaHardware
```

#### 2. Instalar dependencias
```bash
npm install
```
Esto instalará todas las dependencias definidas en `package.json`:
- **next**: Framework React con SSR
- **react**: Librería UI
- **react-dom**: Vinculación React con DOM
- **typescript**: Tipado estático
- **tailwindcss**: Framework CSS utilitario

#### 3. Ejecutar el servidor de desarrollo
```bash
npm run dev
```

El servidor estará disponible en:
```
http://localhost:3000
```

#### 4. (Opcional) Crear build para producción
```bash
npm run build
npm start
```

---

## 📂 Estructura de Directorios Completa

```
TiendaHardware/
├── src/
│   ├── app/
│   │   ├── layout.tsx           # Layout raíz con CartProvider
│   │   └── page.tsx             # Página principal
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── FilterBar.tsx
│   │   ├── ProductGrid.tsx
│   │   ├── ProductCard.tsx
│   │   └── CartDrawer.tsx
│   ├── context/
│   │   └── CartContext.tsx
│   ├── services/
│   │   └── productService.ts
│   ├── data/
│   │   └── db.ts
│   ├── types/
│   │   └── hardware.ts
│   └── styles/
│       └── globals.css
├── public/                      # Recursos estáticos (imágenes, etc.)
├── .env.local                  # Variables de entorno (si es necesario)
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.ts
└── README.md                    # Este archivo
```

---

## 🛠️ Stack Tecnológico

| Tecnología | Propósito |
|-----------|-----------|
| **Next.js 14+** | Framework React con SSR y rutas automáticas |
| **React 18+** | Librería para construir UI interactivas |
| **TypeScript** | Lenguaje tipado para mayor seguridad |
| **Tailwind CSS** | Framework CSS utility-first |
| **Context API** | Manejo de estado global |

---

## 💡 Patrones y Mejores Prácticas

### 1. **Context API para Estado Global**
En lugar de prop drilling, usamos `CartContext` para distribuir el estado del carrito a todos los componentes que lo necesitan.

### 2. **Separación de Responsabilidades**
Cada archivo tiene una responsabilidad clara:
- Componentes solo manejan presentación
- Servicios manejan lógica de negocio
- Context maneja estado global

### 3. **Type Safety con TypeScript**
Todas las interfaces están centralizadas en `src/types/` para consistency y fácil mantenimiento.

### 4. **Componentes Reutilizables**
`ProductCard` es independiente y se puede usar en diferentes contextos (carrito, historial, etc.)

### 5. **Estilos con Tailwind CSS**
Estilos predefinidos que garantizan consistencia de diseño sin necesidad de archivos CSS adicionales.

---

## 🎯 Posibles Mejoras Futuras

- [ ] Integración con base de datos real (PostgreSQL, MongoDB)
- [ ] API REST para gestión de productos
- [ ] Sistema de autenticación de usuarios
- [ ] Historial de compras
- [ ] Sistema de reseñas y calificaciones
- [ ] Búsqueda por nombre de producto
- [ ] Categorías adicionales y atributos de filtrado
- [ ] Validación y procesamiento de pagos
- [ ] Notificaciones por email
- [ ] Panel de administración para gestionar inventario

---

## 📞 Contacto y Soporte

Para preguntas o sugerencias sobre el proyecto, contacta al equipo de desarrollo.

---

## 📄 Licencia

Este proyecto es parte de una evaluación académica. Todos los derechos reservados.

---

**Versión**: 1.0.0  
**Última actualización**: Agosto 2024  
**Estado**: Completo y funcional ✅
