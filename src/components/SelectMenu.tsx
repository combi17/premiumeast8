"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

export interface SelectOption {
  value: string;
  label: string;
}

interface SelectMenuProps {
  id?: string;
  name?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  options: readonly SelectOption[];
  ariaLabel?: string;
  disabled?: boolean;
  className?: string;
  triggerClassName?: string;
  menuClassName?: string;
  align?: "left" | "right";
  variant?: "default" | "inline";
}

/**
 * Custom gallery-grade architectural dropdown replacing OS-native <select>.
 * - Zero OS blue highlight; full Light & Dark token support.
 * - Turquoise border smoothly appears on hover and stays active ONLY while open.
 * - Clears mouse focus on selection so no stuck border lingers after closing.
 * - Supports both controlled (value/onChange) and FormData (name/defaultValue) usage.
 */
export function SelectMenu({
  id,
  name,
  value,
  defaultValue,
  onChange,
  options,
  ariaLabel,
  disabled = false,
  className = "",
  triggerClassName = "",
  menuClassName = "",
  align = "left",
  variant = "default",
}: SelectMenuProps) {
  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState(
    defaultValue ?? options[0]?.value ?? ""
  );
  const currentValue = isControlled ? value : internalValue;

  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const listboxId = useId();

  const selectedIndex = Math.max(
    0,
    options.findIndex((opt) => opt.value === currentValue)
  );
  const selectedOption = options[selectedIndex] ?? options[0];

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  // Keep active keyboard option scrolled into view when navigating with arrow keys
  useEffect(() => {
    if (!open || activeIndex < 0) return;
    const optionEl = listRef.current?.querySelector<HTMLElement>(
      `[data-index="${activeIndex}"]`
    );
    optionEl?.scrollIntoView({ block: "nearest" });
  }, [open, activeIndex]);

  function openMenu(initialIndex = selectedIndex) {
    if (disabled) return;
    setActiveIndex(initialIndex);
    setOpen(true);
  }

  function selectValue(nextValue: string, viaKeyboard = false) {
    if (!isControlled) {
      setInternalValue(nextValue);
    }
    if (nextValue !== currentValue) {
      onChange?.(nextValue);
    }
    setOpen(false);
    if (viaKeyboard) {
      triggerRef.current?.focus();
    } else {
      // Remove lingering mouse focus state immediately after picking an option
      triggerRef.current?.blur();
    }
  }

  function handleTriggerKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
    if (disabled) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (!open) {
        openMenu(selectedIndex);
      } else {
        setActiveIndex((prev) => (prev + 1) % options.length);
      }
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) {
        openMenu(selectedIndex);
      } else {
        setActiveIndex((prev) => (prev - 1 + options.length) % options.length);
      }
    } else if (event.key === "Home" && open) {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === "End" && open) {
      event.preventDefault();
      setActiveIndex(options.length - 1);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (!open) {
        openMenu(selectedIndex);
      } else if (activeIndex >= 0 && options[activeIndex]) {
        selectValue(options[activeIndex].value, true);
      }
    } else if (event.key === "Tab" && open) {
      setOpen(false);
    }
  }

  const baseTrigger =
    variant === "inline"
      ? `group flex items-center justify-between gap-2 rounded-[2px] border px-2.5 py-1.5 text-left text-base font-medium text-ink transition-colors duration-200 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-55 sm:text-sm ${
          open
            ? "border-accent bg-surface"
            : "border-transparent bg-transparent hover:border-accent hover:bg-surface"
        }`
      : `group flex w-full items-center justify-between gap-2.5 rounded-[2px] border bg-surface px-3.5 text-left text-base font-normal text-ink transition-colors duration-200 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-55 sm:text-sm ${
          open
            ? "border-accent"
            : "border-rule-strong hover:border-accent"
        }`;

  return (
    <div ref={rootRef} className={`relative ${open ? "z-40" : ""} ${className}`}>
      {name && <input type="hidden" name={name} value={currentValue} />}

      <button
        ref={triggerRef}
        id={id}
        type="button"
        role="combobox"
        aria-label={ariaLabel}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={listboxId}
        disabled={disabled}
        onClick={() => {
          if (open) {
            setOpen(false);
            triggerRef.current?.blur();
          } else {
            openMenu(selectedIndex);
          }
        }}
        onKeyDown={handleTriggerKeyDown}
        className={`${baseTrigger} ${triggerClassName}`}
      >
        <span className="min-w-0 truncate">{selectedOption?.label ?? ""}</span>
        <ChevronDown
          aria-hidden="true"
          strokeWidth={1.65}
          className={`h-3.5 w-3.5 shrink-0 transition-all duration-200 dossier-ease ${
            open
              ? "rotate-180 text-accent"
              : "text-ink-muted group-hover:text-accent"
          }`}
        />
      </button>

      {open && (
        <div
          ref={listRef}
          id={listboxId}
          role="listbox"
          aria-label={ariaLabel}
          className={`pe-select-menu animate-dropdown-in absolute top-[calc(100%+4px)] z-50 max-h-64 min-w-full w-max max-w-[min(320px,calc(100vw-2.5rem))] overflow-y-auto rounded-[2px] border border-rule-strong bg-surface p-1 ${
            align === "right" ? "right-0" : "left-0"
          } ${menuClassName}`}
        >
          {options.map((opt, idx) => {
            const isSelected = opt.value === currentValue;
            const isHighlighted = idx === activeIndex;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                data-index={idx}
                aria-selected={isSelected}
                onMouseEnter={() => setActiveIndex(idx)}
                onMouseDown={(event) => {
                  // Prevent trigger blur flicker before click selection fires
                  event.preventDefault();
                }}
                onClick={() => selectValue(opt.value, false)}
                className={`flex w-full items-center justify-between gap-4 rounded-[2px] px-3 py-2 text-left text-sm transition-colors duration-150 ${
                  isSelected
                    ? "bg-accent-soft font-medium text-accent"
                    : isHighlighted
                      ? "bg-surface-tint text-ink"
                      : "text-ink-secondary hover:bg-surface-tint hover:text-ink"
                }`}
              >
                <span className="min-w-0">{opt.label}</span>
                {isSelected && (
                  <Check
                    className="h-3.5 w-3.5 shrink-0 text-accent"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
