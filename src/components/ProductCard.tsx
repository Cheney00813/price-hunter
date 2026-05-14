import { useNavigate } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { Product } from '@/types';
import { useStore } from '@/store/useStore';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const navigate = useNavigate();
  const { toggleFavorite, isFavorite } = useStore();
  const isFav = isFavorite(product.id);

  return (
    <div
      className="bg-white rounded-2xl shadow-sm overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer"
      onClick={function() {
        navigate('/product/' + product.id);
      }}
    >
      <div className="relative aspect-square overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
        <button
          className="absolute top-3 right-3 p-2 rounded-full bg-white/90 backdrop-blur-sm text-gray-700 hover:bg-red-50 hover:text-red-500 transition-colors"
          onClick={function(e) {
            e.stopPropagation();
            toggleFavorite(product.id);
          }}
        >
          <Heart
            className={isFav ? 'w-5 h-5 fill-red-500 text-red-500' : 'w-5 h-5'}
          />
        </button>
      </div>
      <div className="p-4">
        <h3 className="font-medium text-gray-900 mb-1 truncate">{product.name}</h3>
        <p className="text-xl font-bold text-emerald-700">¥{product.price}</p>
      </div>
    </div>
  );
}
