/* Doctor account service — validation and local prototype credentials.
   Kept separate from HTML templates and the main app controller.
   A production server must replace these browser-only account checks. */
(function (global) {
  const normalizeRegistration = value => value.trim().toUpperCase().replace(/^BM\s*&?\s*DC\s*/i, '').replace(/[\s-]/g, '');
  const normalizeContact = value => {
    const text = value.trim().toLowerCase();
    if (text.includes('@')) return text;
    const phone = text.replace(/[\s()-]/g, '');
    return phone.replace(/^\+?880(?=1)/, '0');
  };
  const validContact = value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || /^01[3-9]\d{8}$/.test(value);
  const hex = bytes => Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('');
  // Web Crypto is available on HTTPS and localhost (and supported local files).
  // Store a salted password verifier, never the raw doctor's password.
  async function passwordVerifier(password, salt) {
    const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
    const bytes = Uint8Array.from(salt.match(/../g), s => parseInt(s, 16));
    return hex(new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2', hash:'SHA-256', salt:bytes, iterations:210000}, key, 256)));
  }
  async function createCredential(password) {
    const salt = hex(crypto.getRandomValues(new Uint8Array(16)));
    return {salt, verifier: await passwordVerifier(password, salt)};
  }
  async function matches(account, password) {
    return (await passwordVerifier(password, account.salt)) === account.verifier;
  }
  global.SebaDoctorAuth = {normalizeRegistration, normalizeContact, validContact, createCredential, matches};
})(window);
