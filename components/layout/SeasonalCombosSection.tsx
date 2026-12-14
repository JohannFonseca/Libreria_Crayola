'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Gift, Sparkles, Palette, Puzzle, MessageCircle, Flame, Heart } from 'lucide-react';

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
    id: 'regalo-sin-pantallas',
    badge: 'Especial Navidad · Stock Real',
    badgeColor: 'bg-rose-500/10 text-rose-600 border-rose-200',
    title: 'Combo Regalo sin Pantallas',
    subtitle: 'Juegos de mesa virales y juguetes didácticos listos para regalar',
    tagPrice: '10% OFF extra al seguirnos',
    items: [
      '1 Juego de mesa (Connect 4 Capibara o Stitch, UNO, Spot It! o Ajedrez)',
      '1 Juego didáctico de madera Pointer, ábaco o bloques de construcción',
      '1 Set de arena moldeable Dynamic Sand o Magic Water',
    ],
    icon: Gift,
    waMessage: 'Hola Librería Crayola, ya los sigo en redes y quiero cotizar el Combo Regalo sin Pantallas.',
  },
  {
    id: 'artista-prismacolor-yplus',
    badge: 'Arte & Creatividad',
    badgeColor: 'bg-amber-500/10 text-amber-700 border-amber-200',
    title: 'Pack Artista Prismacolor & Y-PLUS+',
    subtitle: 'Colores intensos, tonos pastel y marcadores lavables profesionales',
    tagPrice: 'Precio especial de combo',
    items: [
      '1 Caja Prismacolor Junior (12, 24, 36 o 48 colores) o Y-PLUS+ SketchPro 4.0mm',
      '1 Set Marcadores Lavables Y-PLUS+ Elephant 12 colores',
      '1 Tajador metálico + Borrador Neón Y-PLUS+ incluidos',
    ],
    icon: Palette,
    waMessage: 'Hola Librería Crayola, ya los sigo en redes y quiero información del Pack Artista Prismacolor & Y-PLUS+.',
  },
  {
    id: 'creativo-cartuchera',
    badge: 'Pre-Temporada Escolar',
    badgeColor: 'bg-blue-500/10 text-blue-700 border-blue-200',
    title: 'Combo Cartuchera Equipada',
    subtitle: 'Cartuchera amplia con todo lo esencial para colorear, pegar y crear',
    tagPrice: 'Ahorro directo en paquete',
    items: [
      '1 Cartuchera Plástica Grande (con división o doble)',
      '1 Caja Lápices de Color Y-PLUS+ Rainbow o Pastel',
      '1 Set Bolígrafos Paper Mate InkJoy + Goma + Borrador y Tajador',
    ],
    icon: Sparkles,
    waMessage: 'Hola Librería Crayola, ya los sigo en redes y quiero apartar el Combo Cartuchera Equipada.',
  },
  {
    id: 'peques-didactico',
    badge: 'Preescolar & Niños',
    badgeColor: 'bg-emerald-500/10 text-emerald-700 border-emerald-200',
    title: 'Combo Peques: Juego & Música',
    subtitle: 'Ideal para estimular creatividad y motricidad en los más pequeños',
    tagPrice: 'Edición limitada en tienda',
    items: [
      '1 Tapete didáctico de foami o set de bloques armables',
      '1 Pandereta / instrumento musical infantil o juego de cocina Kitchen Toys',
      '1 Caja de colores triangulares Y-PLUS+ We-Tri (fácil agarre)',
    ],
    icon: Puzzle,
    waMessage: 'Hola Librería Crayola, ya los sigo en redes y quiero consultar por el Combo Peques Juego y Música.',
  },
];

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
