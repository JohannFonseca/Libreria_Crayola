'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Palette, MessageCircle, Flame, Heart, BookOpen, PenTool, Calendar, Backpack } from 'lucide-react';

interface ComboItem {
  id: string;
  badge: string;
  badgeColor: string;
  title: string;
  subtitle: string;
  tagPrice: string;
  items: string[];
  icon: React.ComponentType<{ className?: string }>;
  waMessage: string;
}

const COMBOS: ComboItem[] = [
  {
    id: 'arte-yplus-pro',
    badge: '13% OFF · Stock Real',
    badgeColor: 'bg-amber-500/10 text-amber-700 border-amber-200',
    title: 'Combo Arte Y-PLUS+ Pro',
    subtitle: 'Set completo de colores triangulares + marcador permanente de pintura',
    tagPrice: '₡5,100 (antes ₡5,850)',
    items: [
      '1 Caja Lápices de Color Y-PLUS+ Rainbow 12 colores',
      '1 Caja Lápices de Color Y-PLUS+ Rainbow 24 colores',
      '1 Marcador de Pintura Permanente Artline 400XF',
    ],
    icon: Palette,
    waMessage: 'Hola Librería Crayola, ya los sigo en redes y quiero apartar el Combo Arte Y-PLUS+ Pro de ₡5,100.',
  },
  {
    id: 'cartuchera-sablon-equipada',
    badge: '14% OFF · Entrada a Clases',
    badgeColor: 'bg-blue-500/10 text-blue-700 border-blue-200',
    title: 'Combo Cartuchera Sablón Equipada',
    subtitle: 'Cartuchera plástica grande articulada lista para escuela o cole',
    tagPrice: '₡4,750 (antes ₡5,500)',
    items: [
      '1 Cartuchera Plástica Grande Articulada c/División Sablón',
      '1 Caja Lápices de Color Y-PLUS+ Rainbow 12 colores',
      '3 Bolígrafos Faber-Castell 062 (Negro, Azul y Rojo)',
    ],
    icon: Backpack,
    waMessage: 'Hola Librería Crayola, ya los sigo en redes y quiero apartar el Combo Cartuchera Sablón Equipada de ₡4,750.',
  },
  {
    id: 'escritura-pro-cajas',
    badge: '12% OFF · Oficina y Estudio',
    badgeColor: 'bg-emerald-500/10 text-emerald-700 border-emerald-200',
    title: 'Combo Escritura Pro (Cajas)',
    subtitle: '3 cajas completas de bolígrafos + marcador Artline permanente',
    tagPrice: '₡7,900 (antes ₡9,000)',
    items: [
      '1 Caja de 12 Bolígrafos Bic Cristal Azul + 1 Caja de 12 Bic Cristal Negro',
      '1 Caja de 12 Bolígrafos Faber-Castell 062 Fino Negro',
      '1 Marcador de Pintura Permanente Artline 400XF',
    ],
    icon: PenTool,
    waMessage: 'Hola Librería Crayola, ya los sigo en redes y quiero apartar el Combo Escritura Pro (Cajas) de ₡7,900.',
  },
  {
    id: 'liquidacion-agenda-mickey',
    badge: '36% OFF · Liquidación',
    badgeColor: 'bg-rose-500/10 text-rose-600 border-rose-200',
    title: 'Combo Agenda 2026 Mickey + Arte',
    subtitle: 'Liquidación de últimas unidades con más de ₡7,750 de ahorro',
    tagPrice: '₡13,500 (antes ₡21,250)',
    items: [
      '1 Agenda 2026 Mooving 14×20 Mickey & Friends (pasta dura)',
      '1 Caja Lápices de Color Y-PLUS+ Rainbow 12 colores',
      '1 Marcador de Pintura Permanente Artline 400XF',
    ],
    icon: Calendar,
    waMessage: 'Hola Librería Crayola, ya los sigo en redes y quiero apartar el Combo Liquidación Agenda Mickey de ₡13,500.',
  },
];

const WA_CUADERNOS_MSG = encodeURIComponent(
  'Hola Librería Crayola, quiero apartar la promo de 4 Cuadernos Cosidos El Líder (Rojo, Azul, Verde y Amarillo) por ₡1,950 IVI.'
);

const WA_LIBERIA = '50684466444';
const WA_BAGACES = '50686179090';

export function SeasonalCombosSection() {
  return (
    <section id="combos-temporada" className="py-20 bg-gradient-to-b from-neutral-50 to-white border-b border-neutral-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-black text-primary uppercase tracking-[0.2em] mb-2">
              <Flame className="h-3.5 w-3.5" />
              Combos Especiales de Temporada
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-neutral-900 tracking-tight">
              Combos Crayola con Descuento Exclusivo
            </h2>
            <p className="mt-2 text-neutral-500 text-sm sm:text-base font-medium">
              Regalos navideños, arte profesional y packs equipados disponibles en <strong>Liberia</strong> y <strong>Bagaces</strong>.
            </p>
          </div>

          <div className="inline-flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-primary/10 border border-primary/20 text-primary text-xs sm:text-sm font-bold">
            <Heart className="h-4 w-4 shrink-0 fill-primary" />
            <span>Descuentos válidos al seguirnos en Instagram o Facebook</span>
          </div>
        </div>

        {/* Promo Estrella Destacada: 4 Cuadernos El Líder por ₡1,950 IVI */}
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {COMBOS.map((combo, idx) => {
            const Icon = combo.icon;
            const encoded = encodeURIComponent(combo.waMessage);
            return (
              <motion.div
                key={combo.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="group bg-white rounded-3xl border border-neutral-200/80 p-7 shadow-sm hover:shadow-xl hover:border-primary/30 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border ${combo.badgeColor}`}>
                      {combo.badge}
                    </span>
                    <div className="h-11 w-11 rounded-2xl bg-neutral-50 border border-neutral-100 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <h3 className="text-xl font-black text-neutral-900 mb-1">{combo.title}</h3>
                  <p className="text-sm text-neutral-500 font-medium mb-4">{combo.subtitle}</p>

                  <div className="mb-5 pb-4 border-b border-neutral-100">
                    <span className="inline-flex items-center px-3 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-black">
                      {combo.tagPrice}
                    </span>
                  </div>

                  <ul className="space-y-2 mb-6">
                    {combo.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-neutral-700">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-neutral-100 space-y-2.5">
                  <div className="text-[11px] font-bold text-neutral-500">
                    Muestra que nos sigues en IG o FB al retirar · Válido hasta agotar existencias
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <a
                      href={`https://wa.me/${WA_LIBERIA}?text=${encoded}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-neutral-900 hover:bg-primary text-white text-xs font-bold transition-colors"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Pedir en Liberia
                    </a>
                    <a
                      href={`https://wa.me/${WA_BAGACES}?text=${encoded}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-900 text-xs font-bold transition-colors"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Pedir en Bagaces
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
