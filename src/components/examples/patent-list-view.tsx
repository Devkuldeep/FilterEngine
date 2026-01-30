"use client";

import { useState } from "react";
import { useCollectionView } from "@/hooks/use-collection-view";
import { patentConfig, type Patent } from "@/lib/domains/patent";
import { SearchInput } from "@/components/collection/search-input";
import { SortSelect } from "@/components/collection/sort-select";
import { FilterSelect } from "@/components/collection/filter-select";
import { CollectionPagination } from "@/components/collection/collection-pagination";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Eye } from "lucide-react";

interface PatentListViewProps {
  data: Patent[];
}

export function PatentListView({ data }: PatentListViewProps) {
  const { state, handlers, rows, pageCount } = useCollectionView(
    data,
    patentConfig
  );

  const fieldAttr = patentConfig.attributes.find((a) => a.id === "field");
  const statusAttr = patentConfig.attributes.find((a) => a.id === "status");

  const fieldFilter = state.columnFilters.find((f) => f.id === "field");
  const statusFilter = state.columnFilters.find((f) => f.id === "status");

  const statusColors: Record<Patent["status"], string> = {
    granted: "bg-green-100 text-green-800",
    pending: "bg-yellow-100 text-yellow-800",
    expired: "bg-gray-100 text-gray-800",
  };

  return (
    <div className="w-full space-y-6">
      {/* Header */}
      <div className="space-y-4">
        <div>
          <h1 className="text-3xl font-bold">Patent Database</h1>
          <p className="text-muted-foreground">
            Explore {state.counts.total} patents
          </p>
        </div>

        {/* Search & Controls */}
        <div className="flex flex-col gap-4 bg-muted/50 p-4 rounded-lg">
          <SearchInput
            placeholder={patentConfig.searchPlaceholder}
            value={state.globalSearch}
            onChange={handlers.setGlobalSearch}
          />

          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <SortSelect
              attributes={patentConfig.attributes}
              sortId={state.sorting.id}
              sortDesc={state.sorting.desc || false}
              onChange={handlers.setSorting}
            />

            {fieldAttr && (
              <FilterSelect
                attribute={fieldAttr}
                value={(fieldFilter?.value as string | null) || null}
                onChange={(val) => handlers.setColumnFilter("field", val)}
              />
            )}

            {statusAttr && (
              <FilterSelect
                attribute={statusAttr}
                value={(statusFilter?.value as string | null) || null}
                onChange={(val) => handlers.setColumnFilter("status", val)}
              />
            )}

            {(state.globalSearch ||
              state.columnFilters.length > 0) && (
              <Button
                variant="outline"
                size="sm"
                onClick={handlers.clearAllFilters}
              >
                Clear Filters
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* List */}
      {rows.length > 0 ? (
        <>
          <div className="space-y-3">
            {rows.map((row) => {
              const patent = row.original;
              const fieldLabel =
                patentConfig.attributes
                  .find((a) => a.id === "field")
                  ?.filterOptions?.find((o) => o.value === patent.field)
                  ?.label || patent.field;

              return (
                <div
                  key={patent.id}
                  className="p-4 rounded-lg border bg-card hover:shadow-md transition-shadow duration-200"
                >
                  {/* Top row: Title + Status */}
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-semibold text-balance">
                        {patent.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {patent.patentNumber}
                      </p>
                    </div>
                    <Badge className={statusColors[patent.status]}>
                      {patent.status}
                    </Badge>
                  </div>

                  {/* Abstract */}
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                    {patent.abstract}
                  </p>

                  {/* Metadata row */}
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-3">
                    <div>
                      <span className="font-semibold">Inventor:</span> {patent.inventor}
                    </div>
                    <div>
                      <span className="font-semibold">Field:</span> {fieldLabel}
                    </div>
                    <div>
                      <span className="font-semibold">Filed:</span> {patent.filingDate}
                    </div>
                    {patent.grantDate && (
                      <div>
                        <span className="font-semibold">Granted:</span> {patent.grantDate}
                      </div>
                    )}
                  </div>

                  {/* Bottom row: Citations + CTA */}
                  <div className="flex items-center justify-between">
                    <div className="text-sm">
                      <span className="font-semibold">{patent.citationCount}</span>
                      <span className="text-muted-foreground"> citations</span>
                    </div>
                    <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                      <Eye className="w-4 h-4" />
                      View Details
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pagination */}
          <CollectionPagination
            pageIndex={state.pagination.pageIndex}
            pageCount={pageCount}
            pageSize={state.pagination.pageSize}
            filteredCount={state.counts.filtered}
            totalCount={state.counts.total}
            onPageIndexChange={handlers.setPageIndex}
            onPageSizeChange={() => {}}
          />
        </>
      ) : (
        <div className="py-20 text-center text-muted-foreground">
          <p className="text-lg">No patents found</p>
          <p className="text-sm">Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  );
}
