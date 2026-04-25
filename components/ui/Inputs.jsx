/**
 * Input — styled text/date/email input
 */
export function Input({ label, name, type = "text", value, onChange, placeholder, required = false, min }) {
  return (
    <div>
      {label && (
        <label className="block text-[#3A3026]/60 text-xs uppercase tracking-widest font-body mb-2">
          {label}{required && " *"}
        </label>
      )}
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        min={min}
        className="w-full px-4 py-3 rounded-xl border border-[#E8D9BB] bg-white text-[#1C160E] font-body text-sm placeholder:text-[#3A3026]/30 focus:outline-none focus:border-[#8B6914] focus:ring-2 focus:ring-[#8B6914]/10 transition-all"
      />
    </div>
  );
}

/**
 * Select — styled dropdown
 */
export function Select({ label, name, value, onChange, options, required = false }) {
  return (
    <div>
      {label && (
        <label className="block text-[#3A3026]/60 text-xs uppercase tracking-widest font-body mb-2">
          {label}{required && " *"}
        </label>
      )}
      <select
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full px-4 py-3 rounded-xl border border-[#E8D9BB] bg-white text-[#1C160E] font-body text-sm focus:outline-none focus:border-[#8B6914] focus:ring-2 focus:ring-[#8B6914]/10 transition-all"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

/**
 * Textarea — styled multiline input
 */
export function Textarea({ label, name, value, onChange, placeholder, required = false, rows = 4 }) {
  return (
    <div>
      {label && (
        <label className="block text-[#3A3026]/60 text-xs uppercase tracking-widest font-body mb-2">
          {label}{required && " *"}
        </label>
      )}
      <textarea
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        rows={rows}
        className="w-full px-4 py-3 rounded-xl border border-[#E8D9BB] bg-white text-[#1C160E] font-body text-sm placeholder:text-[#3A3026]/30 focus:outline-none focus:border-[#8B6914] focus:ring-2 focus:ring-[#8B6914]/10 transition-all resize-none"
      />
    </div>
  );
}
