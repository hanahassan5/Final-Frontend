// store contact
export const STORE_EMAIL = 'hanahassan5820@gmail.com';

// shared email delivery
export async function sendStoreEmail(fields) {
  try {
    const response = await fetch(`https://formsubmit.co/ajax/${STORE_EMAIL}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(fields)
    });
    const result = await response.json();
    if (response.ok && String(result.success) === 'true') return 'sent';
    return /needs activation|needs to be activated/i.test(result.message) ? 'inactive' : 'error';
  } catch {
    return 'error';
  }
}
