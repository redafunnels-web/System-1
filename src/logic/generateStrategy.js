import { calculateScore } from './scoring.js';

function titleCase(text) {
  return String(text || '')
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function inferIssue(form) {
  const offerWords = form.offer.trim().split(/\s+/).length;
  const audienceWords = form.audience.trim().split(/\s+/).length;
  const hasPrice = Boolean(form.price && form.price.trim());

  if (offerWords < 4) {
    return {
      issue: 'Your offer positioning is not specific enough.',
      cause: `For ${form.audience}, the offer “${form.offer}” needs a sharper promise. When the offer feels broad, visitors do not immediately understand why they should take action now.`,
      fix: ['Rewrite the headline around one clear outcome.', 'Explain who the offer is for and what result it creates.', 'Add a stronger reason to act now instead of later.'],
      impact: 'A clearer offer can increase trust, reduce hesitation, and make the next step feel obvious.',
    };
  }

  if (audienceWords < 4) {
    return {
      issue: 'Your audience targeting is too broad.',
      cause: `Your funnel needs to speak directly to one specific buyer group. If the message tries to attract everyone, it becomes weaker for the people most likely to convert.`,
      fix: ['Define one primary buyer segment.', 'Mention their main pain in the hero section.', 'Match the CTA to their level of awareness.'],
      impact: 'Sharper audience targeting improves message relevance and helps attract better-quality leads.',
    };
  }

  if (!hasPrice) {
    return {
      issue: 'Your funnel may be missing value framing.',
      cause: `Without a clear value anchor, visitors may not understand the level of commitment or transformation behind your offer. This can create hesitation before booking or buying.`,
      fix: ['Add proof or a value comparison near the CTA.', 'Clarify what the user gets after taking action.', 'Use benefit-driven bullets instead of generic features.'],
      impact: 'Better value framing can increase confidence and improve conversion from interested visitors.',
    };
  }

  return {
    issue: 'Your funnel needs a stronger conversion path.',
    cause: `Your ${form.niche} funnel has potential, but the user journey needs clearer steps from attention to trust to action. Without this structure, visitors can understand the offer but still delay action.`,
    fix: ['Strengthen the hero CTA.', 'Add a proof section before the final call-to-action.', 'Use a simple lead capture step to follow up with interested visitors.'],
    impact: 'A stronger conversion path can turn more visitors into leads and make follow-up easier.',
  };
}

export function generateStrategy(form) {
  const score = calculateScore(form);
  const primary = inferIssue(form);
  const niche = titleCase(form.niche);
  const offer = titleCase(form.offer);
  const audience = titleCase(form.audience);

  return {
    score,
    contextTitle: `Funnel Strategy for ${niche}`,
    scoreSummary: score >= 78
      ? 'Your funnel foundation is strong, but a few high-impact improvements can make the conversion path sharper.'
      : score >= 60
        ? 'Your funnel has solid potential, but key gaps are reducing conversion and lead quality.'
        : 'Your funnel needs clearer positioning and stronger structure before scaling traffic.',
    topIssue: primary.issue,
    cause: primary.cause,
    fixes: primary.fix,
    impact: primary.impact,
    additional: [
      {
        title: 'Lead Capture Strategy',
        insight: `Create a clear reason for ${audience} to leave their contact information before they are ready to buy.`,
        action: 'Add a focused lead magnet, audit, checklist, or quick analysis that connects directly to your offer.',
      },
      {
        title: 'CTA Optimization',
        insight: `Your CTA should match the buyer intent behind “${offer}” instead of using a generic button.`,
        action: 'Use action wording such as “Get My Plan”, “Book Free Audit”, or “See What To Fix”.',
      },
      {
        title: 'Trust Builder',
        insight: 'Before asking for action, the funnel should reduce risk with proof, process, or a clear explanation of what happens next.',
        action: 'Add one proof element such as a testimonial, before/after example, process breakdown, or case-study snippet.',
      },
    ],
  };
}
