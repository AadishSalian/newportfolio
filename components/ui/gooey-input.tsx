"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import { IconSearch, IconX } from "@tabler/icons-react";

interface GooeyInputProps {
  placeholder?: string;
  onValueChange?: (value: string) => void;
  expandedWidth?: number;
  className?: string;
}

export default function GooeyInput({
  placeholder = "Search...",
  onValueChange,
  expandedWidth = 220,
  className,
}: GooeyInputProps) {
  const [expanded, setExpanded] = useState(false);
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleExpand = () => {
    setExpanded(true);
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  const handleClear = () => {
    setValue("");
    onValueChange?.("");
    setExpanded(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
    onValueChange?.(e.target.value);
  };

  return (
    <div className={cn("relative flex items-center", className)}>
      <motion.div
        animate={{ width: expanded ? expandedWidth : 40 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="flex items-center gap-2 h-9 px-2.5 rounded-full border border-[#292d30] bg-[#000000] overflow-hidden cursor-pointer hover:border-[#464a4d] transition-colors"
        onClick={!expanded ? handleExpand : undefined}
      >
        <IconSearch
          size={15}
          className="text-[#6c6c6c] flex-shrink-0"
        />

        <AnimatePresence>
          {expanded && (
            <motion.input
              ref={inputRef}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              type="text"
              value={value}
              onChange={handleChange}
              placeholder={placeholder}
              className="flex-1 bg-transparent text-[13px] font-inter text-[#f0f0f0] placeholder:text-[#6c6c6c] outline-none min-w-0"
              onKeyDown={(e) => {
                if (e.key === "Escape") handleClear();
              }}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {expanded && value && (
            <motion.button
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.1 }}
              onClick={(e) => {
                e.stopPropagation();
                handleClear();
              }}
              className="flex-shrink-0 text-[#6c6c6c] hover:text-[#f0f0f0] transition-colors"
            >
              <IconX size={13} />
            </motion.button>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
