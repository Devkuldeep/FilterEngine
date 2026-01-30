/**
 * Collection View System Types
 * Defines the architecture for reusable search/sort/filter/pagination
 */

import type { ColumnDef } from "@tanstack/react-table";

/**
 * Attribute descriptor for a collection field
 * Controls searchability, sortability, filterability
 */
export interface AttributeConfig<T> {
  id: string;
  label: string;
  accessorKey?: keyof T;
  accessorFn?: (row: T) => string | number | boolean;
  enableGlobalSearch?: boolean; // Include in global search
  enableColumnFilter?: boolean; // Show in filter UI
  enableSorting?: boolean; // Allow sorting
  sortingFn?: string; // TanStack sorting function name
  filterType?: "text" | "select" | "date" | "range"; // Filter UI type
  filterOptions?: { value: string; label: string }[]; // For select filters
}

/**
 * Collection configuration for a specific data domain
 * Define once, reuse across any component
 */
export interface CollectionConfig<T> {
  attributes: AttributeConfig<T>[];
  searchPlaceholder?: string;
  pageSize?: number;
}

/**
 * Global filter function for TanStack Table
 * Searches across all "enableGlobalSearch" attributes
 */
export interface GlobalFilterState {
  query: string;
}

/**
 * Column filter function for TanStack Table
 * Filters specific column by value
 */
export interface ColumnFilterState {
  id: string; // Attribute ID
  value: string | string[] | number | null;
}

/**
 * Full filter state for collection view
 */
export interface FilterState {
  global: GlobalFilterState;
  columns: ColumnFilterState[];
}

/**
 * Sorting state
 */
export interface SortState {
  id: string | null; // Attribute ID
  desc?: boolean;
}

/**
 * Collection view state (managed by hook)
 */
export interface CollectionViewState<T> {
  data: T[];
  filteredData: T[];
  globalSearch: string;
  columnFilters: ColumnFilterState[];
  sorting: SortState;
  pagination: {
    pageIndex: number;
    pageSize: number;
  };
  counts: {
    total: number;
    filtered: number;
  };
}

/**
 * Collection view handlers
 */
export interface CollectionViewHandlers {
  setGlobalSearch: (query: string) => void;
  setColumnFilter: (id: string, value: string | string[] | number | null) => void;
  clearColumnFilter: (id: string) => void;
  clearAllFilters: () => void;
  setSorting: (id: string | null, desc?: boolean) => void;
  setPageIndex: (index: number) => void;
  setPageSize: (size: number) => void;
}
