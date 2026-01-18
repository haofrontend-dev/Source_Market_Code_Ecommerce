"use client";

import React from "react";
import { Link } from "react-router-dom";
import { Product } from "../types";

interface ProductCardProps {
  product: Product;
  onAdd: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAdd }) => {
  const formatPrice = (p: number) =>
    new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(p);

  return (
    <div
      className="group h-full flex flex-col rounded-3xl p-4 bg-glass-light dark:bg-glass-dark backdrop-blur-xl border border-white/30 dark:border-white/10 shadow-lg hover:shadow-2xl transition-all duration-300"
    >
      {/* Image */}
      <Link
        to={`/product/${product.id}`}
        className="relative aspect-square rounded-2xl overflow-hidden mb-4 block"
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />

        {/* HOT badge */}
        {product.tags.includes("HOT") && (
          <span
            className="absolute top-3 right-3 bg-primary text-slate-900 text-[10px] px-2 py-0.5 rounded-full font-extrabold shadow-lg"
          >
            HOT
          </span>
        )}
      </Link>

      {/* Content */}
      <div className="flex-grow flex flex-col gap-2">
        <Link
          to={`/product/${product.id}`}
          className="text-sm font-bold line-clamp-2 min-h-[2.5rem] text-text-light dark:text-text-dark hover:text-primary transition-colors"
        >
          {product.name}
        </Link>

        {/* Meta */}
        <div
          className="flex items-center gap-1 text-[10px] text-text-light-muted dark:text-text-dark-muted"
        >
          <span className="material-icons-round text-xs">shopping_cart</span>
          {product.soldCount} Đã bán
          <span className="ml-auto flex items-center gap-0.5">
            <span className="material-icons-round text-xs text-primary">
              star
            </span>
            {product.rating}
          </span>
        </div>

        {/* Price + Action */}
        <div className="flex items-center justify-between mt-auto pt-3">
          <div className="flex flex-col">
            {product.originalPrice && (
              <span
                className="text-[10px] text-text-light-muted dark:text-text-dark-muted line-through"
              >
                {formatPrice(product.originalPrice)}
              </span>
            )}
            <span className="text-primary font-extrabold text-lg">
              {formatPrice(product.price)}
            </span>
          </div>

          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onAdd(product);
            }}
            className="bg-secondary text-white p-2.5 rounded-xl shadow-lg shadow-secondary/25 hover:brightness-110 hover:scale-105 active:scale-95 transition-all"
          >
            <span className="material-icons-round text-lg">
              add_shopping_cart
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
