import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProductGridView } from "@/components/examples/product-grid-view";
import { PatentListView } from "@/components/examples/patent-list-view";
import { mockProducts } from "@/lib/domains/product";
import { mockPatents } from "@/lib/domains/patent";

export const metadata = {
  title: "TanStack Collection View System",
  description: "Reusable search/sort/filter/pagination with TanStack Table v8",
};

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto py-12">
        {/* Header */}
        <div className="mb-12 space-y-2">
          <h1 className="text-4xl font-bold">
            TanStack Table v8 Collection System
          </h1>
          <p className="text-lg text-muted-foreground">
            Reusable headless search, sort, filter, and pagination for any data domain
          </p>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="products" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="products">Products (Grid)</TabsTrigger>
            <TabsTrigger value="patents">Patents (List)</TabsTrigger>
          </TabsList>

          {/* Product Grid Example */}
          <TabsContent value="products">
            <ProductGridView data={mockProducts} />
          </TabsContent>

          {/* Patent List Example */}
          <TabsContent value="patents">
            <PatentListView data={mockPatents} />
          </TabsContent>
        </Tabs>

        {/* Feature Overview */}
        <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3 pt-12 border-t">
          <div className="space-y-2">
            <h3 className="font-semibold text-lg">Global Search</h3>
            <p className="text-sm text-muted-foreground">
              Fuzzy search across all configured &quot;searchable&quot; attributes. Type to filter in real-time.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-lg">Attribute Filtering</h3>
            <p className="text-sm text-muted-foreground">
              Filter by specific fields via select dropdowns. Configuration drives which fields are filterable.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-lg">Single-Column Sorting</h3>
            <p className="text-sm text-muted-foreground">
              Sort ascending/descending by any sortable attribute. Toggle direction via button.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-lg">Client-Side Pagination</h3>
            <p className="text-sm text-muted-foreground">
              Navigate pages with page size controls. Respects filtered counts.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-lg">Dumb UI Components</h3>
            <p className="text-sm text-muted-foreground">
              Reusable SearchInput, FilterSelect, SortSelect, Pagination—zero business logic.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-lg">Type-Safe Domains</h3>
            <p className="text-sm text-muted-foreground">
              Define Product and Patent configs once, use anywhere. Fully typed with TypeScript.
            </p>
          </div>
        </div>

        {/* Architecture Section */}
        <div className="mt-20 space-y-8 pt-12 border-t">
          <h2 className="text-2xl font-bold">Architecture</h2>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Logic Layer */}
            <div className="space-y-3 rounded-lg border p-6 bg-card">
              <h3 className="text-lg font-semibold">Logic Layer</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• useCollectionView hook wraps TanStack Table v8</li>
                <li>• Manages global search, column filters, sorting, pagination</li>
                <li>• Returns state object and handler functions</li>
                <li>• Zero UI—just data management</li>
              </ul>
            </div>

            {/* UI Layer */}
            <div className="space-y-3 rounded-lg border p-6 bg-card">
              <h3 className="text-lg font-semibold">UI Layer</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• SearchInput, FilterSelect, SortSelect, Pagination</li>
                <li>• Dumb components—accept props, fire handlers</li>
                <li>• Styled with Tailwind + design tokens</li>
                <li>• Works with any layout (grid, list, card, custom)</li>
              </ul>
            </div>
          </div>

          {/* Configuration */}
          <div className="space-y-3 rounded-lg border p-6 bg-card">
            <h3 className="text-lg font-semibold">Attribute-Driven Configuration</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Each domain defines an AttributeConfig array. Control searchability, sortability, and filterability per field.
            </p>
            <pre className="bg-muted p-4 rounded text-xs overflow-x-auto">
              {`interface AttributeConfig<T> {
  id: string;
  label: string;
  accessorKey?: keyof T;
  enableGlobalSearch?: boolean;
  enableColumnFilter?: boolean;
  enableSorting?: boolean;
  filterType?: "text" | "select" | "date" | "range";
  filterOptions?: { value: string; label: string }[];
}`}
            </pre>
          </div>

          {/* Reusability */}
          <div className="space-y-3 rounded-lg border p-6 bg-card">
            <h3 className="text-lg font-semibold">Reusability</h3>
            <p className="text-sm text-muted-foreground">
              Same system powers Products (grid), Patents (list), and any future domain. Define config once, reuse everywhere.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
