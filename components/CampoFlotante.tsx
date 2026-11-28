interface Props {
  id: string;
  name: string;
  label: string;
  type?: string;
  value: string | number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  min?: string;
  max?: string;
  step?: string;
  required?: boolean;
}

export default function CampoFlotante({
  id,
  name,
  label,
  type = "text",
  value,
  onChange,
  min,
  max,
  step,
  required,
}: Props) {
  return (
    <div className="relative">
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder=" "
        min={min}
        max={max}
        step={step}
        required={required}
        className="peer w-full rounded-xl border border-line bg-white px-4 pb-2 pt-5 text-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand-light"
      />
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-4 top-3.5 text-sm text-muted transition-all peer-focus:top-1.5 peer-focus:text-[11px] peer-focus:font-medium peer-focus:text-brand peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:font-medium peer-[:not(:placeholder-shown)]:text-brand"
      >
        {label}
      </label>
    </div>
  );
}
