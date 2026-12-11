/**
 * Zero-key BeatAPI cost estimator for Grok Imagine 3 (live baseline: grok-imagine-video-1.5).
 */
export const PRICING = [
  {
    "tier": "480p (grok-imagine-video-1.5)",
    "rate": 0.025,
    "note": "$0.20 per 8s clip (69% off fal $0.64)"
  },
  {
    "tier": "720p (grok-imagine-video-1.5)",
    "rate": 0.05,
    "note": "$0.40 per 8s clip (64% off fal $1.12)"
  },
  {
    "tier": "1080p (grok-imagine-video-1.5)",
    "rate": 0.09,
    "note": "$0.72 per 8s clip (64% off fal $2.00; max 1 image)"
  }
];

export function estimateCost(tierIndex = 0, units = 8) {
  const row = PRICING[tierIndex] ?? PRICING[0];
  return {
    tier: row.tier,
    unit: "second",
    units,
    rateUsd: row.rate,
    totalUsd: Number((row.rate * units).toFixed(4)),
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const units = Number(process.argv[2] || 8);
  console.table(PRICING.map((_, i) => estimateCost(i, units)));
}
