-- Add missing RLS policies for full CRUD operations

-- Categories: allow insert, update, delete
CREATE POLICY "Allow public insert categories" ON categories FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update categories" ON categories FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY "Allow public delete categories" ON categories FOR DELETE USING (true);

-- Products: allow insert, update, delete
CREATE POLICY "Allow public insert products" ON products FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update products" ON products FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY "Allow public delete products" ON products FOR DELETE USING (true);

-- Orders: allow update, delete
CREATE POLICY "Allow public update orders" ON orders FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY "Allow public delete orders" ON orders FOR DELETE USING (true);

-- Order items: allow update, delete
CREATE POLICY "Allow public update order_items" ON order_items FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY "Allow public delete order_items" ON order_items FOR DELETE USING (true);
