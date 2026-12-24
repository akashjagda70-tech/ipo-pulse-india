import { IpoFeed } from "./types";

const emptyFeed: IpoFeed = {
  updatedAt: new Date().toISOString(),
  source: "No data provider configured",
  ipos: [],
  liveGmpAvailable: false,
};

export async function getIpoFeed(): Promise<IpoFeed> {
  const endpoint = process.env.IPO_DATA_API_URL;
  if (!endpoint) return emptyFeed;

  try {
    const headers: HeadersInit = {};
    if (process.env.IPO_DATA_API_TOKEN) {
      headers.Authorization = `Bearer ${process.env.IPO_DATA_API_TOKEN}`;
    }
    const response = await fetch(endpoint, { headers, next: { revalidate: 300 } });
    if (!response.ok) throw new Error(`Provider returned HTTP ${response.status}`);
    const payload = await response.json();
    if (!payload || !Array.isArray(payload.ipos)) throw new Error("Invalid provider response: expected { ipos: [] }");
    return {
      updatedAt: payload.updatedAt || new Date().toISOString(),
      source: payload.source || "Configured data provider",
      ipos: payload.ipos,
      liveGmpAvailable: payload.ipos.some((ipo: { gmp?: number | null }) => typeof ipo.gmp === "number"),
    };
  } catch (error) {
    console.error("IPO feed error:", error);
    return { ...emptyFeed, source: "Data provider temporarily unavailable" };
  }
}