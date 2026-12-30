import React, { useState } from 'react';
import { Edit2, Trash2, Star, Image as ImageIcon, Check } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Product } from '@/lib/types';

interface InventoryRowProps {
  product: Product;
  categories: any[];
  brands: any[];
  onUpdate: (id: string, updates: Partial<Product>) => Promise<void>;
  onEdit: (product: Product) => void;
  onDelete: (id: string) => void;
}

export function InventoryRow({
  product,
  categories,
  brands = [],
  onUpdate,
  onEdit,
  onDelete,
}: InventoryRowProps) {
  const [isUpdating, setIsUpdating] = useState(false);
  const [editingPrice, setEditingPrice] = useState(false);
  const [priceDraft, setPriceDraft] = useState(
    product.precio_venta != null ? String(product.precio_venta) : ''
  );

  React.useEffect(() => {
    setPriceDraft(product.precio_venta != null ? String(product.precio_venta) : '');
  }, [product.precio_venta]);

  const handleUpdate = async (updates: Partial<Product>) => {
    setIsUpdating(true);
    try {
      await onUpdate(product.id, updates);
    } finally {
      setIsUpdating(false);
    }
  };

  const commitPrice = async () => {
    setEditingPrice(false);
    const trimmed = priceDraft.trim();
    const parsed = trimmed === '' ? null : Number(trimmed);
    if (trimmed !== '' && (Number.isNaN(parsed) || (parsed as number) < 0)) {
      setPriceDraft(product.precio_venta != null ? String(product.precio_venta) : '');
      return;
    }
    if (parsed !== product.precio_venta) {
      await handleUpdate({ precio_venta: parsed });
    }
  };

  const formattedPrice =
    product.precio_venta != null
      ? `₡${Number(product.precio_venta).toLocaleString('es-CR')}`
      : 'Sin precio';

  return (
    <tr
      className={`group transition-colors hover:bg-neutral-50/90 ${
        isUpdating ? 'opacity-50' : ''
      }`}
    >
      {/* Image */}
      <td className="w-16 px-3 py-3">
        <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl border border-neutral-200 bg-neutral-50 p-0.5">
          {product.image_url ? (
            <img
              src={product.image_url}
              alt={product.name}
              className="h-full w-full object-contain"
            />
          ) : (
            <ImageIcon className="h-4 w-4 text-neutral-300" />
          )}
        </div>
      </td>

      {/* Product Name & Description */}
      <td className="min-w-[220px] max-w-[290px] px-3 py-3">
        <div
          className="truncate text-sm font-bold text-neutral-900"
          title={product.name}
        >
          {product.name}
        </div>
        <div
          className="line-clamp-1 text-xs font-medium text-neutral-400"
          title={product.description || ''}
        >
          {product.description || 'Sin descripción'}
        </div>
      </td>

      {/* Full Barcode (never cut off for cashiers) */}
      <td className="whitespace-nowrap px-3 py-3">
        <span className="inline-block rounded-md border border-neutral-200/80 bg-neutral-50 px-2 py-0.5 font-mono text-[11px] font-bold text-neutral-600">
          {product.barcode || '—'}
        </span>
      </td>

      {/* Inline Price (₡ IVI) */}
      <td className="whitespace-nowrap px-3 py-3">
        {editingPrice ? (
          <div className="flex items-center gap-1">
            <span className="text-xs font-bold text-neutral-400">₡</span>
            <input
              autoFocus
              type="number"
              min="0"
              step="1"
              value={priceDraft}
              onChange={(e) => setPriceDraft(e.target.value)}
              onBlur={commitPrice}
              onKeyDown={(e) => {
                if (e.key === 'Enter') commitPrice();
                if (e.key === 'Escape') {
                  setEditingPrice(false);
                  setPriceDraft(
                    product.precio_venta != null ? String(product.precio_venta) : ''
                  );
                }
              }}
              className="w-24 rounded-lg border border-[#0077C8] bg-white px-2 py-1 text-xs font-extrabold text-neutral-900 focus:outline-none"
            />
            <button
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                commitPrice();
              }}
              className="rounded-md bg-[#0077C8] p-1 text-white"
              title="Guardar precio"
            >
              <Check className="h-3 w-3" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setEditingPrice(true)}
            title="Clic para editar precio IVI"
            className={`rounded-lg px-2 py-1 text-left text-xs font-extrabold transition-colors hover:bg-neutral-100 ${
              product.precio_venta != null ? 'text-neutral-900' : 'text-amber-600'
            }`}
          >
            {formattedPrice}
            {product.precio_venta != null && (
              <span className="ml-1 text-[10px] font-bold text-neutral-400">IVI</span>
            )}
          </button>
        )}
      </td>

      {/* Category */}
      <td className="px-3 py-3">
        <select
          className="w-full max-w-[140px] rounded-lg border border-transparent bg-transparent px-2 py-1 text-xs font-semibold text-neutral-700 hover:border-neutral-200 focus:border-[#0077C8] focus:bg-white focus:outline-none"
          value={product.category_id || ''}
          onChange={(e) => handleUpdate({ category_id: e.target.value || null })}
        >
          <option value="">Sin categoría</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </td>

      {/* Brand */}
      <td className="px-3 py-3">
        <select
          className="w-full max-w-[130px] rounded-lg border border-transparent bg-transparent px-2 py-1 text-xs font-semibold text-neutral-700 hover:border-neutral-200 focus:border-[#0077C8] focus:bg-white focus:outline-none"
          value={product.brand_id || ''}
          onChange={(e) => handleUpdate({ brand_id: e.target.value || null })}
        >
          <option value="">Sin marca</option>
          {brands.map((b) => (
            <option key={b.id} value={b.id}>
              {b.name}
            </option>
          ))}
        </select>
      </td>

      {/* Featured */}
      <td className="w-20 px-3 py-3 text-center">
        <button
          type="button"
          onClick={() => handleUpdate({ destacado: !product.destacado })}
          className={`rounded-full p-1.5 transition-colors ${
            product.destacado
              ? 'bg-amber-50 text-amber-500 hover:bg-amber-100'
              : 'text-neutral-300 hover:bg-neutral-100 hover:text-neutral-500'
          }`}
          title={product.destacado ? 'Quitar destacado' : 'Destacar en inicio'}
        >
          <Star className="h-4 w-4" fill={product.destacado ? 'currentColor' : 'none'} />
        </button>
      </td>

      {/* Visible on Web */}
      <td className="w-24 px-3 py-3">
        <button
          type="button"
          onClick={() => handleUpdate({ visible_en_web: !product.visible_en_web })}
          title={product.visible_en_web ? 'Visible en web (clic para ocultar)' : 'Oculto (clic para publicar)'}
          className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
            product.visible_en_web ? 'bg-emerald-500' : 'bg-neutral-300'
          }`}
        >
          <span
            className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-xs transition-transform ${
              product.visible_en_web ? 'translate-x-4.5' : 'translate-x-0.5'
            }`}
          />
        </button>
      </td>

      {/* Actions */}
      <td className="w-24 px-3 py-3 text-right">
        <div className="flex justify-end gap-1">
          <Button
            variant="ghost"
            size="sm"
            className="rounded-lg p-1.5 text-neutral-500 transition-all hover:bg-neutral-100 hover:text-[#0077C8]"
            onClick={() => onEdit(product)}
            title="Editar producto"
          >
            <Edit2 className="h-3.5 w-3.5" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="rounded-lg p-1.5 text-red-500 transition-all hover:bg-red-50 hover:text-red-600"
            onClick={() => onDelete(product.id)}
            title="Eliminar producto"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        </div>
      </td>
    </tr>
  );
}
