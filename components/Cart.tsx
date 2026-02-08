'use client';

import { CartItem } from '@/types';

interface CartProps {
  items: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onCheckout: () => void;
}

export default function Cart({ items, onUpdateQuantity, onRemoveItem, onCheckout }: CartProps) {
  const total = items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  return (
    <div
      className="border-2 rounded-lg p-6 sticky top-4"
      style={{
        backgroundColor: '#1f1f1f',
        borderColor: '#D4A537',
        boxShadow: '0 25px 50px -12px rgba(212, 165, 55, 0.15)'
      }}
    >
      <h2
        className="text-3xl font-bold mb-6 border-b-2 pb-3"
        style={{
          color: '#D4A537',
          borderColor: 'rgba(212, 165, 55, 0.3)'
        }}
      >
        🛒 Tu Pedido
      </h2>

      {items.length === 0 ? (
        <p className="text-gray-500 text-center py-8">El carrito está vacío</p>
      ) : (
        <>
          <div className="space-y-4 mb-6">
            {items.map((item) => (
              <div
                key={item.product.id}
                className="border-b pb-3"
                style={{ borderColor: 'rgba(212, 165, 55, 0.2)' }}
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-sm text-gray-200">{item.product.name}</h3>
                  <button
                    onClick={() => onRemoveItem(item.product.id)}
                    className="text-red-500 hover:text-red-400 text-lg font-bold"
                    style={{ cursor: 'pointer' }}
                  >
                    ✕
                  </button>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                      className="text-black w-7 h-7 rounded font-bold disabled:opacity-50 transition-all"
                      style={{ backgroundColor: '#D4A537', cursor: 'pointer' }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#E5B838'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#D4A537'}
                      disabled={item.quantity <= 1}
                    >
                      -
                    </button>
                    <span className="w-8 text-center font-bold" style={{ color: '#D4A537' }}>
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                      className="text-black w-7 h-7 rounded font-bold transition-all"
                      style={{ backgroundColor: '#D4A537', cursor: 'pointer' }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#E5B838'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#D4A537'}
                    >
                      +
                    </button>
                  </div>
                  <span className="font-bold text-green-400">
                    ${((item.product.price * item.quantity) / 100).toFixed(2)}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div
            className="border-t-2 pt-4 mb-6"
            style={{ borderColor: 'rgba(212, 165, 55, 0.3)' }}
          >
            <div className="flex justify-between items-center text-2xl font-bold">
              <span className="text-gray-200">Total:</span>
              <span className="text-green-400">${(total / 100).toFixed(2)}</span>
            </div>
          </div>

          <button
            onClick={onCheckout}
            className="w-full text-black font-bold py-4 rounded-lg transition-all text-lg"
            style={{ backgroundColor: '#D4A537', cursor: 'pointer' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#E5B838';
              e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(212, 165, 55, 0.4)';
              e.currentTarget.style.transform = 'scale(1.02)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#D4A537';
              e.currentTarget.style.boxShadow = '';
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            💳 Proceder al Pago
          </button>
        </>
      )}
    </div>
  );
}
