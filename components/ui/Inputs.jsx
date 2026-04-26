// ─── Reusable form input components ───────────────────────────

const baseLabel = "block text-xs font-body font-medium text-[#3A3026]/60 uppercase tracking-[0.15em] mb-2";
const baseInput = "w-full px-4 py-3 rounded-xl border border-[#E8D9BB] bg-white text-[#1C160E] font-body text-sm placeholder-[#3A3026]/30 focus:outline-none focus:border-[#8B6914] focus:ring-2 focus:ring-[#8B6914]/15 transition-all duration-200";

export function Input({ label, name, type = "text", value, onChange, placeholder, required, min }) {
  return (
    <div>
      {label && <label htmlFor={name} className={baseLabel}>{label}{required && <span className="text-[#C9A84C] ml-1">*</span>}</label>}
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        min={min}
        className={baseInput}
      />
    </div>
  );
}

export function Select({ label, name, value, onChange, options = [], required }) {
  return (
    <div>
      {label && <label htmlFor={name} className={baseLabel}>{label}{required && <span className="text-[#C9A84C] ml-1">*</span>}</label>}
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className={`${baseInput} cursor-pointer`}
      >
        <option value="">Select an option…</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    </div>
  );
}

export function Textarea({ label, name, value, onChange, placeholder, required, rows = 4 }) {
  return (
    <div>
      {label && <label htmlFor={name} className={baseLabel}>{label}{required && <span className="text-[#C9A84C] ml-1">*</span>}</label>}
      <textarea
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        rows={rows}
        className={`${baseInput} resize-none`}
      />
    </div>
  );
}
