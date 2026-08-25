declare global {
  interface Window {
    __ENV__?: {
      BASE_URL?: string;
    };
  }
}

// NEXT_PUBLIC_BASE_URL is inlined at build time, so it's frozen once `next build`
// runs. window.__ENV__ is injected per-request by RuntimeEnv, so a single built
// image can be promoted across environments by just changing BASE_URL at runtime.
export function getRuntimeBaseUrl(): string | undefined {
  if (typeof window !== "undefined") {
    return window.__ENV__?.BASE_URL || process.env.NEXT_PUBLIC_BASE_URL;
  }
  return process.env.BASE_URL || process.env.NEXT_PUBLIC_BASE_URL;
}
