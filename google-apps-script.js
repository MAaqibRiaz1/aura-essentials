/**
 * Google Apps Script — Ambient Store Order Webhook
 * 
 * SETUP INSTRUCTIONS:
 * ─────────────────────────────────────────────────────
 * 1. Open Google Sheets and create a new spreadsheet.
 * 2. Add these column headers in Row 1:
 *    A: Order ID | B: Customer Name | C: Email | D: Address
 *    E: Items | F: Total | G: Timestamp
 * 
 * 3. Go to Extensions → Apps Script
 * 4. Delete any existing code and paste this entire file.
 * 5. Click Deploy → New Deployment
 * 6. Select type: "Web app"
 *    - Execute as: "Me"
 *    - Who has access: "Anyone"
 * 7. Click Deploy and authorize when prompted.
 * 8. Copy the Web App URL and paste it in your .env file as:
 *    VITE_GOOGLE_SHEETS_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_ID/exec
 * ─────────────────────────────────────────────────────
 */

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);

    // Format items as readable string
    var itemsStr = data.items
      .map(function (item) {
        return item.title + ' x' + item.quantity + ' ($' + item.price.toFixed(2) + ')';
      })
      .join(', ');

    // Append row
    sheet.appendRow([
      data.orderId || '',
      data.customerName || '',
      data.email || '',
      data.address || '',
      itemsStr,
      data.total ? '$' + Number(data.total).toFixed(2) : '$0.00',
      data.timestamp || new Date().toISOString(),
    ]);

    return ContentService.createTextOutput(
      JSON.stringify({ status: 'success', orderId: data.orderId })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(
      JSON.stringify({ status: 'error', message: error.toString() })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

// Handle GET requests (for testing the webhook is live)
function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({
      status: 'ok',
      message: 'Ambient Store Order Webhook is active.',
    })
  ).setMimeType(ContentService.MimeType.JSON);
}
