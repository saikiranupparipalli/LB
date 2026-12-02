// ============================================================================
// 1. DOM Element References
// ============================================================================

const tabMenuBtn = document.getElementById("tab-menu-btn");
const tabOrdersBtn = document.getElementById("tab-orders-btn");
const menuView = document.getElementById("menu-view");
const ordersView = document.getElementById("orders-view");

const categoryFilter = document.getElementById("category-filter");
const menuGrid = document.getElementById("menu-grid");

const cartItemsList = document.getElementById("cart-items-list");
const cartEmpty = document.getElementById("cart-empty");
const cartTotalAmount = document.getElementById("cart-total-amount");
const cartCountBadge = document.getElementById("cart-count-badge");
const customerNameInput = document.getElementById("customer-name");
const placeOrderBtn = document.getElementById("place-order-btn");
const clearCartBtn = document.getElementById("clear-cart-btn");

const ordersList = document.getElementById("orders-list");
const ordersEmpty = document.getElementById("orders-empty");
const toast = document.getElementById("toast");

// ============================================================================
// 2. Navigation Tab Switching
// ============================================================================

function setupTabs() {
  tabMenuBtn.addEventListener("click", () => {
    tabMenuBtn.classList.add("active");
    tabOrdersBtn.classList.remove("active");
    menuView.classList.remove("hidden");
    ordersView.classList.add("hidden");
  });

  tabOrdersBtn.addEventListener("click", () => {
    tabOrdersBtn.classList.add("active");
    tabMenuBtn.classList.remove("active");
    ordersView.classList.remove("hidden");
    menuView.classList.add("hidden");
    loadOrders();
  });
}

// ============================================================================
// 3. Category Filtering
// ============================================================================

