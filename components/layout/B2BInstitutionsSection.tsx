'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Building2, GraduationCap, FileText, Printer, CheckCircle2, ArrowRight, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function B2BInstitutionsSection() {
  const waEmpresas = `https://wa.me/50684466444?text=${encodeURIComponent(
    'Hola Librería Crayola, somos una empresa / centro educativo en Guanacaste y nos gustaría solicitar una cotización de suministros.'
  )}`;

  return (
    <section id="empresas-colegios" className="py-24 bg-neutral-950 text-white relative overflow-hidden">
      {/* Subtle decorative glow */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-primary blur-[140px]" />
        <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-blue-600 blur-[140px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mb-14">
          <span className="text-xs font-black text-primary uppercase tracking-[0.2em] block mb-2">
            Aliado Comercial en Guanacaste
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Proveeduría para Empresas, Hoteles y Colegios
          </h2>
          <p className="mt-4 text-neutral-400 text-base sm:text-lg leading-relaxed">
            Atendemos pedidos institucionales y corporativos con <strong>factura electrónica</strong>, entrega ágil en Liberia y Bagaces y cotización inmediata en PDF desde nuestro catálogo.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Card 1: Empresas, Hoteles y Clínicas */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="rounded-3xl bg-white/[0.04] border border-white/10 p-8 sm:p-10 backdrop-blur-sm"
          >
            <div className="h-14 w-14 rounded-2xl bg-primary/15 text-primary flex items-center justify-center mb-6">
              <Building2 className="h-7 w-7" />
            </div>
            <h3 className="text-2xl font-black mb-2">Empresas, Hoteles, Clínicas y Comercios</h3>
            <p className="text-neutral-400 text-sm mb-6">
              Suministros de alta rotación siempre en inventario para que su operación nunca se detenga.
            </p>
            <ul className="space-y-3 text-sm text-neutral-200">
              {[
                'Resmas de papel bond (por unidad o caja de 10) y papelería de oficina',
                'Rollos térmicos 80mm para punto de venta y datáfono',
                'Tintas originales Epson, folders, sobres y marcadores Artline',
                'Insumos institucionales: toalla en rollo 240m y papel higiénico jumbo',
                'Mobiliario de oficina (sillas ejecutivas) y facturación electrónica',
              ].map((line, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Card 2: Escuelas y Colegios */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="rounded-3xl bg-white/[0.04] border border-white/10 p-8 sm:p-10 backdrop-blur-sm"
          >
            <div className="h-14 w-14 rounded-2xl bg-amber-500/15 text-amber-400 flex items-center justify-center mb-6">
              <GraduationCap className="h-7 w-7" />
            </div>
            <h3 className="text-2xl font-black mb-2">Escuelas, Colegios y Guarderías</h3>
            <p className="text-neutral-400 text-sm mb-6">
              Facilitamos tanto las compras institucionales como las listas escolares de sus familias.
            </p>
            <ul className="space-y-3 text-sm text-neutral-200">
              {[
                'Alianzas para listas escolares completas con entrega rápida sin filas',
                'Material didáctico, juegos educativos, cartulinas y arte (Prismacolor, Faber-Castell, Y-PLUS+)',
                'Centro de impresión a color, blanco y negro, opalina, adhesivos y laminado',
                'Precios especiales por volumen para aulas, profesores y administración',
                'Atención directa en Sucursal Liberia y Sucursal Bagaces',
              ].map((line, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Action Strip */}
        <div className="rounded-3xl bg-white/[0.06] border border-white/10 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-2xl bg-primary/20 text-primary flex items-center justify-center shrink-0">
              <FileText className="h-6 w-6" />
            </div>
            <div>
              <div className="font-bold text-lg text-white">¿Necesita una cotización formal hoy mismo?</div>
              <div className="text-sm text-neutral-400">
                Arme su pedido en el catálogo web o escríbanos directo por WhatsApp para atención empresarial.
              </div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <Link href="/catalog?grupo=empresas" className="w-full sm:w-auto">
              <Button className="w-full sm:w-auto h-12 px-6 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold gap-2">
                <Printer className="h-4 w-4" />
                Ir al Catálogo &amp; Cotizador
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <a href={waEmpresas} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
              <Button variant="ghost" className="w-full sm:w-auto h-12 px-6 rounded-xl border border-white/20 text-white hover:bg-white/10 font-bold gap-2">
                <MessageCircle className="h-4 w-4" />
                Cotizar por WhatsApp
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
