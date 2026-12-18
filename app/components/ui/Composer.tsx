"use client";

export function Composer({
  value,
  busy,
  placeholder,
  helperText,
  onChange,
  onSend,
}: {
  value: string;
  busy: boolean;
  placeholder: string;
  helperText: string;
  onChange: (value: string) => void;
  onSend: (value: string) => void;
}) {
  return (
    <div className="coddle-composer w-full max-w-[700px] px-5 pb-3.5 pt-4">
      <textarea
        rows={1}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            onSend(value);
          }
        }}
        placeholder={placeholder}
        className="w-full resize-none bg-transparent text-[var(--text-body)] text-[var(--text-primary)] outline-none placeholder:text-[var(--text-subtle)]"
      />
      <div className="mt-3 flex items-center justify-between text-[var(--text-micro)] text-[var(--text-subtle)]">
        <span>{helperText}</span>
        <button
          type="button"
          aria-label="Send"
          disabled={!value.trim() || busy}
          onClick={() => onSend(value)}
          className="coddle-send-btn"
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 19V5M5 12l7-7 7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}
