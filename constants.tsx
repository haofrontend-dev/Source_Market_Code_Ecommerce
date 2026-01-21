// constants.ts

export const CATEGORIES = [
  { id: "all", name: "Tất cả", icon: "apps" },
  {
    id: "entertainment",
    name: "Giải trí",
    icon: "movie",
    image:
      "https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: "work",
    name: "Làm việc",
    icon: "work",
    image:
      "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: "study",
    name: "Học tập",
    icon: "school",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: "security",
    name: "Bảo mật",
    icon: "security",
    image:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: "game",
    name: "Game",
    icon: "videogame_asset",
    image:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=600",
  },
];

export const PRODUCTS = [
  {
    id: "1",
    name: "Tài khoản Netflix Premium Chính Chủ",
    category: "entertainment",
    price: 239000,
    image:
      "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?auto=format&fit=crop&q=80&w=600",
    rating: 5,
    sold: 199,
    tags: ["HOT", "Streaming"],
    description:
      "Tài khoản Netflix Premium chính chủ, xem phim chất lượng 4K UHD.\nKhông quảng cáo, xem được trên nhiều thiết bị.\nHỗ trợ nhanh chóng 24/7.",
    demoUrl: "https://www.netflix.com",
    demoImages: [
      "https://images.unsplash.com/photo-1584905066893-7d5c142ba4e1?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1615986200762-a1ed9610d3c4?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=800",
    ],
  },
  {
    id: "2",
    name: "Spotify Premium 1 Năm",
    category: "entertainment",
    price: 55000,
    image:
      "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=600",
    rating: 4.8,
    sold: 789,
    tags: ["Music"],
    description:
      "Spotify Premium nghe nhạc không quảng cáo.\nTải nhạc offline, chất lượng cao.\nBảo hành trong suốt thời gian sử dụng.",
    demoUrl: "https://open.spotify.com",
    demoImages: [
      "https://images.unsplash.com/photo-1611339555312-e607c8352fd7?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?auto=format&fit=crop&q=80&w=800",
    ],
  },
  {
    id: "3",
    name: "Adobe All Apps 1 Năm",
    category: "work",
    price: 1259000,
    originalPrice: 1500000,
    image:
      "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=600",
    rating: 4.9,
    sold: 347,
    tags: ["Design"],
    description:
      "Gói Adobe All Apps đầy đủ: Photoshop, Illustrator, Premiere, After Effects...\nBản quyền chính hãng.\nPhù hợp designer & editor chuyên nghiệp.",
    demoUrl: "https://www.adobe.com",
    demoImages: [
      "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800",
    ],
  },
  {
    id: "4",
    name: "Canva Pro Chính Chủ",
    category: "work",
    price: 49000,
    image:
      "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=600",
    rating: 5,
    sold: 999,
    tags: ["Design"],
    description:
      "Canva Pro chính chủ, mở khóa toàn bộ template & tài nguyên.\nPhù hợp học sinh, sinh viên, marketer.",
    demoUrl: "https://www.canva.com",
    demoImages: [
      "https://images.unsplash.com/photo-1611162616475-46b635cb6868?auto=format&fit=crop&q=80&w=800",
    ],
  },
  {
    id: "5",
    name: "Qobuz Studio Premiere",
    category: "entertainment",
    price: 359000,
    image:
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=600",
    rating: 5,
    sold: 1900,
    tags: ["Hi-Res Music"],
    description:
      "Qobuz Studio Premiere nghe nhạc Hi-Res Lossless.\nÂm thanh chất lượng phòng thu.\nDành cho audiophile.",
    demoUrl: "https://www.qobuz.com",
    demoImages: [
      "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&q=80&w=800",
    ],
  },
];
