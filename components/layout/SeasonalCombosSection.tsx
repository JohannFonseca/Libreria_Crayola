'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  MessageCircle,
  BookOpen,
  ClipboardList,
  Camera,
  CheckCircle2,
  MapPin,
  ArrowRight,
  Palette,
  Briefcase,
  Sparkles,
} from 'lucide-react';

const WA_CUADERNOS_MSG = encodeURIComponent(
  'Hola Librería Crayola, quiero apartar la promo de 4 Cuadernos Cosidos El Líder (Rojo, Azul, Verde y Amarillo) por ₡1,950 IVI.'
);

const WA_LISTA_MSG = encodeURIComponent(
  'Hola Librería Crayola, les voy a enviar la foto de mi lista escolar 2027 para que por favor me ayuden a cotizarla.'
);

const WA_LIBERIA = '50684466444';
const WA_BAGACES = '50686179090';

const STORE_HIGHLIGHTS = [
  {
    title: 'Cuadernos 2027',
    desc: 'Foroni, Scribe, Tilibra, Animativa, Norma, El Líder y Conquistador en cosidos, espiral y tapa dura.',
    tag: 'Variedad de portadas',
    href: '/catalog?search=cuaderno',
    icon: BookOpen,
    accent: 'border-t-[#0077C8]',
    iconBg: 'bg-[#0077C8]/10 text-[#0077C8]',
  },
  {
    title: 'Colores y Marcadores',
    desc: 'Y-PLUS+, Prismacolor, Faber-Castell, Norma, Carioca, Crayola y BIC para escuela y arte.',
    tag: 'Stock en sucursal',
    href: '/catalog?search=color',
    icon: Palette,
    accent: 'border-t-[#D9007B]',
    iconBg: 'bg-[#D9007B]/10 text-[#D9007B]',
  },
  {
    title: 'Agendas 2027 y Oficina',
    desc: 'Agendas ejecutivas 2027, tintas originales Epson, gaveteros y suministros para empresas.',
    tag: 'Liberia y Bagaces',
    href: '/catalog?search=agenda',
    icon: Briefcase,
    accent: 'border-t-[#84BD00]',
    iconBg: 'bg-[#84BD00]/15 text-[#4d7c0f]',
  },
];

