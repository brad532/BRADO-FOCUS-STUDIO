export type ProviderId = "youtube" | "twitch" | "facebook" | "custom_rtmp" | "instagram" | "tiktok";
export type DestinationInput = { name: string; serverUrl: string; streamKey: string; provider: ProviderId };
export interface DestinationAdapter {
  id: ProviderId;
  validate(input: DestinationInput): Promise<boolean>;
  publish(input: DestinationInput, sourceUrl: string): Promise<{ remoteId?: string }>;
  stop?(remoteId: string): Promise<void>;
}
