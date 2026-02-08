'use client';

import { useState } from 'react';
import Image from 'next/image';
import ProductCard from '@/components/ProductCard';
import Cart from '@/components/Cart';
import { products } from '@/lib/products';
import { CartItem, Product } from '@/types';

export default function Home() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('todas');

  const categories = ['todas', 'hamburguesa', 'extra', 'bebida'];

  const addToCart = (product: Product) => {
    setCartItems((prev) => {
      const existingItem = prev.find((item) => item.product.id === product.id);

      if (existingItem) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prev, { product, quantity: 1 }];
    });
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity < 1) return;

    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId
          ? { ...item, quantity }
          : item
      )
    );
  };

  const removeItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleCheckout = () => {
    // Aca se va a implementar el proceso de pago personalizado
    alert('Checkout - Aquí irá tu proceso de pago personalizado');
  };

  const filteredProducts = selectedCategory === 'todas'
    ? products
    : products.filter((p) => p.category === selectedCategory);

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0f0f0f' }}>
      <header className="bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 border-b-2" style={{ borderColor: '#D4A537' }}>
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-6">
            {/* Logo */}
            <div className="flex-shrink-0">
              <Image
                src="/images/logo.jpg"
                alt="Logo"
                width={120}
                height={120}
                className="rounded-lg"
                style={{ objectFit: 'cover' }}
              />
            </div>

            {/* Información */}
            <div className="flex-1">
              <h1 className="text-4xl md:text-5xl font-bold tracking-wider" style={{ color: '#D4A537' }}>
                HAMBURGUESERÍA
              </h1>
              <p className="mt-2 text-base md:text-lg" style={{ color: '#E5B838' }}>
                Hace tu pedido online • Envíos sin cargo
              </p>
              <p className="text-gray-400 mt-1 text-sm md:text-base">
                📱 WhatsApp: 11 1234-5678
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Filtro de categorías */}
        <div className="mb-6 flex gap-2 flex-wrap">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-lg capitalize transition-all font-semibold ${
                selectedCategory === category
                  ? 'text-black shadow-lg'
                  : 'bg-zinc-800 hover:bg-zinc-700 border'
              }`}
              style={selectedCategory === category
                ? { backgroundColor: '#D4A537', boxShadow: '0 10px 15px -3px rgba(212, 165, 55, 0.3)', cursor: 'pointer' }
                : { color: '#D4A537', borderColor: 'rgba(212, 165, 55, 0.3)', cursor: 'pointer' }
              }
            >
              {category === 'todas' ? '🍽️ Todas' :
               category === 'hamburguesa' ? '🍔 Hamburguesas' :
               category === 'extra' ? '🍟 Extras' : '🥤 Bebidas'}
            </button>
          ))}
        </div>

        {/* Productos y Carrito */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Lista de productos */}
          <div className="flex-1">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={addToCart}
                />
              ))}
            </div>
          </div>

          {/* Carrito */}
          <div className="lg:w-96">
            <Cart
              items={cartItems}
              onUpdateQuantity={updateQuantity}
              onRemoveItem={removeItem}
              onCheckout={handleCheckout}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
