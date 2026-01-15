
import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAdd: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAdd }) => {
  const formatPrice = (p: number) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(p);

  return (
    <div className="bg-white dark:bg-card-dark rounded-3xl p-4 shadow-sm hover:shadow-xl transition-all border border-slate-100 dark:border-slate-800 group h-full flex flex-col">
      <Link to={`/product/${product.id}`} className="relative aspect-square rounded-2xl overflow-hidden mb-4 block">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {product.tags.includes('HOT') && (
          <span className="absolute top-3 right-3 bg-red-600 text-white text-[10px] px-2 py-0.5 rounded-full font-bold shadow-lg">HOT</span>
        )}
        {product.discount && (
          <span className="absolute top-3 left-3 bg-primary text-white text-[10px] px-2 py-0.5 rounded-full font-bold shadow-lg">-{product.discount}%</span>
        )}
      </Link>

      <div className="flex-grow flex flex-col gap-2">
        <Link to={`/product/${product.id}`} className="text-sm font-bold line-clamp-2 min-h-[2.5rem] hover:text-primary transition-colors">
          {product.name}
        </Link>
        
        <div className="flex items-center gap-1 text-[10px] text-slate-400">
          <span className="material-icons-round text-xs">shopping_cart</span>
          {product.soldCount} Đã bán
          <span className="ml-auto flex items-center gap-0.5">
            <span className="material-icons-round text-xs text-yellow-400">star</span>
            {product.rating}
          </span>
        </div>

        <div className="flex items-center justify-between mt-auto pt-3">
          <div className="flex flex-col">
            {product.originalPrice && (
              <span className="text-[10px] text-slate-400 line-through">{formatPrice(product.originalPrice)}</span>
            )}
            <span className="text-primary font-bold text-lg">{formatPrice(product.price)}</span>
          </div>
          <button 
            onClick={() => onAdd(product)}
            className="bg-secondary hover:brightness-110 text-white p-2.5 rounded-xl transition-all shadow-lg shadow-secondary/20"
          >
            <span className="material-icons-round text-lg">add_shopping_cart</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
