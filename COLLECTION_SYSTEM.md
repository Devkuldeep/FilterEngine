# TanStack Table v8 Collection View System

A reusable, headless search/sort/filter/pagination engine for Next.js 16, powered by TanStack Table v8.

## Overview

This system separates **data logic** from **UI presentation**:

- **Logic**: `useCollectionView<T>` hook manages filtering, sorting, and pagination
- **UI**: Dumb components (SearchInput, FilterSelect, SortSelect, Pagination) accept props and fire handlers
- **Configuration**: Attribute-driven architecture—define searchability, sortability, and filterability once per domain

## Architecture

### 1. Logic Layer (`hooks/use-collection-view.ts`)

The `useCollectionView<T>` hook wraps TanStack Table v8:

```tsx
const { state, handlers, rows, pageCount } = useCollectionView(
  data,
  productConfig
);
```

**State object**:
- `data`: Original dataset
- `filteredData`: After search/filter
- `globalSearch`: Current search query
- `columnFilters`: Active column filters
- `sorting`: Current sort (id + direction)
- `pagination`: Page index and size
- `counts`: Total and filtered item counts

**Handlers**:
- `setGlobalSearch(query)`: Update search text
- `setColumnFilter(id, value)`: Set filter for a column
- `clearColumnFilter(id)`: Remove a column filter
- `clearAllFilters()`: Reset all filters
- `setSorting(id, desc)`: Set sort column and direction
- `setPageIndex(index)`: Navigate pages
- `setPageSize(size)`: Change page size

### 2. Configuration System (`lib/collection-types.ts`)

Define what fields are searchable, sortable, and filterable:

```tsx
interface AttributeConfig<T> {
  id: string;
  label: string;
  accessorKey?: keyof T;
  enableGlobalSearch?: boolean;    // Include in fuzzy search
  enableColumnFilter?: boolean;    // Show filter UI
  enableSorting?: boolean;         // Allow sorting
  filterType?: "text" | "select" | "date" | "range";
  filterOptions?: { value: string; label: string }[];
}

interface CollectionConfig<T> {
  attributes: AttributeConfig<T>[];
  searchPlaceholder?: string;
  pageSize?: number;
}
```

### 3. UI Components

All UI components are **dumb**—they accept props and call handlers, with zero data logic:

#### SearchInput
```tsx
<SearchInput
  placeholder="Search products..."
  value={state.globalSearch}
  onChange={handlers.setGlobalSearch}
  onClear={handlers.clearAllFilters}
/>
```

#### SortSelect
```tsx
<SortSelect
  attributes={productConfig.attributes}
  sortId={state.sorting.id}
  sortDesc={state.sorting.desc}
  onChange={handlers.setSorting}
/>
```

#### FilterSelect
```tsx
<FilterSelect
  attribute={categoryAttribute}
  value={state.columnFilters.find(f => f.id === 'category')?.value}
  onChange={(val) => handlers.setColumnFilter('category', val)}
/>
```

#### CollectionPagination
```tsx
<CollectionPagination
  pageIndex={state.pagination.pageIndex}
  pageCount={pageCount}
  pageSize={state.pagination.pageSize}
  filteredCount={state.counts.filtered}
  totalCount={state.counts.total}
  onPageIndexChange={handlers.setPageIndex}
  onPageSizeChange={handlers.setPageSize}
/>
```

## Domains

Each domain is a separate TypeScript module defining the data type and configuration.

### Product Domain (`lib/domains/product.ts`)

```tsx
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  rating: number;
  inStock: boolean;
  image: string;
}

export const productConfig: CollectionConfig<Product> = {
  attributes: [
    {
      id: 'name',
      label: 'Product Name',
      accessorKey: 'name',
      enableGlobalSearch: true,
      enableSorting: true,
    },
    {
      id: 'category',
      label: 'Category',
      accessorKey: 'category',
      enableColumnFilter: true,
      enableSorting: true,
      filterType: 'select',
      filterOptions: PRODUCT_CATEGORIES,
    },
    // ... more attributes
  ],
  searchPlaceholder: 'Search products by name or description...',
  pageSize: 12,
};
```

### Patent Domain (`lib/domains/patent.ts`)

```tsx
export interface Patent {
  id: string;
  title: string;
  abstract: string;
  inventor: string;
  field: string;
  status: 'granted' | 'pending' | 'expired';
  citationCount: number;
  // ... more fields
}

export const patentConfig: CollectionConfig<Patent> = {
  attributes: [
    {
      id: 'title',
      label: 'Patent Title',
      accessorKey: 'title',
      enableGlobalSearch: true,
      enableSorting: true,
    },
    {
      id: 'status',
      label: 'Status',
      accessorKey: 'status',
      enableColumnFilter: true,
      filterType: 'select',
      filterOptions: PATENT_STATUSES,
    },
    // ... more attributes
  ],
  searchPlaceholder: 'Search patents by title, number, or inventor...',
  pageSize: 10,
};
```

