type ErrorSpanProps = {
  error: string;
};
export function ErrorSpan({ error }: ErrorSpanProps) {
  return <span className="text-xs text-(--error-red)">{error}</span>;
}
