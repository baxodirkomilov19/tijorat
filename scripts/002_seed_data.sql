-- Seed categories
INSERT INTO categories (name, slug, description, image_url) VALUES
  ('Elektronika', 'elektronika', 'Telefonlar, noutbuklar, planshetlar va boshqa elektronika mahsulotlari', 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=300&fit=crop'),
  ('Kiyim-kechak', 'kiyim-kechak', 'Erkaklar, ayollar va bolalar uchun zamonaviy kiyimlar', 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop'),
  ('Uy-ro''zg''or', 'uy-rozgor', 'Uy uchun jihozlar, mebel va dekor buyumlari', 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop'),
  ('Oziq-ovqat', 'oziq-ovqat', 'Yangi va sifatli oziq-ovqat mahsulotlari', 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=300&fit=crop'),
  ('Sport', 'sport', 'Sport anjomlari va sport kiyimlari', 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&h=300&fit=crop'),
  ('Go''zallik', 'gozallik', 'Parfyumeriya, kosmetika va shaxsiy gigiyena vositalari', 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=300&fit=crop')
ON CONFLICT (slug) DO NOTHING;

-- Seed products for Elektronika
INSERT INTO products (name, slug, description, price, image_url, category_id, stock) VALUES
  ('Samsung Galaxy A54', 'samsung-galaxy-a54', 'Samsung Galaxy A54 5G smartfoni, 128GB xotira, 8GB RAM', 4500000, 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&h=400&fit=crop', (SELECT id FROM categories WHERE slug = 'elektronika'), 25),
  ('iPhone 15', 'iphone-15', 'Apple iPhone 15, 256GB, A16 Bionic chip', 12000000, 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&h=400&fit=crop', (SELECT id FROM categories WHERE slug = 'elektronika'), 15),
  ('Lenovo IdeaPad', 'lenovo-ideapad', 'Lenovo IdeaPad 15.6" noutbuk, Intel i5, 8GB RAM, 512GB SSD', 7800000, 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop', (SELECT id FROM categories WHERE slug = 'elektronika'), 10),
  ('AirPods Pro', 'airpods-pro', 'Apple AirPods Pro 2-avlod, shovqinni bekor qilish', 2800000, 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=400&h=400&fit=crop', (SELECT id FROM categories WHERE slug = 'elektronika'), 30)
ON CONFLICT (slug) DO NOTHING;

-- Seed products for Kiyim-kechak
INSERT INTO products (name, slug, description, price, image_url, category_id, stock) VALUES
  ('Erkaklar ko''ylagi', 'erkaklar-koylagi', 'Klassik oq ko''ylak, 100% paxta, barcha o''lchamlarda', 250000, 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&h=400&fit=crop', (SELECT id FROM categories WHERE slug = 'kiyim-kechak'), 50),
  ('Ayollar ko''ylagi', 'ayollar-koylagi', 'Zamonaviy ayollar ko''ylagi, yozgi kolleksiya', 320000, 'https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=400&h=400&fit=crop', (SELECT id FROM categories WHERE slug = 'kiyim-kechak'), 40),
  ('Jinsi shim', 'jinsi-shim', 'Klassik ko''k jinsi shim, barcha o''lchamlarda mavjud', 380000, 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop', (SELECT id FROM categories WHERE slug = 'kiyim-kechak'), 35),
  ('Bolalar kurtka', 'bolalar-kurtka', 'Issiq qishki bolalar kurtkasi, 3-12 yosh uchun', 450000, 'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=400&h=400&fit=crop', (SELECT id FROM categories WHERE slug = 'kiyim-kechak'), 20)
ON CONFLICT (slug) DO NOTHING;

-- Seed products for Uy-ro'zg'or
INSERT INTO products (name, slug, description, price, image_url, category_id, stock) VALUES
  ('Oshxona stol to''plami', 'oshxona-stol-toplami', '4 kishilik oshxona stol va stullar to''plami', 3200000, 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=400&h=400&fit=crop', (SELECT id FROM categories WHERE slug = 'uy-rozgor'), 8),
  ('Changyutgich', 'changyutgich', 'Robot changyutgich, aqlli boshqaruv, Wi-Fi', 2100000, 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400&h=400&fit=crop', (SELECT id FROM categories WHERE slug = 'uy-rozgor'), 12),
  ('LED yoritgich', 'led-yoritgich', 'Zamonaviy LED shift yoritgichi, 3 rejim', 180000, 'https://images.unsplash.com/photo-1507473885765-e6ed057ab6fe?w=400&h=400&fit=crop', (SELECT id FROM categories WHERE slug = 'uy-rozgor'), 45),
  ('Kofe mashinasi', 'kofe-mashinasi', 'Avtomatik kofe mashinasi, espresso va kapuchino', 1500000, 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=400&h=400&fit=crop', (SELECT id FROM categories WHERE slug = 'uy-rozgor'), 18)
ON CONFLICT (slug) DO NOTHING;

-- Seed products for Oziq-ovqat
INSERT INTO products (name, slug, description, price, image_url, category_id, stock) VALUES
  ('Asal 1kg', 'asal-1kg', 'Tabiiy tog'' asali, 1 kg', 120000, 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400&h=400&fit=crop', (SELECT id FROM categories WHERE slug = 'oziq-ovqat'), 100),
  ('Yong''oq aralashmasi', 'yongoq-aralashmasi', 'Turli yong''oqlar aralashmasi, 500g', 85000, 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=400&h=400&fit=crop', (SELECT id FROM categories WHERE slug = 'oziq-ovqat'), 80),
  ('Quritilgan mevalar', 'quritilgan-mevalar', 'O''zbek quritilgan mevalari to''plami, 1kg', 95000, 'https://images.unsplash.com/photo-1596591868264-4626ec85d76e?w=400&h=400&fit=crop', (SELECT id FROM categories WHERE slug = 'oziq-ovqat'), 60),
  ('Zaytun moyi', 'zaytun-moyi', 'Birinchi sovuq siqim zaytun moyi, 1L', 78000, 'https://images.unsplash.com/photo-1474979266404-7eaabdf27013?w=400&h=400&fit=crop', (SELECT id FROM categories WHERE slug = 'oziq-ovqat'), 40)
ON CONFLICT (slug) DO NOTHING;

-- Seed products for Sport
INSERT INTO products (name, slug, description, price, image_url, category_id, stock) VALUES
  ('Yugurish krossovkasi', 'yugurish-krossovkasi', 'Yengil va qulay yugurish krossovkasi, havo o''tkazgich', 650000, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop', (SELECT id FROM categories WHERE slug = 'sport'), 30),
  ('Yoga gilamlari', 'yoga-gilamlari', 'Premium yoga gilami, 6mm qalinlik, sirpanmaydigan', 180000, 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop', (SELECT id FROM categories WHERE slug = 'sport'), 25),
  ('Gantellar to''plami', 'gantellar-toplami', '2 dona gantel, har biri 5kg, rezina qoplama', 350000, 'https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?w=400&h=400&fit=crop', (SELECT id FROM categories WHERE slug = 'sport'), 20),
  ('Sport sumka', 'sport-sumka', 'Katta hajmli sport sumkasi, suv o''tkazmaydigan', 280000, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop', (SELECT id FROM categories WHERE slug = 'sport'), 35)
ON CONFLICT (slug) DO NOTHING;

-- Seed products for Go'zallik
INSERT INTO products (name, slug, description, price, image_url, category_id, stock) VALUES
  ('Yuz kremi', 'yuz-kremi', 'Namlantiruvchi yuz kremi, barcha teri turlari uchun', 95000, 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&h=400&fit=crop', (SELECT id FROM categories WHERE slug = 'gozallik'), 55),
  ('Parfyum erkaklar', 'parfyum-erkaklar', 'Premium erkaklar parfyumi, 100ml', 420000, 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&h=400&fit=crop', (SELECT id FROM categories WHERE slug = 'gozallik'), 30),
  ('Soch quritgich', 'soch-quritgich', 'Professional soch quritgich, 2200W, ionizatsiya', 350000, 'https://images.unsplash.com/photo-1522338242992-e1a54571a35e?w=400&h=400&fit=crop', (SELECT id FROM categories WHERE slug = 'gozallik'), 22),
  ('Kosmetika to''plami', 'kosmetika-toplami', 'Ayollar uchun kosmetika to''plami, 12 ta buyum', 280000, 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400&h=400&fit=crop', (SELECT id FROM categories WHERE slug = 'gozallik'), 40)
ON CONFLICT (slug) DO NOTHING;
