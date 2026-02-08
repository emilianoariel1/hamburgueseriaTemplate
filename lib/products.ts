import { Product } from '@/types';

// Los precios están en centavos (ejemplo: 3500 = $35.00)

export const products: Product[] = [
  // Hamburguesas
  {
    id: '1',
    name: 'Hamburguesa Simple',
    description: 'Pan, carne, condimentos',
    price: 3500, // $35.00
    category: 'hamburguesa',
    image: '/images/burger.jpg',
  },
  {
    id: '2',
    name: 'Cheeseburger',
    description: 'Pan, carne, queso cheddar',
    price: 4500, 
    category: 'hamburguesa',
    image: '/images/burger.jpg',
  },
  {
    id: '3',
    name: 'Hamburguesa Clásica',
    description: 'Pan, carne, queso, lechuga, tomate, salsa especial',
    price: 6000, 
    category: 'hamburguesa',
    image: '/images/burger.jpg',
  },
  {
    id: '4',
    name: 'Hamburguesa Completa',
    description: 'Pan, doble carne, queso, vegetales, salsas',
    price: 6000, 
    category: 'hamburguesa',
    image: '/images/burger.jpg',
  },
  {
    id: '5',
    name: 'Hamburguesa Premium',
    description: 'Pan artesanal, carne premium, queso especial, ingredientes gourmet',
    price: 6500, 
    category: 'hamburguesa',
    image: '/images/burger.jpg',
  },
  {
    id: '6',
    name: 'Bacon Burger',
    description: 'Pan, carne, queso, bacon ahumado, salsa BBQ',
    price: 6500, 
    category: 'hamburguesa',
    image: '/images/burger.jpg',
  },
  {
    id: '7',
    name: 'Pollo Crispy',
    description: 'Pollo crispy, queso, lechuga, tomate, salsa',
    price: 6500, 
    category: 'hamburguesa',
    image: '/images/burger.jpg',
  },
  {
    id: '8',
    name: 'Hamburguesa Especial',
    description: 'Triple carne, triple queso, ingredientes premium',
    price: 12500, 
    category: 'hamburguesa',
    image: '/images/burger.jpg',
  },
  // Extras
  {
    id: '9',
    name: 'Papas Fritas',
    description: 'Porción de papas fritas crocantes',
    price: 3500, 
    category: 'extra',
    image: '/images/papas_fritas.png',
  },
  {
    id: '10',
    name: 'Nuggets x5',
    description: '5 nuggets de pollo',
    price: 4500, 
    category: 'extra',
    image: '/images/nuggets.jpg',
  },
  {
    id: '11',
    name: 'Nuggets x10',
    description: '10 nuggets de pollo',
    price: 7500, 
    category: 'extra',
    image: '/images/nuggets.jpg',
  },
  // Bebidas
  {
    id: '12',
    name: 'Agua 500cc',
    description: 'Agua mineral 500cc',
    price: 1000, 
    category: 'bebida',
  },
  {
    id: '13',
    name: 'Gaseosa 500cc',
    description: 'Gaseosa 500cc - varios sabores',
    price: 1500, 
    category: 'bebida',
  },
  {
    id: '14',
    name: 'Gaseosa 1L',
    description: 'Gaseosa 1 litro - varios sabores',
    price: 2500, 
    category: 'bebida',
  },
];
