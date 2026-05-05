export function calculateScore({ niche, offer, audience, price }) {
  let score = 58;
  const combined = `${niche} ${offer} ${audience}`.toLowerCase();

  if (niche.trim().split(/\s+/).length >= 2) score += 6;
  if (offer.trim().split(/\s+/).length >= 3) score += 8;
  if (audience.trim().split(/\s+/).length >= 3) score += 8;
  if (price && price.trim()) score += 5;

  if (combined.includes('coach') || combined.includes('agency') || combined.includes('saas') || combined.includes('consult')) score += 5;
  if (combined.includes('everyone') || combined.includes('anyone')) score -= 8;
  if (combined.includes('cheap') || combined.includes('best price')) score -= 5;

  return Math.max(35, Math.min(91, score));
}
