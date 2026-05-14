import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Heart } from 'lucide-react';
import { products } from '@/data/mockData';
import { useStore } from '@/store/useStore';
import { cn } from '@/lib/utils';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toggleFavorite, isFavorite } = useStore();

  const product = products.find(function(p) {
    return p.id === id;
  });

  if (!product) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 mb-4">商品不存在</p>
          <button
            onClick={function() {
              navigate('/');
            }}
            className="px-6 py-2 bg-emerald-700 text-white rounded-full"
          >
            返回首页
          </button>
        </div>
      </div>
    );
  }

  const isFav = isFavorite(product.id);

  return (
    <div className="min-h-screen bg-stone-50 pb-24">
      <div className="relative">
        <button
          onClick={function() {
            navigate(-1);
          }}
          className="absolute top-4 left-4 z-10 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm"
        >
          <ArrowLeft className="w-5 h-5 text-gray-700" />
        </button>
        <img
          src={product.image}
          alt={product.name}
          className="w-full aspect-square object-cover"
        />
      </div>

      <div className="px-4 py-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">{product.name}</h1>
            <p className="text-3xl font-bold text-emerald-700">¥{product.price}</p>
          </div>
          <button
            onClick={function() {
              toggleFavorite(product.id);
            }}
            className={cn(
              'p-3 rounded-full transition-all',
              isFav ? 'bg-red-50 text-red-500' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
            )}
          >
            <Heart className={cn('w-6 h-6', isFav && 'fill-current')} />
          </button>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 mb-3">商品详情</h2>
          <p className="text-gray-600 leading-relaxed">{product.description}</p>
        </div>

        <div className="mt-6">
          <button
            className="w-full py-4 bg-emerald-700 text-white rounded-2xl font-semibold text-lg shadow-lg shadow-emerald-700/25 hover:bg-emerald-800 transition-colors"
          >
            立即购买
          </button>
        </div>
      </div>
    </div>
  );
}
