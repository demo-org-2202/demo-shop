/** Reset token -> customer id. */
export const resetTokens = new Map<string, string>();

/** Customer id -> password. A real shop would store a hash in the database. */
export const passwords = new Map<string, string>();

export function newResetToken(): string {
  return Math.random().toString(36).slice(2, 10);
}
