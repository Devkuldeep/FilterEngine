"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react";
import type { AttributeConfig } from "@/lib/collection-types";

interface SortSelectProps<T> {
  attributes: AttributeConfig<T>[];
  sortId: string | null;
  sortDesc: boolean;
  onChange: (id: string | null, desc?: boolean) => void;
}

export function SortSelect<T>({
  attributes,
  sortId,
  sortDesc,
  onChange,
}: SortSelectProps<T>) {
  const sortableAttrs = attributes.filter((a) => a.enableSorting);

  if (sortableAttrs.length === 0) {
    return null;
  }

  const currentLabel = sortableAttrs.find((a) => a.id === sortId)?.label;
  const sortIcon =
    sortId === null ? (
      <ArrowUpDown className="w-4 h-4" />
    ) : sortDesc ? (
      <ArrowDown className="w-4 h-4" />
    ) : (
      <ArrowUp className="w-4 h-4" />
    );

  return (
    <div className="flex items-center gap-2">
      <Select value={sortId || "default"} onValueChange={(val) => onChange(val || null)}>
        <SelectTrigger className="w-48">
          <div className="flex items-center gap-2">
            {sortIcon}
            <SelectValue placeholder="Sort by..." />
          </div>
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="default">No sort</SelectItem>
          {sortableAttrs.map((attr) => (
            <SelectItem key={attr.id} value={attr.id}>
              {attr.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {sortId && (
        <button
          onClick={() => onChange(sortId, !sortDesc)}
          className="p-2 hover:bg-muted rounded-md transition-colors"
          title={sortDesc ? "Ascending" : "Descending"}
        >
          {sortDesc ? (
            <ArrowDown className="w-4 h-4" />
          ) : (
            <ArrowUp className="w-4 h-4" />
          )}
        </button>
      )}
    </div>
  );
}
