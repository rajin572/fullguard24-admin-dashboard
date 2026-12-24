import React, { useState } from "react";
import { X } from "lucide-react";

interface TagInputProps {
  id?: string;
  value: string[];
  onChange: (tags: string[]) => void;
  placeholder?: string;
}

const TagInput: React.FC<TagInputProps> = ({ id, value, onChange, placeholder }) => {
  const [text, setText] = useState("");

  const commit = () => {
    const tag = text.trim();
    if (tag && !value.includes(tag)) onChange([...value, tag]);
    setText("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      commit();
    } else if (e.key === "Backspace" && !text && value.length) {
      onChange(value.slice(0, -1));
    }
  };

  return (
    <div className="flex min-h-[34px] flex-wrap items-center gap-1.5 rounded-md border border-[#2b3b54] bg-[#05091b] px-2 py-1 focus-within:border-[#08a4cb]">
      {value.map((tag) => (
        <span key={tag} className="inline-flex items-center gap-1 rounded-full bg-[#3a3f4d] px-2 py-0.5 text-xs text-slate-200">
          {tag}
          <button
            type="button"
            onClick={() => onChange(value.filter((t) => t !== tag))}
            aria-label={`Remove ${tag}`}
            className="text-slate-400 hover:text-white"
          >
            <X className="size-3" />
          </button>
        </span>
      ))}
      <input
        id={id}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        // Typed text is kept even when the user moves on without pressing Enter.
        onBlur={commit}
        placeholder={value.length ? "" : placeholder}
        className="min-w-[100px] flex-1 bg-transparent px-1 text-sm text-slate-200 outline-none placeholder:text-slate-400"
      />
    </div>
  );
};

export default TagInput;
