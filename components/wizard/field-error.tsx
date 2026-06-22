export const REQUIRED_MESSAGE = 'This field is required.'

export function FieldError({ message }: { message?: string }) {
  if (!message) return null

  return <p className="mt-2 text-sm font-medium text-rose-600">{message}</p>
}
