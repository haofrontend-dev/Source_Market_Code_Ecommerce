"use client";

import React, { useState, use } from "react";
import Link from "next/link";
import { PRODUCTS } from "../../../constants";
import { useCart } from "../../../lib/context";
import { useRouter } from "next/navigation";

export default function ProductDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const { addToCart } = useCart();

  const product = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];

  const [quantity, setQuantity] = useState(1);
  const [selectedDuration, setSelectedDuration] = useState("03 tháng");

  const formatPrice = (p: number) =>
    new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(p);

  return (
    <div className="bg-background-light dark:bg-background-dark text-white">
      {/* HERO */}
      <section className="relative py-14 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={product.image}
            alt="bg"
            className="w-full h-full object-cover brightness-[0.2] blur-xl"
          />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          {/* Breadcrumb */}
          <nav className="flex text-xs opacity-70 mb-6 gap-2">
            <Link href="/" className="hover:text-primary">
              Trang chủ
            </Link>
            <span>/</span>
            <Link
              href={`/category/${product.category}`}
              className="hover:text-primary capitalize"
            >
              {product.category}
            </Link>
            <span>/</span>
            <span className="font-bold">{product.name}</span>
          </nav>

          <div className="grid lg:grid-cols-12 gap-12">
            {/* IMAGE */}
            <div className="lg:col-span-5">
              <div className="aspect-square rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-white">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* INFO */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <h1 className="text-4xl font-extrabold mb-3">{product.name}</h1>
                <p className="text-3xl font-black text-primary">
                  {formatPrice(product.price)}
                </p>
                <p className="mt-2 text-sm opacity-80">
                  Đã bán: <span className="font-bold">{product.sold}</span>
                </p>
              </div>

              {/* OPTIONS */}
              <div className="space-y-6 bg-white/5 p-6 rounded-2xl backdrop-blur-sm border border-white/10">
                {/* Duration */}
                <div>
                  <label className="block text-sm font-bold mb-3 uppercase tracking-widest opacity-80">
                    Thời hạn
                  </label>
                  <div className="flex gap-4 flex-wrap">
                    {["03 tháng", "06 tháng", "12 tháng"].map((dur) => (
                      <button
                        key={dur}
                        onClick={() => setSelectedDuration(dur)}
                        className={`px-6 py-2.5 rounded-xl font-bold border-2 transition-all ${
                          selectedDuration === dur
                            ? "bg-primary border-primary"
                            : "border-white/20 hover:border-white"
                        }`}
                      >
                        {dur}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quantity */}
                <div className="flex items-center gap-4 pt-4">
                  <div className="flex items-center bg-white/10 rounded-xl overflow-hidden border border-white/20">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-4 py-3 hover:bg-white/10"
                    >
                      −
                    </button>
                    <span className="px-6 font-bold">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-4 py-3 hover:bg-white/10"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* ACTIONS */}
                <div className="flex gap-4 flex-wrap">
                  <a
                    href={product.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-4 rounded-xl border border-white/30 hover:bg-white/10 font-bold transition"
                  >
                    Xem demo
                  </a>

                  <button
                    onClick={() =>
                      addToCart(product, quantity, selectedDuration)
                    }
                    className="flex-grow bg-primary hover:brightness-110 text-white font-bold py-4 rounded-xl shadow-lg transition"
                  >
                    Thêm vào giỏ
                  </button>

                  <button
                    onClick={() => {
                      addToCart(product, quantity, selectedDuration);
                      router.push("/checkout");
                    }}
                    className="flex-grow bg-green-500 hover:brightness-110 text-white font-bold py-4 rounded-xl shadow-lg transition"
                  >
                    Mua ngay
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DESCRIPTION */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-2xl font-extrabold mb-6">Mô tả sản phẩm</h2>
        <p className="leading-relaxed opacity-90 max-w-4xl whitespace-pre-line">
          {product.description}
        </p>
      </section>

      {/* DEMO IMAGES */}
      <section className="container mx-auto px-4 pb-20">
        <h2 className="text-2xl font-extrabold mb-8">Hình ảnh demo</h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {product.demoImages.map((img, idx) => (
            <div
              key={idx}
              className="aspect-video rounded-xl overflow-hidden border border-white/10 hover:scale-105 transition-transform"
            >
              <img
                src={img}
                alt={`Demo ${idx + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
