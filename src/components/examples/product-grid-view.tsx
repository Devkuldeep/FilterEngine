"use client";

import Image from "next/image";
import { useState } from "react";
import { useCollectionView } from "@/hooks/use-collection-view";
import { productConfig, type Product } from "@/lib/domains/product";
import { SearchInput } from "@/components/collection/search-input";
import { SortSelect } from "@/components/collection/sort-select";
import { FilterSelect } from "@/components/collection/filter-select";
import { CollectionPagination } from "@/components/collection/collection-pagination";
import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";

interface ProductGridViewProps {
  data: Product[];
}

export function ProductGridView({ data }: ProductGridViewProps) {
  const { state, handlers, rows, pageCount } = useCollectionView(
    data,
    productConfig
  );

  const categoryAttr = productConfig.attributes.find(
    (a) => a.id === "category"
  );
  const ratingAttr = productConfig.attributes.find((a) => a.id === "rating");

  const categoryFilter = state.columnFilters.find((f) => f.id === "category");
  const ratingFilter = state.columnFilters.find((f) => f.id === "rating");

  return (
    <div className="w-full space-y-6">
      {/* Header */}
      <div className="space-y-4">
        <div>
          <h1 className="text-3xl font-bold">Product Catalog</h1>
          <p className="text-muted-foreground">
            Browse {state.counts.total} products
          </p>
        </div>

        {/* Search & Controls */}
        <div className="flex flex-col gap-4 bg-muted/50 p-4 rounded-lg">
          <SearchInput
            placeholder={productConfig.searchPlaceholder}
            value={state.globalSearch}
            onChange={handlers.setGlobalSearch}
          />

          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <SortSelect
              attributes={productConfig.attributes}
              sortId={state.sorting.id}
              sortDesc={state.sorting.desc || false}
              onChange={handlers.setSorting}
            />

            {categoryAttr && (
              <FilterSelect<Product>
                attribute={categoryAttr}
                value={
                  (categoryFilter?.value as string | null) || null
                }
                onChange={(val) => handlers.setColumnFilter("category", val)}
              />
            )}

            {ratingAttr && (
              <FilterSelect<Product>
                attribute={ratingAttr}
                value={
                  (ratingFilter?.value as string | null) || null
                }
                onChange={(val) => handlers.setColumnFilter("rating", val)}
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

      {/* Grid */}
      {rows.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {rows.map((row) => {
              const product = row.original;
              return (
                <div
                  key={product.id}
                  className="group rounded-lg border bg-card overflow-hidden hover:shadow-lg transition-all duration-300"
                >
                  {/* Image */}
                  <div className="relative w-full h-48 bg-muted overflow-hidden">
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {!product.inStock && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <span className="text-white font-semibold">
                          Out of Stock
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-4 space-y-3">
                    {/* Category badge */}
                    <div>
                      <span className="inline-block px-2 py-1 text-xs rounded-full bg-secondary text-secondary-foreground">
                        {productConfig.attributes
                          .find((a) => a.id === "category")
                          ?.filterOptions?.find(
                            (o) => o.value === product.category
                          )?.label || product.category}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-semibold line-clamp-2">
                      {product.name}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {product.description}
                    </p>

                    {/* Rating */}
                    <div className="flex items-center gap-1">
                      <div className="flex">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3 h-3 ${i < Math.floor(product.rating)
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-muted-foreground"
                              }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {product.rating.toFixed(1)}
                      </span>
                    </div>

                    {/* Price */}
                    <div className="flex items-baseline justify-between">
                      <span className="text-2xl font-bold">
                        ${product.price.toFixed(2)}
                      </span>
                    </div>

                    {/* CTA */}
                    <Button
                      className="w-full"
                      disabled={!product.inStock}
                    >
                      {product.inStock ? "Add to Cart" : "Unavailable"}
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
            onPageSizeChange={() => { }}
          />
        </>
      ) : (
        <div className="py-20 text-center text-muted-foreground">
          <p className="text-lg">No products found</p>
          <p className="text-sm">Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  );
}
