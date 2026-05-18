// ============================================================
//  🎀 Sanrio Plushie Vending Machine — game.js
// ============================================================

// --- Inventory ---
const ITEMS = [
  { id: 1,  name: "Hello Kitty",       emoji: "🎀", price: 2, stock: 3 },
  { id: 2,  name: "Kuromi",            emoji: "🖤", price: 2, stock: 3 },
  { id: 3,  name: "My Melody",         emoji: "🎵", price: 2, stock: 2 },
  { id: 4,  name: "Cinnamoroll",       emoji: "☁️", price: 3, stock: 2 },
  { id: 5,  name: "Pompompurin",       emoji: "🍮", price: 2, stock: 2 },
  { id: 6,  name: "Keroppi",           emoji: "🐸", price: 1, stock: 3 },
  { id: 7,  name: "Badtz-Maru",        emoji: "🐧", price: 2, stock: 2 },
  { id: 8,  name: "Tuxedosam",         emoji: "🎩", price: 3, stock: 1 },
  { id: 9,  name: "Little Twin Stars", emoji: "⭐", price: 3, stock: 1 },
];

// --- State ---
let coins = 0;
let inventory = ITEMS.map(item => ({ ...item }));   // mutable copy

// --- DOM refs ---
const coinCountEl  = document.getElementById('coin-count');
const messageEl    = document.getElementById('message-box');
const trayEl       = document.getElementById('tray-contents');
const gridEl       = document.getElementById('items-grid');

// --- Boot ---
renderGrid();

// ============================================================
//  COIN FUNCTIONS
// ============================================================

function insertCoin() {
  coins++;
  updateCoinDisplay();
  setMessage(`💰 ${coins} coin${coins !== 1 ? 's' : ''} inserted. Pick a plushie!`);
}

function refundCoins() {
  if (coins === 0) {
    setMessage("😅 No coins to refund!");
    return;
  }
  setMessage(`💸 ${coins} coin${coins !== 1 ? 's' : ''} refunded!`);
  coins = 0;
  updateCoinDisplay();
}

function updateCoinDisplay() {
  coinCountEl.textContent = coins;
}

// ============================================================
//  GRID RENDERING
// ============================================================

function renderGrid() {
  gridEl.innerHTML = '';
  inventory.forEach(item => {
    const soldOut = item.stock === 0;

    const card = document.createElement('div');
    card.classList.add('item-card');
    card.id = `item-${item.id}`;
    if (soldOut) card.classList.add('sold-out');

    card.innerHTML = `
      ${soldOut ? '<span class="sold-out-badge">Sold Out</span>' : ''}
      <span class="item-emoji">${item.emoji}</span>
      <span class="item-name">${item.name}</span>
      <span class="item-price">🪙 ${item.price}</span>
      <span class="item-stock">Stock: ${item.stock}</span>
    `;

    if (!soldOut) {
      card.addEventListener('click', () => attemptPurchase(item.id));
    }

    gridEl.appendChild(card);
  });
}

// ============================================================
//  PURCHASE LOGIC
// ============================================================

function attemptPurchase(itemId) {
  const item = inventory.find(i => i.id === itemId);
  if (!item || item.stock === 0) return;

  if (coins < item.price) {
    setMessage(`🚫 Need ${item.price} coins for ${item.name}! You have ${coins}.`);
    shakeCard(itemId);
    return;
  }

  // Deduct & update
  coins -= item.price;
  item.stock--;
  updateCoinDisplay();

  // Animate the card
  purchaseFlash(itemId);

  // Dispense
  dispenseItem(item);

  // Update message
  const changeMsg = coins > 0 ? ` (${coins} coin${coins !== 1 ? 's' : ''} remaining)` : '';
  setMessage(`🎉 You got ${item.name}!${changeMsg}`);

  // Re-render grid to update stock / sold-out
  renderGrid();

  // Check if everything is sold out
  checkAllSoldOut();
}

// ============================================================
//  TRAY — drop the item in
// ============================================================

function dispenseItem(item) {
  const div = document.createElement('div');
  div.classList.add('dispensed-item');
  div.innerHTML = `
    <span class="d-emoji">${item.emoji}</span>
    <span class="d-name">${item.name}</span>
  `;
  trayEl.appendChild(div);
}

// ============================================================
//  ANIMATIONS
// ============================================================

function purchaseFlash(itemId) {
  const card = document.getElementById(`item-${itemId}`);
  if (!card) return;
  card.classList.add('purchasing');
  card.addEventListener('animationend', () => card.classList.remove('purchasing'), { once: true });
}

function shakeCard(itemId) {
  const card = document.getElementById(`item-${itemId}`);
  if (!card) return;
  card.style.outline = '3px solid #ff4466';
  setTimeout(() => card.style.outline = '', 600);
}

// ============================================================
//  MISC
// ============================================================

function setMessage(text) {
  messageEl.textContent = text;
}

function checkAllSoldOut() {
  const anyLeft = inventory.some(i => i.stock > 0);
  if (!anyLeft) {
    setMessage("😢 All sold out! Thanks for shopping! Refresh to restock 🎀");
  }
}