import { useSearchParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import ProductCard from '@/components/ProductCard';
import { products, categories } from '@/data/mockData';
import { cn } from '@/lib/utils';

export default function Category() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(function() {
    const cat = searchParams.get('cat');
    if (cat) {
      setSelectedCategory(cat);
    }
  }, [searchParams]);

  const handleCategoryChange = function(catId: string) {
    setSelectedCategory(catId);
    if (catId === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ cat: catId });
    }
  };

  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter(function(p) {
        return p.category === selectedCategory;
      });

  return (
    <div className="min-h-screen bg-stone-50 pb-24">
      <div className="bg-white px-4 py-6 sticky top-0 z-40 border-b border-gray-100">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">商品分类</h1>
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4">
          {categories.map(function(category) {
            return (
              <button
                key={category.id}
                onClick={function() {
                  handleCategoryChange(category.id);
                }}
                className={cn(
                  'px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-all',
                  selectedCategory === category.id
                    ? 'bg-emerald-700 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                )}
              >
                {category.name}
              </button>
            );
          })}
        </div>
      </div>

      <div className="px-4 py-6">
        <div className="flex items-center justify-between mb-4">
          <p className="text-gray-500 text-sm">
            共 {filteredProducts.length} 件商品
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {filteredProducts.map(function(product) {
            return <ProductCard key={product.id} product={product} />;
          })}
        </div>
        {filteredProducts.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16">
            <p className="text-gray-400">暂无商品</p>
          </div>
        )}
      </div>
    </div>
  );
}