export function SeasonalCombosSection() {
  return (
    <section
      id="temporada-escolar"
      className="relative py-20 bg-gradient-to-b from-neutral-50 to-white border-b border-neutral-100"
    >
      {/* Official 5-color Librería Crayola brand bar */}
      <div className="absolute top-0 inset-x-0 h-1.5 grid grid-cols-5">
        <div className="bg-[#D9007B]" />
        <div className="bg-[#E11D24]" />
        <div className="bg-[#FACC15]" />
        <div className="bg-[#0077C8]" />
        <div className="bg-[#84BD00]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-black text-[#0077C8] uppercase tracking-[0.2em] mb-2">
              <Sparkles className="h-3.5 w-3.5" />
              Temporada Escolar 2027
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-neutral-900 tracking-tight">
              Listos para el Regreso a Clases en Tienda Física
            </h2>
            <p className="mt-2 text-neutral-500 text-sm sm:text-base font-medium">
              Encontrá tus útiles directo en nuestras sucursales de <strong>Liberia</strong> y{' '}
              <strong>Bagaces</strong>, o mandanos tu lista escolar por WhatsApp y te la cotizamos.
            </p>
          </div>

          <div className="inline-flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-[#0C2340] text-white text-xs sm:text-sm font-bold shadow-sm">
            <MapPin className="h-4 w-4 shrink-0 text-[#FACC15]" />
            <span>Tienda física en Liberia y Bagaces · Precios IVI</span>
          </div>
        </div>

        {/* Promo Estrella Oficial: 4 Cuadernos El Líder por ₡1,950 IVI */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mb-10 overflow-hidden rounded-3xl border border-red-200/80 bg-gradient-to-br from-[#8c1212] via-[#a31616] to-[#630909] text-white shadow-xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5 p-6 sm:p-8 flex items-center justify-center bg-black/15">
              <img
                src="/productos/combos/promo_4_cuadernos_el_lider_1950.png"
                alt="Promo 4 Cuadernos Cosidos Unicolor El Líder 100 hojas por ₡1,950 IVI"
                className="w-full max-w-[340px] rounded-2xl shadow-2xl border border-white/15"
              />
            </div>

            <div className="lg:col-span-7 p-7 sm:p-10 space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-300 text-neutral-950 text-xs font-black uppercase tracking-wider">
                  <BookOpen className="h-3.5 w-3.5" />
                  Oferta Entrada a Clases
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-bold text-white">
                  Válido hasta el 27 de febrero
                </span>
              </div>

              <div>
                <h3 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
                  Llevá 4 Cuadernos El Líder por solo{' '}
                  <span className="text-amber-300">₡1,950</span>{' '}
                  <span className="text-lg font-extrabold text-white/90">IVI</span>
                </h3>
                <p className="mt-2.5 text-white/85 text-sm sm:text-base font-medium">
                  Cuadernos cosidos unicolor de <strong>100 hojas</strong> en los 4 colores básicos:{' '}
                  <strong>Rojo, Azul, Verde y Amarillo</strong>. Disponible en nuestras dos sucursales hasta agotar existencias.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/25 border border-white/20">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-500 border border-white" /> Rojo
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/25 border border-white/20">
                  <span className="h-2.5 w-2.5 rounded-full bg-blue-500 border border-white" /> Azul
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/25 border border-white/20">
                  <span className="h-2.5 w-2.5 rounded-full bg-green-500 border border-white" /> Verde
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/25 border border-white/20">
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-400 border border-white" /> Amarillo
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <a
                  href={`https://wa.me/${WA_LIBERIA}?text=${WA_CUADERNOS_MSG}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-amber-300 hover:bg-amber-200 text-neutral-950 text-sm font-black transition-colors shadow-lg"
                >
                  <MessageCircle className="h-4 w-4" />
                  Apartar en Liberia (8446-6444)
                </a>
                <a
                  href={`https://wa.me/${WA_BAGACES}?text=${WA_CUADERNOS_MSG}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/30 text-white text-sm font-bold transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  Apartar en Bagaces (8617-9090)
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Nuevo Módulo: Cotizá tu Lista Escolar por WhatsApp */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="mb-10 rounded-3xl bg-[#0C2340] text-white p-7 sm:p-10 shadow-xl relative overflow-hidden"
        >
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FACC15] text-[#0C2340] text-xs font-black uppercase tracking-wider">
                <ClipboardList className="h-3.5 w-3.5" />
                Servicio Rápido · Sin Filas
              </span>
              <h3 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
                ¿Ya tenés tu lista escolar?{' '}
                <span className="text-[#FACC15]">Envianos la foto por WhatsApp</span>
              </h3>
              <p className="text-slate-300 text-sm sm:text-base font-medium leading-relaxed">
                Ahorrá tiempo: mandanos una foto clara de la lista de escuela o colegio, te enviamos la cotización con precios IVI y te la dejamos lista para retirar en sucursal.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="rounded-2xl bg-white/10 border border-white/15 p-3.5 flex items-start gap-2.5">
                  <Camera className="h-5 w-5 text-[#FACC15] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-black text-white">1. Tomale foto</div>
                    <div className="text-[11px] text-slate-300 mt-0.5">A la lista completa de útiles</div>
                  </div>
                </div>
                <div className="rounded-2xl bg-white/10 border border-white/15 p-3.5 flex items-start gap-2.5">
                  <MessageCircle className="h-5 w-5 text-[#84BD00] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-black text-white">2. Enviala al chat</div>
                    <div className="text-[11px] text-slate-300 mt-0.5">Elegí Liberia o Bagaces</div>
                  </div>
                </div>
                <div className="rounded-2xl bg-white/10 border border-white/15 p-3.5 flex items-start gap-2.5">
                  <CheckCircle2 className="h-5 w-5 text-[#38BDF8] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-black text-white">3. Retirá sin filas</div>
                    <div className="text-[11px] text-slate-300 mt-0.5">Te cotizamos y te la apartamos</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-3">
              <a
                href={`https://wa.me/${WA_LIBERIA}?text=${WA_LISTA_MSG}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-[#84BD00] hover:bg-[#76aa00] text-[#0C2340] text-sm sm:text-base font-black transition-colors shadow-lg"
              >
                <MessageCircle className="h-5 w-5" />
                Enviar Lista a Liberia (8446-6444)
              </a>
              <a
                href={`https://wa.me/${WA_BAGACES}?text=${WA_LISTA_MSG}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-white/12 hover:bg-white/20 border border-white/25 text-white text-sm sm:text-base font-bold transition-colors"
              >
                <MessageCircle className="h-5 w-5 text-[#FACC15]" />
                Enviar Lista a Bagaces (8617-9090)
              </a>
              <p className="text-center text-xs text-slate-300 font-medium leading-relaxed">
                <strong>Liberia:</strong> L–V 8am–12md / 1pm–6pm · Sáb hasta 5pm
                <br />
                <strong>Bagaces:</strong> L–V 7:30am–6pm (corrido) · Sáb 8am–12md / 1pm–5pm
                <br />
                <span className="text-[#FACC15] font-bold">
                  Año Nuevo: Jueves 31 dic cerramos a mediodía · Volvemos el lunes 4 de enero
                </span>
              </p>
            </div>
          </div>
        </motion.div>

        {/* Accesos Rápidos por Categoría (Productos Individuales en Tienda Física) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STORE_HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className={`group bg-white rounded-3xl border border-neutral-200/80 border-t-4 ${item.accent} p-7 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-neutral-100 text-neutral-700">
                      {item.tag}
                    </span>
                    <div className={`h-11 w-11 rounded-2xl flex items-center justify-center ${item.iconBg}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                  <h3 className="text-xl font-black text-neutral-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-neutral-500 font-medium leading-relaxed mb-6">
                    {item.desc}
                  </p>
                </div>

                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1.5 text-sm font-black text-[#0077C8] group-hover:text-[#D9007B] transition-colors"
                >
                  Ver disponibles en catálogo
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
