"use client";

import clsx from "clsx";
import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type Option = {
  value: string;
  label: string;
};

type Props = {
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  onFilterChange?: (filtered: Option[]) => void;
  placeholder?: string;
};

export default function SearchInput({
  options,
  value,
  onChange,
  onFilterChange,
  placeholder = "Search...",
}: Props) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [query, setQuery] = useState("");

  // Sync `query` display with external `value` only if value matches an option
  useEffect(() => {
    const selected = options.find((opt) => opt.value === value);
    if (selected) {
      setQuery(selected.label);
    } else {
      setQuery(value); // <-- show raw query if no exact match
    }
  }, [value, options]);

  // Handle input change
  const handleInputChange = (newQuery: string) => {
    setQuery(newQuery);
    onChange(newQuery); // update parent query

    if (onFilterChange) {
      const filtered = options.filter((opt) =>
        opt.label.toLowerCase().includes(newQuery.toLowerCase())
      );
      onFilterChange(filtered); // update parent filteredOptions
    }

    setSearchOpen(true);
  };

  // Handle clearing the input
  const handleClear = () => {
    setQuery("");
    onChange("");
    if (onFilterChange) onFilterChange(options);
  };

  // Keep the active highlighted option in view
  useEffect(() => {
    const el = itemRefs.current[activeIndex];
    if (el) {
      el.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }, [activeIndex]);

  // Reset item refs & active index when the filtered list changes
  const filtered = options.filter((opt) =>
    opt.label.toLowerCase().includes(query.toLowerCase())
  );
  useEffect(() => {
    itemRefs.current = [];
    setActiveIndex(0);
  }, [filtered.length]);

  // Handle selecting an option
  const handleSelect = (option: Option) => {
    onChange(option.value);
    setQuery(option.label);
    setSearchOpen(false);
  };

  return (
    <div className="relative w-full sm:w-auto">
      <input
        type="text"
        value={query}
        placeholder={placeholder}
        onChange={(e) => handleInputChange(e.target.value)}
        onFocus={() => setSearchOpen(true)}
        onBlur={() => setSearchOpen(false)}
        onKeyDown={(e) => {
          if (filtered.length === 0) return;

          if (e.key === "ArrowDown") {
            e.preventDefault();
            setActiveIndex((prev) => (prev + 1) % filtered.length);
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setActiveIndex((prev) =>
              prev === 0 ? filtered.length - 1 : prev - 1
            );
          } else if (e.key === "Enter") {
            e.preventDefault();
            const clamped = Math.max(
              0,
              Math.min(activeIndex, filtered.length - 1)
            );
            const selectedModel = filtered[clamped];
            if (selectedModel) {
              handleSelect(selectedModel);
            }
          } else if (e.key === "Escape") {
            setSearchOpen(false);
          }
        }}
        role="combobox"
        aria-expanded={searchOpen}
        aria-controls="search-results"
        aria-activedescendant={`option-${filtered[activeIndex]?.value}`}
        className="w-full px-4 py-2 pr-10 border border-main-blue rounded"
      />

      {searchOpen && (
        <ul
          className="absolute top-full left-0 right-0 bg-[#fff] z-50 border rounded shadow mt-1 max-h-60 overflow-y-auto scrollable-touch"
          id="search-results"
          role="listbox"
        >
          {filtered.length > 0 ? (
            filtered.map((opt, i) => (
              <li
                key={opt.value}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                onMouseDown={() => handleSelect(opt)}
                className={clsx(
                  "px-4 py-2 cursor-pointer",
                  i === activeIndex
                    ? "bg-gray-100 font-medium"
                    : "hover:bg-gray-50"
                )}
                role="option"
                aria-selected={i === activeIndex}
                id={`option-${opt.value}`}
              >
                {opt.label}
              </li>
            ))
          ) : (
            <li className="px-4 py-2 text-gray-400">No results</li>
          )}
        </ul>
      )}

      {(value || query) && (
        <button
          onClick={handleClear}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800 cursor-pointer text-2xl"
          aria-label="Clear search"
        >
          <X />
        </button>
      )}
    </div>
  );
}
