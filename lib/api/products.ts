import { supabase } from '../supabaseClient';
import { Product } from '../types';

// Obtiene SOLO los productos visibles y con precio (para el frontend público)
export const getPublicProducts = async () => {
  const { data, error } = await supabase
    .from('products')
    .select('*, categories(*), product_colors(*), brands(*)')
    .eq('visible_en_web', true)
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching public products:', error.message);
    throw error;
  }
  return data;
};

export const getAllProductsAdmin = async (
  from = 0, 
  to = 199, 
  filters: { searchTerm?: string, status?: string, brandId?: string, categoryId?: string } = {}
) => {
  let query = supabase
    .from('products')
    .select('*, categories(*), product_colors(*), brands(*)', { count: 'exact' });

  if (filters.searchTerm) {
    const term = `*${filters.searchTerm}*`;
    query = query.or(`name.ilike.${term},barcode.ilike.${term}`);
  }

  if (filters.status === 'visibles') {
    query = query.eq('visible_en_web', true);
  } else if (filters.status === 'pendientes_foto') {
    query = query.eq('visible_en_web', false).not('image_url', 'is', null).neq('image_url', '');
  } else if (filters.status === 'ocultos') {
    query = query.eq('visible_en_web', false);
  } else if (filters.status === 'destacados') {
    query = query.eq('destacado', true);
  }

  if (filters.categoryId && filters.categoryId !== 'todas') {
    if (filters.categoryId === 'sin_categoria') {
      query = query.is('category_id', null);
    } else {
      query = query.eq('category_id', filters.categoryId);
    }
  }

  if (filters.brandId && filters.brandId !== 'todas') {
    if (filters.brandId === 'sin_marca') {
      query = query.is('brand_id', null);
    } else {
      query = query.eq('brand_id', filters.brandId);
    }
  }

  const { data, error, count } = await query
    .order('created_at', { ascending: false })
    .range(from, to);

  if (error) {
    console.error('Error fetching admin products:', error.message);
    throw error;
  }
  return { products: data as Product[], count: count || 0 };
};

export const getProductById = async (id: string) => {
  const { data, error } = await supabase
    .from('products')
    .select('*, categories(*), product_colors(*), brands(*)')
    .eq('id', id)
    .single();

  if (error) {
    console.error(`Error fetching product ${id}:`, error.message);
    throw error;
  }
  return data;
};

export const createProduct = async (productData: any) => {
  const { data, error } = await supabase
    .from('products')
    .insert(productData)
    .select()
    .single();

  if (error) {
    console.error('Error creating product:', error.message);
    throw error;
  }
  return data;
};

export const updateProduct = async (id: string, productData: any) => {
  const { data, error } = await supabase
    .from('products')
    .update(productData)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    console.error(`Error updating product ${id}:`, error.message);
    throw error;
  }
  return data;
};

// Actualización parcial (para edición inline en admin)
export const updateProductInline = async (id: string, updates: Partial<Product>) => {
  const { data, error } = await supabase
    .from('products')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    console.error(`Error inline updating product ${id}:`, error.message);
    throw error;
  }
  return data;
};

export const toggleVisibility = async (id: string, visible: boolean) => {
  return updateProductInline(id, { visible_en_web: visible });
};

export const deleteProduct = async (id: string) => {
  const { error } = await supabase
    .from('products')
    .delete()
    .eq('id', id);

  if (error) {
    console.error(`Error deleting product ${id}:`, error.message);
    throw error;
  }
  return true;
};
