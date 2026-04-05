// ═══════════════════════════════════════════════════════════════════════════
//  Wontonko – Google Apps Script Backend
//  Deploy as: Web App → Execute as: Me → Who has access: Anyone
// ═══════════════════════════════════════════════════════════════════════════

// ── CONFIG ──────────────────────────────────────────────────────────────────
const SHEET_NAME = 'Produk'; // Name of the sheet tab

// ── CORS HEADERS ────────────────────────────────────────────────────────────
function corsHeaders() {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST',
    'Access-Control-Allow-Headers': 'Content-Type',
  };
}

function jsonResponse(data, statusCode) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

// ── doGet: Return all products as JSON ──────────────────────────────────────
function doGet(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
    const rows  = sheet.getDataRange().getValues();

    // Row 0 = headers: id | nama | harga | kategori | deskripsi | foto
    const headers = rows[0].map(h => h.toString().toLowerCase().trim());
    const products = rows.slice(1)
      .filter(row => row[0] !== '') // skip empty rows
      .map(row => {
        const obj = {};
        headers.forEach((key, i) => { obj[key] = row[i]; });
        return obj;
      });

    return jsonResponse(products);
  } catch (err) {
    return jsonResponse({ error: err.message });
  }
}

// ── doPost: Append a new product row ────────────────────────────────────────
function doPost(e) {
  try {
    const body    = JSON.parse(e.postData.contents);
    const sheet   = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);

    // Ensure header row exists
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['id', 'nama', 'harga', 'kategori', 'deskripsi', 'foto']);
    }

    sheet.appendRow([
      body.id        || '',
      body.nama      || '',
      body.harga     || 0,
      body.kategori  || '',
      body.deskripsi || '',
      body.foto      || '',
    ]);

    return jsonResponse({ success: true, message: 'Produk berhasil ditambahkan.' });
  } catch (err) {
    return jsonResponse({ success: false, error: err.message });
  }
}
