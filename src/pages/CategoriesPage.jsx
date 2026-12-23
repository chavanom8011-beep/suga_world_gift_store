import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import CategoryIcon from '../components/CategoryIcon';

export default function CategoriesPage() {
  const { categories, products } = useStore();

  const countByCategory = products.reduce((acc, p) => {
    acc[p.categoryId] = (acc[p.categoryId] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="max-w-2xl">
        <span className="text-xs uppercase tracking-[0.18em] text-[#B85A4E] dark:text-[#D9B15F] font-semibold">
          Browse By Department
        </span>
        <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-[#1F1A1C] dark:text-[#F7F0E6]">
          Product{' '}
          <span className="text-[#5A0B16] dark:text-[#EBD08B] italic font-normal">Categories</span>
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#6E6264] dark:text-[#B6A89E] leading-relaxed">
          Explore every gift category available at Suga World Gift Store. New categories and fresh
          seasonal items are added regularly by our store team.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat) => {
          const itemCount = countByCategory[cat.id] || 0;
          return (
            <Link
              key={cat.id}
              to={`/products?category=${encodeURIComponent(cat.id)}`}
              className="group rounded-3xl border border-[#EAE0D5] dark:border-[#D9B15F]/20 glass-card p-7 hover:border-[#C26356]/55 dark:hover:border-[#D9B15F]/55 transition-all flex flex-col justify-between shadow-2xs hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-[#F6E4E1] dark:bg-[#4E060F]/75 dark:border dark:border-[#D9B15F]/35 text-[#5A0B16] dark:text-[#EBD08B] group-hover:scale-105 transition-transform">
                    <CategoryIcon name={cat.icon} className="w-6 h-6" />
                  </div>
                  <span className="rounded-full border border-[#E5D9CD] dark:border-[#D9B15F]/25 glass-soft dark:bg-[#0A0809]/70 px-3 py-1 text-xs font-medium text-[#5A0B16] dark:text-[#EBD08B]">
                    {itemCount} {itemCount === 1 ? 'Product' : 'Products'}
                  </span>
                </div>

                <h2 className="mt-5 font-serif text-2xl font-semibold text-[#1F1A1C] dark:text-[#F7F0E6] group-hover:text-[#5A0B16] dark:group-hover:text-[#EBD08B] transition-colors">
                  {cat.name}
                </h2>
                <p className="mt-2 text-sm text-[#6E6264] dark:text-[#B6A89E] leading-relaxed">
                  {cat.description}
                </p>

                {Array.isArray(cat.subItems) && cat.subItems.length > 0 && (
                  <ul className="mt-4 pt-4 border-t border-[#F2EAE1] dark:border-white/10 space-y-1.5">
                    {cat.subItems.map((sub) => (
                      <li
                        key={sub}
                        className="flex items-center gap-2 text-xs sm:text-sm text-[#4A3F42] dark:text-[#F7F0E6]/85"
                      >
                        <Check className="w-3.5 h-3.5 text-[#B85A4E] dark:text-[#D9B15F] shrink-0" />
                        <span>{sub}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-[#F2EAE1] dark:border-white/5 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.16em] text-[#5A0B16] dark:text-[#D9B15F]">
                <span>Explore Category</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
