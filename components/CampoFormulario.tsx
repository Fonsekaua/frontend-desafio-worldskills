type CampoFormularioProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: "text" | "url" | "number" | "date" | "email" | "tel";
  error?: string;
  placeholder?: string;
  min?: number;
  multiline?: boolean;
  onBlur?: () => void;
  autoComplete?: string;
  options?: { value: string; label: string }[];
};

export default function CampoFormulario({
  id,
  label,
  value,
  onChange,
  type = "text",
  error,
  placeholder,
  min,
  multiline = false,
  onBlur,
  autoComplete,
  options,
}: CampoFormularioProps) {
  const errorId = `${id}-erro`;
  const className = `w-full rounded-lg border bg-white px-3 py-2 text-zinc-900 outline-none transition focus:ring-2 dark:bg-zinc-950 dark:text-zinc-100 ${
    error
      ? "border-red-500 focus:ring-red-200 dark:focus:ring-red-900"
      : "border-zinc-300 focus:border-blue-600 focus:ring-blue-100 dark:border-zinc-700 dark:focus:ring-blue-950"
  }`;

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-200"
      >
        {label}
      </label>
      {options ? (
        <select
          id={id}
          name={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onBlur={onBlur}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={className}
        >
          <option value="">Selecione uma modalidade</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : multiline ? (
        <textarea
          id={id}
          name={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onBlur={onBlur}
          autoComplete={autoComplete}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          rows={3}
          className={className}
        />
      ) : (
        <input
          id={id}
          name={id}
          type={type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onBlur={onBlur}
          autoComplete={autoComplete}
          placeholder={placeholder}
          min={min}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={className}
        />
      )}
      {error && (
        <p id={errorId} role="alert" className="mt-1 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
