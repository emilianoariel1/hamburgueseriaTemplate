import { Product } from '@/types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <div
      className="border-2 rounded-lg overflow-hidden transition-all hover:shadow-lg"
      style={{
        backgroundColor: '#1f1f1f',
        borderColor: 'rgba(212, 165, 55, 0.3)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = '#D4A537';
        e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(212, 165, 55, 0.2)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'rgba(212, 165, 55, 0.3)';
        e.currentTarget.style.boxShadow = '';
      }}
    >
      {/* Imagen del producto */}
      <div
        className="w-full h-56 flex items-center justify-center"
        style={{ backgroundColor: '#171717' }}
      >
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain"
          />
        ) : (
          <div className="text-6xl">
            {product.category === 'hamburguesa' ? '🍔' :
             product.category === 'extra' ? '🍟' : '🥤'}
          </div>
        )}
      </div>

      {/* Contenido */}
      <div className="p-5">
        <div className="mb-4">
          <h3 className="text-xl font-bold mb-2" style={{ color: '#D4A537' }}>{product.name}</h3>
          <p className="text-sm text-gray-300 leading-relaxed">{product.description}</p>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-green-400">
            ${(product.price / 100).toFixed(2)}
          </span>
          <button
            onClick={() => onAddToCart(product)}
            className="text-black font-bold px-6 py-3 rounded-lg transition-all relative overflow-hidden group"
            style={{
              backgroundColor: '#D4A537',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#E5B838';
              e.currentTarget.style.transform = 'scale(1.05)';
              e.currentTarget.style.boxShadow = '0 10px 20px -3px rgba(212, 165, 55, 0.5)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#D4A537';
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.boxShadow = '';
            }}
          >
            <span className="relative z-10 flex items-center gap-2">
              ➕ Agregar
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
