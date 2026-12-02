import { pool } from "../db/database.js";

export async function getMenuItems() {
  const res = await pool.query(
    "SELECT * FROM menu_items WHERE status = 'AVAILABLE'",
  );
  return res.rows;
}

export async function createOrder(customerName, tableNumber, items) {
  const client = await pool.connect();
  try {
    let totalAmount = 0;
    let orderItemsData = [];
    const res = await client.query("BEGIN");
    for (const item of items) {
      const result = await client.query(
        "SELECT * FROM menu_items WHERE id = $1",
        [item.id],
      );
      const dbItem = result.rows[0];
      if (!dbItem) {
        throw new Error("item does not exist");
      }
      totalAmount += Number(dbItem.item_price) * item.quantity;

      orderItemsData.push({
        id: dbItem.id,
        name: dbItem.item_name,
        price: Number(dbItem.item_price),
        quantity: item.quantity,
      });
    }

    const orderResult = await client.query(
      "INSERT INTO orders (customer_name, table_number, total_amount) VALUES($1, $2, $3) RETURNING * ",
      [customerName, tableNumber, totalAmount],
    );
    const newOrder = orderResult.rows[0];

    for (const item of orderItemsData) {
      await client.query(
        "INSERT INTO order_items (orders_id, menu_items_id, quantity, price_per_unit) VALUES ($1, $2, $3, $4)",
        [newOrder.id, item.id, item.quantity, item.price],
      );
    }
    await client.query("COMMIT");
    return newOrder;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

export async function getOrders() {
  try {
    const result = await pool.query(
      "SELECT * FROM orders ORDER BY created_at DESC",
    );
    const orders = result.rows;
    for (const item of orders) {
      const itemResult = await pool.query(
        "SELECT orders_id, menu_items_id, item_name, quantity, price_per_unit FROM order_items INNER JOIN menu_items ON order_items.menu_items_id = menu_items.id WHERE order_items.orders_id = $1",
        [item.id],
      );
      item.itemResInfo = itemResult.rows;
    }
    return orders;
    // orders in returns total: id, custmer_name, customer_number, total_amount, itemResInfo: [item_name, quantity, price_per_unit]
  } catch (error) {
    throw new Error("order does not exists");
  }
}
