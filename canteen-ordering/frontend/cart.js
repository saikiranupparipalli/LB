// --- cart ---
let cart = [
  // {
  //   id: 1,
  //   name: "veggie Burger",
  //   price: 85,
  //   quantity: 20,
  // },
  // {
  //   id: 2,
  //   name: "sandwich",
  //   price: 60,
  //   quantity: 45,
  // },
  // {
  //   id: 3,
  //   name: "samosa",
  //   price: 30,
  //   quantity: 70,
  // },
];
// ---- add to cart-----
function addToCart(item) {
  let existingData = cart.find((n) => n.id === item.id);
  if (existingData) {
    existingData.quantity += 1;
  } else {
    cart.push({
      id: item.id,
      name: item.name,
      price: item.price,
      quantity: 1,
    });
  }
}
// ---- get cart ----
function getCart() {
  return cart;
}

// ---- calculate total ----
function caluculateTotal(id, getCart) {
  const result = getCart.find((item) => item.id === id);
  if (result) {
    const total = result.price * result.quantity;
    return total;
  } else {
    throw new Error("item does not exist in cart!");
  }
}

function subtotal(id) {
  const result = cart.reduce((acc, curr) => {
    const total = acc + curr.price * curr.quantity;
    return total;
  }, 0);
  return result;
}

function increaseQuantity(id) {
  const result = cart.find((item) => item.id === id);
  if (result) {
    result.quantity += 1;
  }
  return result;
}

function decreaseQuantity(id) {
  const findItem = cart.find((item) => item.id === id);
  if (findItem) {
    findItem.quantity -= 1;
    if (findItem.quantity <= 0) {
      cart = cart.filter((item) => item.id !== id);
    }
  }
  return cart;
}

function clearCart() {
  return (cart = []);
}

function removeFromCart(id) {
  const itemFound = cart.find((item) => item.id === id);

  if (itemFound) {
    cart = cart.filter((item) => item.id !== id);
  }
}
