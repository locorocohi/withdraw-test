export function getMessageFromErrorBody(data: unknown): string | null {
  if (data === null || typeof data !== "object") return null;
  const desc = Object.getOwnPropertyDescriptor(data, "message");
  const value = desc?.value;
  return typeof value === "string" ? value : null;
}
