CREATE TABLE IF NOT EXISTS menu_items(
    id SERIAL PRIMARY KEY,
    item_name VARCHAR(30) NOT NULL,
    item_price NUMERIC(10, 2) NOT NULL,
    item_quantity INT NOT NULL CHECK(item_quantity > 0),
    status VARCHAR(20) DEFAULT 'UNAVAILABLE' CHECK  (status IN ('UNAVAILABLE', 'AVAILABLE'))

);
CREATE TABLE IF NOT EXISTS orders(
    id SERIAL PRIMARY KEY,
    customer_name VARCHAR(30) NOT NULL,
    table_number INT NOT NULL,
    total_amount NUMERIC(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    
);
CREATE TABLE IF NOT EXISTS order_items(
    id SERIAL PRIMARY KEY,
    orders_id INT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    menu_items_id INT NOT NULL REFERENCES menu_items(id),
    quantity INT NOT NULL,
    price_per_unit NUMERIC(10, 2)
);

-- SELECT("BEGIN")

-- SELECT("COMMIT")
-- SELECT * FROM orders

-- INSERT INTO menu_items(item_name, item_price, item_quantity, status) VALUES('PIZZA', 150, 10, status)