import { useNavigate } from 'react-router-dom';
import {
  Grid,
  Armchair,
  Table2,
  Lightbulb,
  TreePine,
  Gift,
  ChevronRight,
} from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { products, categories } from '@/data/mockData';

const iconMap = {
  Grid,
  Armchair,
  Table2,
  Lightbulb,
  TreePine,
  Gift,
};

export default function Home() {
  const navigate = useNavigate();
  const featuredProducts = products.filter(function(p) {
    return p.featured;
  });
  const displayCategories = categories.filter(function(c) {
    return c.id !== 'all';
  });

  return (
    <div className="min-h-screen bg-stone-50 pb-24">
      <div className="relative h-72 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200"
          alt="家居场景"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        <div className="absolute bottom-6 left-6 right-6">
          <h1 className="text-3xl font-bold text-white mb-2">发现美好生活</h1>
          <p className="text-white/90">精选家居好物，装点你的温馨空间</p>
        </div>
      </div>

      <div className="px-4 py-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">分类浏览</h2>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {displayCategories.map(function(category) {
            const Icon = iconMap[category.icon as keyof typeof iconMap];
            return (
              <button
                key={category.id}
                onClick={function() {
                  navigate('/category?cat=' + category.id);
                }}
                className="flex flex-col items-center gap-2 p-4 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all hover:-translate-y-1"
              >
                <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center">
                  <Icon className="w-6 h-6 text-emerald-700" />
                </div>
                <span className="text-sm font-medium text-gray-700">{category.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="px-4 pb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">精选推荐</h2>
          <button
            onClick={function() {
              navigate('/category');
            }}
            className="flex items-center gap-1 text-emerald-700 text-sm font-medium"
          >
            查看全部
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {featuredProducts.map(function(product) {
            return <ProductCard key={product.id} product={product} />;
          })}
        </div>
      </div>
    </div>
  );
}
