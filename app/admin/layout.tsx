'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Package,
  Tag,
  Award,
  LogOut,
  ChevronRight,
  ExternalLink,
  Menu,
  X,
  Phone,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { getSession, logoutAdmin } from '@/lib/api/auth';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const isLoginPage = pathname === '/admin/login';
  const [checking, setChecking] = React.useState(true);
  const [userEmail, setUserEmail] = React.useState<string>('');
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const checkSession = async () => {
      if (isLoginPage) {
        setChecking(false);
        return;
      }

      const session = await getSession();
      if (!session) {
        router.push('/admin/login');
      } else {
        setUserEmail(session.user?.email || 'Administrador');
        setChecking(false);
      }
    };

    checkSession();
  }, [isLoginPage, router]);

  React.useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  if (isLoginPage) return <>{children}</>;
  if (checking) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-[#f6f7f9]">
        <div className="h-9 w-9 animate-spin rounded-full border-4 border-primary/20 border-t-primary" />
        <span className="text-sm font-bold text-neutral-500">Verificando sesión...</span>
      </div>
    );
  }

  const handleLogout = async () => {
    await logoutAdmin();
    router.push('/admin/login');
  };

  const navItems = [
    { label: 'Resumen', icon: LayoutDashboard, href: '/admin/dashboard' },
    { label: 'Productos', icon: Package, href: '/admin/products' },
    { label: 'Categorías', icon: Tag, href: '/admin/categories' },
    { label: 'Marcas', icon: Award, href: '/admin/brands' },
  ];

  const initials = userEmail ? userEmail.slice(0, 2).toUpperCase() : 'LC';

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-[#f6f7f9]">
      {/* Official 5-color Librería Crayola brand bar */}
      <div className="grid h-1 w-full flex-shrink-0 grid-cols-5">
        <div className="bg-[#D9007B]" />
        <div className="bg-[#E11D24]" />
        <div className="bg-[#FACC15]" />
        <div className="bg-[#0077C8]" />
        <div className="bg-[#84BD00]" />
      </div>

      {/* Top Header */}
      <header className="z-30 flex h-16 flex-shrink-0 items-center justify-between border-b border-neutral-200/80 bg-white px-4 sm:px-6 shadow-xs">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-neutral-200 text-neutral-600 hover:bg-neutral-50 lg:hidden"
            aria-label="Abrir menú"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <Link href="/admin/dashboard" className="group flex items-center gap-3">
            <div className="relative flex h-9 w-auto items-center justify-center transition-transform group-hover:scale-105">
              <img src="/LogoGrande.png" alt="Librería Crayola" className="h-full w-auto object-contain mix-blend-multiply" />
            </div>
            <div>
              <h1 className="text-sm font-black leading-none tracking-tight text-neutral-900">
                Librería Crayola
              </h1>
              <span className="mt-0.5 block text-[10px] font-extrabold uppercase tracking-widest text-[#0077C8]">
                Panel Administrativo
              </span>
            </div>
          </Link>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/"
            target="_blank"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2 text-xs font-bold text-neutral-700 transition-colors hover:border-neutral-300 hover:bg-neutral-100"
          >
            <span>Ver tienda</span>
            <ExternalLink className="h-3.5 w-3.5 text-neutral-400" />
          </Link>

          <div className="hidden md:flex items-center gap-2 rounded-xl border border-neutral-200/80 bg-neutral-50 px-3 py-1.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0F243E] text-[11px] font-black text-white">
              {initials}
            </div>
            <span className="max-w-[170px] truncate text-xs font-bold text-neutral-700">
              {userEmail}
            </span>
          </div>

          <Button
            variant="ghost"
            className="flex h-9 items-center gap-1.5 rounded-xl px-3 text-xs font-bold text-red-600 transition-all hover:bg-red-50 hover:text-red-700"
            onClick={handleLogout}
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">Salir</span>
          </Button>
        </div>
      </header>

      {/* Body Area */}
      <div className="relative flex flex-1 overflow-hidden">
        {/* Mobile Overlay */}
        {mobileMenuOpen && (
          <div
            className="fixed inset-0 z-20 bg-black/40 backdrop-blur-[1px] lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside
          className={`fixed inset-y-0 left-0 z-30 mt-[68px] flex w-60 flex-shrink-0 flex-col border-r border-neutral-200/80 bg-white transition-transform duration-200 lg:static lg:mt-0 lg:translate-x-0 ${
            mobileMenuOpen ? 'translate-x-0 shadow-xl' : '-translate-x-full'
          }`}
        >
          <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-6">
            <span className="mb-3 block px-3 text-[10px] font-black uppercase tracking-[0.18em] text-neutral-400">
              Gestión
            </span>
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-bold transition-all ${
                    isActive
                      ? 'bg-[#0F243E] text-white shadow-md shadow-[#0F243E]/15'
                      : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900'
                  }`}
                >
                  <item.icon
                    className={`h-4 w-4 ${isActive ? 'text-[#FACC15]' : 'text-neutral-400'}`}
                  />
                  <span>{item.label}</span>
                  {isActive && <ChevronRight className="ml-auto h-3.5 w-3.5 opacity-80" />}
                </Link>
              );
            })}
          </nav>

          {/* Store quick reference */}
          <div className="border-t border-neutral-100 p-4">
            <div className="rounded-xl bg-[#f6f7f9] p-3.5 text-xs">
              <div className="mb-2 flex items-center gap-1.5 font-extrabold uppercase tracking-wider text-neutral-500 text-[10px]">
                <Phone className="h-3 w-3 text-[#0077C8]" />
                <span>WhatsApp Tiendas</span>
              </div>
              <div className="space-y-1.5 font-bold text-neutral-700">
                <div className="flex items-center justify-between">
                  <span className="text-neutral-500">Liberia</span>
                  <span className="font-mono text-[#0077C8]">8446-6444</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-neutral-500">Bagaces</span>
                  <span className="font-mono text-[#D9007B]">8617-9090</span>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="relative flex-1 overflow-y-auto bg-[#f6f7f9]">
          <div className="mx-auto max-w-[1600px] p-5 sm:p-8 lg:p-10">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
