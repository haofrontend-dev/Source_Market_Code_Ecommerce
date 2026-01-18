import React from "react";
import ProductCard from "../components/ProductCard";
import { PRODUCTS } from "../constants";
import { useCart } from "../lib/context";

const Home: React.FC = () => {
  const { addToCart } = useCart();

  return (
    <div className="container mx-auto px-4 py-8 space-y-12">
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            title: "Adobe Creative Cloud",
            price: "Full App 1 Năm",
            img: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=600",
          },
          {
            title: "Canva Pro Chính Chủ",
            price: "Chỉ Từ 49K",
            img: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=600",
          },
          {
            title: "Premium League",
            price: "Ổn Định 100%",
            img: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=600",
          },
          {
            title: "ELSA Pro Học Tiếng Anh",
            price: "Giảm 50% Ngay",
            img: "https://images.unsplash.com/photo-1543269664-56d93c1b41a6?auto=format&fit=crop&q=80&w=600",
          },
        ].map((item, idx) => (
          <div
            key={idx}
            className="relative h-44 rounded-2xl overflow-hidden group cursor-pointer
                 shadow-xl border border-white/20"
          >
            <img
              src={item.img}
              alt={item.title}
              className="w-full h-full object-cover
                   group-hover:scale-105 transition-transform duration-500
                   brightness-50"
            />

            <div className="absolute inset-0 p-6 flex flex-col justify-between">
              <span className="text-white font-bold text-lg leading-tight">
                {item.title}
                <br />
                {item.price}
              </span>

              <button
                className="w-10 h-10 rounded-full flex items-center justify-center self-end
                     bg-primary text-slate-900
                     hover:scale-110 transition-all shadow-lg"
              >
                <span className="material-icons-round">arrow_forward</span>
              </button>
            </div>
          </div>
        ))}
      </section>

      <section>
        <div className="flex items-center justify-center mb-8">
          <h2 className="text-2xl font-extrabold uppercase tracking-widest text-slate-800 dark:text-white flex items-center gap-3">
            <div className="h-1 w-8 bg-primary"></div>
            Sản Phẩm Bán Chạy
            <div className="h-1 w-8 bg-primary"></div>
          </h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} onAdd={addToCart} />
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Promotion Banner – giữ nguyên */}
        <div
          className="lg:col-span-2 rounded-[2rem] p-8 relative overflow-hidden flex items-center shadow-xl bg-gradient-to-r from-secondary via-green-400 to-primary text-slate-900" >
          <div className="relative z-10 space-y-2">
            <p className="text-lg font-medium opacity-90">MUA HÀNG HÔM NAY</p>
            <h2 className="text-5xl font-black uppercase">ƯU ĐÃI LỚN</h2>
            <button
              className="mt-4 bg-white text-slate-900 px-6 py-2 rounded-full font-bold shadow-md hover:scale-105 transition-transform" >
              Khám phá ngay
            </button>
          </div>

          <div className="absolute right-12 opacity-30 scale-150 animate-pulse">
            <span className="material-icons-round text-[12rem]">redeem</span>
          </div>
        </div>

        {/* Trust Card – FIX CHỮ BỊ CHÌM */}
        <div
          className="rounded-[2rem] p-8 flex items-center gap-6 bg-glass-light dark:bg-glass-dark backdrop-blur-xl border border-white/30 dark:border-white/10 shadow-lg"
        >
          {/* Icon */}
          <div
            className="p-5 rounded-2xl bg-secondary/15 dark:bg-secondary/25"
          >
            <span className="material-icons-round text-5xl text-secondary"> 
              verified
            </span>
          </div>

          {/* Text */}
          <div>
            <h3
              className="font-extrabold text-xl uppercase tracking-tight leading-tight text-text-light dark:text-text-dark" >
              UY TÍN
              <br />
              AN TOÀN
              <br />
              NHANH CHÓNG
            </h3>

            <p
              className="text-xs mt-2 text-text-light-muted dark:text-text-dark-muted" >
              Tất cả sản phẩm đều được kiểm duyệt ổn định.
            </p>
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
            {["Tất cả", "Tài khoản", "Nâng cấp", "Mã kích hoạt"].map(
              (tab, idx) => (
                <button
                  key={tab}
                  className={`px-6 py-2 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${idx === 0 ? "bg-primary text-white shadow-md" : "hover:bg-white dark:hover:bg-slate-700"}`}
                >
                  {tab}
                </button>
              ),
            )}
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {[...PRODUCTS, ...PRODUCTS].slice(0, 8).map((product, idx) => (
            <ProductCard
              key={`${product.id}-${idx}`}
              product={{ ...product, id: `${product.id}-${idx}` }}
              onAdd={addToCart}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
