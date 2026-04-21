// Phase 1: Logs notification to console
// Phase 2: Will send WhatsApp message to Giorgi via Meta API

export async function sendNotification(message) {
  console.log(`[NOTIFY → Giorgi]: ${message}`);
  return { sent: true, method: 'console', message };
}
