# Platform integrations

Implement providers independently behind a common adapter interface. YouTube Live, Twitch, Facebook Live and custom RTMP(S) are initial candidates. Instagram and TikTok support must remain gated on current API approval, account eligibility and approved workflows. Never promise universal availability.

Each provider adapter should implement OAuth/connect, token refresh, destination validation, broadcast creation (where APIs support it), publish/stop, health polling and webhook verification. Store encrypted credentials or secret-vault references only. Request minimum scopes and support disconnect/revoke.
