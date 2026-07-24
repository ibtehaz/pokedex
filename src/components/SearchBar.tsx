import { Search, X } from 'lucide-react'
import { useRef } from 'react'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  return (
    <div className="relative flex items-center">
      <Search
        className="absolute left-3 text-txt-muted pointer-events-none"
        size={16}
      />
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search pokemon..."
        className="w-full pl-9 pr-9 py-2.5 rounded-xl glass text-sm font-body text-txt-primary
                   placeholder:text-txt-muted outline-none focus:border-border-hover
                   transition-colors duration-200"
      />
      {value && (
        <button
          onClick={() => {
            onChange('')
            inputRef.current?.focus()
          }}
          className="absolute right-3 text-txt-muted hover:text-txt-secondary transition-colors"
        >
          <X size={14} />
        </button>
      )}
    </div>
  )
}
