'use client';

interface SuggestionChipsProps {
  suggestions: string[];
  onSelect: (suggestion: string) => void;
  disabled?: boolean;
}

export function SuggestionChips({
  suggestions,
  onSelect,
  disabled = false,
}: SuggestionChipsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {suggestions.map((suggestion, index) => (
        <button
          key={index}
          onClick={() => onSelect(suggestion)}
          disabled={disabled}
          className="px-4 py-2 text-sm bg-slate-100 hover:bg-blue-100 dark:bg-slate-800 dark:hover:bg-blue-900/30 text-slate-700 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-400 rounded-full border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {suggestion}
        </button>
      ))}
    </div>
  );
}

// Default suggestions in Hindi/Hinglish
export const defaultSuggestions = [
  "Aaj 5000 ka sale hua",
  "2000 kharcha hua rent",
  "Ramesh ko 1500 udhaar diya",
  "Suresh ne 2000 udhaar chukaya",
  "Mera balance kitna hai?",
  "Cash kab khatam hoga?",
  "Pending udhaar kitna hai?",
];
