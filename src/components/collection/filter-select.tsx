"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import type { AttributeConfig } from "@/lib/collection-types";

interface FilterSelectProps<T> {
  attribute: AttributeConfig<T>;
  value: string | null;
  onChange: (value: string | null) => void;
}

export function FilterSelect<T>({
  attribute,
  value,
  onChange,
}: FilterSelectProps<T>) {
  if (!attribute.enableColumnFilter || attribute.filterType !== "select") {
    return null;
  }

  const options = attribute.filterOptions || [];

  return (
    <div className="flex items-center gap-2">
      <Select value={value || "all"} onValueChange={(val) => onChange(val === "all" ? null : val)}>
        <SelectTrigger className="w-48">
          <SelectValue placeholder={`Filter by ${attribute.label}...`} />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All {attribute.label}s</SelectItem>
          {options.map((opt) => (
            <SelectItem key={opt.value} value={opt.value}>
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {value && (
        <Button
          size="sm"
          variant="ghost"
          onClick={() => onChange(null)}
          className="h-10 w-10 p-0"
        >
          <X className="w-4 h-4" />
        </Button>
      )}
    </div>
  );
}
