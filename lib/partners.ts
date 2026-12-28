import { randomBytes } from "node:crypto";

export type Partner = { name: string; apiKey: string; customerIds: string[] };

/** Partners by name. */
export const partners = new Map<string, Partner>();

export function newApiKey(): string {
  return `pk_${randomBytes(24).toString("hex")}`;
}

export function partnerByKey(key: string | null): Partner | null {
  if (!key) return null;
  return [...partners.values()].find((p) => p.apiKey === key) ?? null;
}
