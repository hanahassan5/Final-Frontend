// store contact
export const STORE_EMAIL = 'hanahassan5820@gmail.com';

export const WHATSAPP = 'https://wa.me/201000376157';

// shared email delivery
export async function sendStoreEmail(fields) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 90000);
  try {
    const response = await fetch(`https://formsubmit.co/ajax/${STORE_EMAIL}`, {
      method: 'POST',
      signal: controller.signal,
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(fields)
    });
    const result = await response.json();
    if (response.ok && String(result.success) === 'true') return 'sent';
    return /needs activation|needs to be activated/i.test(result.message) ? 'inactive' : 'error';
  } catch {
    return controller.signal.aborted ? 'timeout' : 'error';
  } finally {
    clearTimeout(timer);
  }
}
