
import React from 'react';

export const CATEGORIES = [
  { id: 'all', name: 'Tất cả', icon: 'apps' },
  { id: 'entertainment', name: 'Giải trí', icon: 'movie', image: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&q=80&w=600' },
  { id: 'work', name: 'Làm việc', icon: 'work', image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=600' },
  { id: 'study', name: 'Học tập', icon: 'school', image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=600' },
  { id: 'security', name: 'Bảo mật', icon: 'security', image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=600' },
  { id: 'game', name: 'Game', icon: 'videogame_asset', image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=600' },
];

export const PRODUCTS = [
  {
    id: '1',
    name: 'Tài khoản Netflix Premium Chính Chủ',
    category: 'entertainment',
    price: 239000,
    image: 'https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?auto=format&fit=crop&q=80&w=600',
    rating: 5,
    soldCount: 199,
    tags: ['HOT', 'Streaming'],
  },
  {
    id: '2',
    name: 'Spotify Premium 1 Năm',
    category: 'entertainment',
    price: 55000,
    image: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=600',
    rating: 4.8,
    soldCount: 789,
    tags: ['Music'],
  },
  {
    id: '3',
    name: 'Adobe All Apps 1 Năm',
    category: 'work',
    price: 1259000,
    originalPrice: 1500000,
    image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=600',
    rating: 4.9,
    soldCount: 347,
    tags: ['Design'],
  },
  {
    id: '4',
    name: 'Canva Pro Chính Chủ',
    category: 'work',
    price: 49000,
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=600',
    rating: 5,
    soldCount: 999,
    tags: ['Design'],
  },
  {
    id: '5',
    name: 'Qobuz Studio Premiere',
    category: 'entertainment',
    price: 359000,
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=600',
    rating: 5,
    soldCount: 1900,
    tags: ['Hi-Res Music'],
  },
];
