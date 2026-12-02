import {
  getMenuItems,
  createOrder,
  getOrders,
} from "../services/orderService.js";

export async function getMenuController(req, res) {
  try {
    const result = await getMenuItems();
    if (result) {
      return res.status(200).json({
        success: true,
        data: result,
      });
    }
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}
export async function placeOrderController(req, res) {
  try {
    const { customerName, tableNumber, items } = req.body;
    if (!customerName || !tableNumber || !items || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "enter the required fields(",
      });
    }
    const result = await createOrder(customerName, tableNumber, items);
    return res.status(200).json({
      status: true,
      data: result,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "something went wrong",
    });
  }
}
export async function getOrdersController(req, res) {
  try {
    const result = await getOrders();
    if (result) {
      return res.status(200).json({
        success: true,
        data: result,
      });
    }
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "something went wrong(getorders)",
    });
  }
}
