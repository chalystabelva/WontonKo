const CATEGORY_STYLE = {
  dimsum:  { label: '🥟 Dimsum',   cls: 'bg-yellow-400/20 text-yellow-300' },
  wonton:  { label: '🍜 Wonton',   cls: 'bg-orange-400/20 text-orange-300' },
  pangsit: { label: '🥠 Dumplings', cls: 'bg-amber-400/20  text-amber-300'  },
};

function formatPrice(price) {
  return 'Rp ' + Number(price).toLocaleString('id-ID');
}

function buildWAUrl(name, price) {
  const msg = `Hi Wontonko, I'd like to order *${name}* (${formatPrice(price)}). Please let me know the details!`;
  return `https://wa.me/6285737284443?text=${encodeURIComponent(msg)}`;
}

// ─── CARD (dark theme, square image) ─────────────────────────────────────────
function renderCard(p) {
  const cat   = CATEGORY_STYLE[p.kategori?.toLowerCase()] || CATEGORY_STYLE.dimsum;
  const waUrl = buildWAUrl(p.nama, p.harga);
  const img   = p.foto || 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&q=80';

  return `
    <div class="bg-gray-800 border border-gray-700 rounded-2xl overflow-hidden flex flex-col hover:border-[#FACC15] hover:-translate-y-1 transition-all duration-300 group shadow-lg">
      <!-- Square image -->
      <div class="relative w-full aspect-square overflow-hidden bg-gray-700">
        <img
          src="${img}"
          alt="${p.nama}"
          class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
          onerror="this.src='https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&q=80'"
        />
        <span class="absolute top-3 left-3 text-xs font-bold px-2.5 py-1 rounded-full ${cat.cls}">
          ${cat.label}
        </span>
      </div>
      <!-- Content -->
      <div class="p-5 flex flex-col flex-1">
        <h3 class="font-extrabold text-white text-base mb-1">${p.nama}</h3>
        <p class="text-gray-400 text-xs font-light leading-relaxed flex-1 mb-4 line-clamp-2">${p.deskripsi || ''}</p>
        <!-- Dotted price line like a menu -->
        <div class="flex items-center gap-1 mb-4">
          <span class="text-gray-500 text-xs font-light">${p.nama}</span>
          <span class="flex-1 border-b border-dotted border-gray-600 mx-2"></span>
          <span class="text-[#FACC15] font-extrabold text-base">${formatPrice(p.harga)}</span>
        </div>
        <a href="${waUrl}" target="_blank"
           class="w-full flex items-center justify-center gap-2 bg-[#FACC15] hover:bg-yellow-400 text-gray-900 text-xs font-extrabold py-2.5 rounded-full transition uppercase tracking-wide">
          <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          Order Now
        </a>
      </div>
    </div>`;
}

// ─── SKELETONS ────────────────────────────────────────────────────────────────
function renderSkeletons(count = 6) {
  return Array.from({ length: count }).map(() => `
    <div class="bg-gray-800 border border-gray-700 rounded-2xl overflow-hidden animate-pulse">
      <div class="w-full aspect-square bg-gray-700"></div>
      <div class="p-5 space-y-3">
        <div class="h-4 bg-gray-700 rounded-full w-3/4"></div>
        <div class="h-3 bg-gray-700 rounded-full w-full"></div>
        <div class="h-3 bg-gray-700 rounded-full w-2/3"></div>
        <div class="h-9 bg-gray-700 rounded-full w-full mt-4"></div>
      </div>
    </div>`).join('');
}

// ─── FILTER ───────────────────────────────────────────────────────────────────
let allProducts  = [];
let activeFilter = 'all';

function applyFilter(filter) {
  activeFilter = filter;

  document.querySelectorAll('[data-filter]').forEach(btn => {
    const on = btn.dataset.filter === filter;
    btn.classList.toggle('bg-[#FACC15]',    on);
    btn.classList.toggle('text-gray-900',   on);
    btn.classList.toggle('border-[#FACC15]', on);
    btn.classList.toggle('text-gray-400',   !on);
    btn.classList.toggle('bg-transparent',  !on);
    btn.classList.toggle('border-gray-600', !on);
  });

  const filtered = filter === 'all'
    ? allProducts
    : allProducts.filter(p => p.kategori?.toLowerCase() === filter);

  const grid = document.getElementById('product-grid');
  grid.innerHTML = filtered.length
    ? filtered.map(renderCard).join('')
    : '<p class="col-span-full text-center text-gray-500 py-16 font-light">No products found.</p>';
}

// ─── LOAD ─────────────────────────────────────────────────────────────────────
async function loadProducts() {
  document.getElementById('product-grid').innerHTML = renderSkeletons();
  try {
    allProducts = await getProducts();
  } catch {
    allProducts = DEMO_PRODUCTS;
  }
  applyFilter(activeFilter);
}

// ─── DEMO DATA ────────────────────────────────────────────────────────────────
const DEMO_PRODUCTS = [
  { id:'1', nama:'Chicken Dimsum',   harga:15000, kategori:'dimsum',  deskripsi:'Fresh homemade chicken dimsum, soft and savory.',         foto:'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&q=80' },
  { id:'2', nama:'Shrimp Dimsum',    harga:18000, kategori:'dimsum',  deskripsi:'Fresh shrimp dimsum with a thin, chewy wrapper.',          foto:'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=400&q=80' },
  { id:'3', nama:'Fried Wonton',     harga:12000, kategori:'wonton',  deskripsi:'Crispy fried wonton filled with minced chicken.',          foto:'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=400&q=80' },
  { id:'4', nama:'Wonton Soup',      harga:14000, kategori:'wonton',  deskripsi:'Warm wonton soup in a special chicken broth.',             foto:'https://images.unsplash.com/photo-1547592180-85f173990554?w=400&q=80' },
  { id:'5', nama:'Fried Dumplings',  harga:12000, kategori:'pangsit', deskripsi:'Crispy fried dumplings filled with minced chicken.',       foto:'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=400&q=80' },
  { id:'6', nama:'Dumpling Soup',    harga:14000, kategori:'pangsit', deskripsi:'Warm dumpling soup in a rich special chicken broth.',      foto:'https://images.unsplash.com/photo-1547592180-85f173990554?w=400&q=80' },
];

document.addEventListener('DOMContentLoaded', loadProducts);
