export function createValidationMessage(messages: Record<string, string>) {
  return (errorType: string) => messages[errorType] || 'Invalid input';
}
