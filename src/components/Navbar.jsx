import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
  Search,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
  ShieldCheck,
  MessageCircle,
  Instagram,
  Sun,
  Moon,
} from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';
import { useCart } from '../context/CartContext';
import { useStore } from '../context/StoreContext';
import { useTheme } from '../context/ThemeContext';
import { normalizeExternalUrl } from '../utils/format';
import { buildWhatsAppInquiryUrl } from '../utils/whatsapp';
import CategoryIcon from './CategoryIcon';

export default function Navbar() {
  const { totalItems, setIsDrawerOpen } = useCart();
  const { categories, settings } = useStore();
  const { isDark, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const searchInputRef = useRef(null);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const instagramHref = normalizeExternalUrl(settings.instagramUrl || STORE_CONFIG.instagramUrl);

  useEffect(() => {
    setMobileOpen(false);
    setCategoriesOpen(false);
    setSearchOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    function handleOutsideClick(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setCategoriesOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  function handleSearchSubmit(e) {
    e.preventDefault();
    const trimmed = searchTerm.trim();
    setSearchOpen(false);
    if (trimmed) {
      navigate(`/products?search=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/products');
    }
  }

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors whitespace-nowrap ${
      isActive
        ? 'text-[#5A0B16] dark:text-[#EBD08B] font-semibold'
        : 'text-[#4A3F42] dark:text-[#F7F0E6]/85 hover:text-[#5A0B16] dark:hover:text-[#EBD08B]'
    }`;

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Announcement strip */}
      <div className="bg-[#5A0B16] dark:bg-[#3B050C] border-b border-transparent dark:border-[#D9B15F]/20 px-4 py-1.5 text-center">
        <p className="text-[11px] sm:text-xs tracking-[0.12em] uppercase text-[#FAF6F0] dark:text-[#EBD08B] font-medium truncate">
          {settings.announcementText ||
            'Thoughtfully Wrapped Gifts • Order via WhatsApp or Instagram'}
        </p>
      </div>

      {/* Main navbar */}
      <nav
        aria-label="Primary navigation"
        className="glass-nav backdrop-blur-md border-b border-[#E8DDD2] dark:border-[#D9B15F]/15 transition-colors duration-300"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-3">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-3 shrink-0 group">
            <img
              src={STORE_CONFIG.logoPath}
              alt="Suga World Gift Store Logo"
              className="h-10 w-10 sm:h-11 sm:w-11 rounded-xl object-cover border border-[#E2D4C6] dark:border-[#D9B15F]/40 shadow-2xs group-hover:border-[#5A0B16]/40 dark:group-hover:border-[#EBD08B] transition-colors"
            />
            <div className="leading-tight">
              <span className="block font-serif text-base sm:text-lg font-semibold tracking-wide text-[#1F1A1C] dark:text-[#F7F0E6] group-hover:text-[#5A0B16] dark:group-hover:text-[#EBD08B] transition-colors">
                Suga World
              </span>
              <span className="block text-[10px] uppercase tracking-[0.2em] text-[#8A7770] dark:text-[#D9B15F]/85">
                Gift Store
              </span>
            </div>
          </Link>

          {/* Desktop Center Navigation */}
          <div className="hidden lg:flex items-center gap-7">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/products" className={navLinkClass}>
              All Products
            </NavLink>

            {/* Categories Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setCategoriesOpen((prev) => !prev)}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4A3F42] dark:text-[#F7F0E6]/85 hover:text-[#5A0B16] dark:hover:text-[#EBD08B] transition-colors cursor-pointer py-2"
                aria-expanded={categoriesOpen}
              >
                Categories
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    categoriesOpen ? 'rotate-180 text-[#5A0B16] dark:text-[#EBD08B]' : ''
                  }`}
                />
              </button>

              {categoriesOpen && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-[340px] rounded-2xl border border-[#E8DDD2] dark:border-[#D9B15F]/25 glass-card p-2 shadow-xl z-50">
                  <div className="px-3 py-2 border-b border-[#F2EAE1] dark:border-white/5 mb-1 flex items-center justify-between">
                    <span className="text-[11px] uppercase tracking-[0.16em] text-[#8A7770] dark:text-[#D9B15F] font-semibold">
                      Gift Categories
                    </span>
                    <Link
                      to="/categories"
                      className="text-xs text-[#5A0B16] dark:text-[#B6A89E] hover:underline font-medium"
                    >
                      View all
                    </Link>
                  </div>
                  <div className="max-h-80 overflow-y-auto space-y-0.5">
                    {categories.map((cat) => (
                      <Link
                        key={cat.id}
                        to={`/products?category=${encodeURIComponent(cat.id)}`}
                        className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-[#1F1A1C] dark:text-[#F7F0E6] hover:bg-[#FAF6F0] dark:hover:bg-[#4E060F]/45 hover:text-[#5A0B16] dark:hover:text-[#EBD08B] transition-colors"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F6E4E1] dark:bg-[#1B1517] dark:border dark:border-[#D9B15F]/20 text-[#5A0B16] dark:text-[#D9B15F]">
                          <CategoryIcon name={cat.icon} className="w-4 h-4" />
                        </span>
                        <span className="truncate font-medium">{cat.name}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <NavLink to="/about" className={navLinkClass}>
              About Us
            </NavLink>
            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center gap-1 sm:gap-2">
            {/* Dark / Light Mood Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#E2D4C6] dark:border-[#D9B15F]/30 glass-soft px-2.5 sm:px-3 py-2 min-w-[40px] min-h-[40px] text-xs font-medium text-[#1F1A1C] dark:text-[#EBD08B] hover:border-[#5A0B16]/40 dark:hover:border-[#D9B15F] transition-colors cursor-pointer"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4 text-[#5A0B16]" />}
              <span className="hidden xl:inline">{isDark ? 'Light' : 'Dark'}</span>
            </button>

            {instagramHref && (
              <a
                href={instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Suga World Instagram"
                title="Check posts & order on Instagram"
                className="hidden sm:inline-flex items-center justify-center rounded-full p-2.5 min-w-[40px] min-h-[40px] text-[#4A3F42] dark:text-[#F7F0E6]/85 hover:text-[#5A0B16] dark:hover:text-[#EBD08B] hover:bg-[#FAF6F0] dark:hover:bg-white/5 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
            )}

            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Search gifts"
              className="inline-flex items-center justify-center rounded-full p-2.5 min-w-[40px] min-h-[40px] text-[#4A3F42] dark:text-[#F7F0E6]/85 hover:text-[#5A0B16] dark:hover:text-[#EBD08B] hover:bg-[#FAF6F0] dark:hover:bg-white/5 transition-colors cursor-pointer"
            >
              <Search className="w-5 h-5" />
            </button>

            <Link
              to="/admin"
              aria-label="Admin Dashboard"
              title="Store Owner Admin"
              className="hidden sm:inline-flex items-center justify-center rounded-full p-2.5 min-w-[40px] min-h-[40px] text-[#4A3F42] dark:text-[#F7F0E6]/85 hover:text-[#5A0B16] dark:hover:text-[#EBD08B] hover:bg-[#FAF6F0] dark:hover:bg-white/5 transition-colors"
            >
              <ShieldCheck className="w-5 h-5" />
            </Link>

            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              aria-label={`Open shopping cart with ${totalItems} items`}
              className="relative inline-flex items-center justify-center gap-2 rounded-full border border-[#E2D4C6] dark:border-[#D9B15F]/30 glass-soft px-3 sm:px-4 py-2 min-h-[40px] text-sm font-medium text-[#1F1A1C] dark:text-[#F7F0E6] hover:border-[#5A0B16]/40 dark:hover:border-[#D9B15F] hover:text-[#5A0B16] dark:hover:text-[#EBD08B] transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 text-[#5A0B16] dark:text-[#D9B15F]" />
              <span className="hidden sm:inline">Cart</span>
              <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#5A0B16] dark:bg-[#D9B15F] px-1.5 text-[11px] font-bold text-white dark:text-[#0A0809]">
                {totalItems}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center rounded-full p-2 min-w-[40px] min-h-[40px] text-[#1F1A1C] dark:text-[#F7F0E6] hover:bg-[#FAF6F0] dark:hover:bg-white/5 transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <div className="border-t border-[#E8DDD2] dark:border-[#D9B15F]/15 glass-soft dark:bg-[#110D0F] px-4 sm:px-6 lg:px-8 py-3">
            <form
              onSubmit={handleSearchSubmit}
              className="max-w-3xl mx-auto flex items-center gap-2"
            >
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#8A7770] dark:text-[#D9B15F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search teddy bears, necklaces, bracelets, showpieces..."
                  className="w-full rounded-full border border-[#DFD2C5] dark:border-[#D9B15F]/30 glass-card dark:bg-[#0A0809] pl-10 pr-4 py-2.5 text-sm text-[#1F1A1C] dark:text-[#F7F0E6] placeholder:text-[#8A7770] dark:placeholder:text-[#B6A89E]/60 focus:outline-none focus:border-[#5A0B16] dark:focus:border-[#D9B15F]"
                />
              </div>
              <button
                type="submit"
                className="rounded-full bg-[#5A0B16] dark:bg-[#D9B15F] px-5 py-2.5 text-sm font-semibold text-white dark:text-[#0A0809] hover:bg-[#74101E] dark:hover:bg-[#EBD08B] transition-colors cursor-pointer shrink-0"
              >
                Search
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="rounded-full p-2.5 text-[#6E6264] dark:text-[#B6A89E] hover:text-[#1F1A1C] dark:hover:text-[#F7F0E6] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}

        {/* Mobile Drawer Menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#E8DDD2] dark:border-[#D9B15F]/15 glass-card dark:bg-[#0E0A0C] max-h-[calc(100vh-110px)] overflow-y-auto px-4 py-5 space-y-5 shadow-xl">
            <div className="flex flex-col space-y-1">
              <NavLink
                to="/"
                end
                className="rounded-xl px-3.5 py-3 text-base font-medium text-[#1F1A1C] dark:text-[#F7F0E6] hover:bg-[#FAF6F0] dark:hover:bg-[#1B1517]"
              >
                Home
              </NavLink>
              <NavLink
                to="/products"
                className="rounded-xl px-3.5 py-3 text-base font-medium text-[#1F1A1C] dark:text-[#F7F0E6] hover:bg-[#FAF6F0] dark:hover:bg-[#1B1517]"
              >
                All Products
              </NavLink>
              <NavLink
                to="/categories"
                className="rounded-xl px-3.5 py-3 text-base font-medium text-[#1F1A1C] dark:text-[#F7F0E6] hover:bg-[#FAF6F0] dark:hover:bg-[#1B1517]"
              >
                Categories Overview
              </NavLink>
              <NavLink
                to="/cart"
                className="rounded-xl px-3.5 py-3 text-base font-medium text-[#1F1A1C] dark:text-[#F7F0E6] hover:bg-[#FAF6F0] dark:hover:bg-[#1B1517]"
              >
                Shopping Cart ({totalItems})
              </NavLink>
              <NavLink
                to="/about"
                className="rounded-xl px-3.5 py-3 text-base font-medium text-[#1F1A1C] dark:text-[#F7F0E6] hover:bg-[#FAF6F0] dark:hover:bg-[#1B1517]"
              >
                About Us
              </NavLink>
              <NavLink
                to="/contact"
                className="rounded-xl px-3.5 py-3 text-base font-medium text-[#1F1A1C] dark:text-[#F7F0E6] hover:bg-[#FAF6F0] dark:hover:bg-[#1B1517]"
              >
                Contact Us
              </NavLink>
              <NavLink
                to="/admin"
                className="rounded-xl px-3.5 py-3 text-base font-medium text-[#5A0B16] dark:text-[#EBD08B] hover:bg-[#FAF6F0] dark:hover:bg-[#1B1517] flex items-center gap-2"
              >
                <ShieldCheck className="w-4 h-4" />
                Admin Dashboard
              </NavLink>
            </div>

            <div className="pt-3 border-t border-[#F2EAE1] dark:border-white/10">
              <p className="px-3.5 mb-2 text-xs uppercase tracking-[0.16em] text-[#8A7770] dark:text-[#D9B15F] font-semibold">
                Browse Categories
              </p>
              <div className="grid grid-cols-1 gap-1">
                {categories.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/products?category=${encodeURIComponent(cat.id)}`}
                    className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm text-[#4A3F42] dark:text-[#B6A89E] hover:text-[#5A0B16] dark:hover:text-[#EBD08B] hover:bg-[#FAF6F0] dark:hover:bg-[#1B1517]"
                  >
                    <CategoryIcon name={cat.icon} className="w-4 h-4 text-[#5A0B16] dark:text-[#D9B15F]" />
                    <span>{cat.name}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-[#F2EAE1] dark:border-white/10 flex flex-wrap gap-2.5 px-1">
              <a
                href={buildWhatsAppInquiryUrl({ whatsappNumber: settings.whatsappNumber })}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#5A0B16] dark:bg-[#D9B15F] px-4 py-3 text-sm font-semibold text-white dark:text-[#0A0809]"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
              {instagramHref && (
                <a
                  href={instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-[#E2D4C6] dark:border-[#D9B15F]/35 glass-soft px-4 py-3 text-sm font-semibold text-[#1F1A1C] dark:text-[#F7F0E6]"
                >
                  <Instagram className="w-4 h-4 text-[#5A0B16] dark:text-[#D9B15F]" />
                  Instagram
                </a>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
