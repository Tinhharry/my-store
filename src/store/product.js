// src/store/product.js
export const allProducts = [
  {
    id: 1,
    name: "Điện thoại XPhone 12",
    category: "Điện thoại và Phụ kiện",
    brand: "XPhone",
    price: 12000000,
    image: "/assets/product_accessory1.jpg",
    description: "XPhone 12 với chip A14, camera kép, màn hình OLED sắc nét.",
    options: [
      { label: "64GB", extra: 0 },
      { label: "128GB", extra: 1000000 },
      { label: "256GB", extra: 2000000 },
    ],
  },
  {
    id: 2,
    name: "Áo sơ mi nam trắng",
    category: "Thời trang nam",
    brand: "Coolmate",
    price: 299000,
    image: "/assets/product_man1.jpg",
    description: "Áo sơ mi cotton, phù hợp công sở hoặc đi chơi.",
    options: [
      { label: "Size M", extra: 0 },
      { label: "Size L", extra: 20000 },
      { label: "Size XL", extra: 30000 },
    ],
  },
  {
    id: 3,
    name: "Váy công sở nữ",
    category: "Thời trang nữ",
    brand: "IVY moda",
    price: 599000,
    image: "/assets/product_woman1.jpg",
    description: "Váy thiết kế công sở thanh lịch, chất vải mềm mịn.",
    options: [
      { label: "Size S", extra: 0 },
      { label: "Size M", extra: 20000 },
      { label: "Size L", extra: 30000 },
    ],
  },
  
];
