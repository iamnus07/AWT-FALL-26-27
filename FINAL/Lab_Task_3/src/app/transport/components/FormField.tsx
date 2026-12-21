type FormFieldProps = {
  id: string;
  label: string;
  type: string;
  value: string;
  placeholder?: string;
  error?: string;
  touched?: boolean;
  min?: number;
  max?: number;
  step?: number;
  onChange: (value: string) => void;
  onBlur: () => void;
};

export default function FormField({
  id,
  label,
  type,
  value,
  placeholder,
  error,
  touched,
  min,
  max,
  step,
  onChange,
  onBlur,
}: FormFieldProps) {
  const showError = Boolean(touched && error);
  const isValid = Boolean(touched && !error);

  let borderClass = "border-gray-300 focus:border-blue-500";
  if (showError) {
    borderClass = "border-red-500 focus:border-red-500";
  } else if (isValid) {
    borderClass = "border-green-500 focus:border-green-500";
  }

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1 block text-sm font-medium text-gray-700"
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        placeholder={placeholder}
        min={min}
        max={max}
        step={step}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        className={
          "w-full rounded-lg border bg-white px-3 py-2 text-sm text-gray-900 outline-none " +
          borderClass
        }
      />
      {showError && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}
