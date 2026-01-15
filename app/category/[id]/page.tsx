
'use client';

import React, { use } from 'react';
import Link from 'next/link';
import { PRODUCTS, CATEGORIES } from '../../../constants';
import ProductCard from '../../../components/ProductCard';
import { useCart } from '../../../lib/context';

export default function CategoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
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
            <Link href="/" className="hover:text-white transition-colors">TRANG CHỦ</Link>
            <span className="mx-2">/</span>
            <span className="text-white uppercase">{category.name}</span>
          </nav>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8 grid grid-cols-12 gap-8">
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
}
