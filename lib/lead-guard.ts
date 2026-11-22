export const MIN_LEAD_FORM_FILL_MS = 1_500;

type LeadGuard = {
  website?: string;
  formStartedAt?: number;
};

// The server accepts omitted guard data so older deployed pages keep working.
// New forms send both fields. A filled honeypot or an implausibly fast form is
// acknowledged without being saved, notified to Telegram, or counted as a lead.
export function isAutomatedLead(
  guard: LeadGuard,
  now = Date.now()
): boolean {
  if (guard.website?.trim()) return true;
  if (guard.formStartedAt === undefined) return false;
  return (
    guard.formStartedAt > now ||
    now - guard.formStartedAt < MIN_LEAD_FORM_FILL_MS
  );
}
