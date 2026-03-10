export function formatWithdrawalDate(isoString: string): string {
  return new Date(isoString).toLocaleString();
}
