import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Grid, Heart } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { path: '/', icon: Home, label: '首页' },
    { path: '/category', icon: Grid, label: '分类' },
    { path: '/favorites', icon: Heart, label: '收藏' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-6 py-3 z-50">
      <div className="flex justify-around items-center max-w-md mx-auto">
        {navItems.map(function(item) {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.path}
              onClick={function() {
                navigate(item.path);
              }}
              className={cn(
                'flex flex-col items-center gap-1 py-1 px-4 transition-colors',
                isActive ? 'text-emerald-700' : 'text-gray-400 hover:text-gray-600'
              )}
            >
              <item.icon className={cn('w-6 h-6', isActive && 'fill-current')} />
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