## Usage Examples

### Product Grid View
```tsx
import { useCollectionView } from '@/hooks/use-collection-view';
import { productConfig, mockProducts } from '@/lib/domains/product';

export function ProductGridView() {
  const { state, handlers, rows, pageCount } = useCollectionView(
    mockProducts,
    productConfig
  );

  return (
    <div>
      <SearchInput {...} />
      <SortSelect {...} />
      <FilterSelect {...} />

      <div className="grid grid-cols-4 gap-4">
        {rows.map(row => (
          <ProductCard key={row.original.id} product={row.original} />
        ))}
      </div>

      <CollectionPagination {...} />
    </div>
  );
}
```

### Patent List View
```tsx
import { useCollectionView } from '@/hooks/use-collection-view';
import { patentConfig, mockPatents } from '@/lib/domains/patent';

export function PatentListView() {
  const { state, handlers, rows, pageCount } = useCollectionView(
    mockPatents,
    patentConfig
  );

  return (
    <div>
      <SearchInput {...} />
      <SortSelect {...} />
      <FilterSelect {...} />

      <div className="space-y-3">
        {rows.map(row => (
          <PatentListItem key={row.original.id} patent={row.original} />
        ))}
      </div>

      <CollectionPagination {...} />
    </div>
  );
}
```

## Adding a New Domain

To add a new domain (e.g., Blog Posts):

1. **Create a new domain file** (`lib/domains/blog.ts`):
   ```tsx
   export interface BlogPost {
     id: string;
     title: string;
     content: string;
     author: string;
     publishedDate: string;
     category: string;
     viewCount: number;
   }

   export const blogConfig: CollectionConfig<BlogPost> = {
     attributes: [
       { id: 'title', label: 'Title', accessorKey: 'title', enableGlobalSearch: true, enableSorting: true },
       { id: 'author', label: 'Author', accessorKey: 'author', enableGlobalSearch: true, enableSorting: true },
       { id: 'category', label: 'Category', accessorKey: 'category', enableColumnFilter: true, filterType: 'select', filterOptions: [...] },
     ],
     searchPlaceholder: 'Search blog posts...',
     pageSize: 15,
   };

   export const mockBlogPosts: BlogPost[] = [...];
   ```

2. **Create a view component** (`components/examples/blog-list-view.tsx`):
   ```tsx
   import { useCollectionView } from '@/hooks/use-collection-view';
   import { blogConfig } from '@/lib/domains/blog';

   export function BlogListView({ data }) {
     const { state, handlers, rows, pageCount } = useCollectionView(data, blogConfig);
     // Render with SearchInput, SortSelect, FilterSelect, etc.
   }
   ```

3. **Use in a page**:
   ```tsx
   import { BlogListView } from '@/components/examples/blog-list-view';
   import { mockBlogPosts } from '@/lib/domains/blog';

   export default function BlogPage() {
     return <BlogListView data={mockBlogPosts} />;
   }
   ```

## Key Features

- **Fuzzy Global Search**: Searches across all `enableGlobalSearch` attributes
- **Attribute Filtering**: Filter by specific fields (select, text, range, date)
- **Single-Column Sorting**: Sort ascending/descending
- **Client-Side Pagination**: Navigate pages with configurable page size
- **Type-Safe**: Full TypeScript support
- **Headless**: Works with any layout (grid, list, card, custom)
- **Reusable**: Same hook and UI components work across all domains
- **No Table HTML**: Use custom cards, lists, or grids—not HTML tables

## File Structure

```
lib/
  collection-types.ts              # Type definitions
  domains/
    product.ts                     # Product domain config & data
    patent.ts                      # Patent domain config & data
hooks/
  use-collection-view.ts           # Main hook
components/
  collection/
    search-input.tsx               # Search UI
    sort-select.tsx                # Sort UI
    filter-select.tsx              # Filter UI
    collection-pagination.tsx      # Pagination UI
  examples/
    product-grid-view.tsx          # Product grid example
    patent-list-view.tsx           # Patent list example
app/
  page.tsx                         # Demo page
```

## Notes

- The system uses **TanStack Table v8** for core table logic (filtering, sorting, pagination)
- **match-sorter-utils** provides fuzzy search
- All styling is **Tailwind CSS v4** with design tokens
- Components use **shadcn/ui** button, badge, select, etc.
- No opinionated UI library—just primitives

## Future Extensions

- Multi-column sorting
- Advanced range filters
- Column visibility toggles
- Export to CSV
- Custom filter functions per attribute
- Server-side pagination support
