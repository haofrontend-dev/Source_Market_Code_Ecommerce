
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS, CATEGORIES } from '../constants';
import ProductCard from '../components/ProductCard';
import { Product } from '../types';

interface CategoryPageProps {
  addToCart: (product: Product) => void;
}

const CategoryPage: React.FC<CategoryPageProps> = ({ addToCart }) => {
  const { id } = useParams<{ id: string }>();
  const category = CATEGORIES.find(c => c.id === id) || CATEGORIES[1];
  
  const filteredProducts = id === 'all' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === id);

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen">
      {/* Category Header */}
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
        {/* Sidebar */}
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

          <div className="bg-white dark:bg-card-dark rounded-3xl p-6 shadow-sm border border-slate-100 dark:border-slate-800">
            <h3 className="font-bold mb-6 pb-2 border-b border-slate-100 dark:border-slate-800">Lọc theo giá</h3>
            <div className="px-2 space-y-4">
              <input type="range" className="w-full accent-primary h-1 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer" />
              <div className="flex items-center justify-between text-xs font-bold">
                <span>0đ</span>
                <span>2.000.000đ</span>
              </div>
              <button className="w-full bg-primary text-white py-2 rounded-xl text-xs font-bold shadow-lg shadow-primary/20">Lọc ngay</button>
            </div>
          </div>
        </aside>

        {/* Content */}
        <div className="col-span-12 lg:col-span-9 space-y-8">
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row justify-between items-center bg-white dark:bg-card-dark p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 gap-4">
            <p className="text-sm font-medium text-slate-500">Hiển thị {filteredProducts.length} kết quả</p>
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400 font-bold uppercase">Sắp xếp:</span>
              <select className="bg-slate-50 dark:bg-slate-900 border-none rounded-xl text-xs font-bold px-4 py-2 focus:ring-1 focus:ring-primary outline-none">
                <option>Mới nhất</option>
                <option>Giá thấp nhất</option>
                <option>Giá cao nhất</option>
                <option>Phổ biến nhất</option>
              </select>
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-3 gap-6">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} onAdd={addToCart} />
            ))}
            {filteredProducts.length === 0 && (
              <div className="col-span-full py-20 text-center">
                <span className="material-icons-round text-6xl text-slate-200 mb-4">search_off</span>
                <p className="text-slate-400">Không tìm thấy sản phẩm nào trong danh mục này.</p>
              </div>
            )}
          </div>

          {/* Pagination */}
          {filteredProducts.length > 0 && (
            <div className="flex justify-center items-center gap-2 pt-8">
              <button className="w-10 h-10 rounded-xl bg-primary text-white font-bold flex items-center justify-center">1</button>
              <button className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 transition-all font-bold flex items-center justify-center">2</button>
              <button className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 transition-all font-bold flex items-center justify-center">
                <span className="material-icons-round">chevron_right</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;
