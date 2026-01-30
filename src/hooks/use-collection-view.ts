/**
 * useCollectionView Hook
 * Reusable headless search/sort/filter/pagination engine
 * Wraps TanStack Table v8 for data logic only
 */

"use client";

import { useMemo, useState, useCallback } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  type ColumnDef,
  type SortingState,
  type ColumnFiltersState,
  type FilterFn,
} from "@tanstack/react-table";
import { RankingInfo, rankItem } from "@tanstack/match-sorter-utils";
import type {
  AttributeConfig,
  CollectionConfig,
  CollectionViewState,
  CollectionViewHandlers,
} from "@/lib/collection-types";

declare module "@tanstack/react-table" {
  interface FilterFns {
    fuzzy: FilterFn<unknown>;
  }
  interface FilterMeta {
    itemRank: RankingInfo;
  }
}

/**
 * Fuzzy filter function for global search
 */
const fuzzyFilter: FilterFn<unknown> = (row, columnId, value, addMeta) => {
  const itemRank = rankItem(row.getValue(columnId), value);
  addMeta({
    itemRank,
  });
  return itemRank.passed;
};

/**
 * Build TanStack ColumnDef array from AttributeConfig
 */
function buildColumnDefs<T>(
  attributes: AttributeConfig<T>[]
): ColumnDef<T, unknown>[] {
  return attributes.map((attr) => ({
    id: attr.id,
    header: attr.label,
    accessorKey: attr.accessorKey as string,
    accessorFn: attr.accessorFn,
    enableColumnFilter: attr.enableColumnFilter ?? false,
    enableSorting: attr.enableSorting ?? false,
    enableGlobalFilter: attr.enableGlobalSearch ?? false,
    filterFn: "fuzzy",
  }));
}

/**
 * useCollectionView<T>
 * Main hook managing all search/sort/filter/pagination logic
 *
 * @param data - Raw data array
 * @param config - Collection configuration (attributes, search, page size)
 * @returns state and handlers for UI integration
 */
export function useCollectionView<T>(
  data: T[],
  config: CollectionConfig<T>
) {
  const [globalSearch, setGlobalSearch] = useState("");
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [sorting, setSorting] = useState<SortingState>([]);

  // Build column definitions from attributes
  const columns = useMemo(
    () => buildColumnDefs(config.attributes),
    [config.attributes]
  );

  // Initialize TanStack table
  const table = useReactTable({
    data,
    columns,
    filterFns: {
      fuzzy: fuzzyFilter,
    },
    state: {
      globalFilter: globalSearch,
      columnFilters,
      sorting,
    },
    onGlobalFilterChange: setGlobalSearch,
    onColumnFiltersChange: setColumnFilters,
    onSortingChange: setSorting,
    globalFilterFn: "fuzzy",
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  // Extracted for cleaner API
  const filteredRows = table.getFilteredRowModel().rows;
  const paginatedRows = table.getState().pagination;

  // Handlers
  const handleSetGlobalSearch = useCallback((query: string) => {
    setGlobalSearch(query);
  }, []);

  const handleSetColumnFilter = useCallback((id: string, value: string | string[] | number | null) => {
    setColumnFilters((prev) => {
      // If value is null, remove the filter
      if (value === null) {
        return prev.filter((f) => f.id !== id);
      }

      const existing = prev.find((f) => f.id === id);
      if (existing) {
        return prev.map((f) =>
          f.id === id ? { ...f, value } : f
        );
      }
      return [...prev, { id, value }];
    });
  }, []);

  const handleClearColumnFilter = useCallback((id: string) => {
    setColumnFilters((prev) => prev.filter((f) => f.id !== id));
  }, []);

  const handleClearAllFilters = useCallback(() => {
    setGlobalSearch("");
    setColumnFilters([]);
  }, []);

  const handleSetSorting = useCallback(
    (id: string | null, desc: boolean = false) => {
      if (!id) {
        setSorting([]);
        return;
      }
      setSorting([{ id, desc }]);
    },
    []
  );

  const handleSetPageIndex = useCallback((index: number) => {
    table.setPageIndex(index);
  }, [table]);

  const handleSetPageSize = useCallback(
    (size: number) => {
      table.setPageSize(size);
    },
    [table]
  );

  // Public state object
  const state: CollectionViewState<T> = {
    data,
    filteredData: filteredRows.map((row) => row.original),
    globalSearch,
    columnFilters: columnFilters.map((f) => ({
      id: f.id,
      value: f.value as string | string[] | number | null,
    })),
    sorting: sorting[0] || { id: null },
    pagination: {
      pageIndex: table.getState().pagination.pageIndex,
      pageSize: table.getState().pagination.pageSize,
    },
    counts: {
      total: data.length,
      filtered: filteredRows.length,
    },
  };

  // Public handlers
  const handlers: CollectionViewHandlers = {
    setGlobalSearch: handleSetGlobalSearch,
    setColumnFilter: handleSetColumnFilter,
    clearColumnFilter: handleClearColumnFilter,
    clearAllFilters: handleClearAllFilters,
    setSorting: handleSetSorting,
    setPageIndex: handleSetPageIndex,
    setPageSize: handleSetPageSize,
  };

  return {
    state,
    handlers,
    table,
    rows: table.getRowModel().rows,
    pageCount: table.getPageCount(),
  };
}
