const repeatedPattern = /^(.)\1{2,}$/i;
const hasLetter = /[a-zA-Z]/;
const hasVowel = /[aeiouAEIOU]/;

function isMeaningless(value) {
  const trimmed = value.trim();
  if (!trimmed) return true;
  if (repeatedPattern.test(trimmed.replace(/\s+/g, ''))) return true;
  if (!hasLetter.test(trimmed)) return true;
  if (trimmed.length >= 4 && !hasVowel.test(trimmed)) return true;
  return false;
}

export function validateField(name, value) {
  const trimmed = String(value || '').trim();

  if (name === 'price') {
    if (trimmed === '') return { valid: true, error: null };
    const validPricePattern = /^(\$|€|£)?\s?\d+(\.\d{1,2})?(\s?\/\s?(month|mo|year|yr|week|wk))?$/i;
    if (!validPricePattern.test(trimmed)) {
      return { valid: false, error: 'Enter a valid price like $500, 500, or 500/month.' };
    }
    const numeric = parseFloat(trimmed.replace(/[^0-9.]/g, ''));
    if (Number.isNaN(numeric) || numeric < 0) return { valid: false, error: 'Enter a valid price or leave it empty.' };
    return { valid: true, error: null };
  }

  const labels = {
    niche: 'business niche',
    offer: 'offer',
    audience: 'target audience',
  };

  if (trimmed.length < 3) return { valid: false, error: `Please enter a real ${labels[name] || 'value'}.` };
  if (isMeaningless(trimmed)) return { valid: false, error: `Please enter a clear ${labels[name] || 'value'}, not random text.` };
  return { valid: true, error: null };
}

export function validateForm(form) {
  const fields = ['niche', 'offer', 'audience', 'price'];
  const errors = {};
  let valid = true;

  fields.forEach((field) => {
    const result = validateField(field, form[field]);
    if (!result.valid) {
      errors[field] = result.error;
      valid = false;
    }
  });

  return { valid, errors };
}

export function validateEmail(email) {
  const value = String(email || '').trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailPattern.test(value)) return { valid: false, error: 'Please enter a valid email address.' };
  return { valid: true, error: null };
}
