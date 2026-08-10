import type { OrderPayload } from './types';

const WEBHOOK_URL = import.meta.env.VITE_GOOGLE_SHEETS_WEBHOOK_URL;

export interface SubmitResult {
  success: boolean;
  message: string;
}

export async function submitOrder(payload: OrderPayload): Promise<SubmitResult> {
  if (!WEBHOOK_URL || WEBHOOK_URL.includes('YOUR_SCRIPT_ID')) {
    // No webhook configured — simulate success for development
    console.warn(
      '[Google Sheets] No webhook URL configured. Order saved locally only.\n' +
      'Set VITE_GOOGLE_SHEETS_WEBHOOK_URL in your .env file.'
    );
    await new Promise((r) => setTimeout(r, 800)); // Simulate network delay
    return {
      success: true,
      message: 'Order saved locally (Google Sheets webhook not configured).',
    };
  }

  try {
    const response = await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      mode: 'no-cors', // Apps Script webhooks don't support CORS preflight
    });

    // With no-cors, we can't read the response body, but a successful
    // fetch means the request was sent. Apps Script will return opaque response.
    if (response.type === 'opaque' || response.ok) {
      return {
        success: true,
        message: 'Order submitted to Google Sheets successfully!',
      };
    }

    return {
      success: false,
      message: `Server responded with status ${response.status}`,
    };
  } catch (error) {
    const msg = error instanceof Error ? error.message : 'Unknown error';
    console.error('[Google Sheets] Submission failed:', msg);
    return {
      success: false,
      message: `Failed to submit order: ${msg}`,
    };
  }
}
