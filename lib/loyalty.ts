/** Loyalty points by customer id. */
export const loyaltyPoints = new Map<string, number>();

export function award(customerId: string, points: number): number {
  const total = (loyaltyPoints.get(customerId) ?? 0) + points;
  loyaltyPoints.set(customerId, total);
  return total;
}
