export function toUserMessage(error: unknown): string {
  if (!error || typeof error !== 'object') {
    return 'Something went wrong talking to the Spring Boot API';
  }
  const maybe = error as { error?: { message?: string }; message?: string; status?: number };
  return maybe.error?.message || maybe.message || `Request failed (${maybe.status ?? 'unknown'})`;
}
