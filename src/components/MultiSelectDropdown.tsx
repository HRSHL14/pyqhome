import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Check } from 'lucide-react';

export interface DropdownOption {
  value: string;
  label: string;
  count: number;
}

export interface DropdownGroup {
  groupLabel?: string;
  options: DropdownOption[];
}

interface MultiSelectDropdownProps {
  label: string;
  pluralLabel: string;
  icon: React.ReactNode;
  groups: DropdownGroup[];
  selected: string[];
  onChange: (next: string[]) => void;
  darkMode: boolean;
  /** Align popover menu on small screens to prevent horizontal overflow */
  align?: 'left' | 'right';
}

export const MultiSelectDropdown: React.FC<MultiSelectDropdownProps> = ({
  label,
  pluralLabel,
  icon,
  groups,
  selected,
  onChange,
  darkMode,
  align = 'left',
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const allValues = groups.flatMap((g) => g.options.map((o) => o.value));
  const isActive = selected.length > 0;

  const toggleValue = (val: string) => {
    if (selected.includes(val)) {
      onChange(selected.filter((v) => v !== val));
    } else {
      onChange([...selected, val]);
    }
  };

  const displayLabel = () => {
    if (selected.length === 0) return label;
    if (selected.length === 1) {
      const found = groups.flatMap((g) => g.options).find((o) => o.value === selected[0]);
      return found ? found.label : selected[0];
    }
    return `${label} (${selected.length})`;
  };

  return (
    <div ref={containerRef} className="relative">
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`w-full px-3.5 py-2.5 rounded-md border text-sm flex items-center justify-between gap-2 cursor-pointer ${
          isActive || open
            ? darkMode
              ? 'bg-[#151b28] border-amber-500/80 text-amber-400'
              : 'bg-amber-50 border-amber-500 text-amber-800'
            : darkMode
            ? 'bg-[#151b28] border-[#252f42] text-slate-200 hover:border-[#3b4963]'
            : 'bg-[#fdfbf7] border-[#d9d0be] text-slate-800 hover:border-[#c5baa6]'
        }`}
      >
        <span className="flex items-center gap-2.5 truncate">
          <span className={isActive || open ? 'text-amber-400' : 'text-slate-400'}>
            {icon}
          </span>
          <span className="truncate font-medium">{displayLabel()}</span>
        </span>
        <ChevronDown
          className={`w-4 h-4 shrink-0 transition-transform duration-150 ${
            open ? 'rotate-180 text-amber-400' : 'text-slate-400'
          }`}
        />
      </button>

      {/* Popover Menu */}
      {open && (
        <div
          className={`absolute ${
            align === 'right' ? 'right-0 sm:left-0 sm:right-auto' : 'left-0'
          } mt-2 w-[min(90vw,340px)] sm:w-full sm:min-w-[340px] rounded-md border shadow-2xl z-50 overflow-hidden ${
            darkMode
              ? 'bg-[#141923] border-[#263044] text-slate-100 shadow-black/70'
              : 'bg-[#fdfbf7] border-[#e6dfd1] text-slate-900 shadow-[#cfc5b1]/50'
          }`}
        >
          {/* Popover Header */}
          <div
            className={`px-3.5 py-2.5 border-b flex items-center justify-between text-xs ${
              darkMode ? 'border-[#232d40]' : 'border-[#e6dfd1]'
            }`}
          >
            <span className="font-semibold text-sm">Select {pluralLabel}</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onChange(allValues)}
                className="text-amber-500 hover:text-amber-400 font-semibold cursor-pointer"
              >
                Select All
              </button>
              <span className="text-slate-600">|</span>
              <button
                type="button"
                onClick={() => onChange([])}
                className="text-slate-400 hover:text-slate-200 font-medium cursor-pointer"
              >
                Clear
              </button>
            </div>
          </div>

          {/* Scrollable Groups */}
          <div className="max-h-72 overflow-y-auto p-2 space-y-2.5">
            {groups.length === 0 ? (
              <div className="py-6 text-center text-xs text-slate-400">
                No options available
              </div>
            ) : (
              groups.map((group, gIdx) => (
                <div key={gIdx} className="space-y-1">
                  {group.groupLabel && (
                    <div
                      className={`px-2.5 py-1.5 rounded-md text-[11px] font-bold uppercase tracking-wider ${
                        darkMode
                          ? 'bg-[#1a2232] text-slate-400'
                          : 'bg-[#f2ede3] text-slate-600'
                      }`}
                    >
                      {group.groupLabel}
                    </div>
                  )}
                  <div className="space-y-0.5">
                    {group.options.map((opt) => {
                      const checked = selected.includes(opt.value);
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => toggleValue(opt.value)}
                          className={`w-full px-2.5 py-1.5 rounded-lg text-left text-sm flex items-start justify-between gap-2.5 cursor-pointer ${
                            checked
                              ? darkMode
                                ? 'bg-amber-500/15 text-amber-300'
                                : 'bg-amber-50 text-amber-900 font-medium'
                              : darkMode
                              ? 'text-slate-200 hover:bg-white/5'
                              : 'text-slate-700 hover:bg-[#efe9dc]'
                          }`}
                        >
                          <span className="flex items-start gap-2 min-w-0">
                            <span
                              className={`w-4 h-4 mt-0.5 rounded border flex items-center justify-center shrink-0 ${
                                checked
                                  ? 'bg-amber-500 border-amber-500 text-slate-950'
                                  : darkMode
                                  ? 'border-[#33415a]'
                                  : 'border-[#d9d0be]'
                              }`}
                            >
                              {checked && <Check className="w-3 h-3 stroke-[3]" />}
                            </span>
                            <span className="whitespace-normal break-words leading-snug">
                              {opt.label}
                            </span>
                          </span>
                          <span
                            className={`text-xs tabular-nums shrink-0 mt-0.5 ${
                              checked ? 'text-amber-400 font-semibold' : 'text-slate-400'
                            }`}
                          >
                            {opt.count}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};
