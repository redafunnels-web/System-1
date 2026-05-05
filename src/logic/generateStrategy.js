import { calculateScore } from './scoring.js';

function titleCase(text) {
  return String(text || '')
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function inferIssue(form) {
  const niche = titleCase(form.niche);
  const offer = titleCase(form.offer);
  const audience = titleCase(form.audience);
  const offerWords = form.offer.trim().split(/\s+/).length;
  const audienceWords = form.audience.trim().split(/\s+/).length;
  const hasPrice = Boolean(form.price && form.price.trim());

  if (offerWords < 4) {
    return {
      issue: pick([
        `Your offer positioning for "${offer}" is not specific enough.`,
        `"${offer}" needs a sharper, more specific promise to convert.`,
        `The offer "${offer}" is too vague to drive action for ${audience}.`,
      ]),
      cause: pick([
        `For ${audience}, the offer "${offer}" needs a sharper promise. When the offer feels broad, visitors don't immediately understand why they should take action now.`,
        `Looking at your ${niche} funnel, "${offer}" doesn't give ${audience} a clear reason to commit. A broad offer creates hesitation because the outcome feels uncertain.`,
        `Your ${niche} audience sees "${offer}" and wonders "Is this really for me?" Without specificity, the offer blends in with everything else ${audience} has already seen.`,
      ]),
      fix: [
        pick(['Rewrite the headline around one clear outcome.', 'Sharpen your headline to promise one specific result.', 'Lead with a single, measurable outcome in your headline.']),
        pick(['Explain who the offer is for and what result it creates.', 'Spell out exactly who this is for and what changes after they buy.', 'Make it clear who qualifies and what transformation they get.']),
        pick(['Add a stronger reason to act now instead of later.', 'Give visitors a reason to take action today, not tomorrow.', 'Create urgency with a deadline, limited spots, or an immediate benefit.']),
      ],
      impact: pick([
        `A clearer offer can increase trust with ${audience}, reduce hesitation, and make the next step feel obvious.`,
        `For your ${niche} business, a sharper offer typically lifts conversion because ${audience} understands the value faster.`,
        `When ${audience} sees exactly what they get, hesitation drops and conversion improves — especially in the ${niche} space.`,
      ]),
    };
  }

  if (audienceWords < 4) {
    return {
      issue: pick([
        `Your audience targeting for "${audience}" is too broad.`,
        `"${audience}" is too general — your funnel needs a sharper target.`,
        `The audience "${audience}" needs to be narrowed for better conversion.`,
      ]),
      cause: pick([
        `Your ${niche} funnel needs to speak directly to one specific buyer group. If the message tries to attract everyone, it becomes weaker for the people most likely to convert.`,
        `When you target "${audience}" broadly, your ${niche} offer "${offer}" loses impact. The message that speaks to everyone truly speaks to no one.`,
        `"${audience}" covers too many segments. Your ${niche} funnel would convert better by focusing on the subset most ready to buy "${offer}".`,
      ]),
      fix: [
        pick(['Define one primary buyer segment.', 'Narrow down to your single most profitable buyer type.', 'Pick the one segment most likely to buy and write only for them.']),
        pick(['Mention their main pain in the hero section.', 'Lead with the specific frustration your best buyer feels.', 'Open with the problem your target customer is already searching for.']),
        pick(['Match the CTA to their level of awareness.', 'Align your call-to-action with how much they already know about "${offer}".', 'Adjust your ask based on where ${audience} is in their buying journey.']),
      ],
      impact: pick([
        `Sharper audience targeting improves message relevance and helps attract better-quality leads for "${offer}".`,
        `In ${niche}, narrowing your focus to the right segment of "${audience}" typically improves both conversion rate and lead quality.`,
        `When "${audience}" feels like you're talking directly to them, engagement and conversion both improve for your ${niche} funnel.`,
      ]),
    };
  }

  if (!hasPrice) {
    return {
      issue: pick([
        `Your ${niche} funnel may be missing value framing.`,
        `"${offer}" needs stronger value anchoring to convert ${audience}.`,
        `Without clear value framing, ${audience} may hesitate on "${offer}".`,
      ]),
      cause: pick([
        `Without a clear value anchor, ${audience} may not understand the level of commitment or transformation behind "${offer}". This creates hesitation before booking or buying.`,
        `For your ${niche} funnel, the absence of pricing or value context means ${audience} has nothing to weigh "${offer}" against. Uncertainty kills conversion.`,
        `When ${audience} can't gauge the value of "${offer}", they default to waiting. Your ${niche} funnel needs a reference point to make the decision feel safe.`,
      ]),
      fix: [
        pick(['Add proof or a value comparison near the CTA.', 'Show what "${offer}" is worth by comparing it to a known alternative.', 'Place a value anchor or comparison right before your call-to-action.']),
        pick(['Clarify what the user gets after taking action.', 'Make the post-action outcome crystal clear for ${audience}.', 'Spell out exactly what happens after someone says yes to "${offer}".']),
        pick(['Use benefit-driven bullets instead of generic features.', 'Replace feature lists with outcome-driven bullet points.', 'Frame every detail of "${offer}" as a result ${audience} gets, not a feature you offer.']),
      ],
      impact: pick([
        `Better value framing can increase confidence for ${audience} and improve conversion from interested visitors in your ${niche} funnel.`,
        `When ${audience} sees the value of "${offer}" clearly, they move from interested to committed — especially important in ${niche}.`,
        `Value anchoring gives ${audience} permission to buy. In ${niche}, this single change often lifts conversion more than any design tweak.`,
      ]),
    };
  }

  return {
    issue: pick([
      `Your ${niche} funnel needs a stronger conversion path.`,
      `"${offer}" has potential, but the path from interest to action is too weak for ${audience}.`,
      `The conversion flow for your ${niche} funnel is losing ${audience} before they commit to "${offer}".`,
    ]),
    cause: pick([
      `Your ${niche} funnel has potential, but the user journey needs clearer steps from attention to trust to action. Without this structure, ${audience} can understand "${offer}" but still delay action.`,
      `For ${audience}, the journey from discovering "${offer}" to actually committing has too many gaps. Your ${niche} funnel needs to bridge attention, trust, and action more smoothly.`,
      `The structure of your ${niche} funnel lets ${audience} understand "${offer}" but doesn't push them past hesitation. The conversion path needs tightening.`,
    ]),
    fix: [
      pick(['Strengthen the hero CTA.', 'Make the first call-to-action impossible to miss.', 'Lead with a bold, specific CTA above the fold.']),
      pick(['Add a proof section before the final call-to-action.', 'Place social proof or results right before you ask for the sale.', 'Insert a trust-building section between the pitch and the CTA.']),
      pick(['Use a simple lead capture step to follow up with interested visitors.', 'Add a low-commitment step so ${audience} can raise their hand before buying.', 'Capture interested ${audience} with a micro-commitment before the main offer.']),
    ],
    impact: pick([
      `A stronger conversion path can turn more ${audience} visitors into leads and make follow-up easier for your ${niche} business.`,
      `Tightening the path from attention to action means ${audience} stops leaking out of your ${niche} funnel before committing to "${offer}".`,
      `For your ${niche} funnel, a clearer conversion path means ${audience} reaches "${offer}" with enough trust to say yes.`,
    ]),
  };
}

export function generateStrategy(form) {
  const score = calculateScore(form);
  const primary = inferIssue(form);
  const niche = titleCase(form.niche);
  const offer = titleCase(form.offer);
  const audience = titleCase(form.audience);

  const confidenceLevel = score >= 70 ? 'High' : score >= 55 ? 'Medium-High' : 'Medium';

  const scoreSummaries = {
    high: [
      `For your ${niche} business, the foundation is strong — but a few high-impact improvements can make the conversion path significantly sharper for ${audience}.`,
      `Your ${niche} funnel is in good shape. A couple of targeted fixes could unlock noticeably better conversion with ${audience}.`,
      `The core of your ${niche} funnel works. The remaining gaps are specific and fixable — and fixing them will compound results for ${audience}.`,
    ],
    mid: [
      `Your ${niche} funnel has solid potential, but key gaps are reducing conversion and lead quality for ${audience}.`,
      `For ${audience}, your ${niche} funnel is leaving conversions on the table. The issues are clear and addressable.`,
      `Your ${niche} business has a workable funnel, but ${audience} is dropping off at identifiable points that can be fixed.`,
    ],
    low: [
      `Your ${niche} funnel needs clearer positioning and stronger structure before scaling traffic to ${audience}.`,
      `For ${audience}, the current ${niche} funnel structure won't convert well at scale. Positioning and flow need work first.`,
      `Before driving more ${audience} to your ${niche} funnel, the core structure needs to be tightened to avoid wasting traffic.`,
    ],
  };

  const scoreSummary = score >= 78
    ? pick(scoreSummaries.high)
    : score >= 60
      ? pick(scoreSummaries.mid)
      : pick(scoreSummaries.low);

  return {
    score,
    confidenceLevel,
    contextTitle: `Funnel Strategy for ${niche}`,
    scoreSummary,
    topIssue: primary.issue,
    cause: primary.cause,
    fixes: primary.fix,
    impact: primary.impact,
    additional: [
      {
        title: 'Lead Capture Strategy',
        insight: pick([
          `Create a clear reason for ${audience} to share their contact info before they're ready to buy "${offer}".`,
          `For your ${niche} funnel, ${audience} needs a low-risk way to express interest in "${offer}" before committing.`,
          `${audience} often needs a bridge step — give them a reason to raise their hand about "${offer}" before the sale.`,
        ]),
        action: pick([
          'Add a focused lead magnet, audit, checklist, or quick analysis that connects directly to your offer.',
          'Offer a free assessment or mini-report that naturally leads to your paid offer.',
          'Create a quick-win resource that ${audience} can access in exchange for their email, then nurture toward the sale.',
        ]),
      },
      {
        title: 'CTA Optimization',
        insight: pick([
          `Your CTA should match the buyer intent behind "${offer}" instead of using a generic button for ${audience}.`,
          `For ${audience}, the CTA for "${offer}" needs to feel like the obvious next step, not a generic ask.`,
          `The call-to-action for "${offer}" should speak directly to what ${audience} wants right now.`,
        ]),
        action: pick([
          'Use action wording such as "Get My Plan", "Book Free Audit", or "See What To Fix".',
          'Replace generic buttons with outcome-specific language that matches what happens after they click.',
          'Test CTA copy that describes the result — e.g. "Get My Custom Strategy" instead of "Submit".',
        ]),
      },
      {
        title: 'Trust Builder',
        insight: pick([
          `Before asking ${audience} to commit to "${offer}", the funnel should reduce risk with proof, process, or a clear explanation of what happens next.`,
          `In ${niche}, ${audience} needs reassurance before buying "${offer}". Without proof, the decision feels risky.`,
          `Your ${niche} funnel asks ${audience} to trust "${offer}" without enough evidence. A single proof element can change that.`,
        ]),
        action: pick([
          'Add one proof element such as a testimonial, before/after example, process breakdown, or case-study snippet.',
          'Insert a results story or client outcome right before the CTA to reduce hesitation.',
          'Show a process breakdown or mini case study so ${audience} sees how "${offer}" actually works.',
        ]),
      },
    ],
  };
}
