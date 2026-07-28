import type { TimelineStep } from "./timeline";

export interface UrlRecord {
  id: number;
  original_url: string;
  short_code: string;
  created_at: string;
}

export interface ShortenResponse {
  shortUrl: string;
  timeline: TimelineStep[];
}