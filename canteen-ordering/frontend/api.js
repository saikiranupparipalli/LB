// dom

async function fetchMenuItems() {
  try {
    const response = await fetch("/api/getmenuitems");
    const data = await response.json();
    if (!response.ok) {
      throw new Error("failed to fetch menu items");
    }
    return data.data;
  } catch (error) {
    throw error;
  }
}
async function fetchPlaceOrders(orderData) {
  try {
    const response = await fetch("/api/placeorder", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(orderData),
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message);
    }

    return data.data;
  } catch (error) {
    throw error;
  }
}
async function fetchOrders() {
  const response = await fetch("/api/getorder");
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message);
  }
  return data.data;
}
