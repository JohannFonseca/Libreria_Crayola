'use client';

export const dynamic = 'force-dynamic';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Eye,
  ShoppingCart,
  Send,
  TrendingUp,
  Package,
  Users,
  ImagePlus,
  Clock,
  MapPin,
  ArrowRight,
  Star,
  Calendar,
} from 'lucide-react';
import { getAnalyticsStats, getPopularProducts, getRecentActivity } from '@/lib/api/analytics';

interface DashboardStats {
  view: number;
  cart: number;
  whatsapp: number;
  products: number;
  totalProducts: number;
  featuredProducts: number;
  pendingWithPhoto: number;
  categoriesCount: number;
  brandsCount: number;
}

export default function AdminDashboard() {
  const [statsData, setStatsData] = useState<DashboardStats>({
    view: 0,
    cart: 0,
    whatsapp: 0,
    products: 0,
    totalProducts: 0,
    featuredProducts: 0,
    pendingWithPhoto: 0,
    categoriesCount: 0,
    brandsCount: 0,
  });
  const [popular, setPopular] = useState<any[]>([]);
  const [recent, setRecent] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getAnalyticsStats(), getPopularProducts(), getRecentActivity()])
      .then(([s, p, r]) => {
        setStatsData(s as DashboardStats);
        setPopular(p);
        setRecent(r);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[55vh] flex-col items-center justify-center space-y-4">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary/20 border-t-primary" />
        <p className="text-sm font-bold text-neutral-500">Cargando métricas reales del catálogo...</p>
      </div>
    );
  }

  const primaryStats = [
    {
      label: 'Visibles en Web',
      value: statsData.products,
      sub: `de ${statsData.totalProducts.toLocaleString('es-CR')} en inventario`,
      icon: Package,
      accent: 'border-t-[#0077C8]',
      iconBg: 'bg-[#0077C8]/10 text-[#0077C8]',
      href: '/admin/products?status=visibles',
    },
    {
      label: 'Listos para Aprobar',
      value: statsData.pendingWithPhoto,
      sub: 'Con foto cargada, aún ocultos',
      icon: ImagePlus,
      accent: 'border-t-[#D9007B]',
      iconBg: 'bg-[#D9007B]/10 text-[#D9007B]',
      href: '/admin/products?status=pendientes_foto',
    },
    {
      label: 'Vistas de Productos',
      value: statsData.view,
      sub: `${statsData.cart} agregados al carrito`,
      icon: Eye,
      accent: 'border-t-[#84BD00]',
      iconBg: 'bg-[#84BD00]/15 text-[#5c8600]',
      href: null,
    },
    {
      label: 'Cotizaciones WhatsApp',
      value: statsData.whatsapp,
      sub: `${statsData.featuredProducts} destacados en inicio`,
      icon: Send,
      accent: 'border-t-[#FACC15]',
      iconBg: 'bg-amber-100 text-amber-700',
      href: null,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#0077C8]">
            Librería Crayola · Guanacaste
          </span>
          <h1 className="mt-1 text-3xl font-black tracking-tight text-neutral-900 sm:text-4xl">
            Panel de Control
          </h1>
          <p className="mt-1 text-sm font-medium text-neutral-500">
            Resumen en tiempo real del catálogo web, productos por aprobar y actividad de clientes.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {statsData.pendingWithPhoto > 0 && (
            <Link
              href="/admin/products?status=pendientes_foto"
              className="inline-flex items-center gap-2 rounded-xl bg-[#D9007B] px-4 py-2.5 text-xs font-extrabold text-white shadow-sm transition-all hover:bg-[#b80068]"
            >
              <ImagePlus className="h-4 w-4" />
              <span>Aprobar {statsData.pendingWithPhoto} productos con foto</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
          <Link
            href="/admin/products"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0F243E] px-4 py-2.5 text-xs font-extrabold text-white shadow-sm transition-all hover:bg-[#17365d]"
          >
            <Package className="h-4 w-4" />
            <span>Gestionar inventario</span>
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {primaryStats.map((stat) => {
          const content = (
            <div
              className={`group flex h-full items-start justify-between rounded-2xl border border-neutral-200/80 border-t-4 ${stat.accent} bg-white p-5 shadow-xs transition-all hover:shadow-md`}
            >
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-neutral-400">
                  {stat.label}
                </p>
                <p className="mt-2 text-3xl font-black tracking-tight text-neutral-900">
                  {stat.value.toLocaleString('es-CR')}
                </p>
                <p className="mt-1.5 text-xs font-semibold text-neutral-500">{stat.sub}</p>
              </div>
              <div
                className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl ${stat.iconBg}`}
              >
                <stat.icon className="h-5 w-5" />
              </div>
            </div>
          );

          return stat.href ? (
            <Link key={stat.label} href={stat.href} className="block">
              {content}
            </Link>
          ) : (
            <div key={stat.label}>{content}</div>
          );
        })}
      </div>

      {/* Operational Info: Verified Schedules + Holiday Notice + Catalog Summary */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="rounded-2xl border border-neutral-200/80 bg-white p-5 shadow-xs">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#0077C8]" />
              <h3 className="text-sm font-black text-neutral-900">Sucursal Liberia</h3>
            </div>
            <span className="rounded-lg bg-[#0077C8]/10 px-2.5 py-1 font-mono text-xs font-extrabold text-[#0077C8]">
              8446-6444
            </span>
          </div>
          <div className="space-y-1.5 text-xs font-semibold text-neutral-600">
            <div className="flex items-start gap-2">
              <Clock className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-neutral-400" />
              <div>
                <p className="text-neutral-900">Lunes a Viernes</p>
                <p>8:00 a.m. – 12:00 m.d. y 1:00 p.m. – 6:00 p.m.</p>
              </div>
            </div>
            <div className="flex items-start gap-2 pt-1">
              <Clock className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-neutral-400" />
              <div>
                <p className="text-neutral-900">Sábados</p>
                <p>8:00 a.m. – 12:00 m.d. y 1:00 p.m. – 5:00 p.m.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-neutral-200/80 bg-white p-5 shadow-xs">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#D9007B]" />
              <h3 className="text-sm font-black text-neutral-900">Sucursal Bagaces</h3>
            </div>
            <span className="rounded-lg bg-[#D9007B]/10 px-2.5 py-1 font-mono text-xs font-extrabold text-[#D9007B]">
              8617-9090
            </span>
          </div>
          <div className="space-y-1.5 text-xs font-semibold text-neutral-600">
            <div className="flex items-start gap-2">
              <Clock className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-neutral-400" />
              <div>
                <p className="text-neutral-900">Lunes a Viernes (Horario continuo)</p>
                <p>7:30 a.m. – 6:00 p.m.</p>
              </div>
            </div>
            <div className="flex items-start gap-2 pt-1">
              <Clock className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-neutral-400" />
              <div>
                <p className="text-neutral-900">Sábados</p>
                <p>8:00 a.m. – 12:00 m.d. y 1:00 p.m. – 5:00 p.m.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-[#0F243E]/15 bg-[#0F243E] p-5 text-white shadow-xs">
          <div className="mb-2.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-[#FACC15]" />
              <h3 className="text-sm font-black">Horario Especial Fin de Año</h3>
            </div>
            <span className="rounded-md bg-[#FACC15] px-2 py-0.5 text-[10px] font-black uppercase text-[#0F243E]">
              Activo en Web
            </span>
          </div>
          <p className="text-xs font-semibold leading-relaxed text-slate-200">
            <strong className="text-[#FACC15]">Jueves 31 de diciembre:</strong> cerramos al mediodía (12:00 m.d.) en ambas sucursales. Reabrimos el <strong className="text-white">lunes 4 de enero</strong>.
          </p>
          <div className="mt-3.5 flex items-center gap-4 border-t border-white/10 pt-3 text-[11px] font-bold text-slate-300">
            <span className="flex items-center gap-1">
              <Star className="h-3.5 w-3.5 text-[#FACC15]" />
              {statsData.featuredProducts} destacados
            </span>
            <span>{statsData.categoriesCount} categorías</span>
            <span>{statsData.brandsCount} marcas</span>
          </div>
        </div>
      </div>

      {/* Popular Products & Recent Activity */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-neutral-200/80 bg-white p-6 shadow-xs">
          <div className="mb-5 flex items-center justify-between border-b border-neutral-100 pb-4">
            <div>
              <h3 className="text-base font-black text-neutral-900">Productos más vistos</h3>
              <p className="text-xs font-semibold text-neutral-400">
                Top 5 en el catálogo público
              </p>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-neutral-50 text-neutral-400">
              <TrendingUp className="h-4 w-4" />
            </div>
          </div>

          <div className="space-y-3">
            {popular.length === 0 ? (
              <p className="py-8 text-center text-sm font-semibold text-neutral-400">
                No hay suficientes datos de vistas aún.
              </p>
            ) : (
              popular.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3.5 rounded-xl p-2.5 transition-colors hover:bg-neutral-50"
                >
                  <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-[#0F243E]/5 text-sm font-black text-[#0F243E]">
                    {i + 1}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-neutral-900">{item.name}</p>
                    <p className="text-xs font-semibold text-neutral-400">{item.category}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-black text-neutral-900">{item.count}</p>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                      vistas
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-neutral-200/80 bg-white p-6 shadow-xs">
          <div className="mb-5 flex items-center justify-between border-b border-neutral-100 pb-4">
            <div>
              <h3 className="text-base font-black text-neutral-900">Actividad reciente</h3>
              <p className="text-xs font-semibold text-neutral-400">
                Últimas interacciones en libreriacrayolacr.com
              </p>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-neutral-50 text-neutral-400">
              <Users className="h-4 w-4" />
            </div>
          </div>

          <div className="space-y-4">
            {recent.length === 0 ? (
              <p className="py-8 text-center text-sm font-semibold text-neutral-400">
                No hay actividad reciente registrada.
              </p>
            ) : (
              recent.map((item, i) => {
                const bgMap: Record<string, string> = {
                  view_product: 'bg-[#0077C8] ring-[#0077C8]/15',
                  add_to_cart: 'bg-[#D9007B] ring-[#D9007B]/15',
                  send_whatsapp: 'bg-emerald-500 ring-emerald-100',
                };
                const textMap: Record<string, string> = {
                  view_product: `Vio "${item.products?.name || 'producto'}"`,
                  add_to_cart: `Agregó "${item.products?.name || 'producto'}" al carrito`,
                  send_whatsapp: 'Inició cotización por WhatsApp',
                };
                const date = new Date(item.created_at);
                const formatted = date.toLocaleString('es-CR', {
                  day: '2-digit',
                  month: 'short',
                  hour: '2-digit',
                  minute: '2-digit',
                });

                return (
                  <div
                    key={i}
                    className="flex items-start gap-3.5 rounded-xl p-2 transition-colors hover:bg-neutral-50"
                  >
                    <div className="mt-1.5">
                      <div
                        className={`h-2.5 w-2.5 rounded-full ring-4 ${
                          bgMap[item.event_type] || 'bg-neutral-400 ring-neutral-100'
                        }`}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-neutral-800">
                        {textMap[item.event_type] || 'Actividad en sitio'}
                      </p>
                      <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-wide text-neutral-400">
                        {formatted}
                      </p>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
