"use client";

import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CollectionPaginationProps {
  pageIndex: number;
  pageCount: number;
  pageSize: number;
  filteredCount: number;
  totalCount: number;
  onPageIndexChange: (index: number) => void;
  onPageSizeChange: (size: number) => void;
}

export function CollectionPagination({
  pageIndex,
  pageCount,
  pageSize,
  filteredCount,
  totalCount,
  onPageIndexChange,
  onPageSizeChange,
}: CollectionPaginationProps) {
  const startItem = pageIndex * pageSize + 1;
  const endItem = Math.min((pageIndex + 1) * pageSize, filteredCount);

  if (filteredCount === 0) {
    return null;
  }

  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between py-4 border-t">
      {/* Info */}
      <div className="text-sm text-muted-foreground">
        Showing <span className="font-medium">{startItem}</span> to{" "}
        <span className="font-medium">{endItem}</span> of{" "}
        <span className="font-medium">{filteredCount}</span>
        {filteredCount !== totalCount && ` (filtered from ${totalCount})`}
      </div>

      {/* Page Size */}
      <div className="flex items-center gap-2">
        <span className="text-sm text-muted-foreground">Show</span>
        <select
          value={pageSize}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
          className="h-10 rounded-md border border-input bg-background px-3 text-sm"
        >
          {[10, 25, 50, 100].map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>
        <span className="text-sm text-muted-foreground">per page</span>
      </div>

      {/* Navigation */}
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageIndexChange(pageIndex - 1)}
          disabled={pageIndex === 0}
          className="h-10 w-10 p-0"
        >
          <ChevronLeft className="w-4 h-4" />
        </Button>

        {/* Page indicators */}
        <div className="flex items-center gap-1">
          {Array.from({ length: Math.min(5, pageCount) }).map((_, i) => {
            let pageNum = i;
            if (pageIndex > 2) {
              pageNum = pageIndex - 2 + i;
            } else if (pageCount > 5 && pageIndex > pageCount - 3) {
              pageNum = pageCount - 5 + i;
            }

            if (pageNum >= pageCount) return null;

            return (
              <Button
                key={pageNum}
                variant={pageNum === pageIndex ? "default" : "outline"}
                size="sm"
                onClick={() => onPageIndexChange(pageNum)}
                className="h-10 w-10 p-0"
              >
                {pageNum + 1}
              </Button>
            );
          })}
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageIndexChange(pageIndex + 1)}
          disabled={pageIndex >= pageCount - 1}
          className="h-10 w-10 p-0"
        >
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
