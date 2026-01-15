
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import { Product } from '../types';

interface ProductDetailProps {
  addToCart: (product: Product, quantity: number, option?: string) => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ addToCart }) => {
  const { id } = useParams<{ id: string }>();
  const product = PRODUCTS.find(p => p.id === id) || PRODUCTS[0];
  const [quantity, setQuantity] = useState(1);
  const [selectedDuration, setSelectedDuration] = useState('03 tháng');

  const formatPrice = (p: number) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(p);

  return (
    <div className="bg-background-light dark:bg-background-dark">
      {/* Product Hero */}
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
            {/* Left: Product Image */}
            <div className="lg:col-span-5">
              <div className="relative group aspect-square rounded-2xl overflow-hidden border-4 border-white/10 shadow-2xl bg-white">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                <button className="absolute bottom-4 right-4 bg-white/20 hover:bg-white/40 backdrop-blur-md p-2 rounded-full transition-all">
                  <span className="material-icons-round">zoom_in</span>
                </button>
              </div>
              <div className="mt-6 flex gap-4 text-xs opacity-90 overflow-x-auto hide-scrollbar">
                <div className="flex items-center gap-2 bg-white/10 px-3 py-2 rounded-lg whitespace-nowrap">
                  <span className="material-icons-round text-primary text-sm">chat_bubble_outline</span> 19 Đánh giá
                </div>
                <div className="flex items-center gap-2 bg-white/10 px-3 py-2 rounded-lg whitespace-nowrap">
                  <span className="material-icons-round text-primary text-sm">shopping_cart</span> {product.soldCount} Đã bán
                </div>
                <div className="flex items-center gap-2 bg-white/10 px-3 py-2 rounded-lg whitespace-nowrap">
                  <span className="material-icons-round text-primary text-sm">verified_user</span> Bảo hành {product.price > 100000 ? '12 tháng' : 'Trọn đời'}
                </div>
              </div>
            </div>

            {/* Right: Product Info */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <h1 className="text-4xl font-extrabold mb-4">{product.name}</h1>
                <div className="flex items-center gap-2 mb-4">
                  {[1,2,3,4,5].map(i => (
                    <span key={i} className="material-icons-round text-yellow-400">star</span>
                  ))}
                  <span className="ml-2 font-bold text-lg">5.0</span>
                </div>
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
                    <span className="material-icons-round">bolt</span> Mua Ngay
                  </button>
                  <button 
                    onClick={() => addToCart(product, quantity, selectedDuration)}
                    className="bg-secondary hover:brightness-110 text-white font-bold py-4 px-6 rounded-xl shadow-lg shadow-secondary/20 transition-all"
                  >
                    <span className="material-icons-round">add_shopping_cart</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { icon: 'mail', title: 'Giao hàng', sub: 'Qua Email khách hàng' },
                  { icon: 'schedule', title: 'Thời gian', sub: 'Xử lý trong 24h' },
                  { icon: 'security', title: 'Bảo mật', sub: 'Chính chủ 100%' },
                ].map(item => (
                  <div key={item.title} className="bg-white/10 p-4 rounded-xl border border-white/10 text-center">
                    <span className="material-icons-round text-primary mb-2">{item.icon}</span>
                    <h4 className="font-bold text-sm">{item.title}</h4>
                    <p className="text-[10px] opacity-70">{item.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Description & Reviews */}
      <section className="container mx-auto px-4 py-12 space-y-12">
        <div className="bg-white dark:bg-card-dark rounded-3xl p-8 shadow-sm border border-slate-100 dark:border-slate-800">
          <h3 className="text-xl font-bold mb-8 flex items-center gap-2">
            <span className="w-2 h-6 bg-primary rounded-full"></span> 
            THÔNG TIN SẢN PHẨM
          </h3>
          <div className="prose prose-slate dark:prose-invert max-w-none">
            <p className="text-lg">Dịch vụ cung cấp trải nghiệm âm nhạc đỉnh cao với chất lượng vượt trội. Hoàn hảo cho người dùng tìm kiếm sự ổn định và hỗ trợ nhanh chóng.</p>
            <div className="my-8 p-8 bg-slate-50 dark:bg-slate-800/50 rounded-[2rem] flex flex-col md:flex-row items-center gap-8 border border-slate-100 dark:border-slate-700">
              <img src={product.image} alt="spec" className="w-48 h-48 rounded-2xl object-cover shadow-xl" />
              <div>
                <h4 className="text-2xl font-bold mb-4">Tính năng nổi bật</h4>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2"><span className="material-icons-round text-green-500 text-sm">check_circle</span> Chất lượng âm thanh không nén (Lossless)</li>
                  <li className="flex items-center gap-2"><span className="material-icons-round text-green-500 text-sm">check_circle</span> Không quảng cáo làm phiền</li>
                  <li className="flex items-center gap-2"><span className="material-icons-round text-green-500 text-sm">check_circle</span> Tải về nghe offline mọi lúc</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="bg-white dark:bg-card-dark rounded-3xl p-8 shadow-sm border border-slate-100 dark:border-slate-800">
          <h3 className="text-xl font-bold mb-8 flex items-center gap-2 uppercase">
            <span className="w-2 h-6 bg-primary rounded-full"></span> 
            Đánh giá từ khách hàng
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center md:border-r border-slate-100 dark:border-slate-800 py-4">
              <div className="text-6xl font-black text-primary mb-2">4.9</div>
              <div className="flex justify-center text-yellow-400 mb-2">
                {[1,2,3,4,5].map(i => <span key={i} className="material-icons-round">star</span>)}
              </div>
              <p className="text-slate-400 text-sm">Dựa trên 347 đánh giá</p>
            </div>
            <div className="md:col-span-2 space-y-6">
              {[1, 2].map(rev => (
                <div key={rev} className="flex gap-4 pb-6 border-b border-slate-100 dark:border-slate-800 last:border-0">
                  <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-bold">U{rev}</div>
                  <div className="space-y-1 flex-grow">
                    <div className="flex items-center justify-between">
                      <h5 className="font-bold">Khách hàng #{rev}92</h5>
                      <div className="flex text-yellow-400 text-xs">
                        {[1,2,3,4,5].map(i => <span key={i} className="material-icons-round text-sm">star</span>)}
                      </div>
                    </div>
                    <p className="text-sm italic opacity-80">Sản phẩm rất tốt, shop hỗ trợ nhiệt tình và nhanh chóng. Sẽ còn quay lại ủng hộ tiếp!</p>
                    <div className="text-[10px] text-slate-400">2 ngày trước • Đã mua hàng</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductDetail;