function setupCategoryFilter() {
  categoryFilter.addEventListener("click", (event) => {
    const clickedChip = event.target.closest(".filter-chip");
    if (!clickedChip) return;

    categoryFilter.querySelectorAll(".filter-chip").forEach((chip) => {
      chip.classList.remove("active");
    });
    clickedChip.classList.add("active");

    const selectedCategory = clickedChip.textContent.trim();
    const menuCards = menuGrid.querySelectorAll(".menu-card");

    menuCards.forEach((card) => {
      const badge = card.querySelector(".tag-badge");
      const itemCategory = badge ? badge.textContent.trim() : "";

      if (selectedCategory === "All" || itemCategory === selectedCategory) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
  });
}

// ============================================================================
// 4. Add to Cart Click Handling
// ============================================================================

function setupMenuButtons() {
  menuGrid.addEventListener("click", (event) => {
    const addBtn = event.target.closest(".add-to-cart-btn");
    if (!addBtn) return;

    const card = addBtn.closest(".menu-card");
    const id = parseInt(addBtn.dataset.id, 10);
    const name = card.querySelector(".item-title").textContent.trim();
    const priceText = card
      .querySelector(".item-price")
      .textContent.replace("₹", "")
      .trim();
    const price = parseFloat(priceText);

    addToCart({ id, name, price });
    renderCart();
    showToast(`Added "${name}" to your tray.`);
  });
}

// ============================================================================
// 5. Render Cart UI
// ============================================================================

function renderCart() {
  const items = getCart();
  const total = subtotal();
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  cartCountBadge.textContent = `${totalCount} ${totalCount === 1 ? "item" : "items"}`;
  cartTotalAmount.textContent = `₹${total.toFixed(2)}`;
  placeOrderBtn.textContent = `Place Order (₹${total.toFixed(2)})`;

  if (items.length === 0) {
    cartEmpty.classList.remove("hidden");
    cartItemsList.innerHTML = "";
    placeOrderBtn.disabled = true;
    clearCartBtn.disabled = true;
    return;
  }

  cartEmpty.classList.add("hidden");
  placeOrderBtn.disabled = false;
  clearCartBtn.disabled = false;

  cartItemsList.innerHTML = items
    .map((item) => {
      const rowTotal = (item.price * item.quantity).toFixed(2);
      return `
        <li class="cart-row" data-id="${item.id}">
          <div class="cart-row-details">
            <div class="cart-row-title">${escapeHTML(item.name)}</div>
            <div class="cart-row-subtext">₹${item.price.toFixed(2)} each</div>
          </div>
          <div class="cart-row-actions">
            <div class="qty-control">
              <button class="qty-btn dec-btn" data-id="${item.id}" title="Decrease quantity">-</button>
              <span class="qty-value">${item.quantity}</span>
              <button class="qty-btn inc-btn" data-id="${item.id}" title="Increase quantity">+</button>
            </div>
            <span class="cart-row-total">₹${rowTotal}</span>
            <button class="btn-delete" data-id="${item.id}" title="Remove">&times;</button>
          </div>
        </li>
      `;
    })
    .join("");
}

// ============================================================================
// 6. Cart Quantity, Delete & Clear Controls
// ============================================================================

function setupCartControls() {
  cartItemsList.addEventListener("click", (event) => {
    const incBtn = event.target.closest(".inc-btn");
    const decBtn = event.target.closest(".dec-btn");
    const delBtn = event.target.closest(".btn-delete");

    if (incBtn) {
      const id = parseInt(incBtn.dataset.id, 10);
      increaseQuantity(id);
      renderCart();
    } else if (decBtn) {
      const id = parseInt(decBtn.dataset.id, 10);
      decreaseQuantity(id);
      renderCart();
    } else if (delBtn) {
      const id = parseInt(delBtn.dataset.id, 10);
      removeFromCart(id);
      renderCart();
      showToast("Item removed from tray.");
    }
  });

  clearCartBtn.addEventListener("click", () => {
    clearCart();
    renderCart();
    showToast("Tray cleared.");
  });
}

// ============================================================================
// 7. Utility Helpers (Toast & HTML Escaping)
// ============================================================================

let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

function escapeHTML(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// ============================================================================
// 8. Place Order & Order History (Connected to api.js)
// ============================================================================

function setUpPlaceOrder() {
  placeOrderBtn.addEventListener("click", async () => {
    const customerName = customerNameInput.value.trim();
    const items = getCart();

    if (!customerName) {
      customerNameInput.focus();
      showToast("Please enter your name or table number.");
      return;
    }

    if (items.length === 0) {
      showToast("Your tray is empty.");
      return;
    }

    placeOrderBtn.disabled = true;
    placeOrderBtn.textContent = "Placing Order...";

    try {
      const createdOrder = await fetchPlaceOrders({
        customerName,
        tableNumber: 1,
        items,
      });

      clearCart();
      customerNameInput.value = "";
      renderCart();
      showToast(`Order #${createdOrder.id} placed successfully!`);
    } catch (error) {
      showToast(error.message || "Failed to place order.");
    } finally {
      renderCart();
    }
  });
}

async function loadOrders() {
  try {
    const orders = await fetchOrders();

    if (!orders || orders.length === 0) {
      ordersList.innerHTML = "";
      ordersEmpty.classList.remove("hidden");
      return;
    }

    ordersEmpty.classList.add("hidden");
    ordersList.innerHTML = orders
      .map((order) => {
        const itemsHtml = (order.itemResInfo || [])
          .map((item) => {
            const lineTotal = (
              Number(item.price_per_unit) * item.quantity
            ).toFixed(2);
            return `
              <div class="receipt-item-row">
                <span>${escapeHTML(item.item_name)} &times; ${item.quantity}</span>
                <span>₹${lineTotal}</span>
              </div>
            `;
          })
          .join("");

        return `
          <div class="order-receipt">
            <div class="receipt-header">
              <div>
                <span class="receipt-id">Order #${order.id}</span>
                <span class="receipt-customer">👤 ${escapeHTML(order.customer_name)} (Table ${order.table_number})</span>
              </div>
              <span class="status-pill status-completed">Placed</span>
            </div>
            <div class="receipt-date">🕒 ${new Date(order.created_at).toLocaleString()}</div>
            <div class="receipt-items">${itemsHtml}</div>
            <div class="receipt-footer">
              <span>Total Paid</span>
              <span class="receipt-total">₹${Number(order.total_amount).toFixed(2)}</span>
            </div>
          </div>
        `;
      })
      .join("");
  } catch (error) {
    showToast(error.message || "Could not load order history.");
  }
}

// ============================================================================
// 9. App Initialization
// ============================================================================

document.addEventListener("DOMContentLoaded", () => {
  setupTabs();
  setupCategoryFilter();
  setupMenuButtons();
  setupCartControls();
  setUpPlaceOrder();
  renderCart();
});
