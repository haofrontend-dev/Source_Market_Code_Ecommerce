
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS, CATEGORIES } from '../constants';
import ProductCard from '../components/ProductCard';
import { useCart } from '../lib/context';

const CategoryPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();
  const category = CATEGORIES.find(c => c.id === id) || CATEGORIES[1];
  
  const filteredProducts = id === 'all' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === id);

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen">
      <section className="bg-slate-900 text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-black uppercase tracking-wider mb-4">{category.name}</h1>
          <nav className="flex text-sm text-slate-400">
            <Link to="/" className="hover:text-white transition-colors">TRANG CHỦ</Link>
            <span className="mx-2">/</span>
            <span className="text-white uppercase">{category.name}</span>
          </nav>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8 grid grid-cols-12 gap-8">
        <aside className="hidden lg:col-span-3 lg:block space-y-8">
          <div className="bg-white dark:bg-card-dark rounded-3xl p-6 shadow-sm border border-slate-100 dark:border-slate-800">
            <h3 className="font-bold mb-6 pb-2 border-b border-slate-100 dark:border-slate-800 flex items-center gap-2">
              <span className="material-icons-round text-primary text-sm">list</span>
              Danh mục sản phẩm
            </h3>
            <ul className="space-y-4">
              {CATEGORIES.map(cat => (
                <li key={cat.id}>
                  <Link 
                    to={`/category/${cat.id}`}
                    className={`flex justify-between items-center text-sm group cursor-pointer hover:text-primary transition-all ${id === cat.id ? 'text-primary font-bold' : ''}`}
                  >
                    <span>{cat.name}</span>
                    <span className="text-slate-400 text-xs opacity-60">({PRODUCTS.filter(p => p.category === cat.id).length})</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <div className="col-span-12 lg:col-span-9 space-y-8">
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-3 gap-6">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} onAdd={addToCart} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;
