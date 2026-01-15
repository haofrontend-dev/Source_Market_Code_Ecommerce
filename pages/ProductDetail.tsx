
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import { useCart } from '../lib/context';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();
  const product = PRODUCTS.find(p => p.id === id) || PRODUCTS[0];
  const [quantity, setQuantity] = useState(1);
  const [selectedDuration, setSelectedDuration] = useState('03 tháng');

  const formatPrice = (p: number) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(p);

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen">
      <section className="relative py-12 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={product.image} alt="bg" className="w-full h-full object-cover brightness-[0.2] blur-xl" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <nav className="flex text-xs opacity-70 mb-6 gap-2">
            <Link to="/" className="hover:text-primary">Trang chủ</Link> <span>/</span> 
            <Link to={`/category/${product.category}`} className="hover:text-primary capitalize">{product.category}</Link> <span>/</span> 
            <span className="text-white font-bold">{product.name}</span>
          </nav>

          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <div className="relative group aspect-square rounded-2xl overflow-hidden border-4 border-white/10 shadow-2xl bg-white">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-8">
              <div>
                <h1 className="text-4xl font-extrabold mb-4">{product.name}</h1>
                <p className="text-3xl font-black text-primary">{formatPrice(product.price)}</p>
              </div>

              <div className="space-y-6 bg-white/5 p-6 rounded-2xl backdrop-blur-sm border border-white/10">
                <div>
                  <label className="block text-sm font-bold mb-3 opacity-80 uppercase tracking-widest">Thời hạn</label>
                  <div className="flex gap-4">
                    {['03 tháng', '06 tháng', '12 tháng'].map(dur => (
                      <button 
                        key={dur}
                        onClick={() => setSelectedDuration(dur)}
                        className={`px-6 py-2.5 rounded-xl font-bold transition-all border-2 ${selectedDuration === dur ? 'bg-primary border-primary' : 'bg-transparent border-white/20 hover:border-white'}`}
                      >
                        {dur}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-4 pt-6">
                  <div className="flex items-center bg-white/10 rounded-xl overflow-hidden border border-white/20">
                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-4 py-3 hover:bg-white/10 transition-colors">-</button>
                    <span className="px-6 font-bold">{quantity}</span>
                    <button onClick={() => setQuantity(quantity + 1)} className="px-4 py-3 hover:bg-white/10 transition-colors">+</button>
                  </div>
                  <button 
                    onClick={() => addToCart(product, quantity, selectedDuration)}
                    className="flex-grow bg-primary hover:brightness-110 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 flex items-center justify-center gap-3 transition-all"
                  >
                    Mua Ngay
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductDetail;
