// ─── CONFIGURATION ────────────────────────────────────────────────────────────
// Paste your Google Apps Script Web App URL here after deploying
const API_URL = 'https://script.google.com/macros/s/AKfycbwTWlTEHYivNy5D7nJxI6HB62J2lUy_uCmX7C8Na0xKzk06o-kuRHkn7yczXOXMQzkc/exec';

// ─── GET: Fetch all products from spreadsheet ─────────────────────────────────
async function getProducts() {
  const res = await fetch(`${API_URL}?action=getProducts`);
  if (!res.ok) throw new Error(`HTTP error: ${res.status}`);
  const data = await res.json();
  return data;
}

// ─── POST: Add a new product to spreadsheet ───────────────────────────────────
async function postProduct(product) {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(product),
  });
  if (!res.ok) throw new Error(`HTTP error: ${res.status}`);
  const data = await res.json();
  return data;
}
