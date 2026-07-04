export const PRODUCT_IMAGES = [
  "https://images.pexels.com/photos/8134755/pexels-photo-8134755.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=900",
  "https://images.pexels.com/photos/8141955/pexels-photo-8141955.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=900",
  "https://images.pexels.com/photos/6970073/pexels-photo-6970073.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=900",
  "https://images.pexels.com/photos/6332975/pexels-photo-6332975.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=900",
  "https://images.pexels.com/photos/7614412/pexels-photo-7614412.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=900",
  "https://images.pexels.com/photos/8082198/pexels-photo-8082198.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=900",
  "https://images.pexels.com/photos/35287566/pexels-photo-35287566.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=900",
  "https://images.pexels.com/photos/7166633/pexels-photo-7166633.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=900",
];

export const SEED_PRODUCTS = [
  { id: 'd-norwood', category: 'doors', price: 2890000, stock: 12, rating: 4.9, featured: true, status: 'in_stock', image: PRODUCT_IMAGES[0], name: { uz: "Norwood Eman eshigi", ru: "Дверь Norwood Дуб", en: "Norwood Oak Door" }, desc: { uz: "Tabiiy eman, yashirin petlya, ovoz izolyatsiyasi.", ru: "Натуральный дуб, скрытые петли, шумоизоляция.", en: "Natural oak, concealed hinges, sound insulation." } },
  { id: 'k-verona', category: 'kitchen', price: 28900000, stock: 3, rating: 4.8, featured: true, status: 'made_to_order', image: PRODUCT_IMAGES[1], name: { uz: "Verona Oshxonasi", ru: "Кухня Verona", en: "Verona Kitchen" }, desc: { uz: "Kul massivi + tosh stol usti, Blum.", ru: "Массив ясеня + каменная столешница, Blum.", en: "Ash solid wood + stone top, Blum." } },
  { id: 'w-alto', category: 'wardrobe', price: 11900000, stock: 6, rating: 4.7, featured: true, status: 'in_stock', image: PRODUCT_IMAGES[2], name: { uz: "Alto Shkaf", ru: "Гардероб Alto", en: "Alto Wardrobe" }, desc: { uz: "Shiftgacha, LED yoritish, Hettich.", ru: "До потолка, LED-подсветка, Hettich.", en: "Ceiling-high, LED lighting, Hettich." } },
  { id: 'd-murano', category: 'doors', price: 3450000, stock: 8, rating: 4.8, status: 'in_stock', image: PRODUCT_IMAGES[5], name: { uz: "Murano Oq eman", ru: "Murano Белый дуб", en: "Murano White Oak" }, desc: { uz: "Minimalist profil, magnit qulf.", ru: "Минималистский профиль, магнитный замок.", en: "Minimal profile, magnetic latch." } },
  { id: 'k-lugano', category: 'kitchen', price: 36400000, stock: 2, rating: 4.9, featured: true, status: 'made_to_order', image: PRODUCT_IMAGES[3], name: { uz: "Lugano Orol", ru: "Кухня-остров Lugano", en: "Lugano Island Kitchen" }, desc: { uz: "Yong'oq qoplama, mermer orol.", ru: "Шпон ореха, мраморный остров.", en: "Walnut veneer, marble island." } },
  { id: 'o-meridian', category: 'office', price: 17200000, stock: 5, rating: 4.6, status: 'in_stock', image: PRODUCT_IMAGES[4], name: { uz: "Meridian Ofis", ru: "Офис Meridian", en: "Meridian Office" }, desc: { uz: "Direktor stoli, kitob javoni, panel.", ru: "Стол руководителя, стеллаж, панели.", en: "Executive desk, shelving, wall panels." } },
  { id: 'd-riviera', category: 'doors', price: 2190000, stock: 30, rating: 4.5, status: 'in_stock', image: PRODUCT_IMAGES[7], name: { uz: "Riviera Shpon", ru: "Riviera Шпон", en: "Riviera Veneer" }, desc: { uz: "Yemanga chidamli lak, 16 rang.", ru: "Износостойкий лак, 16 цветов.", en: "Wear-resistant lacquer, 16 colors." } },
  { id: 'w-nova', category: 'wardrobe', price: 8900000, stock: 4, rating: 4.4, status: 'made_to_order', image: PRODUCT_IMAGES[2], name: { uz: "Nova Kupe", ru: "Nova Купе", en: "Nova Sliding" }, desc: { uz: "Sürgülü, yumshoq yopilish.", ru: "Раздвижной, плавное закрытие.", en: "Sliding, soft-close." } },
  { id: 'c-bespoke', category: 'custom', price: 0, stock: 999, rating: 5.0, status: 'made_to_order', image: PRODUCT_IMAGES[6], name: { uz: "Buyurtma asosida", ru: "Мебель на заказ", en: "Bespoke Furniture" }, desc: { uz: "Sizning chizmangiz bo'yicha 14 kundan.", ru: "По вашим чертежам от 14 дней.", en: "To your drawings from 14 days." } },
];

export const mockReviews = [
  { id: 'r1', name: 'Dilnoza Karimova', rating: 5, approved: true, avatar: 'DK', text: { uz: "Eshiklar mukammal! Montajchilar juda ozoda.", ru: "Двери идеальные! Монтажники очень аккуратные.", en: "The doors are perfect! Installers were super tidy." } },
  { id: 'r2', name: 'Artem Volkov', rating: 5, approved: true, avatar: 'AV', text: { uz: "Oshxona aynan renderdagidek chiqdi.", ru: "Кухня вышла точно как на рендере.", en: "The kitchen came out exactly like the render." } },
  { id: 'r3', name: 'Jasur R.', rating: 4, approved: true, avatar: 'JR', text: { uz: "Sifati zo'r, yetkazib berish biroz kechikdi.", ru: "Качество отличное, доставка чуть задержалась.", en: "Great quality, delivery was a bit delayed." } },
];

export const mockOrders = [
  { id: 'ED-1042', date: '2026-01-11', total: 5780000, status: 'processing', items: [{ productId: 'd-norwood', qty: 2 }], customer: 'Sardor A.' },
  { id: 'ED-1041', date: '2026-01-08', total: 28900000, status: 'completed', items: [{ productId: 'k-verona', qty: 1 }], customer: 'Nilufar T.' },
  { id: 'ED-1040', date: '2026-01-02', total: 11900000, status: 'pending', items: [{ productId: 'w-alto', qty: 1 }], customer: 'Igor P.' },
];

export const mockMessages = [
  { id: 'm1', name: 'Aziz', phone: '+99890 123 45 67', text: 'Oshxona narxini bilmoqchiman', read: false, date: '2026-01-19' },
  { id: 'm2', name: 'Olga', phone: '+99890 333 22 11', text: 'Двери в наличии?', read: true, date: '2026-01-18' },
];
