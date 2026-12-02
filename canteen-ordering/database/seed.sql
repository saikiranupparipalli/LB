INSERT INTO menu_items (item_name, item_price, item_quantity, status) VALUES
('Classic Veggie Burger', 85.00, 20, 'AVAILABLE'),
('Grilled Cheese Sandwich', 60.00, 15, 'AVAILABLE'),
('Crispy Samosa (2 pcs)', 30.00, 30, 'AVAILABLE'),
('South Indian Masala Dosa', 70.00, 10, 'AVAILABLE'),
('Paneer Kathi Roll', 90.00, 12, 'AVAILABLE'),
('Thick Cold Coffee', 45.00, 25, 'AVAILABLE');
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(orders_id);