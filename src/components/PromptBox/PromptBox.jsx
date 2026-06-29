"use client";

import { Send } from "lucide-react";
import { Textarea } from "../Textarea/Textarea";
import { Button } from "../Button/Button";

export function PromptBox({
  value,
  onChange,
  onSubmit,
  placeholder = "Ask AI or paste an error...",
  loading = false,
}) {
  return (
    <form onSubmit={onSubmit} className="grid gap-3">
      <Textarea
        value={value}
        onChange={onChange}
        placeholder={placeholder}
      />

      <div className="flex justify-end">
        <Button
          type="submit"
          loading={loading}
          rightIcon={<Send size={16} />}
        >
          Submit
        </Button>
      </div>
    </form>
  );
}