'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Plus, Search, Trash2, ImagePlus, CheckCircle2, EyeOff, Package } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Product } from '@/lib/types';
import { getAllProductsAdmin, deleteProduct, updateProductInline } from '@/lib/api/products';
import { ProductModal } from '@/components/admin/ProductModal';
import { InventoryRow } from '@/components/admin/InventoryRow';
import { supabase } from '@/lib/supabaseClient';

type StatusFilter = 'todos' | 'visibles' | 'pendientes_foto' | 'destacados' | 'ocultos';

function AdminProductsContent() {
  const searchParams = useSearchParams();
  const initialStatus = (searchParams.get('status') as StatusFilter) || 'todos';

  const [products, setProducts] = React.useState<Product[]>([]);
  const [categories, setCategories] = React.useState<any[]>([]);
  const [brands, setBrands] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [loadingMore, setLoadingMore] = React.useState(false);
  const [totalCount, setTotalCount] = React.useState(0);
  const [dbTotal, setDbTotal] = React.useState(0);
  const [dbVisibles, setDbVisibles] = React.useState(0);
  const [dbPendingPhoto, setDbPendingPhoto] = React.useState(0);
  const [emptyHiddenCount, setEmptyHiddenCount] = React.useState(0);
  const [isCleaning, setIsCleaning] = React.useState(false);
  const [searchTerm, setSearchTerm] = React.useState('');
  const [statusFilter, setStatusFilter] = React.useState<StatusFilter>(
    ['todos', 'visibles', 'pendientes_foto', 'destacados', 'ocultos'].includes(initialStatus)
      ? initialStatus
      : 'todos'
  );
  const [categoryFilter, setCategoryFilter] = React.useState<string>('todas');
  const [brandFilter, setBrandFilter] = React.useState<string>('todas');
  const [showModal, setShowModal] = React.useState(false);
  const [editingProduct, setEditingProduct] = React.useState<Product | undefined>(undefined);

  const PAGE_SIZE = 200;

  React.useEffect(() => {
    fetchCategories();
    fetchBrands();
    fetchAbsoluteTotals();
  }, []);

  const fetchAbsoluteTotals = async () => {
    const [
      { count: total },
      { count: visibles },
      { count: pendingPhoto },
      { count: emptyHidden },
    ] = await Promise.all([
      supabase.from('products').select('*', { count: 'exact', head: true }),
      supabase.from('products').select('*', { count: 'exact', head: true }).eq('visible_en_web', true),
      supabase
        .from('products')
        .select('*', { count: 'exact', head: true })
        .eq('visible_en_web', false)
        .not('image_url', 'is', null)
        .neq('image_url', ''),
      supabase
        .from('products')
        .select('*', { count: 'exact', head: true })
        .eq('visible_en_web', false)
        .is('image_url', null),
    ]);
    setDbTotal(total || 0);
    setDbVisibles(visibles || 0);
    setDbPendingPhoto(pendingPhoto || 0);
    setEmptyHiddenCount(emptyHidden || 0);
  };

  React.useEffect(() => {
    const timer = setTimeout(() => {
      fetchProducts();
    }, 300);
    return () => clearTimeout(timer);
  }, [searchTerm, statusFilter, categoryFilter, brandFilter]);

  const fetchCategories = async () => {
    const { data } = await supabase.from('categories').select('*').order('name');
    setCategories(data || []);
  };

  const fetchBrands = async () => {
    const { data } = await supabase.from('brands').select('*').order('name');
    setBrands(data || []);
  };

  const fetchProducts = async (isLoadMore = false) => {
    try {
      if (isLoadMore) setLoadingMore(true);
      else setLoading(true);

      const from = isLoadMore ? products.length : 0;
      const to = from + PAGE_SIZE - 1;

      const { products: newProducts, count } = await getAllProductsAdmin(from, to, {
        searchTerm,
        status: statusFilter,
        categoryId: categoryFilter,
        brandId: brandFilter,
      });

      if (isLoadMore) {
        setProducts((prev) => [...prev, ...newProducts]);
      } else {
        setProducts(newProducts);
      }
      setTotalCount(count);
    } catch (e) {
      console.error('Error fetching products:', e);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('¿Estás seguro de eliminar este producto?')) return;

    try {
      await deleteProduct(id);
      setProducts((prev) => prev.filter((p) => p.id !== id));
      fetchAbsoluteTotals();
    } catch (e) {
      alert('Error eliminando producto');
    }
  };

  const handleCleanEmptyProducts = async () => {
    const confirmDelete = window.confirm(
      `¿Deseas eliminar permanentemente los ${emptyHiddenCount} productos inactivos sin fotos de la base de datos?\n\n` +
        `• Se eliminarán únicamente los productos ocultos sin imagen que no se usan en la tienda web.\n` +
        `• Los ${dbVisibles} productos visibles y los ${dbPendingPhoto} con foto permanecerán 100% intactos.`
    );
    if (!confirmDelete) return;

    setIsCleaning(true);
    try {
      const { error } = await supabase
        .from('products')
        .delete()
        .eq('visible_en_web', false)
        .is('image_url', null);

      if (error) throw error;
      alert('Limpieza completada con éxito.');
      await fetchAbsoluteTotals();
      await fetchProducts();
    } catch (err: any) {
      console.error('Error al depurar productos:', err);
      alert('Error al depurar la base de datos: ' + (err.message || 'Verifica tus permisos'));
    } finally {
      setIsCleaning(false);
    }
  };

  const handleInlineUpdate = async (id: string, updates: Partial<Product>) => {
    try {
      await updateProductInline(id, updates);
      setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)));
      if ('visible_en_web' in updates) {
        fetchAbsoluteTotals();
      }
    } catch (e) {
      console.error('Error updating product inline', e);
      alert('Error al actualizar el producto');
      fetchProducts();
    }
  };

  const handleModalSuccess = () => {
    fetchProducts();
    fetchAbsoluteTotals();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-neutral-900">
            Inventario de Productos
          </h1>
          <p className="mt-1 text-sm font-medium text-neutral-500">
            Editá precios IVI, códigos de barras, categorías y aprobá productos para la web en un clic.
          </p>
        </div>
        <Button
          className="h-11 gap-2 rounded-xl bg-[#0F243E] px-5 font-extrabold text-white shadow-sm hover:bg-[#17365d]"
          onClick={() => {
            setEditingProduct(undefined);
            setShowModal(true);
          }}
        >
          <Plus className="h-4 w-4" />
          Nuevo Producto
        </Button>
      </div>

      {/* Clickable KPI Filter Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <button
          type="button"
          onClick={() => setStatusFilter('todos')}
          className={`rounded-2xl border bg-white p-5 text-left transition-all ${
            statusFilter === 'todos'
              ? 'border-[#0F243E] ring-2 ring-[#0F243E]/15'
              : 'border-neutral-200 hover:border-neutral-300'
          }`}
        >
          <div className="flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-neutral-400">
            <span>Total Inventario</span>
            <Package className="h-4 w-4 text-neutral-400" />
          </div>
          <div className="mt-2 text-3xl font-black text-neutral-900">
            {dbTotal.toLocaleString('es-CR')}
          </div>
        </button>

        <button
          type="button"
          onClick={() => setStatusFilter('visibles')}
          className={`rounded-2xl border bg-white p-5 text-left transition-all ${
            statusFilter === 'visibles'
              ? 'border-emerald-500 ring-2 ring-emerald-500/15'
              : 'border-neutral-200 hover:border-emerald-300'
          }`}
        >
          <div className="flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-emerald-600">
            <span>Visibles en Web</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          </div>
          <div className="mt-2 text-3xl font-black text-emerald-700">
            {dbVisibles.toLocaleString('es-CR')}
          </div>
        </button>

        <button
          type="button"
          onClick={() => setStatusFilter('pendientes_foto')}
          className={`rounded-2xl border bg-white p-5 text-left transition-all ${
            statusFilter === 'pendientes_foto'
              ? 'border-[#D9007B] ring-2 ring-[#D9007B]/15'
              : 'border-neutral-200 hover:border-[#D9007B]/50'
          }`}
        >
          <div className="flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-[#D9007B]">
            <span>Listos para Aprobar</span>
            <ImagePlus className="h-4 w-4 text-[#D9007B]" />
          </div>
          <div className="mt-2 text-3xl font-black text-[#D9007B]">
            {dbPendingPhoto.toLocaleString('es-CR')}
          </div>
        </button>

        <button
          type="button"
          onClick={() => setStatusFilter('ocultos')}
          className={`rounded-2xl border bg-white p-5 text-left transition-all ${
            statusFilter === 'ocultos'
              ? 'border-neutral-500 ring-2 ring-neutral-400/20'
              : 'border-neutral-200 hover:border-neutral-300'
          }`}
        >
          <div className="flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-neutral-400">
            <span>Ocultos</span>
            <EyeOff className="h-4 w-4 text-neutral-400" />
          </div>
          <div className="mt-2 text-3xl font-black text-neutral-700">
            {(dbTotal - dbVisibles).toLocaleString('es-CR')}
          </div>
        </button>
      </div>

      {emptyHiddenCount > 0 && (
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-neutral-200 bg-white p-4 shadow-xs md:flex-row md:items-center">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-red-50 p-2 text-red-600">
              <Trash2 className="h-4 w-4" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-neutral-900">
                Depuración opcional: {emptyHiddenCount} productos ocultos sin fotografía
              </h4>
              <p className="mt-0.5 text-xs font-medium text-neutral-500">
                Registros antiguos sin foto que no se muestran en la web. Los {dbVisibles} visibles y los {dbPendingPhoto} con foto permanecen intactos.
              </p>
            </div>
          </div>
          <Button
            type="button"
            variant="outline"
            disabled={isCleaning}
            onClick={handleCleanEmptyProducts}
            className="h-9 whitespace-nowrap rounded-xl border-red-200 bg-white px-4 text-xs font-bold text-red-600 hover:bg-red-50"
          >
            {isCleaning ? 'Eliminando...' : `Depurar ${emptyHiddenCount} sin foto`}
          </Button>
        </div>
      )}

      {showModal && (
        <ProductModal
          product={editingProduct}
          categories={categories}
          brands={brands}
          onClose={() => setShowModal(false)}
          onSuccess={handleModalSuccess}
        />
      )}

      {/* Table Card */}
      <Card hover={false} className="overflow-hidden rounded-2xl border-neutral-200 p-0 shadow-xs">
        <div className="flex flex-col items-center justify-between gap-3 border-b border-neutral-200 bg-white p-4 sm:p-5 lg:flex-row">
          <div className="flex w-full items-center gap-3 lg:w-auto">
            <div className="relative w-full lg:w-80">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
              <input
                type="text"
                placeholder="Buscar por nombre o código de barras..."
                className="w-full rounded-xl border border-neutral-200 bg-neutral-50 py-2 pl-9 pr-4 text-sm font-medium transition-all focus:border-[#0077C8] focus:bg-white focus:outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <span className="whitespace-nowrap text-xs font-bold text-neutral-400">
              {totalCount.toLocaleString('es-CR')} resultados
            </span>
          </div>

          <div className="flex w-full flex-wrap gap-2.5 lg:w-auto">
            <select
              className="min-w-[165px] rounded-xl border border-neutral-200 bg-white px-3 py-2 text-xs font-bold text-neutral-700 focus:border-[#0077C8] focus:outline-none"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
            >
              <option value="todos">Todos los estados</option>
              <option value="visibles">Visibles en Web</option>
              <option value="pendientes_foto">Listos para aprobar (con foto)</option>
              <option value="destacados">Destacados en inicio</option>
              <option value="ocultos">Ocultos</option>
            </select>

            <select
              className="min-w-[150px] rounded-xl border border-neutral-200 bg-white px-3 py-2 text-xs font-bold text-neutral-700 focus:border-[#0077C8] focus:outline-none"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="todas">Todas las categorías</option>
              <option value="sin_categoria">Sin categoría</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>

            <select
              className="min-w-[140px] rounded-xl border border-neutral-200 bg-white px-3 py-2 text-xs font-bold text-neutral-700 focus:border-[#0077C8] focus:outline-none"
              value={brandFilter}
              onChange={(e) => setBrandFilter(e.target.value)}
            >
              <option value="todas">Todas las marcas</option>
              <option value="sin_marca">Sin marca</option>
              {brands.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="min-h-[400px] w-full overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-neutral-200 bg-neutral-50/90 text-[11px] font-extrabold uppercase tracking-wider text-neutral-500">
                <th className="w-16 px-3 py-3">Foto</th>
                <th className="px-3 py-3">Producto</th>
                <th className="px-3 py-3">Código</th>
                <th className="px-3 py-3">Precio (IVI)</th>
                <th className="px-3 py-3">Categoría</th>
                <th className="px-3 py-3">Marca</th>
                <th className="w-20 px-3 py-3 text-center">Destacar</th>
                <th className="w-24 px-3 py-3">Web</th>
                <th className="w-24 px-3 py-3 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 bg-white">
              {loading ? (
                <tr>
                  <td colSpan={9} className="px-6 py-28 text-center text-sm font-bold text-neutral-400">
                    <div className="flex flex-col items-center gap-3">
                      <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary/20 border-t-primary" />
                      Cargando inventario...
                    </div>
                  </td>
                </tr>
              ) : products.length === 0 ? (
                <tr>
                  <td colSpan={9} className="px-6 py-28 text-center text-sm font-semibold text-neutral-400">
                    No se encontraron productos con estos filtros.
                  </td>
                </tr>
              ) : (
                products.map((product) => (
                  <InventoryRow
                    key={product.id}
                    product={product}
                    categories={categories}
                    brands={brands}
                    onUpdate={handleInlineUpdate}
                    onEdit={(p) => {
                      setEditingProduct(p);
                      setShowModal(true);
                    }}
                    onDelete={handleDelete}
                  />
                ))
              )}
            </tbody>
          </table>
        </div>

        {products.length < totalCount && (
          <div className="flex flex-col items-center gap-3 border-t border-neutral-100 bg-neutral-50/40 p-6">
            <p className="text-xs font-bold text-neutral-500">
              Mostrando {products.length} de {totalCount} productos
            </p>
            <Button
              variant="outline"
              onClick={() => fetchProducts(true)}
              disabled={loadingMore}
              className="h-10 rounded-xl bg-white px-8 text-xs font-extrabold"
            >
              {loadingMore ? 'Cargando...' : 'Cargar 200 más'}
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
}

export default function AdminProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[50vh] items-center justify-center text-sm font-bold text-neutral-400">
          Cargando inventario...
        </div>
      }
    >
      <AdminProductsContent />
    </Suspense>
  );
}
