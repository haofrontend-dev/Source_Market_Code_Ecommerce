
import React from 'react';
import ProductCard from '../components/ProductCard';
import { PRODUCTS } from '../constants';
import { Product } from '../types';

interface HomeProps {
  addToCart: (product: Product) => void;
}

const Home: React.FC<HomeProps> = ({ addToCart }) => {
  return (
    <div className="container mx-auto px-4 py-8 space-y-12">
      {/* Hero Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: 'Adobe Creative Cloud', price: 'Full App 1 Năm', color: 'indigo', img: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=600' },
          { title: 'Canva Pro Chính Chủ', price: 'Chỉ Từ 49K', color: 'blue', img: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=600' },
          { title: 'Premium League', price: 'Ổn Định 100%', color: 'emerald', img: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=600' },
          { title: 'ELSA Pro Học Tiếng Anh', price: 'Giảm 50% Ngay', color: 'orange', img: 'https://images.unsplash.com/photo-1543269664-56d93c1b41a6?auto=format&fit=crop&q=80&w=600' },
        ].map((item, idx) => (
          <div key={idx} className={`relative h-44 rounded-2xl overflow-hidden group cursor-pointer shadow-lg`}>
            <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 brightness-50" />
            <div className="absolute inset-0 p-6 flex flex-col justify-between">
              <span className="text-white font-bold text-lg leading-tight">{item.title}<br/>{item.price}</span>
              <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center self-end shadow-lg transition-transform hover:scale-110">
                <span className={`material-icons-round text-${item.color}-600`}>arrow_forward</span>
              </button>
            </div>
          </div>
        ))}
      </section>

      {/* Best Sellers Section */}
      <section>
        <div className="flex items-center justify-center mb-8">
          <h2 className="text-2xl font-extrabold uppercase tracking-widest text-slate-800 dark:text-white flex items-center gap-3">
            <div className="h-1 w-8 bg-primary"></div>
            Sản Phẩm Bán Chạy
            <div className="h-1 w-8 bg-primary"></div>
          </h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {PRODUCTS.map(product => (
            <ProductCard key={product.id} product={product} onAdd={addToCart} />
          ))}
        </div>
      </section>

      {/* Promotions Banner */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-gradient-to-r from-lime-500 to-green-600 rounded-[2rem] p-8 relative overflow-hidden flex items-center text-white shadow-xl">
          <div className="relative z-10 space-y-2">
            <p className="text-lg font-medium opacity-90">MUA HÀNG HÔM NAY</p>
            <h2 className="text-5xl font-black uppercase">ƯU ĐÃI LỚN</h2>
            <button className="mt-4 bg-white text-green-600 px-6 py-2 rounded-full font-bold shadow-md hover:scale-105 transition-transform">Khám phá ngay</button>
          </div>
          <div className="absolute right-12 opacity-30 transform scale-150 animate-pulse">
            <span className="material-icons-round text-[12rem]">redeem</span>
          </div>
        </div>
        <div className="bg-white dark:bg-card-dark border border-slate-100 dark:border-slate-800 rounded-[2rem] p-8 flex items-center gap-6 shadow-sm">
          <div className="bg-green-100 dark:bg-green-900/30 p-5 rounded-2xl">
            <span className="material-icons-round text-5xl text-green-500">verified</span>
          </div>
          <div>
            <h3 className="font-bold text-xl uppercase tracking-tight leading-tight">UY TÍN<br/>AN TOÀN<br/>NHANH CHÓNG</h3>
            <p className="text-xs text-slate-500 mt-2">Tất cả sản phẩm đều được kiểm duyệt ổn định.</p>
          </div>
        </div>
      </section>

      {/* Featured Items Grid */}
      <section>
        <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
          <h2 className="text-2xl font-extrabold uppercase tracking-tight flex items-center gap-3">
            Sản Phẩm Nổi Bật
          </h2>
          <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl overflow-x-auto hide-scrollbar max-w-full">
            {['Tất cả', 'Tài khoản', 'Nâng cấp', 'Mã kích hoạt'].map((tab, idx) => (
              <button 
                key={tab}
                className={`px-6 py-2 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${idx === 0 ? 'bg-primary text-white shadow-md' : 'hover:bg-white dark:hover:bg-slate-700'}`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {[...PRODUCTS, ...PRODUCTS].slice(0, 8).map((product, idx) => (
            <ProductCard key={`${product.id}-${idx}`} product={{...product, id: `${product.id}-${idx}`}} onAdd={addToCart} />
          ))}
        </div>
        <div className="flex justify-center mt-10">
          <button className="flex items-center gap-2 bg-primary text-white px-8 py-3 rounded-2xl font-bold hover:scale-105 transition-transform shadow-xl shadow-primary/20">
            Xem thêm sản phẩm <span className="material-icons-round">keyboard_arrow_down</span>
          </button>
        </div>
      </section>

      {/* Affiliate Section */}
      <section className="bg-white dark:bg-slate-900 rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row border border-slate-100 dark:border-slate-800">
        <div className="p-12 lg:w-1/2 space-y-8">
          <h2 className="text-4xl font-black text-slate-800 dark:text-white leading-tight">KIẾM TIỀN VỚI<br/><span className="text-primary">GAMIKEY</span></h2>
          <div className="space-y-6">
            {[
              { idx: 1, color: 'blue', text: 'Nhận link Affiliate Gamikey từ bảng điều khiển cộng tác viên của bạn.' },
              { idx: 2, color: 'pink', text: 'Đăng tải link qua các kênh mạng xã hội, diễn đàn, website của bạn.' },
              { idx: 3, color: 'emerald', text: 'Nhận tỷ lệ hoa hồng hấp dẫn lên đến 30% cho mỗi đơn hàng thành công.' },
            ].map(step => (
              <div key={step.idx} className="flex items-start gap-4">
                <span className={`flex-shrink-0 w-10 h-10 rounded-full bg-${step.color}-100 dark:bg-${step.color}-900/30 text-${step.color}-600 flex items-center justify-center font-bold`}>{step.idx}</span>
                <p className="font-medium">{step.text}</p>
              </div>
            ))}
          </div>
          <button className="bg-slate-900 dark:bg-primary text-white px-8 py-4 rounded-2xl font-bold hover:brightness-110 transition-all shadow-xl">Đăng ký ngay</button>
        </div>
        <div className="lg:w-1/2 bg-slate-50 dark:bg-slate-800 grid grid-cols-2 md:grid-cols-3">
          {[1,2,3].map(i => (
            <img 
              key={i}
              src={`https://picsum.photos/seed/${i + 10}/400/600`} 
              alt="Work" 
              className="h-full w-full object-cover hover:brightness-75 transition-all cursor-pointer" 
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
