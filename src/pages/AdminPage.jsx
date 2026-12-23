import { useState, useEffect } from 'react';
import {
  ShieldCheck,
  LogOut,
  Plus,
  Pencil,
  Trash2,
  Star,
  Package,
  Layers,
  Settings,
  Upload,
  X,
  CheckCircle2,
  AlertTriangle,
  Loader2,
  Copy,
  Check,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useStore } from '../context/StoreContext';
import {
  createProduct,
  updateProduct,
  deleteProduct,
  saveCategory,
  deleteCategory,
  updateStoreSettings,
  uploadProductImage,
} from '../services/storeService';
import { formatPrice, slugify } from '../utils/format';

const EMPTY_PRODUCT_FORM = {
  name: '',
  sku: '',
  categoryId: 'soft-toys-teddy-bears',
  price: '',
  description: '',
  images: [],
  inStock: true,
  featured: false,
};

const EMPTY_CATEGORY_FORM = {
  id: '',
  name: '',
  description: '',
  subItemsText: '',
  icon: 'Gift',
  order: 7,
};

const ICON_OPTIONS = ['Heart', 'Sparkles', 'Home', 'Watch', 'Gem', 'Gift', 'Star', 'Package', 'Crown'];

export default function AdminPage() {
  const { user, isAdmin, loading: authLoading, isFirebaseConfigured, loginWithEmail, loginWithGoogle, logout } =
    useAuth();
  const { products, categories, settings, refreshStoreData } = useStore();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);
  const [copiedUid, setCopiedUid] = useState(false);

  const [activeTab, setActiveTab] = useState('products');
  const [statusBanner, setStatusBanner] = useState(null);

  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState(null);
  const [productForm, setProductForm] = useState(EMPTY_PRODUCT_FORM);
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [uploadingImages, setUploadingImages] = useState(false);
  const [savingProduct, setSavingProduct] = useState(false);
  const [adminSearch, setAdminSearch] = useState('');

  const [categoryModalOpen, setCategoryModalOpen] = useState(false);
  const [categoryForm, setCategoryForm] = useState(EMPTY_CATEGORY_FORM);
  const [savingCategory, setSavingCategory] = useState(false);

  const [settingsForm, setSettingsForm] = useState({
    instagramUrl: '',
    whatsappNumber: '917043832575',
    announcementText: '',
    storeEmail: '',
    storeAddress: '',
  });
  const [savingSettings, setSavingSettings] = useState(false);

  useEffect(() => {
    setSettingsForm({
      instagramUrl: settings.instagramUrl || '',
      whatsappNumber: settings.whatsappNumber || '917043832575',
      announcementText: settings.announcementText || '',
      storeEmail: settings.storeEmail || '',
      storeAddress: settings.storeAddress || '',
    });
  }, [settings]);

  function notify(type, text) {
    setStatusBanner({ type, text });
    setTimeout(() => {
      setStatusBanner((curr) => (curr?.text === text ? null : curr));
    }, 5000);
  }

  async function handleEmailLogin(e) {
    e.preventDefault();
    setAuthError('');
    setAuthBusy(true);
    try {
      await loginWithEmail(email, password);
    } catch (err) {
      setAuthError(err.message || 'Sign in failed. Please verify your email and password.');
    } finally {
      setAuthBusy(false);
    }
  }

  async function handleGoogleLogin() {
    setAuthError('');
    setAuthBusy(true);
    try {
      await loginWithGoogle();
    } catch (err) {
      setAuthError(err.message || 'Google Sign-In failed.');
    } finally {
      setAuthBusy(false);
    }
  }

  function openCreateProduct() {
    setEditingProductId(null);
    setProductForm({
      ...EMPTY_PRODUCT_FORM,
      categoryId: categories[0]?.id || 'soft-toys-teddy-bears',
    });
    setImageUrlInput('');
    setProductModalOpen(true);
  }

  function openEditProduct(prod) {
    setEditingProductId(prod.id);
    setProductForm({
      name: prod.name || '',
      sku: prod.sku || '',
      categoryId: prod.categoryId || categories[0]?.id || 'other-gifts',
      price: String(prod.price ?? ''),
      description: prod.description || '',
      images: Array.isArray(prod.images) ? [...prod.images] : [],
      inStock: prod.inStock !== false,
      featured: Boolean(prod.featured),
    });
    setImageUrlInput('');
    setProductModalOpen(true);
  }

  async function handleImageFileUpload(e) {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setUploadingImages(true);
    try {
      const folder = editingProductId || slugify(productForm.name) || 'items';
      const uploadedUrls = await Promise.all(files.map((f) => uploadProductImage(f, folder)));
      setProductForm((prev) => ({
        ...prev,
        images: [...prev.images, ...uploadedUrls],
      }));
      notify('success', `${uploadedUrls.length} image(s) uploaded to Firebase Storage.`);
    } catch (err) {
      notify('error', err.message || 'Image upload failed. Check Firebase Storage rules.');
    } finally {
      setUploadingImages(false);
      e.target.value = '';
    }
  }

  function addImageUrl() {
    const trimmed = imageUrlInput.trim();
    if (!trimmed) return;
    setProductForm((prev) => ({
      ...prev,
      images: [...prev.images, trimmed],
    }));
    setImageUrlInput('');
  }

  function removeProductImage(index) {
    setProductForm((prev) => ({
      ...prev,
      images: prev.images.filter((_, idx) => idx !== index),
    }));
  }

  async function handleSaveProduct(e) {
    e.preventDefault();
    if (!productForm.name.trim()) {
      notify('error', 'Product name is required.');
      return;
    }
    const numericPrice = Number(productForm.price);
    if (!Number.isFinite(numericPrice) || numericPrice < 0) {
      notify('error', 'Please enter a valid non-negative product price.');
      return;
    }

    setSavingProduct(true);
    try {
      const cat = categories.find((c) => c.id === productForm.categoryId);
      const payload = {
        ...productForm,
        price: numericPrice,
        categoryName: cat?.name || '',
      };

      if (editingProductId) {
        await updateProduct(editingProductId, payload);
        notify('success', `Updated "${productForm.name}".`);
      } else {
        await createProduct(payload);
        notify('success', `Added "${productForm.name}" to the catalog.`);
      }
      setProductModalOpen(false);
      await refreshStoreData();
    } catch (err) {
      notify('error', err.message || 'Could not save product.');
    } finally {
      setSavingProduct(false);
    }
  }

  async function handleQuickToggle(prod, field) {
    try {
      await updateProduct(prod.id, {
        ...prod,
        [field]: !prod[field],
      });
      await refreshStoreData();
    } catch (err) {
      notify('error', err.message || 'Failed to update product.');
    }
  }

  async function handleDeleteProduct(prod) {
    if (!window.confirm(`Delete "${prod.name}" permanently from Suga World?`)) return;
    try {
      await deleteProduct(prod.id);
      notify('success', `Deleted "${prod.name}".`);
      await refreshStoreData();
    } catch (err) {
      notify('error', err.message || 'Failed to delete product.');
    }
  }

  function openCreateCategory() {
    setCategoryForm({
      ...EMPTY_CATEGORY_FORM,
      order: categories.length + 1,
    });
    setCategoryModalOpen(true);
  }

  function openEditCategory(cat) {
    setCategoryForm({
      id: cat.id,
      name: cat.name || '',
      description: cat.description || '',
      subItemsText: Array.isArray(cat.subItems) ? cat.subItems.join(', ') : '',
      icon: cat.icon || 'Gift',
      order: cat.order || 1,
    });
    setCategoryModalOpen(true);
  }

  async function handleSaveCategory(e) {
    e.preventDefault();
    if (!categoryForm.name.trim()) return;
    setSavingCategory(true);
    try {
      const subItems = categoryForm.subItemsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      await saveCategory({
        id: categoryForm.id || slugify(categoryForm.name),
        name: categoryForm.name,
        shortName: categoryForm.name,
        description: categoryForm.description,
        subItems,
        icon: categoryForm.icon,
        order: Number(categoryForm.order) || 99,
      });
      setCategoryModalOpen(false);
      notify('success', `Category "${categoryForm.name}" saved.`);
      await refreshStoreData();
    } catch (err) {
      notify('error', err.message || 'Failed to save category.');
    } finally {
      setSavingCategory(false);
    }
  }

  async function handleDeleteCategory(cat) {
    if (!window.confirm(`Remove category "${cat.name}"? Products in it will remain in Firestore.`)) {
      return;
    }
    try {
      await deleteCategory(cat.id);
      notify('success', `Removed category "${cat.name}".`);
      await refreshStoreData();
    } catch (err) {
      notify('error', err.message || 'Failed to remove category.');
    }
  }

  async function handleSaveSettings(e) {
    e.preventDefault();
    setSavingSettings(true);
    try {
      await updateStoreSettings(settingsForm);
      await refreshStoreData();
      notify('success', 'Store settings updated.');
    } catch (err) {
      notify('error', err.message || 'Failed to update store settings.');
    } finally {
      setSavingSettings(false);
    }
  }

  if (!isFirebaseConfigured) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="rounded-3xl border border-[#EAE0D5] glass-card p-7 sm:p-10 space-y-5 shadow-xs">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F6E4E1] text-[#5A0B16]">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h1 className="font-serif text-3xl font-semibold text-[#1F1A1C]">
            Connect Firebase to Enable Admin Dashboard
          </h1>
          <p className="text-sm sm:text-base text-[#6E6264] leading-relaxed">
            No Firebase credentials are configured in <code className="text-[#5A0B16]">.env</code>{' '}
            yet. Follow these steps to connect your free Firebase Spark project:
          </p>
          <ol className="list-decimal list-inside space-y-2 text-sm text-[#3A3032]">
            <li>
              Copy <code className="text-[#5A0B16]">.env.example</code> to{' '}
              <code className="text-[#5A0B16]">.env</code> and add your Firebase Web App keys.
            </li>
            <li>Enable Email/Password (or Google) sign-in in Firebase Authentication.</li>
            <li>
              Create a Cloud Firestore database and deploy{' '}
              <code className="text-[#5A0B16]">firestore.rules</code>.
            </li>
            <li>Enable Firebase Storage for uploading product photos.</li>
            <li>
              Add your admin user UID document at{' '}
              <code className="text-[#5A0B16]">admins/&lt;YOUR_UID&gt;</code> with{' '}
              <code className="text-[#5A0B16]">{'{ active: true }'}</code>.
            </li>
          </ol>
        </div>
      </div>
    );
  }

  if (authLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-[#5A0B16]" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-md mx-auto px-4 py-14 sm:py-20">
        <div className="rounded-3xl border border-[#EAE0D5] glass-card p-7 sm:p-9 shadow-lg space-y-6">
          <div className="text-center space-y-2">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F6E4E1] text-[#5A0B16]">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h1 className="font-serif text-3xl font-semibold text-[#1F1A1C]">Store Owner Login</h1>
            <p className="text-sm text-[#6E6264]">
              Sign in with your authorized admin account to manage products, photos, and prices.
            </p>
          </div>

          {authError && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-800">
              {authError}
            </div>
          )}

          <form onSubmit={handleEmailLogin} className="space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="block text-xs uppercase tracking-[0.14em] text-[#6E6264] mb-1.5"
              >
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="owner@sugaworld.com"
                className="w-full rounded-xl border border-[#DFD2C5] glass-soft px-4 py-3 text-sm text-[#1F1A1C] focus:outline-none focus:border-[#5A0B16]"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs uppercase tracking-[0.14em] text-[#6E6264] mb-1.5"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-[#DFD2C5] glass-soft px-4 py-3 text-sm text-[#1F1A1C] focus:outline-none focus:border-[#5A0B16]"
              />
            </div>

            <button
              type="submit"
              disabled={authBusy}
              className="w-full rounded-full bg-[#5A0B16] py-3.5 text-sm font-semibold text-white hover:bg-[#74101E] transition-colors cursor-pointer disabled:opacity-60"
            >
              {authBusy ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          <div className="relative flex items-center justify-center">
            <span className="border-t border-[#E8DDD2] w-full" />
            <span className="glass-card px-3 text-xs text-[#8A7770] uppercase">or</span>
            <span className="border-t border-[#E8DDD2] w-full" />
          </div>

          <button
            type="button"
            disabled={authBusy}
            onClick={handleGoogleLogin}
            className="w-full rounded-full border border-[#DFD2C5] glass-soft py-3 text-sm font-medium text-[#1F1A1C] hover:border-[#5A0B16] hover:text-[#5A0B16] transition-colors cursor-pointer"
          >
            Continue with Google
          </button>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16">
        <div className="rounded-3xl border border-red-200 glass-card p-7 sm:p-9 space-y-4 shadow-sm">
          <div className="flex items-center gap-3 text-[#B85A4E]">
            <AlertTriangle className="w-6 h-6 shrink-0" />
            <h1 className="font-serif text-2xl font-semibold text-[#1F1A1C]">
              Admin Authorization Required
            </h1>
          </div>
          <p className="text-sm text-[#6E6264] leading-relaxed">
            Signed in as <strong className="text-[#1F1A1C]">{user.email}</strong>, but this account
            is not registered in the Firestore <code className="text-[#5A0B16]">admins</code>{' '}
            collection.
          </p>
          <div className="rounded-xl border border-[#EAE0D5] glass-soft p-3.5 flex items-center justify-between gap-2">
            <code className="text-xs text-[#5A0B16] break-all">admins/{user.uid}</code>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(user.uid);
                setCopiedUid(true);
                setTimeout(() => setCopiedUid(false), 2000);
              }}
              className="shrink-0 inline-flex items-center gap-1 rounded-lg border border-[#DFD2C5] glass-card px-2.5 py-1 text-xs text-[#1F1A1C] hover:border-[#5A0B16] cursor-pointer"
            >
              {copiedUid ? (
                <Check className="w-3.5 h-3.5 text-emerald-600" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              {copiedUid ? 'Copied UID' : 'Copy UID'}
            </button>
          </div>
          <p className="text-xs text-[#6E6264]">
            In Firebase Console → Firestore Database, create a document in collection{' '}
            <code className="text-[#5A0B16]">admins</code> with Document ID equal to your UID above
            and field <code className="text-[#5A0B16]">active: true</code>, then refresh this page.
          </p>
          <button
            type="button"
            onClick={logout}
            className="inline-flex items-center gap-2 rounded-full border border-[#DFD2C5] px-5 py-2.5 text-sm text-[#1F1A1C] hover:border-[#5A0B16] cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </div>
    );
  }

  const categoryNameMap = new Map(categories.map((c) => [c.id, c.name]));
  const filteredAdminProducts = products.filter((p) => {
    const q = adminSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      (p.sku || '').toLowerCase().includes(q) ||
      (categoryNameMap.get(p.categoryId) || '').toLowerCase().includes(q)
    );
  });

  const featuredCount = products.filter((p) => p.featured).length;
  const outOfStockCount = products.filter((p) => !p.inStock).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E8DDD2] pb-6">
        <div>
          <span className="text-xs uppercase tracking-[0.18em] text-[#B85A4E] font-semibold">
            Suga World Store Management
          </span>
          <h1 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#1F1A1C]">
            Admin Dashboard
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-[#6E6264]">
            Signed in as <span className="text-[#5A0B16] font-medium">{user.email}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={openCreateProduct}
            className="inline-flex items-center gap-2 rounded-full bg-[#5A0B16] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#74101E] transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Add Product
          </button>
          <button
            type="button"
            onClick={logout}
            className="inline-flex items-center gap-2 rounded-full border border-[#DFD2C5] glass-card px-4 py-2.5 text-sm text-[#1F1A1C] hover:border-[#5A0B16] cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </div>

      {statusBanner && (
        <div
          className={`rounded-2xl border px-4 py-3 text-sm flex items-center justify-between gap-3 ${
            statusBanner.type === 'error'
              ? 'border-red-200 bg-red-50 text-red-800'
              : 'border-emerald-200 bg-emerald-50 text-emerald-800'
          }`}
        >
          <span className="flex items-center gap-2">
            {statusBanner.type === 'error' ? (
              <AlertTriangle className="w-4 h-4 shrink-0" />
            ) : (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            )}
            {statusBanner.text}
          </span>
          <button type="button" onClick={() => setStatusBanner(null)} className="cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Products', value: products.length },
          { label: 'Featured Gifts', value: featuredCount },
          { label: 'Out of Stock', value: outOfStockCount },
          { label: 'Active Categories', value: categories.length },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-[#EAE0D5] glass-card p-5 shadow-2xs"
          >
            <p className="text-xs uppercase tracking-[0.14em] text-[#6E6264]">{stat.label}</p>
            <p className="mt-2 font-serif text-3xl font-semibold text-[#5A0B16]">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-[#E8DDD2] pb-3">
        {[
          { id: 'products', label: 'Products', icon: Package },
          { id: 'categories', label: 'Categories', icon: Layers },
          { id: 'settings', label: 'Store Settings', icon: Settings },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                active
                  ? 'bg-[#5A0B16] text-white font-semibold'
                  : 'glass-card text-[#6E6264] border border-[#E2D4C6] hover:text-[#1F1A1C]'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: PRODUCTS */}
      {activeTab === 'products' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <input
              type="search"
              value={adminSearch}
              onChange={(e) => setAdminSearch(e.target.value)}
              placeholder="Filter products by name, ID, or category..."
              className="w-full sm:max-w-sm rounded-xl border border-[#DFD2C5] glass-card px-4 py-2.5 text-sm text-[#1F1A1C] focus:outline-none focus:border-[#5A0B16]"
            />
            <p className="text-xs text-[#6E6264]">{filteredAdminProducts.length} product(s) shown</p>
          </div>

          {filteredAdminProducts.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-[#D8C7B8] glass-card p-10 text-center space-y-3">
              <p className="font-serif text-2xl text-[#1F1A1C]">No products found</p>
              <p className="text-sm text-[#6E6264]">
                Click &ldquo;Add Product&rdquo; to upload photos, set real prices, and publish your
                first gift item.
              </p>
              <button
                type="button"
                onClick={openCreateProduct}
                className="inline-flex items-center gap-2 rounded-full bg-[#5A0B16] px-6 py-2.5 text-sm font-semibold text-white cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Add First Product
              </button>
            </div>
          ) : (
            <div className="grid gap-3">
              {filteredAdminProducts.map((prod) => (
                <div
                  key={prod.id}
                  className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-2xl border border-[#EAE0D5] glass-card p-4 shadow-2xs"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="h-16 w-16 shrink-0 rounded-xl overflow-hidden glass-soft border border-[#EAE0D5]">
                      {prod.images?.[0] ? (
                        <img
                          src={prod.images[0]}
                          alt={prod.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="h-full w-full flex items-center justify-center text-xs text-[#8A7770]">
                          No Img
                        </div>
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="font-serif text-lg font-semibold text-[#1F1A1C] truncate">
                        {prod.name}
                      </p>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#6E6264]">
                        <span className="text-[#5A0B16] font-semibold">
                          {formatPrice(prod.price)}
                        </span>
                        <span>• {categoryNameMap.get(prod.categoryId) || prod.categoryId}</span>
                        <span className="font-mono">• ID: {prod.sku || prod.id.slice(0, 6)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleQuickToggle(prod, 'inStock')}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-medium border cursor-pointer transition-colors ${
                        prod.inStock
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                          : 'border-rose-200 bg-rose-50 text-rose-700'
                      }`}
                    >
                      {prod.inStock ? 'In Stock' : 'Out of Stock'}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleQuickToggle(prod, 'featured')}
                      className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-medium border cursor-pointer transition-colors ${
                        prod.featured
                          ? 'border-[#B98732] bg-[#FAF3E6] text-[#8E641D]'
                          : 'border-[#E2D4C6] glass-soft text-[#6E6264]'
                      }`}
                    >
                      <Star className={`w-3.5 h-3.5 ${prod.featured ? 'fill-[#B98732]' : ''}`} />
                      {prod.featured ? 'Featured' : 'Standard'}
                    </button>

                    <button
                      type="button"
                      onClick={() => openEditProduct(prod)}
                      aria-label={`Edit ${prod.name}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#DFD2C5] glass-soft px-3.5 py-1.5 text-xs text-[#1F1A1C] hover:border-[#5A0B16] cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDeleteProduct(prod)}
                      aria-label={`Delete ${prod.name}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-3.5 py-1.5 text-xs text-rose-700 hover:bg-rose-600 hover:text-white cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: CATEGORIES */}
      {activeTab === 'categories' && (
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[#6E6264]">
              Manage existing gift departments or add new categories for upcoming collections.
            </p>
            <button
              type="button"
              onClick={openCreateCategory}
              className="inline-flex items-center gap-2 rounded-full bg-[#5A0B16] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#74101E] cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              New Category
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="rounded-2xl border border-[#EAE0D5] glass-card p-5 flex flex-col justify-between gap-4 shadow-2xs"
              >
                <div>
                  <span className="text-xs font-mono text-[#B85A4E]">
                    #{cat.order} • {cat.id}
                  </span>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-[#1F1A1C]">
                    {cat.name}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#6E6264] leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                <div className="flex items-center gap-2 pt-3 border-t border-[#F2EAE1]">
                  <button
                    type="button"
                    onClick={() => openEditCategory(cat)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#DFD2C5] px-3.5 py-1.5 text-xs text-[#1F1A1C] hover:border-[#5A0B16] cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteCategory(cat)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 px-3.5 py-1.5 text-xs text-rose-700 hover:bg-rose-50 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: STORE SETTINGS */}
      {activeTab === 'settings' && (
        <form
          onSubmit={handleSaveSettings}
          className="max-w-2xl rounded-3xl border border-[#EAE0D5] glass-card p-6 sm:p-8 space-y-5 shadow-xs"
        >
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#1F1A1C]">
              Store Channels &amp; Identity Settings
            </h2>
            <p className="mt-1 text-sm text-[#6E6264]">
              Update your Instagram link, WhatsApp number, and announcement banner across the whole
              website.
            </p>
          </div>

          <div>
            <label
              htmlFor="setting-instagram"
              className="block text-xs uppercase tracking-[0.14em] text-[#6E6264] mb-1.5"
            >
              Instagram Profile URL
            </label>
            <input
              id="setting-instagram"
              type="url"
              value={settingsForm.instagramUrl}
              onChange={(e) => setSettingsForm((s) => ({ ...s, instagramUrl: e.target.value }))}
              placeholder="https://www.instagram.com/sugagiftstore.a1?knvt=c2g2Z3Bub2tzbXMy"
              className="w-full rounded-xl border border-[#DFD2C5] glass-soft px-4 py-3 text-sm text-[#1F1A1C] focus:outline-none focus:border-[#5A0B16]"
            />
          </div>

          <div>
            <label
              htmlFor="setting-whatsapp"
              className="block text-xs uppercase tracking-[0.14em] text-[#6E6264] mb-1.5"
            >
              WhatsApp Number (digits with country code)
            </label>
            <input
              id="setting-whatsapp"
              type="text"
              value={settingsForm.whatsappNumber}
              onChange={(e) => setSettingsForm((s) => ({ ...s, whatsappNumber: e.target.value }))}
              className="w-full rounded-xl border border-[#DFD2C5] glass-soft px-4 py-3 text-sm text-[#1F1A1C] focus:outline-none focus:border-[#5A0B16]"
            />
          </div>

          <div>
            <label
              htmlFor="setting-announcement"
              className="block text-xs uppercase tracking-[0.14em] text-[#6E6264] mb-1.5"
            >
              Top Announcement Banner Text
            </label>
            <input
              id="setting-announcement"
              type="text"
              value={settingsForm.announcementText}
              onChange={(e) =>
                setSettingsForm((s) => ({ ...s, announcementText: e.target.value }))
              }
              className="w-full rounded-xl border border-[#DFD2C5] glass-soft px-4 py-3 text-sm text-[#1F1A1C] focus:outline-none focus:border-[#5A0B16]"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="setting-email"
                className="block text-xs uppercase tracking-[0.14em] text-[#6E6264] mb-1.5"
              >
                Store Email (Optional)
              </label>
              <input
                id="setting-email"
                type="email"
                value={settingsForm.storeEmail}
                onChange={(e) => setSettingsForm((s) => ({ ...s, storeEmail: e.target.value }))}
                className="w-full rounded-xl border border-[#DFD2C5] glass-soft px-4 py-3 text-sm text-[#1F1A1C] focus:outline-none focus:border-[#5A0B16]"
              />
            </div>

            <div>
              <label
                htmlFor="setting-address"
                className="block text-xs uppercase tracking-[0.14em] text-[#6E6264] mb-1.5"
              >
                Store City / Address (Optional)
              </label>
              <input
                id="setting-address"
                type="text"
                value={settingsForm.storeAddress}
                onChange={(e) => setSettingsForm((s) => ({ ...s, storeAddress: e.target.value }))}
                className="w-full rounded-xl border border-[#DFD2C5] glass-soft px-4 py-3 text-sm text-[#1F1A1C] focus:outline-none focus:border-[#5A0B16]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={savingSettings}
            className="rounded-full bg-[#5A0B16] px-7 py-3 text-sm font-semibold text-white hover:bg-[#74101E] transition-colors cursor-pointer disabled:opacity-60"
          >
            {savingSettings ? 'Saving Settings...' : 'Save Store Settings'}
          </button>
        </form>
      )}

      {/* PRODUCT ADD/EDIT MODAL */}
      {productModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-3xl border border-[#EAE0D5] glass-card p-6 sm:p-8 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#F2EAE1] pb-4">
              <h2 className="font-serif text-2xl font-semibold text-[#1F1A1C]">
                {editingProductId ? 'Edit Product' : 'Add New Product'}
              </h2>
              <button
                type="button"
                onClick={() => setProductModalOpen(false)}
                className="rounded-full p-2 text-[#6E6264] hover:text-[#1F1A1C] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-[0.14em] text-[#6E6264] mb-1.5">
                    Product Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={productForm.name}
                    onChange={(e) => setProductForm((p) => ({ ...p, name: e.target.value }))}
                    placeholder="e.g., Classic Velvet Teddy Bear"
                    className="w-full rounded-xl border border-[#DFD2C5] glass-soft px-4 py-2.5 text-sm text-[#1F1A1C] focus:outline-none focus:border-[#5A0B16]"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.14em] text-[#6E6264] mb-1.5">
                    Product ID / SKU
                  </label>
                  <input
                    type="text"
                    value={productForm.sku}
                    onChange={(e) => setProductForm((p) => ({ ...p, sku: e.target.value }))}
                    placeholder="e.g., SW-TB-101"
                    className="w-full rounded-xl border border-[#DFD2C5] glass-soft px-4 py-2.5 text-sm text-[#1F1A1C] focus:outline-none focus:border-[#5A0B16]"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-[0.14em] text-[#6E6264] mb-1.5">
                    Category *
                  </label>
                  <select
                    value={productForm.categoryId}
                    onChange={(e) => setProductForm((p) => ({ ...p, categoryId: e.target.value }))}
                    className="w-full rounded-xl border border-[#DFD2C5] glass-soft px-4 py-2.5 text-sm text-[#1F1A1C] focus:outline-none focus:border-[#5A0B16]"
                  >
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.14em] text-[#6E6264] mb-1.5">
                    Actual Price (₹) *
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="any"
                    required
                    value={productForm.price}
                    onChange={(e) => setProductForm((p) => ({ ...p, price: e.target.value }))}
                    placeholder="0"
                    className="w-full rounded-xl border border-[#DFD2C5] glass-soft px-4 py-2.5 text-sm text-[#1F1A1C] focus:outline-none focus:border-[#5A0B16]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.14em] text-[#6E6264] mb-1.5">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={productForm.description}
                  onChange={(e) => setProductForm((p) => ({ ...p, description: e.target.value }))}
                  placeholder="Material, dimensions, gift suitability, wrapping details..."
                  className="w-full rounded-xl border border-[#DFD2C5] glass-soft px-4 py-2.5 text-sm text-[#1F1A1C] focus:outline-none focus:border-[#5A0B16]"
                />
              </div>

              <div className="space-y-3 rounded-2xl border border-[#EAE0D5] glass-soft p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs uppercase tracking-[0.14em] text-[#5A0B16] font-semibold">
                    Product Images
                  </span>
                  <label className="inline-flex items-center gap-2 rounded-full border border-[#DFD2C5] glass-card px-4 py-1.5 text-xs font-medium text-[#5A0B16] hover:border-[#5A0B16] cursor-pointer">
                    {uploadingImages ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Upload className="w-3.5 h-3.5" />
                    )}
                    {uploadingImages ? 'Uploading...' : 'Upload Photo(s)'}
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleImageFileUpload}
                      disabled={uploadingImages}
                      className="hidden"
                    />
                  </label>
                </div>

                <div className="flex gap-2">
                  <input
                    type="url"
                    value={imageUrlInput}
                    onChange={(e) => setImageUrlInput(e.target.value)}
                    placeholder="Or paste an image URL..."
                    className="flex-1 rounded-xl border border-[#DFD2C5] glass-card px-3.5 py-2 text-xs text-[#1F1A1C] focus:outline-none focus:border-[#5A0B16]"
                  />
                  <button
                    type="button"
                    onClick={addImageUrl}
                    className="rounded-xl border border-[#DFD2C5] glass-card px-3.5 py-2 text-xs font-medium text-[#5A0B16] hover:bg-[#5A0B16] hover:text-white cursor-pointer"
                  >
                    Add URL
                  </button>
                </div>

                {productForm.images.length > 0 && (
                  <div className="grid grid-cols-4 sm:grid-cols-5 gap-2.5 pt-2">
                    {productForm.images.map((url, idx) => (
                      <div
                        key={`${url}-${idx}`}
                        className="relative aspect-square rounded-xl overflow-hidden border border-[#DFD2C5] glass-card"
                      >
                        <img src={url} alt="" className="h-full w-full object-cover" />
                        <button
                          type="button"
                          onClick={() => removeProductImage(idx)}
                          aria-label="Remove image"
                          className="absolute top-1 right-1 rounded-full bg-black/75 p-1 text-white hover:bg-rose-600 cursor-pointer"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-6 pt-1">
                <label className="inline-flex items-center gap-2 text-sm text-[#1F1A1C] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={productForm.inStock}
                    onChange={(e) => setProductForm((p) => ({ ...p, inStock: e.target.checked }))}
                    className="h-4 w-4 accent-[#5A0B16]"
                  />
                  In Stock (Available to order)
                </label>

                <label className="inline-flex items-center gap-2 text-sm text-[#1F1A1C] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={productForm.featured}
                    onChange={(e) => setProductForm((p) => ({ ...p, featured: e.target.checked }))}
                    className="h-4 w-4 accent-[#5A0B16]"
                  />
                  Mark as Featured Product
                </label>
              </div>

              <div className="pt-3 flex justify-end gap-3 border-t border-[#F2EAE1]">
                <button
                  type="button"
                  onClick={() => setProductModalOpen(false)}
                  className="rounded-full border border-[#DFD2C5] px-5 py-2.5 text-sm text-[#6E6264] hover:text-[#1F1A1C] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingProduct || uploadingImages}
                  className="rounded-full bg-[#5A0B16] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#74101E] cursor-pointer disabled:opacity-60"
                >
                  {savingProduct ? 'Saving...' : editingProductId ? 'Update Product' : 'Create Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CATEGORY ADD/EDIT MODAL */}
      {categoryModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-3xl border border-[#EAE0D5] glass-card p-6 sm:p-7 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#F2EAE1] pb-3">
              <h2 className="font-serif text-2xl font-semibold text-[#1F1A1C]">
                {categoryForm.id ? 'Edit Category' : 'Add New Category'}
              </h2>
              <button
                type="button"
                onClick={() => setCategoryModalOpen(false)}
                className="rounded-full p-2 text-[#6E6264] hover:text-[#1F1A1C] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCategory} className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-[0.14em] text-[#6E6264] mb-1.5">
                  Category Name *
                </label>
                <input
                  type="text"
                  required
                  value={categoryForm.name}
                  onChange={(e) => setCategoryForm((c) => ({ ...c, name: e.target.value }))}
                  placeholder="e.g., Scented Candles"
                  className="w-full rounded-xl border border-[#DFD2C5] glass-soft px-4 py-2.5 text-sm text-[#1F1A1C] focus:outline-none focus:border-[#5A0B16]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.14em] text-[#6E6264] mb-1.5">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={categoryForm.description}
                  onChange={(e) => setCategoryForm((c) => ({ ...c, description: e.target.value }))}
                  className="w-full rounded-xl border border-[#DFD2C5] glass-soft px-4 py-2.5 text-sm text-[#1F1A1C] focus:outline-none focus:border-[#5A0B16]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.14em] text-[#6E6264] mb-1.5">
                  Sub-items (comma-separated)
                </label>
                <input
                  type="text"
                  value={categoryForm.subItemsText}
                  onChange={(e) =>
                    setCategoryForm((c) => ({ ...c, subItemsText: e.target.value }))
                  }
                  placeholder="Item A, Item B, Item C"
                  className="w-full rounded-xl border border-[#DFD2C5] glass-soft px-4 py-2.5 text-sm text-[#1F1A1C] focus:outline-none focus:border-[#5A0B16]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-[0.14em] text-[#6E6264] mb-1.5">
                    Icon
                  </label>
                  <select
                    value={categoryForm.icon}
                    onChange={(e) => setCategoryForm((c) => ({ ...c, icon: e.target.value }))}
                    className="w-full rounded-xl border border-[#DFD2C5] glass-soft px-4 py-2.5 text-sm text-[#1F1A1C] focus:outline-none focus:border-[#5A0B16]"
                  >
                    {ICON_OPTIONS.map((icon) => (
                      <option key={icon} value={icon}>
                        {icon}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.14em] text-[#6E6264] mb-1.5">
                    Display Order
                  </label>
                  <input
                    type="number"
                    value={categoryForm.order}
                    onChange={(e) => setCategoryForm((c) => ({ ...c, order: e.target.value }))}
                    className="w-full rounded-xl border border-[#DFD2C5] glass-soft px-4 py-2.5 text-sm text-[#1F1A1C] focus:outline-none focus:border-[#5A0B16]"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setCategoryModalOpen(false)}
                  className="rounded-full border border-[#DFD2C5] px-5 py-2.5 text-sm text-[#6E6264] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingCategory}
                  className="rounded-full bg-[#5A0B16] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#74101E] cursor-pointer disabled:opacity-60"
                >
                  {savingCategory ? 'Saving...' : 'Save Category'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
