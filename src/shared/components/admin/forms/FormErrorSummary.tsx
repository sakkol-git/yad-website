/**
 * At the top of a form: what stopped it saving. Field errors link to their fields; a server error is
 * shown in plain words.
 */
export function FormErrorSummary({
  errors,
  formError,
  fieldId,
  labels = {},
}: {
  errors: Record<string, string>;
  formError?: string | null;
  fieldId: (name: string) => string;
  labels?: Record<string, string>;
}) {
  const fields = Object.entries(errors);
  if (!formError && fields.length === 0) return null;
  return (
    <div
      role="alert"
      className="mb-5 rounded-control border border-error/50 bg-error-container/60 px-4 py-3 text-sm text-on-error-container"
    >
      {formError && <p className="font-semibold">{formError}</p>}
      {fields.length > 0 && (
        <>
          <p className="font-semibold">
            {fields.length === 1
              ? "Fix this field to save:"
              : `Fix these ${fields.length} fields to save:`}
          </p>
          <ul className="mt-1 list-disc space-y-0.5 pl-5">
            {fields.map(([name, message]) => (
              <li key={name}>
                <a className="underline underline-offset-2" href={`#${fieldId(name)}`}>
                  {labels[name] ? `${labels[name]}: ${message}` : message}
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
