import { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';
import EmptyCatalogState from '../components/EmptyCatalogState';
import CategoryIcon from '../components/CategoryIcon';

export default function ProductsPage() {
  const { products, categories, loading, error } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCategory = searchParams.get('category') || 'all';
  const initialSearch = searchParams.get('search') || '';

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [sortBy, setSortBy] = useState('newest');
  const [inStockOnly, setInStockOnly] = useState(false);

  useEffect(() => {
    setSelectedCategory(searchParams.get('category') || 'all');
    setSearchQuery(searchParams.get('search') || '');
  }, [searchParams]);

  const categoryNameMap = useMemo(
    () => new Map(categories.map((cat) => [cat.id, cat.name])),
    [categories]
  );

  const activeCategoryObj = categories.find((c) => c.id === selectedCategory);

  function handleCategoryChange(catId) {
    setSelectedCategory(catId);
    const next = new URLSearchParams(searchParams);
    if (catId === 'all') {
      next.delete('category');
    } else {
      next.set('category', catId);
    }
    setSearchParams(next);
  }

  function handleSearchChange(val) {
    setSearchQuery(val);
    const next = new URLSearchParams(searchParams);
    if (val.trim()) {
      next.set('search', val.trim());
    } else {
      next.delete('search');
    }
    setSearchParams(next, { replace: true });
  }

  function clearFilters() {
    setSelectedCategory('all');
    setSearchQuery('');
    setInStockOnly(false);
    setSortBy('newest');
    setSearchParams({});
  }

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = products.filter((p) => {
      if (selectedCategory !== 'all' && p.categoryId !== selectedCategory) return false;
      if (inStockOnly && !p.inStock) return false;
      if (q) {
        const catName = (categoryNameMap.get(p.categoryId) || p.categoryName || '').toLowerCase();
        const matches =
          p.name.toLowerCase().includes(q) ||
          (p.description || '').toLowerCase().includes(q) ||
          (p.sku || '').toLowerCase().includes(q) ||
          catName.includes(q);
        if (!matches) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'featured') {
      list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
    }
    return list;
  }, [products, selectedCategory, searchQuery, inStockOnly, sortBy, categoryNameMap]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="border-b border-[#E8DDD2] dark:border-[#D9B15F]/15 pb-8">
        <span className="text-xs uppercase tracking-[0.18em] text-[#B85A4E] dark:text-[#D9B15F] font-semibold">
          Suga World Gift Catalog
        </span>
        <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-[#1F1A1C] dark:text-[#F7F0E6]">
          {activeCategoryObj ? activeCategoryObj.name : 'All Gift Products'}
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-[#6E6264] dark:text-[#B6A89E] max-w-2xl">
          {activeCategoryObj
            ? activeCategoryObj.description
            : 'Browse every gift across soft toys, showpieces, kitchen & home items, bracelets, necklaces, and special gifts.'}
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="mt-6 flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
        <button
          type="button"
          onClick={() => handleCategoryChange('all')}
          className={`shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
            selectedCategory === 'all'
              ? 'bg-[#5A0B16] dark:bg-[#D9B15F] text-white dark:text-[#0A0809] font-semibold'
              : 'border border-[#E2D4C6] dark:border-[#D9B15F]/20 glass-card text-[#1F1A1C] dark:text-[#F7F0E6] hover:border-[#5A0B16]/50 dark:hover:border-[#D9B15F]/50'
          }`}
        >
          All Gifts ({products.length})
        </button>

        {categories.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCategoryChange(cat.id)}
              className={`shrink-0 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-[#5A0B16] dark:bg-[#D9B15F] text-white dark:text-[#0A0809] font-semibold'
                  : 'border border-[#E2D4C6] dark:border-[#D9B15F]/20 glass-card text-[#1F1A1C] dark:text-[#F7F0E6] hover:border-[#5A0B16]/50 dark:hover:border-[#D9B15F]/50'
              }`}
            >
              <CategoryIcon name={cat.icon} className="w-3.5 h-3.5" />
              {cat.name}
            </button>
          );
        })}
      </div>

      {/* Search & Sort Toolbar */}
      <div className="mt-5 flex flex-col md:flex-row md:items-center justify-between gap-3 rounded-2xl border border-[#EAE0D5] dark:border-white/10 glass-card p-3.5 sm:p-4 shadow-2xs">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#8A7770] dark:text-[#D9B15F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Search by product name, ID, or keyword..."
            className="w-full rounded-xl border border-[#E5D9CD] dark:border-white/10 glass-input pl-10 pr-9 py-2.5 text-sm text-[#1F1A1C] dark:text-[#F7F0E6] placeholder:text-[#8A7770] dark:placeholder:text-[#B6A89E]/60 focus:outline-none focus:border-[#5A0B16] dark:focus:border-[#D9B15F]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => handleSearchChange('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8A7770] dark:text-[#B6A89E] hover:text-[#1F1A1C] dark:hover:text-[#F7F0E6] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#4A3F42] dark:text-[#B6A89E] cursor-pointer select-none px-2">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
              className="h-4 w-4 rounded accent-[#5A0B16] dark:accent-[#D9B15F]"
            />
            In Stock Only
          </label>

          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-[#5A0B16] dark:text-[#D9B15F]" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
              className="rounded-xl border border-[#E5D9CD] dark:border-white/10 glass-input px-3.5 py-2.5 text-xs sm:text-sm text-[#1F1A1C] dark:text-[#F7F0E6] focus:outline-none focus:border-[#5A0B16] dark:focus:border-[#D9B15F]"
            >
              <option value="newest">Latest Arrivals</option>
              <option value="featured">Featured First</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="mt-5 flex items-center justify-between text-xs sm:text-sm text-[#6E6264] dark:text-[#B6A89E]">
        <p>
          Showing{' '}
          <span className="text-[#1F1A1C] dark:text-[#F7F0E6] font-semibold">
            {filteredProducts.length}
          </span>{' '}
          {filteredProducts.length === 1 ? 'product' : 'products'}
        </p>
        {(selectedCategory !== 'all' || searchQuery || inStockOnly) && (
          <button
            type="button"
            onClick={clearFilters}
            className="text-[#5A0B16] dark:text-[#EBD08B] font-medium hover:underline cursor-pointer"
          >
            Reset filters
          </button>
        )}
      </div>

      {error && (
        <div className="mt-6 rounded-2xl border border-red-200 dark:border-[#C98276]/40 bg-red-50 dark:bg-[#2E0409]/50 p-4 text-sm text-red-800 dark:text-[#F7F0E6]">
          {error}
        </div>
      )}

      {/* Product Grid or Empty State */}
      <div className="mt-6">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <div
                key={n}
                className="rounded-2xl border border-[#EAE0D5] dark:border-white/10 glass-card p-4 animate-pulse space-y-4"
              >
                <div className="aspect-[4/5] rounded-xl bg-[#F2EAE1] dark:bg-[#1B1517]" />
                <div className="h-3 w-1/2 rounded bg-[#F2EAE1] dark:bg-[#1B1517]" />
                <div className="h-5 w-3/4 rounded bg-[#F2EAE1] dark:bg-[#1B1517]" />
                <div className="h-10 w-full rounded-full bg-[#F2EAE1] dark:bg-[#1B1517]" />
              </div>
            ))}
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                categoryLabel={categoryNameMap.get(product.categoryId)}
              />
            ))}
          </div>
        ) : (
          <EmptyCatalogState
            title={
              searchQuery
                ? `No gifts found for "${searchQuery}"`
                : activeCategoryObj
                  ? `${activeCategoryObj.name} — Coming Soon`
                  : 'No Products Added Yet'
            }
            description={
              searchQuery
                ? 'Try a different keyword or browse all gift categories. You can also ask our store owner directly on WhatsApp or Instagram.'
                : 'No actual products have been published in this category yet. Store inventory, photos, and real prices are managed by the store owner.'
            }
            categoryName={activeCategoryObj?.name || ''}
            showClearFilter={selectedCategory !== 'all' || Boolean(searchQuery) || inStockOnly}
            onClearFilter={clearFilters}
          />
        )}
      </div>
    </div>
  );
}
