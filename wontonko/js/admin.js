// ─── NOTIFICATION ─────────────────────────────────────────────────────────────
function showNotif(message, type = 'success') {
  const notif = document.getElementById('notif');
  notif.textContent = message;
  notif.className = [
    'fixed top-5 right-5 z-50 px-5 py-3 rounded-xl shadow-lg text-sm font-semibold transition-all duration-300',
    type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white',
  ].join(' ');
  notif.classList.remove('hidden', 'opacity-0');
  setTimeout(() => { notif.classList.add('opacity-0'); }, 3000);
  setTimeout(() => { notif.classList.add('hidden'); notif.classList.remove('opacity-0'); }, 3400);
}

// ─── GENERATE ID ──────────────────────────────────────────────────────────────
function generateId() {
  return 'WTK-' + Date.now();
}

// ─── VALIDATE FORM ────────────────────────────────────────────────────────────
function validateForm(data) {
  if (!data.nama.trim())      return 'Nama produk wajib diisi.';
  if (!data.harga || isNaN(data.harga) || Number(data.harga) <= 0)
                              return 'Harga harus berupa angka positif.';
  if (!data.kategori)         return 'Pilih kategori produk.';
  if (!data.deskripsi.trim()) return 'Deskripsi wajib diisi.';
  return null;
}

// ─── RESET FORM ───────────────────────────────────────────────────────────────
function resetForm() {
  document.getElementById('product-form').reset();
  document.getElementById('foto-preview').classList.add('hidden');
}

// ─── FOTO PREVIEW ─────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const fotoInput   = document.getElementById('foto');
  const fotoPreview = document.getElementById('foto-preview');

  fotoInput?.addEventListener('input', () => {
    const url = fotoInput.value.trim();
    if (url) {
      fotoPreview.src = url;
      fotoPreview.classList.remove('hidden');
      fotoPreview.onerror = () => fotoPreview.classList.add('hidden');
    } else {
      fotoPreview.classList.add('hidden');
    }
  });

  // ─── FORM SUBMIT ────────────────────────────────────────────────────────────
  const form       = document.getElementById('product-form');
  const submitBtn  = document.getElementById('submit-btn');
  const btnText    = document.getElementById('btn-text');
  const btnSpinner = document.getElementById('btn-spinner');

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();

    const data = {
      id:        generateId(),
      nama:      document.getElementById('nama').value,
      harga:     Number(document.getElementById('harga').value),
      kategori:  document.getElementById('kategori').value,
      deskripsi: document.getElementById('deskripsi').value,
      foto:      document.getElementById('foto').value.trim(),
    };

    // Validate
    const error = validateForm(data);
    if (error) { showNotif(error, 'error'); return; }

    // Loading state
    submitBtn.disabled = true;
    btnText.textContent = 'Menyimpan...';
    btnSpinner.classList.remove('hidden');

    try {
      await postProduct(data);
      showNotif('Produk berhasil ditambahkan!', 'success');
      resetForm();
    } catch (err) {
      console.error(err);
      showNotif('Gagal menyimpan produk. Cek koneksi atau URL API.', 'error');
    } finally {
      submitBtn.disabled = false;
      btnText.textContent = 'Simpan Produk';
      btnSpinner.classList.add('hidden');
    }
  });
});
