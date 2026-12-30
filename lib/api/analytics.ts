import { supabase } from '../supabaseClient';

export const trackEvent = async (productId: string, eventType: 'view_product' | 'add_to_cart' | 'send_whatsapp') => {
  try {
    const { error } = await supabase.from('analytics').insert({
      product_id: productId,
      event_type: eventType,
    });
    if (error) console.error('Error tracking event:', error);
  } catch (e) {
    console.error('Analytics error:', e);
  }
};

export const getAnalyticsStats = async () => {
  const [
    { count: viewCount },
    { count: cartCount },
    { count: whatsappCount },
    { count: totalProducts },
    { count: visibleProducts },
    { count: featuredProducts },
    { count: pendingWithPhoto },
    { count: categoriesCount },
    { count: brandsCount },
  ] = await Promise.all([
    supabase.from('analytics').select('*', { count: 'exact', head: true }).eq('event_type', 'view_product'),
    supabase.from('analytics').select('*', { count: 'exact', head: true }).eq('event_type', 'add_to_cart'),
    supabase.from('analytics').select('*', { count: 'exact', head: true }).eq('event_type', 'send_whatsapp'),
    supabase.from('products').select('*', { count: 'exact', head: true }),
    supabase.from('products').select('*', { count: 'exact', head: true }).eq('visible_en_web', true),
    supabase.from('products').select('*', { count: 'exact', head: true }).eq('visible_en_web', true).eq('destacado', true),
    supabase.from('products').select('*', { count: 'exact', head: true }).eq('visible_en_web', false).not('image_url', 'is', null).neq('image_url', ''),
    supabase.from('categories').select('*', { count: 'exact', head: true }),
    supabase.from('brands').select('*', { count: 'exact', head: true }),
  ]);

  return {
    view: viewCount || 0,
    cart: cartCount || 0,
    whatsapp: whatsappCount || 0,
    products: visibleProducts || 0,
    totalProducts: totalProducts || 0,
    featuredProducts: featuredProducts || 0,
    pendingWithPhoto: pendingWithPhoto || 0,
    categoriesCount: categoriesCount || 0,
    brandsCount: brandsCount || 0,
  };
};

export const getPopularProducts = async () => {
  // We'll fetch all events and group them manually since Supabase standard JS client 
  // doesn't support complex group by unless using RPC.
  const { data: events, error } = await supabase.from('analytics')
    .select('product_id, products(name, categories(name))')
    .eq('event_type', 'view_product');
    
  if (error) throw error;
  
  const counts: Record<string, { count: number, name: string, category: string }> = {};
  events?.forEach((e: any) => {
    if (!e.product_id) return;
    if (!counts[e.product_id]) {
      counts[e.product_id] = { 
        count: 0, 
        name: e.products?.name || 'Unknown', 
        category: e.products?.categories?.name || 'Varios' 
      };
    }
    counts[e.product_id].count++;
  });
  
  return Object.values(counts)
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);
};

export const getRecentActivity = async () => {
  const { data, error } = await supabase.from('analytics')
    .select('event_type, created_at, products(name)')
    .order('created_at', { ascending: false })
    .limit(5);
    
  if (error) throw error;
  return data;
};
