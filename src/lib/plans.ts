export const plans = {
  free: { name: "Free", monthlyUsd: 0, maxDestinations: 2, maxQuality: "720p", recordingHours: 0, watermark: true },
  creator: { name: "Creator", monthlyUsd: 12, maxDestinations: 5, maxQuality: "1080p", recordingHours: 20, watermark: false },
  pro: { name: "Pro", monthlyUsd: 29, maxDestinations: 10, maxQuality: "1080p", recordingHours: 100, watermark: false },
  business: { name: "Business", monthlyUsd: 79, maxDestinations: 20, maxQuality: "1080p", recordingHours: 500, watermark: false }
} as const;
// Indicative pricing hypotheses only; validate infrastructure costs, tax and payment fees before launch.
export type PlanId = keyof typeof plans;
