import ProductCard from '@/components/ProductCard';
import { products } from '@/data/mockData';
import { useStore } from '@/store/useStore';

export default function Favorites() {
  const { favorites } = useStore();
  const favoriteProducts = products.filter(function(p) {
    return favorites.includes(p.id);
  });

  return (
    <div className="min-h-screen bg-stone-50 pb-24">
      <div className="bg-white px-4 py-6 border-b border-gray-100">
        <h1 className="text-2xl font-bold text-gray-900">我的收藏</h1>
        <p className="text-gray-500 mt-1">
          已收藏 {favoriteProducts.length} 件商品
        </p>
      </div>

      {favoriteProducts.length > 0 ? (
        <div className="px-4 py-6">
          <div className="grid grid-cols-2 gap-4">
            {favoriteProducts.map(function(product) {
              return <ProductCard key={product.id} product={product} />;
            })}
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-24">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <svg className="w-12 h-12 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          <p className="text-gray-400 mb-2">暂无收藏商品</p>
          <p className="text-gray-400 text-sm">快去发现喜欢的商品吧</p>
        </div>
      )}
    </div>
  );
}
