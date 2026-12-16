import type { DestinationAdapter, DestinationInput } from "./types";
/** Generic RTMP(S) adapter contract. Actual publishing runs in a persistent media worker. */
export const customRtmpAdapter: DestinationAdapter = {
 id: "custom_rtmp",
 async validate(input: DestinationInput) {
  try { const url = new URL(input.serverUrl); return ["rtmps:","rtmp:"].includes(url.protocol) && Boolean(input.streamKey); }
  catch { return false; }
 },
 async publish() { throw new Error("Media relay worker is not configured."); }
};
