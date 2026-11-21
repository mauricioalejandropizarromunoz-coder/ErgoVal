import React from 'react';

import kinoveaCleanImg from '../assets/images/kinovea_captura_perfil_limpia_1795152907970.jpg';
import biomecanicaCleanImg from '../assets/images/biomecanica_lumbar_limpia_1795152908398.jpg';
import levantamientoImg from '../assets/images/levantamiento_cargas_planta_1795152908921.jpg';
import repetitividadImg from '../assets/images/movimientos_repetitivos_linea_1795152909159.jpg';
import dinamometroImg from '../assets/images/dinamometro_empuje_arrastre_1795149832587.jpg';
import tgbhImg from '../assets/images/medidor_tgbh_estres_termico_1795149831865.jpg';
import rosaOficinaImg from '../assets/images/estacion_oficina_rosa_1795149832261.jpg';

export type CourseVisualPlateId =
  | 'u01_srt886_flujo'
  | 'u02_kinovea_angulos'
  | 'u03_palanca_l5s1'
  | 'u04_rula_monigotes'
  | 'u04_owas_matriz'
  | 'u05_reba_monigotes'
  | 'u06_tabla_295_levantamiento'
  | 'u06_caso_5kg_niosh'
  | 'u07_snook_dinamometro'
  | 'u08_ocra_nam_muneca'
  | 'u09_tabla_295_tgbh'
  | 'u09_fanger_hilanderia_jean'
  | 'u10_rosa_pvd_informe';

export interface BookletTableCell {
  text: string;
  tone?: 'neutral' | 'ok' | 'warn' | 'danger' | 'accent';
  bold?: boolean;
}

export interface CourseBookletTable {
  title: string;
  subtitle?: string;
  headers: string[];
  rows: BookletTableCell[][];
  footnote?: string;
}

interface PlateProps {
  plateId: CourseVisualPlateId;
  compact?: boolean;
}

const TONE_CLASSES: Record<NonNullable<BookletTableCell['tone']>, string> = {
  neutral: 'text-slate-800 bg-white',
  ok: 'text-emerald-950 bg-emerald-50/80',
  warn: 'text-amber-950 bg-amber-50/80',
  danger: 'text-red-950 bg-red-50/90 font-semibold',
  accent: 'text-sky-950 bg-sky-50/80',
};

export const BookletReferenceTable: React.FC<{ table: CourseBookletTable }> = ({ table }) => (
  <div className="my-4 border border-slate-300 rounded-lg overflow-hidden bg-white font-sans print:break-inside-avoid">
    <div className="bg-slate-900 text-white px-4 py-2.5">
      <p className="text-xs font-bold tracking-wide">{table.title}</p>
      {table.subtitle && <p className="text-[11px] text-slate-300 mt-0.5">{table.subtitle}</p>}
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse text-[11px] sm:text-xs tabular-nums">
        <thead>
          <tr className="bg-slate-100 border-b border-slate-300 text-slate-700">
            {table.headers.map((h, i) => (
              <th key={i} className="px-3 py-2 font-bold border-r last:border-r-0 border-slate-200">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {table.rows.map((row, rIdx) => (
            <tr key={rIdx}>
              {row.map((cell, cIdx) => (
                <td
                  key={cIdx}
                  className={`px-3 py-2 border-r last:border-r-0 border-slate-200 align-top leading-snug ${
                    TONE_CLASSES[cell.tone || 'neutral']
                  } ${cell.bold ? 'font-bold' : ''}`}
                >
                  {cell.text}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    {table.footnote && (
      <div className="bg-slate-50 border-t border-slate-200 px-3.5 py-2 text-[11px] text-slate-600 leading-snug">
        {table.footnote}
      </div>
    )}
  </div>
);

interface BookPostureCard {
  src: string;
  title: string;
  detail: string;
  badge?: string;
  badgeTone?: 'ok' | 'warn' | 'danger' | 'accent';
}

const BADGE_TONE: Record<NonNullable<BookPostureCard['badgeTone']>, string> = {
  ok: 'bg-emerald-100 text-emerald-900 border-emerald-200',
  warn: 'bg-amber-100 text-amber-950 border-amber-200',
  danger: 'bg-red-100 text-red-900 border-red-200',
  accent: 'bg-sky-100 text-sky-900 border-sky-200',
};

const BookFigureTile: React.FC<{ card: BookPostureCard; compact?: boolean }> = ({ card, compact }) => (
  <div className="bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col justify-between">
    <div className={`bg-white flex items-center justify-center border-b border-slate-100 ${compact ? 'p-2 h-32' : 'p-3 h-44'}`}>
      <img
        src={card.src}
        alt={card.title}
        className="max-h-full max-w-full w-auto object-contain"
        loading="lazy"
      />
    </div>
    <div className="p-2.5 bg-slate-50/90 space-y-1 flex-1">
      <div className="flex items-start justify-between gap-1.5">
        <p className="text-[11px] font-bold text-slate-900 leading-tight">{card.title}</p>
        {card.badge && (
          <span
            className={`shrink-0 px-1.5 py-0.5 rounded border text-[9.5px] font-mono font-bold ${
              BADGE_TONE[card.badgeTone || 'accent']
            }`}
          >
            {card.badge}
          </span>
        )}
      </div>
      <p className="text-[10.5px] text-slate-600 leading-snug">{card.detail}</p>
    </div>
  </div>
);

/**
 * Láminas visuales universitarias del curso:
 * Integran las figuras 3D originales del libro de cátedra, fotografías industriales reales,
 * diagramas normativos argentinos y gráficos analíticos puros.
 */
export const CourseVisualPlate: React.FC<PlateProps> = ({ plateId, compact = false }) => {
  const wrapperCls = compact
    ? 'w-full bg-white border border-slate-200 rounded-lg overflow-hidden print:break-inside-avoid font-sans'
    : 'my-4 w-full bg-white border border-slate-300 rounded-lg overflow-hidden shadow-xs print:break-inside-avoid font-sans';

  switch (plateId) {
    // =========================================================================
    // UNIDAD 1: FLUJO SRT 886/15 + PELIGRO VS RIESGO
    // =========================================================================
    case 'u01_srt886_flujo':
      return (
        <figure className={wrapperCls}>
          <div className="px-4 py-2 bg-slate-900 text-white text-xs font-semibold flex items-center justify-between gap-2">
            <span>Figura 1.1 · Secuencia Legal Res. SRT 886/15 y Principio OSHA (Peligro vs. Riesgo)</span>
            <span className="font-mono text-[10px] text-sky-300 shrink-0">Nivel Básico → Avanzado</span>
          </div>
          <div className="p-3.5 bg-slate-50 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
              {/* Paso 1 */}
              <div className="bg-white border border-sky-300 rounded-lg overflow-hidden flex flex-col">
                <div className="bg-sky-700 text-white px-3 py-2 font-bold text-[11.5px]">
                  1. Planilla 1 · Identificar
                </div>
                <div className="p-3 space-y-1.5 flex-1 text-[11px] text-slate-700">
                  <p className="font-bold text-slate-900">Factores de riesgo (Peligros):</p>
                  <ul className="space-y-1 text-[10.5px]">
                    <li>• Levantamiento / descenso</li>
                    <li>• Empuje y arrastre</li>
                    <li>• Movimientos repetitivos</li>
                    <li>• Posturas forzadas / vibración</li>
                  </ul>
                  <p className="pt-1 text-[10.5px] font-bold text-sky-800 border-t border-slate-100">
                    No se asigna puntaje en esta etapa.
                  </p>
                </div>
              </div>

              {/* Paso 2 */}
              <div className="bg-white border border-slate-300 rounded-lg overflow-hidden flex flex-col">
                <div className="bg-slate-800 text-white px-3 py-2 font-bold text-[11.5px]">
                  2. Planilla 2 · Filtro SÍ / NO
                </div>
                <div className="p-3 space-y-2 flex-1 text-[11px]">
                  <p className="font-bold text-slate-900">Evaluación Inicial:</p>
                  <p className="text-[10.5px] text-slate-600 leading-snug">
                    ¿Supera los tiempos o umbrales básicos de tolerancia por subtarea?
                  </p>
                  <div className="p-2 rounded bg-emerald-50 border border-emerald-200 text-emerald-900 font-bold text-[10.5px]">
                    NO → Riesgo Tolerable
                  </div>
                  <div className="p-2 rounded bg-red-50 border border-red-200 text-red-900 font-bold text-[10.5px]">
                    SÍ → Pasa a Planilla 3
                  </div>
                </div>
              </div>

              {/* Paso 3 */}
              <div className="bg-white border border-amber-300 rounded-lg overflow-hidden flex flex-col">
                <div className="bg-amber-600 text-white px-3 py-2 font-bold text-[11.5px]">
                  3. Planilla 3 · Evaluar Riesgo
                </div>
                <div className="p-3 space-y-1.5 flex-1 text-[11px] text-slate-700">
                  <p className="font-bold text-amber-950">Método según subtarea:</p>
                  <ul className="space-y-0.5 text-[10.5px] font-mono">
                    <li>• RULA / REBA / OWAS</li>
                    <li>• NIOSH / Res. 295/03</li>
                    <li>• Snook &amp; Ciriello (dinam.)</li>
                    <li>• OCRA / JSI / NAM</li>
                    <li>• ROSA / TGBH / Fanger</li>
                  </ul>
                  <p className="pt-1 text-[10.5px] font-bold text-amber-800 border-t border-slate-100">
                    Aquí SÍ se cuantifica el nivel de riesgo.
                  </p>
                </div>
              </div>

              {/* Paso 4 */}
              <div className="bg-white border border-emerald-300 rounded-lg overflow-hidden flex flex-col">
                <div className="bg-emerald-700 text-white px-3 py-2 font-bold text-[11.5px]">
                  4. Planilla 4 · Rediseño
                </div>
                <div className="p-3 space-y-1.5 flex-1 text-[11px] text-slate-700">
                  <p className="font-bold text-emerald-950">Jerarquía de Control:</p>
                  <p className="text-[10.5px]">
                    <strong className="text-slate-900">1° Ingeniería en fuente:</strong> pantógrafo, carro con rulemanes, envase.
                  </p>
                  <p className="text-[10.5px]">
                    <strong className="text-slate-900">2° Organizativo:</strong> pausas activas, rotación real.
                  </p>
                  <p className="text-[10.5px] font-bold text-emerald-800 border-t border-slate-100 pt-1">
                    3° Reevaluación obligatoria.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 text-white rounded-md px-4 py-2.5 text-center space-y-0.5">
              <p className="text-xs font-bold text-sky-300 tracking-wide">
                AXIOMA OSHA / SRT: LOS PELIGROS (FACTORES DE RIESGO) SE IDENTIFICAN · LOS RIESGOS SE EVALÚAN
              </p>
              <p className="text-[11px] text-slate-200">
                Ejemplo argentino: el peligro es el saco manual de cemento; reducirlo de 50 kg a 25 kg (Res. SIyC 236/24) controla el riesgo en origen.
              </p>
            </div>
          </div>
          <figcaption className="px-4 py-2 bg-slate-100 border-t border-slate-200 text-[11px] text-slate-700">
            Flujo obligatorio en Argentina: nunca selecciones un método avanzado sin completar primero la identificación por subtareas.
          </figcaption>
        </figure>
      );

    // =========================================================================
    // UNIDAD 2: KINOVEA PROLONGACIÓN VS INTERNO + PARALAJE 90° VS 45° (FIGURAS DEL LIBRO)
    // =========================================================================
    case 'u02_kinovea_angulos':
      return (
        <figure className={wrapperCls}>
          <div className="px-4 py-2 bg-slate-900 text-white text-xs font-semibold flex items-center justify-between gap-2">
            <span>Figura 2.1 · Plano Sagital Estricto, Paralaje de Cámara y Prolongación Proximal</span>
            <span className="font-mono text-[10px] text-sky-300 shrink-0">Ángulo = 180° − interno</span>
          </div>
          <div className="p-3 bg-slate-50 grid grid-cols-1 md:grid-cols-2 gap-3">
            {/* Panel A: Fig 4-01 del libro */}
            <div className="bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col">
              <div className="px-3 py-2 bg-slate-100 border-b border-slate-200 flex items-center justify-between">
                <span className="text-[11.5px] font-bold text-slate-900">A. Ubicación de Cámara: Perfil 90° vs. Oblicua</span>
                <span className="font-mono text-[10px] text-slate-600">Fig. Libro 4.1</span>
              </div>
              <div className={`p-3 bg-white flex items-center justify-center ${compact ? 'h-44' : 'h-56'}`}>
                <img
                  src="/assets/book/fig-4-01.jpg"
                  alt="Toma de filmación sagital correcta perpendicular versus toma oblicua incorrecta"
                  className="max-h-full max-w-full w-auto object-contain"
                />
              </div>
              <div className="p-3 bg-red-50/70 border-t border-red-200 text-[11px] space-y-1">
                <p className="font-bold text-red-900">
                  Error de paralaje a 45°: L_aparente = L · cos(45°) = 0,707·L (−29% longitud)
                </p>
                <p className="text-slate-700 leading-snug">
                  Una flexión real de <strong>53° (RULA 3 pts)</strong> se lee falsamente como <strong>35° (2 pts)</strong> si filmás en diagonal.
                </p>
              </div>
            </div>

            {/* Panel B: Fig 4-02 del libro + regla de prolongación */}
            <div className="bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col">
              <div className="px-3 py-2 bg-slate-100 border-b border-slate-200 flex items-center justify-between">
                <span className="text-[11.5px] font-bold text-slate-900">B. Eje Sagital y Regla de Prolongación</span>
                <span className="font-mono text-[10px] text-slate-600">Fig. Libro 4.2</span>
              </div>
              <div className={`p-3 bg-white grid grid-cols-2 gap-2 items-center ${compact ? 'h-44' : 'h-56'}`}>
                <img
                  src="/assets/book/fig-4-02.jpg"
                  alt="Plano sagital de referencia anatómica"
                  className="max-h-full max-w-full w-auto mx-auto object-contain"
                />
                <img
                  src={kinoveaCleanImg}
                  alt="Trabajador en toma sagital estricta para Kinovea"
                  className="h-full w-full object-cover rounded border border-slate-200"
                />
              </div>
              <div className="p-3 bg-sky-50 border-t border-sky-200 text-[11px] space-y-1">
                <p className="font-bold text-sky-950">
                  Regla universal: Ángulo anatómico = 180° − ángulo interno entre huesos
                </p>
                <p className="text-slate-700 leading-snug">
                  El antebrazo se mide siempre desde la <strong>prolongación del brazo</strong> y la pierna desde la <strong>prolongación del muslo</strong>; nunca respecto del suelo.
                </p>
              </div>
            </div>
          </div>
          <figcaption className="px-4 py-2 bg-slate-100 border-t border-slate-200 text-[11px] text-slate-700">
            Colocá el trípode a 90° exactos del plano sagital del operario y verificá el ángulo suplementario en codo y rodilla.
          </figcaption>
        </figure>
      );

    // =========================================================================
    // UNIDAD 3: PALANCA LUMBAR L5-S1 + ALTURAS DE BANCO
    // =========================================================================
    case 'u03_palanca_l5s1':
      return (
        <figure className={wrapperCls}>
          <div className="px-4 py-2 bg-slate-900 text-white text-xs font-semibold flex items-center justify-between gap-2">
            <span>Figura 3.1 · Palanca Vertebral L5–S1 (5 cm vs. 50 cm) y Alturas Óptimas de Trabajo</span>
            <span className="font-mono text-[10px] text-amber-300 shrink-0">Límite NIOSH: 3.400 N</span>
          </div>
          <div className="p-3 bg-slate-50 grid grid-cols-1 md:grid-cols-12 gap-3">
            {/* Izquierda: Lámina anatómica real + cálculo de palanca */}
            <div className="md:col-span-6 bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col">
              <div className="px-3 py-2 bg-slate-100 border-b border-slate-200 text-[11.5px] font-bold text-slate-900">
                A. Desventaja Mecánica en Disco L5–S1 (Relación 10 : 1)
              </div>
              <div className={`bg-slate-950 flex items-center justify-center overflow-hidden ${compact ? 'h-44' : 'h-56'}`}>
                <img
                  src={biomecanicaCleanImg}
                  alt="Corte anatómico de palanca lumbosacra L5-S1"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-3 grid grid-cols-2 gap-2 text-[11px] bg-white border-t border-slate-200 tabular-nums">
                <div className="p-2 rounded bg-sky-50 border border-sky-200">
                  <p className="font-bold text-sky-950">Brazo muscular d₁ = 5 cm</p>
                  <p className="text-[10px] text-slate-600">Erector espinal inserto atrás de L5–S1.</p>
                </div>
                <div className="p-2 rounded bg-red-50 border border-red-200">
                  <p className="font-bold text-red-950">Carga a H = 50 cm (10:1)</p>
                  <p className="text-[10px] text-red-800">10 kg → +100 kgf + torso → &gt;3.400 N.</p>
                </div>
              </div>
            </div>

            {/* Derecha: Zonas de altura del plano de trabajo */}
            <div className="md:col-span-6 bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col justify-between">
              <div className="px-3 py-2 bg-slate-100 border-b border-slate-200 text-[11.5px] font-bold text-slate-900">
                B. Altura Óptima del Plano de Trabajo (Codos de pie ≈ 105 cm)
              </div>
              <div className="p-3 space-y-2.5 flex-1">
                <div className="p-2.5 rounded-md bg-sky-50 border border-sky-200">
                  <p className="text-xs font-bold text-sky-950">1. Trabajo de Precisión (110 – 120 cm)</p>
                  <p className="text-[11px] text-slate-700 mt-0.5">
                    5 a 10 cm sobre la altura del codo · Apoyo firme de antebrazos para evitar sobrecarga cervical.
                  </p>
                </div>
                <div className="p-2.5 rounded-md bg-emerald-50 border border-emerald-200">
                  <p className="text-xs font-bold text-emerald-950">2. Trabajo Liviano / Montaje (95 – 105 cm)</p>
                  <p className="text-[11px] text-slate-700 mt-0.5">
                    Justo por debajo de los codos · Hombros relajados entre 0° y 15° sin elevación escapular.
                  </p>
                </div>
                <div className="p-2.5 rounded-md bg-amber-50 border border-amber-200">
                  <p className="text-xs font-bold text-amber-950">3. Trabajo Pesado / Fuerza (75 – 90 cm)</p>
                  <p className="text-[11px] text-slate-700 mt-0.5">
                    20 a 30 cm bajo los codos · Permite aprovechar el peso corporal y las piernas sin doblar la espalda.
                  </p>
                </div>
              </div>
              <div className="px-3 py-2 bg-slate-900 text-slate-100 text-[11px] font-medium">
                Regla de ingeniería: dejar al menos <strong>15 cm libres</strong> bajo el banco para la puntera del calzado y acercar el tronco.
              </div>
            </div>
          </div>
          <figcaption className="px-4 py-2 bg-slate-100 border-t border-slate-200 text-[11px] text-slate-700">
            Acercar la caja de H = 50 cm a H = 25 cm reduce a la mitad el momento flexor y evita superar los 3.400 N en L5–S1.
          </figcaption>
        </figure>
      );

    // =========================================================================
    // UNIDAD 4: RULA FIGURAS 3D ORIGINALES DEL LIBRO (GRUPO A Y GRUPO B)
    // =========================================================================
    case 'u04_rula_monigotes': {
      const rulaCards: BookPostureCard[] = [
        {
          src: '/assets/book/fig-4-03.jpg',
          title: 'Estructura RULA · Grupo A y Grupo B',
          detail: 'Grupo A: brazo, antebrazo y muñeca. Grupo B: cuello, tronco y piernas.',
          badge: 'Esquema',
          badgeTone: 'accent',
        },
        {
          src: '/assets/book/fig-4-04a.jpg',
          title: 'Brazo (1 a 4 pts)',
          detail: '1: −20° a +20° · 2: >−20° o 20°–45° · 3: 45°–90° · 4: >90°.',
          badge: 'Grupo A',
          badgeTone: 'accent',
        },
        {
          src: '/assets/book/fig-4-06a.jpg',
          title: 'Modificadores de Brazo',
          detail: '+1 hombro elevado · +1 brazo abducido · −1 si el brazo está apoyado.',
          badge: '+1 / −1',
          badgeTone: 'warn',
        },
        {
          src: '/assets/book/fig-4-07.jpg',
          title: 'Antebrazo (1 a 2 pts)',
          detail: '1: 60°–100° · 2: <60° o >100° medido desde prolongación del brazo.',
          badge: 'Grupo A',
          badgeTone: 'ok',
        },
        {
          src: '/assets/book/fig-4-09.jpg',
          title: 'Modificador Antebrazo',
          detail: '+1 cuando el antebrazo cruza la línea media o trabaja por fuera del cuerpo.',
          badge: '+1',
          badgeTone: 'warn',
        },
        {
          src: '/assets/book/fig-4-10a.jpg',
          title: 'Muñeca (1 a 3 pts)',
          detail: '1: 0° neutra · 2: −15° a +15° · 3: <−15° o >15° (+1 desvío radial/cubital).',
          badge: 'Grupo A',
          badgeTone: 'danger',
        },
        {
          src: '/assets/book/fig-4-12.jpg',
          title: 'Giro de Muñeca (Prono/Supinación)',
          detail: '+1 si gira en rango medio · +2 si alcanza o roza el extremo del giro.',
          badge: '+1 / +2',
          badgeTone: 'warn',
        },
        {
          src: '/assets/book/fig-4-13a.jpg',
          title: 'Cuello (1 a 4 pts)',
          detail: '1: 0°–10° · 2: 10°–20° · 3: >20° · 4: en extensión (+1 si hay giro o inclinación, Fig. 4-13b).',
          badge: 'Grupo B',
          badgeTone: 'accent',
        },
        {
          src: '/assets/book/fig-4-15a.jpg',
          title: 'Tronco (1 a 4 pts)',
          detail: '1: erguido/sentado 90° · 2: 0°–20° · 3: 20°–60° · 4: >60° (+1 rotación o inclinación).',
          badge: 'Grupo B',
          badgeTone: 'danger',
        },
        {
          src: '/assets/book/fig-4-17.jpg',
          title: 'Piernas RULA (+1 / +2)',
          detail: '+1: sentado o de pie equilibrado · +2: sin apoyo firme o peso inestable.',
          badge: 'Grupo B',
          badgeTone: 'ok',
        },
      ];

      return (
        <figure className={wrapperCls}>
          <div className="px-4 py-2 bg-slate-900 text-white text-xs font-semibold flex items-center justify-between gap-2">
            <span>Figura 4.1 · Láminas Posturales 3D con Ángulos RULA (Grupo A y Grupo B)</span>
            <span className="font-mono text-[10px] text-sky-300 shrink-0">McAtamney &amp; Corlett (1993)</span>
          </div>
          <div
            className={`p-3 bg-slate-50 grid gap-2.5 ${
              compact ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {rulaCards.map((c, idx) => (
              <BookFigureTile key={idx} card={c} compact={compact} />
            ))}
          </div>
          <figcaption className="px-4 py-2 bg-slate-100 border-t border-slate-200 text-[11px] text-slate-700">
            Figuras 3D del material de cátedra para identificar visualmente en qué rango angular cae cada segmento del hemicuerpo más expuesto.
          </figcaption>
        </figure>
      );
    }

    // =========================================================================
    // UNIDAD 4B: OWAS CÓDIGOS DE 4 DÍGITOS CON FIGURAS 3D ORIGINALES DEL LIBRO
    // =========================================================================
    case 'u04_owas_matriz':
      return (
        <figure className={wrapperCls}>
          <div className="px-4 py-2 bg-slate-900 text-white text-xs font-semibold flex items-center justify-between gap-2">
            <span>Figura 4.2 · Sistema de Codificación Postural OWAS de 4 Dígitos</span>
            <span className="font-mono text-[10px] text-amber-300 shrink-0">Karhu, Härkönen &amp; Kuorinka (1977)</span>
          </div>
          <div className="p-3 bg-slate-50 grid grid-cols-1 md:grid-cols-2 gap-3">
            {/* Dígito 1: Espalda */}
            <div className="bg-white border border-sky-300 rounded-lg overflow-hidden">
              <div className="bg-sky-700 text-white px-3 py-1.5 text-xs font-bold">
                1° Dígito · ESPALDA (Códigos 1 a 4)
              </div>
              <div className="p-2.5 grid grid-cols-2 gap-2">
                <BookFigureTile
                  compact
                  card={{
                    src: '/assets/book/fig-4-27a.jpg',
                    title: '1 · Espalda recta',
                    detail: 'Alineada dentro de ±20° respecto a la vertical.',
                    badge: 'Cód. 1',
                    badgeTone: 'ok',
                  }}
                />
                <BookFigureTile
                  compact
                  card={{
                    src: '/assets/book/fig-4-27b.jpg',
                    title: '2 · Espalda doblada',
                    detail: 'Flexión o extensión > 20°. (Cód. 3: con giro; Cód. 4: doblada + giro).',
                    badge: 'Cód. 2–4',
                    badgeTone: 'danger',
                  }}
                />
              </div>
            </div>

            {/* Dígito 2: Brazos */}
            <div className="bg-white border border-slate-300 rounded-lg overflow-hidden">
              <div className="bg-slate-800 text-white px-3 py-1.5 text-xs font-bold">
                2° Dígito · BRAZOS (Códigos 1 a 3)
              </div>
              <div className="p-2.5 grid grid-cols-2 gap-2">
                <BookFigureTile
                  compact
                  card={{
                    src: '/assets/book/fig-4-28a.jpg',
                    title: '1 · Ambos bajo hombro',
                    detail: 'Los dos codos por debajo del nivel del acromion.',
                    badge: 'Cód. 1',
                    badgeTone: 'ok',
                  }}
                />
                <BookFigureTile
                  compact
                  card={{
                    src: '/assets/book/fig-4-28b.jpg',
                    title: '2 · Un brazo sobre hombro',
                    detail: 'Un codo a altura o sobre el hombro. (Cód. 3: ambos arriba).',
                    badge: 'Cód. 2–3',
                    badgeTone: 'warn',
                  }}
                />
              </div>
            </div>

            {/* Dígito 3: Piernas */}
            <div className="bg-white border border-amber-300 rounded-lg overflow-hidden md:col-span-2">
              <div className="bg-amber-600 text-white px-3 py-1.5 text-xs font-bold">
                3° Dígito · PIERNAS (Códigos 1 a 7) y 4° Dígito · CARGA (1 a 3)
              </div>
              <div className="p-2.5 grid grid-cols-2 sm:grid-cols-5 gap-2">
                <BookFigureTile
                  compact
                  card={{
                    src: '/assets/book/fig-4-29a.jpg',
                    title: '1 · Sentado',
                    detail: 'Peso corporal descargado en asiento.',
                    badge: 'Cód. 1',
                    badgeTone: 'ok',
                  }}
                />
                <BookFigureTile
                  compact
                  card={{
                    src: '/assets/book/fig-4-29b.jpg',
                    title: '2 · De pie rectas',
                    detail: 'Peso repartido en ambas piernas extendidas.',
                    badge: 'Cód. 2',
                    badgeTone: 'ok',
                  }}
                />
                <BookFigureTile
                  compact
                  card={{
                    src: '/assets/book/fig-4-29c.jpg',
                    title: '3 · Peso en 1 pierna',
                    detail: 'Apoyo asimétrico sobre una pierna extendida.',
                    badge: 'Cód. 3',
                    badgeTone: 'accent',
                  }}
                />
                <BookFigureTile
                  compact
                  card={{
                    src: '/assets/book/fig-4-29d.jpg',
                    title: '4–7 · Flexión / Cuclillas / Rodillas / Marcha',
                    detail: '4: rodillas dobladas · 5: cuclillas en 1 pie · 6: arrodillado · 7: caminando.',
                    badge: 'Cód. 4–7',
                    badgeTone: 'danger',
                  }}
                />
                <div className="bg-slate-900 text-white rounded-lg p-3 flex flex-col justify-between text-[11px]">
                  <div className="space-y-1.5">
                    <p className="font-bold text-emerald-300">4° Dígito · CARGA</p>
                    <p><strong>1:</strong> Menor a 10 kg</p>
                    <p><strong>2:</strong> Entre 10 y 20 kg</p>
                    <p><strong>3:</strong> Mayor a 20 kg</p>
                  </div>
                  <div className="mt-2 pt-2 border-t border-slate-700 text-[10px]">
                    <p className="font-bold text-amber-300">Ejemplo Código 4-1-4-3:</p>
                    <p className="text-slate-200">Espalda doblada y girada + &gt;20 kg → <strong>Categoría 4 (Inmediata)</strong></p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <figcaption className="px-4 py-2 bg-slate-100 border-t border-slate-200 text-[11px] text-slate-700">
            OWAS codifica cada postura muestreada en 4 dígitos y evalúa además el porcentaje del turno en cada postura forzada.
          </figcaption>
        </figure>
      );

    // =========================================================================
    // UNIDAD 5: REBA FIGURAS 3D ORIGINALES DEL LIBRO + ESCALA DE AGARRE
    // =========================================================================
    case 'u05_reba_monigotes': {
      const rebaCards: BookPostureCard[] = [
        {
          src: '/assets/book/fig-4-19a.jpg',
          title: 'Tronco REBA (1 a 4 pts)',
          detail: '1: 0° neutro · 2: −20° a +20° · 3: <−20° o 20°–60° · 4: >60°.',
          badge: 'Grupo A',
          badgeTone: 'danger',
        },
        {
          src: '/assets/book/fig-4-19b.jpg',
          title: 'Modificadores Tronco (+1)',
          detail: '+1 si existe torsión axial o inclinación lateral del tronco.',
          badge: '+1',
          badgeTone: 'warn',
        },
        {
          src: '/assets/book/fig-4-20.jpg',
          title: 'Cuello REBA (1 a 2 pts)',
          detail: '1: 0°–20° flexión · 2: <0° (extensión) o >20° (+1 si hay giro/lateralización).',
          badge: 'Grupo A',
          badgeTone: 'accent',
        },
        {
          src: '/assets/book/fig-4-21a.jpg',
          title: 'Piernas · Base de Soporte (1 a 2 pts)',
          detail: '1: sentado o bipedestación bilateral estable · 2: apoyo unilateral o inestable.',
          badge: 'Grupo A',
          badgeTone: 'ok',
        },
        {
          src: '/assets/book/fig-4-21b.jpg',
          title: 'Flexión de Rodillas (+1 / +2)',
          detail: '+1 si ambas rodillas flexionan 30°–60° · +2 si superan 60° (se suma al apoyo).',
          badge: '+1 / +2',
          badgeTone: 'danger',
        },
        {
          src: '/assets/book/fig-4-22a.jpg',
          title: 'Brazo REBA (1 a 4 pts)',
          detail: '1: −20° a +20° · 2: >−20° o 20°–45° · 3: 45°–90° · 4: >90°.',
          badge: 'Grupo B',
          badgeTone: 'accent',
        },
        {
          src: '/assets/book/fig-4-22b.jpg',
          title: 'Modificadores Brazo REBA',
          detail: '+1 hombro elevado · +1 abducido · −1 apoyado a favor de gravedad.',
          badge: '+1 / −1',
          badgeTone: 'warn',
        },
        {
          src: '/assets/book/fig-4-24.jpg',
          title: 'Muñeca REBA (1 a 2 pts)',
          detail: '1: −15° a +15° · 2: <−15° o >15° (+1 si presenta torsión o desviación).',
          badge: 'Grupo B',
          badgeTone: 'warn',
        },
      ];

      return (
        <figure className={wrapperCls}>
          <div className="px-4 py-2 bg-slate-900 text-white text-xs font-semibold flex items-center justify-between gap-2">
            <span>Figura 5.1 · Láminas Posturales 3D REBA (Cuerpo Completo) y Escala de Agarre</span>
            <span className="font-mono text-[10px] text-sky-300 shrink-0">Hignett &amp; McAtamney (2000)</span>
          </div>
          <div className="p-3 bg-slate-50 space-y-3">
            <div
              className={`grid gap-2.5 ${
                compact ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
              }`}
            >
              {rebaCards.map((c, idx) => (
                <BookFigureTile key={idx} card={c} compact={compact} />
              ))}
            </div>

            {/* Calidad de Agarre REBA (0 a +3) */}
            <div className="bg-white border border-slate-200 rounded-lg p-3">
              <p className="text-[11.5px] font-bold text-slate-900 mb-2">
                GRUPO B REBA · Escala de Calidad de Agarre / Acoplamiento (0 a +3 puntos)
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-[10.5px]">
                <div className="p-2 rounded bg-emerald-50 border border-emerald-200">
                  <p className="font-bold text-emerald-900">0 · Bueno (Óptimo)</p>
                  <p className="text-slate-700 mt-0.5">Asas bien diseñadas y agarre de potencia firme.</p>
                </div>
                <div className="p-2 rounded bg-sky-50 border border-sky-200">
                  <p className="font-bold text-sky-900">+1 · Regular (Aceptable)</p>
                  <p className="text-slate-700 mt-0.5">Sin asas ideales, pero permite calce manual razonable.</p>
                </div>
                <div className="p-2 rounded bg-amber-50 border border-amber-200">
                  <p className="font-bold text-amber-950">+2 · Malo (Forzado)</p>
                  <p className="text-slate-700 mt-0.5">Saco blando o caja lisa sin manijas; exige pinza.</p>
                </div>
                <div className="p-2 rounded bg-red-50 border border-red-200">
                  <p className="font-bold text-red-900">+3 · Inaceptable</p>
                  <p className="text-slate-700 mt-0.5">Objeto resbaladizo, caliente, cortante o sin agarre.</p>
                </div>
              </div>
            </div>
          </div>
          <figcaption className="px-4 py-2 bg-slate-100 border-t border-slate-200 text-[11px] text-slate-700">
            REBA destaca sobre RULA precisamente porque evalúa piernas dinámicas y penaliza la mala calidad del agarre y los golpes bruscos.
          </figcaption>
        </figure>
      );
    }

    // =========================================================================
    // UNIDAD 6A: TABLA OFICIAL RES. MTESS 295/03 ANEXO I LEVANTAMIENTO
    // =========================================================================
    case 'u06_tabla_295_levantamiento':
      return (
        <figure className={wrapperCls}>
          <div className="px-4 py-2 bg-slate-900 text-white text-xs font-semibold flex items-center justify-between gap-2">
            <span>Figura 6.1 · Tabla Oficial de Levantamiento Manual de Cargas — Res. MTESS 295/03 (Anexo I)</span>
            <span className="font-mono text-[10px] text-red-300 shrink-0">Manda Tiempo Diario y Alcance Horizontal</span>
          </div>
          <div className="p-3 bg-white overflow-x-auto">
            <table className="w-full text-left border-collapse text-[11px] tabular-nums">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="p-2 border border-slate-700">Altura Vertical de las Manos (V)</th>
                  <th className="p-2 border border-slate-700">Frecuencia y Duración Diaria</th>
                  <th className="p-2 border border-slate-700 text-center">Cerca del cuerpo<br />(H &lt; 30 cm)</th>
                  <th className="p-2 border border-slate-700 text-center">Intermedia<br />(H = 30–60 cm)</th>
                  <th className="p-2 border border-slate-700 text-center">Lejos del cuerpo<br />(H = 60–80 cm)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr className="bg-slate-50">
                  <td className="p-2 border border-slate-200 font-semibold text-slate-900" rowSpan={2}>
                    Sobre hombros (&gt; 140 cm)
                  </td>
                  <td className="p-2 border border-slate-200">&lt; 2 horas/día · ≤ 12 lev/h</td>
                  <td className="p-2 border border-slate-200 text-center font-bold">16 kg</td>
                  <td className="p-2 border border-slate-200 text-center font-bold">7 kg</td>
                  <td className="p-2 border border-slate-200 text-center font-bold bg-red-100 text-red-900">NO SE PERMITE</td>
                </tr>
                <tr className="bg-white">
                  <td className="p-2 border border-slate-200 font-semibold text-sky-900">2 a 8 horas/día · 12–30 lev/h</td>
                  <td className="p-2 border border-slate-200 text-center font-bold">14 kg</td>
                  <td className="p-2 border border-slate-200 text-center font-bold">5 kg</td>
                  <td className="p-2 border border-slate-200 text-center font-bold bg-red-100 text-red-900">NO SE PERMITE</td>
                </tr>

                <tr className="bg-emerald-50/40">
                  <td className="p-2 border border-slate-200 font-semibold text-emerald-950" rowSpan={3}>
                    Zona Óptima: Nudillos a Hombros<br />(75 a 140 cm)
                  </td>
                  <td className="p-2 border border-slate-200">&lt; 2 horas/día · ≤ 60 lev/h</td>
                  <td className="p-2 border border-slate-200 text-center font-bold text-emerald-900">32 kg*</td>
                  <td className="p-2 border border-slate-200 text-center font-bold">16 kg</td>
                  <td className="p-2 border border-slate-200 text-center font-bold">9 kg</td>
                </tr>
                <tr className="bg-white">
                  <td className="p-2 border border-slate-200 font-semibold text-sky-900">2 a 8 horas/día · 12–30 lev/h</td>
                  <td className="p-2 border border-slate-200 text-center font-bold">23 kg</td>
                  <td className="p-2 border border-slate-200 text-center font-bold">14 kg</td>
                  <td className="p-2 border border-slate-200 text-center font-bold">7 kg</td>
                </tr>
                <tr className="bg-amber-50/60">
                  <td className="p-2 border border-slate-200 font-semibold text-amber-950">2 a 8 horas/día · 30–360 lev/h</td>
                  <td className="p-2 border border-slate-200 text-center font-bold">14 kg</td>
                  <td className="p-2 border border-slate-200 text-center font-bold">9 kg</td>
                  <td className="p-2 border border-slate-200 text-center font-bold bg-red-100 text-red-900">NO SE PERMITE</td>
                </tr>

                <tr className="bg-slate-50">
                  <td className="p-2 border border-slate-200 font-semibold text-slate-900" rowSpan={3}>
                    Bajo nudillos / Piso<br />(&lt; 75 cm hasta suelo)
                  </td>
                  <td className="p-2 border border-slate-200">&lt; 2 horas/día · ≤ 12 lev/h</td>
                  <td className="p-2 border border-slate-200 text-center font-bold">18 kg</td>
                  <td className="p-2 border border-slate-200 text-center font-bold">14 kg</td>
                  <td className="p-2 border border-slate-200 text-center font-bold bg-amber-100 text-amber-950">7 kg (crítico)</td>
                </tr>
                <tr className="bg-white">
                  <td className="p-2 border border-slate-200 font-semibold text-sky-900">2 a 8 horas/día · 12–30 lev/h</td>
                  <td className="p-2 border border-slate-200 text-center font-bold">14 kg</td>
                  <td className="p-2 border border-slate-200 text-center font-bold">9 kg</td>
                  <td className="p-2 border border-slate-200 text-center font-bold bg-red-100 text-red-900">NO SE PERMITE</td>
                </tr>
                <tr className="bg-red-50/50">
                  <td className="p-2 border border-slate-200 font-semibold text-red-950">&gt; 2 horas/día · &gt; 360 lev/h</td>
                  <td className="p-2 border border-slate-200 text-center font-bold bg-red-100 text-red-900">NO SE PERMITE</td>
                  <td className="p-2 border border-slate-200 text-center font-bold bg-red-100 text-red-900">NO SE PERMITE</td>
                  <td className="p-2 border border-slate-200 text-center font-bold bg-red-100 text-red-900">NO SE PERMITE</td>
                </tr>
              </tbody>
            </table>
            <p className="mt-2 text-[10.5px] text-slate-600 leading-snug">
              *Nota legal Argentina: aunque la tabla histórica de 2003 indica 32 kg en exposiciones aisladas &lt; 2 h sin torsión, la Res. SRT 42/18 y Res. SIyC 236/24 fijaron el tope comercial de bolsas en 25 kg. Las celdas en rojo prohíben el levantamiento manual sin ayuda mecánica.
            </p>
          </div>
        </figure>
      );

    // =========================================================================
    // UNIDAD 6B: CASO DE LOS 5 KG MAL LEVANTADOS + GEOMETRÍA NIOSH
    // =========================================================================
    case 'u06_caso_5kg_niosh':
      return (
        <figure className={wrapperCls}>
          <div className="px-4 py-2 bg-slate-900 text-white text-xs font-semibold flex items-center justify-between gap-2">
            <span>Figura 6.2 · Por qué 5 kg mal levantados lesionan el disco L5–S1 + Variables NIOSH</span>
            <span className="font-mono text-[10px] text-red-300 shrink-0">Compresión &gt; 3.800 N</span>
          </div>
          <div className="p-3 bg-slate-50 grid grid-cols-1 md:grid-cols-12 gap-3">
            {/* Izquierda: Foto real en planta + demostración física */}
            <div className="md:col-span-5 bg-white border border-red-200 rounded-lg overflow-hidden flex flex-col">
              <div className="px-3 py-2 bg-red-50 border-b border-red-200 text-[11.5px] font-bold text-red-950">
                Mito peligroso: «Solo pesa 5 kg, no lastima»
              </div>
              <div className={`bg-slate-950 overflow-hidden ${compact ? 'h-36' : 'h-44'}`}>
                <img
                  src={levantamientoImg}
                  alt="Operario levantando carga desde nivel bajo en planta"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-3 space-y-1.5 text-[11px] tabular-nums flex-1">
                <p className="text-slate-700">
                  <strong>Postura crítica:</strong> Torso 60° (~45 kg a 0,35 m) + caja de <strong>5 kg</strong> a <strong>H = 75 cm</strong> de tobillos.
                </p>
                <div className="bg-red-900 text-white rounded p-2 text-[10.5px] font-mono leading-snug">
                  M = (45 × 0,35) + (5 × 0,75) = 19,5 kg·m
                  <br />
                  Fm = 19,5 / 0,05 m = 390 kgf (~3.825 N) → Supera 3.400 N en 1 solo levante.
                </div>
              </div>
            </div>

            {/* Derecha: Las 6 variables NIOSH */}
            <div className="md:col-span-7 bg-white border border-sky-200 rounded-lg overflow-hidden flex flex-col justify-between">
              <div className="px-3 py-2 bg-sky-50 border-b border-sky-200 text-[11.5px] font-bold text-sky-950">
                Ecuación NIOSH Revisada: LPR = 23 kg × HM × VM × DM × AM × FM × CM
              </div>
              <div className="p-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] tabular-nums">
                <div className="p-2.5 rounded border border-slate-200 bg-slate-50">
                  <p className="font-bold text-sky-900">HM = 25 / H (Alcance)</p>
                  <p className="text-slate-700">H = 25 cm → HM = 1,00</p>
                  <p className="text-red-700 font-semibold">H = 50 cm → HM = 0,50 (−50%)</p>
                </div>
                <div className="p-2.5 rounded border border-slate-200 bg-slate-50">
                  <p className="font-bold text-sky-900">VM = 1 − 0,003 · |V − 75|</p>
                  <p className="text-slate-700">Óptimo: V = 75 cm (nudillos)</p>
                  <p className="text-slate-700">En suelo (V = 0) → VM = 0,775</p>
                </div>
                <div className="p-2.5 rounded border border-slate-200 bg-slate-50">
                  <p className="font-bold text-sky-900">DM = 0,82 + 4,5 / D</p>
                  <p className="text-slate-700">D = |V_destino − V_origen|</p>
                  <p className="text-slate-600">Penaliza recorridos verticales largos.</p>
                </div>
                <div className="p-2.5 rounded border border-slate-200 bg-slate-50">
                  <p className="font-bold text-sky-900">AM = 1 − 0,0032 · A</p>
                  <p className="text-slate-700">A = ángulo de giro del tronco (°)</p>
                  <p className="text-red-700 font-semibold">45° de torsión → −14,4% peso</p>
                </div>
              </div>
              <div className="mx-3 mb-3 p-2.5 rounded bg-slate-900 text-white text-[11px] space-y-0.5 text-center">
                <p className="text-sky-300 font-bold">
                  FM (Frecuencia) × CM (Agarre: Bueno 1,00 / Reg. 0,95 / Malo 0,90)
                </p>
                <p className="font-bold">Índice de Levantamiento (IL) = Peso Real Manipulado / LPR</p>
                <p className="text-emerald-300 text-[10.5px]">
                  IL ≤ 1,0 Tolerable · 1,0–2,0 Riesgo Moderado · &gt; 3,0 Crítico Inaceptable
                </p>
              </div>
            </div>
          </div>
          <figcaption className="px-4 py-2 bg-slate-100 border-t border-slate-200 text-[11px] text-slate-700">
            Incluso una carga de 5 kg genera fuerzas discales lesivas cuando la distancia horizontal H y la inclinación del torso son elevadas.
          </figcaption>
        </figure>
      );

    // =========================================================================
    // UNIDAD 7: SNOOK & CIRIELLO (DINAMÓMETRO REAL + RUEDAS + TABLA DE LÍMITES)
    // =========================================================================
    case 'u07_snook_dinamometro':
      return (
        <figure className={wrapperCls}>
          <div className="px-4 py-2 bg-slate-900 text-white text-xs font-semibold flex items-center justify-between gap-2">
            <span>Figura 7.1 · Dinamometría de Empuje/Arrastre y Límites de Snook &amp; Ciriello (Res. SRT 3345/15)</span>
            <span className="font-mono text-[10px] text-emerald-300 shrink-0">ISO 11228-2 · Fuerza Inicial vs. Sostenida</span>
          </div>
          <div className="p-3 bg-slate-50 grid grid-cols-1 md:grid-cols-12 gap-3">
            {/* Izquierda: Fotografía real con dinamómetro */}
            <div className="md:col-span-5 bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col">
              <div className={`bg-slate-950 overflow-hidden ${compact ? 'h-40' : 'h-48'}`}>
                <img
                  src={dinamometroImg}
                  alt="Operario empujando carro industrial con dinamómetro digital calibrado"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-2.5 text-[11px] text-slate-700 bg-white border-t border-slate-200">
                <strong className="text-slate-900">Medición en campo (no con balanza):</strong> Dinamómetro acoplado a la barra (95–110 cm) midiendo <strong>Fuerza Inicial (pico)</strong> y <strong>Fuerza Sostenida</strong>.
              </div>
            </div>

            {/* Derecha: Comparativa mecánica de ruedas */}
            <div className="md:col-span-7 bg-white border border-emerald-200 rounded-lg p-3 flex flex-col justify-between space-y-2.5">
              <p className="text-xs font-bold text-emerald-950">
                Ingeniería de Rediseño: Impacto del Diámetro y Material de Ruedas (Carro 420 kg)
              </p>
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold text-red-950">Rueda goma blanda Ø 100 mm (rodamiento trabado)</p>
                  <p className="text-[11px] text-slate-700 mt-0.5 tabular-nums">
                    F_inicial = <strong>29,2 kgf</strong> · F_sostenida = <strong>18,5 kgf</strong>
                  </p>
                </div>
                <span className="px-2 py-1 rounded bg-red-800 text-white text-[10px] font-bold shrink-0">
                  EXCEDIDO
                </span>
              </div>
              <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold text-emerald-950">Poliuretano rígido Ø 200 mm + rulemanes blindados</p>
                  <p className="text-[11px] text-emerald-900 mt-0.5 tabular-nums font-semibold">
                    F_inicial = 13,8 kgf (−53%) · F_sostenida = 6,9 kgf
                  </p>
                </div>
                <span className="px-2 py-1 rounded bg-emerald-800 text-white text-[10px] font-bold shrink-0">
                  ADMISIBLE
                </span>
              </div>
            </div>
          </div>

          {/* Tabla de valores Snook & Ciriello */}
          <div className="p-3 bg-white border-t border-slate-200 overflow-x-auto">
            <table className="w-full text-left border-collapse text-[11px] tabular-nums">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="p-2 border border-slate-700">Distancia de Empuje (h = 95 cm)</th>
                  <th className="p-2 border border-slate-700">Frecuencia</th>
                  <th className="p-2 border border-slate-700 text-center">Fuerza Inicial Límite (Hombres 90% / Mujeres 75%)</th>
                  <th className="p-2 border border-slate-700 text-center">Fuerza Sostenida Límite (Hombres 90% / Mujeres 75%)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr>
                  <td className="p-2 border border-slate-200 font-semibold">Corta (2,1 m)</td>
                  <td className="p-2 border border-slate-200">1 cada 5 min</td>
                  <td className="p-2 border border-slate-200 text-center font-bold">24 kgf (235 N) / 18 kgf (176 N)</td>
                  <td className="p-2 border border-slate-200 text-center font-bold">15 kgf (147 N) / 11 kgf (108 N)</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="p-2 border border-slate-200 font-semibold">Media (15 – 20 m)</td>
                  <td className="p-2 border border-slate-200">1 cada 10 min</td>
                  <td className="p-2 border border-slate-200 text-center font-bold">18 kgf (176 N) / 14 kgf (137 N)</td>
                  <td className="p-2 border border-slate-200 text-center font-bold">10,2 kgf (100 N) / 8,0 kgf (78 N)</td>
                </tr>
                <tr>
                  <td className="p-2 border border-slate-200 font-semibold">Larga (30 – 45 m)</td>
                  <td className="p-2 border border-slate-200">1 cada 30 min</td>
                  <td className="p-2 border border-slate-200 text-center font-bold">16 kgf (157 N) / 12 kgf (118 N)</td>
                  <td className="p-2 border border-slate-200 text-center font-bold">8,5 kgf (83 N) / 6,5 kgf (64 N)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </figure>
      );

    // =========================================================================
    // UNIDAD 8: REPETITIVIDAD (FIGURAS DE MUÑECA DEL LIBRO + GRÁFICO NAM + OCRA)
    // =========================================================================
    case 'u08_ocra_nam_muneca':
      return (
        <figure className={wrapperCls}>
          <div className="px-4 py-2 bg-slate-900 text-white text-xs font-semibold flex items-center justify-between gap-2">
            <span>Figura 8.1 · Desviación de Muñeca, Gráfico NAM (Res. 295/03) y Zonas Checklist OCRA</span>
            <span className="font-mono text-[10px] text-amber-300 shrink-0">Res. MTESS 295/03 · Checklist OCRA</span>
          </div>
          <div className="p-3 bg-slate-50 grid grid-cols-1 lg:grid-cols-12 gap-3">
            {/* Panel 1: Figura real de muñeca del libro + Pinza vs Palmar */}
            <div className="lg:col-span-4 bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col">
              <div className="px-3 py-2 bg-slate-100 border-b border-slate-200 text-[11px] font-bold text-slate-900">
                1. Biomecánica de Muñeca y Tipo de Agarre
              </div>
              <div className="p-2 bg-white grid grid-cols-2 gap-1.5 items-center border-b border-slate-100">
                <img
                  src="/assets/book/fig-4-10a.jpg"
                  alt="Rangos de flexión y extensión de muñeca"
                  className="h-24 w-auto mx-auto object-contain"
                />
                <img
                  src="/assets/book/fig-4-12.jpg"
                  alt="Pronación y supinación de muñeca"
                  className="h-24 w-auto mx-auto object-contain"
                />
              </div>
              <div className="p-2.5 space-y-2 text-[10.5px] flex-1">
                <div className="p-2 rounded bg-red-50 border border-red-200">
                  <p className="font-bold text-red-900">Agarre en Pinza (Pinch) → CRÍTICO</p>
                  <p className="text-slate-700">Multiplica ×4 la carga tendinosa → Tenosinovitis de De Quervain.</p>
                </div>
                <div className="p-2 rounded bg-emerald-50 border border-emerald-200">
                  <p className="font-bold text-emerald-900">Agarre Palmar Neutro → ÓPTIMO</p>
                  <p className="text-slate-700">Mango Ø 3,5–4,5 cm con muñeca recta; reduce compresión del túnel carpiano.</p>
                </div>
              </div>
            </div>

            {/* Panel 2: Gráfico analítico puro NAM (ACGIH / Res. 295/03) */}
            <div className="lg:col-span-4 bg-white border border-sky-200 rounded-lg overflow-hidden flex flex-col">
              <div className="px-3 py-2 bg-sky-50 border-b border-sky-200 text-[11px] font-bold text-sky-950">
                2. Gráfico NAM / HAL (Res. MTESS 295/03)
              </div>
              <div className="p-2 flex-1 flex items-center justify-center">
                <svg viewBox="0 0 320 230" className="w-full h-auto block" aria-label="Gráfico NAM ACGIH Res. 295/03">
                  <line x1="48" y1="186" x2="296" y2="186" stroke="#0f172a" strokeWidth="2" />
                  <line x1="48" y1="20" x2="48" y2="186" stroke="#0f172a" strokeWidth="2" />
                  <polygon points="50,24 294,148 294,24" fill="#fecaca" fillOpacity="0.65" />
                  <polygon points="50,56 294,174 294,148 50,24" fill="#fde68a" fillOpacity="0.7" />
                  <polygon points="50,184 294,184 294,174 50,56" fill="#bbf7d0" fillOpacity="0.65" />
                  <line x1="50" y1="24" x2="294" y2="148" stroke="#dc2626" strokeWidth="2.5" />
                  <line x1="50" y1="56" x2="294" y2="174" stroke="#d97706" strokeWidth="2" strokeDasharray="5 4" />
                  <text x="235" y="60" fill="#991b1b" fontSize="10.5" fontWeight="700" textAnchor="middle">ZONA PELIGRO</text>
                  <text x="235" y="74" fill="#991b1b" fontSize="9.5" textAnchor="middle">(&gt; TLV)</text>
                  <text x="195" y="114" fill="#92400e" fontSize="9" fontWeight="700" textAnchor="middle">AL – TLV</text>
                  <text x="122" y="164" fill="#065f46" fontSize="10" fontWeight="700" textAnchor="middle">ZONA SEGURA (&lt; AL)</text>
                  <text x="172" y="208" fill="#334155" fontSize="10" fontWeight="700" textAnchor="middle">
                    NAM (0 a 10 según frecuencia/pausa) →
                  </text>
                  <text x="18" y="106" fill="#334155" fontSize="10" fontWeight="700" transform="rotate(-90 18 106)" textAnchor="middle">
                    Fuerza Pico (0–10)
                  </text>
                </svg>
              </div>
            </div>

            {/* Panel 3: Escala Checklist OCRA */}
            <div className="lg:col-span-4 bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col">
              <div className="px-3 py-2 bg-slate-100 border-b border-slate-200 text-[11px] font-bold text-slate-900">
                3. Escala de Decisión Checklist OCRA
              </div>
              <div className="p-2.5 space-y-2 text-[10.5px] flex-1">
                <div className="p-2 rounded bg-emerald-50 border border-emerald-200">
                  <p className="font-bold text-emerald-900">≤ 7,5 · Óptimo (Verde)</p>
                  <p className="text-emerald-800">7,6 – 11,0 · Aceptable (sin riesgo significativo).</p>
                </div>
                <div className="p-2 rounded bg-amber-50 border border-amber-200">
                  <p className="font-bold text-amber-950">11,1 – 14,0 · Incierto (Amarillo)</p>
                  <p className="text-amber-900">Revisar distribución de pausas y microciclos.</p>
                </div>
                <div className="p-2 rounded bg-orange-50 border border-orange-300">
                  <p className="font-bold text-orange-950">14,1 – 22,5 · Riesgo Leve / Medio</p>
                  <p className="text-orange-900">Rediseñar herramientas y cadencia horaria.</p>
                </div>
                <div className="p-2 rounded bg-red-100 border border-red-300">
                  <p className="font-bold text-red-950">&gt; 22,5 · RIESGO ALTO (Rojo Intenso)</p>
                  <p className="text-red-900">Ej. conservas sin pausas: OCRA = 24,0 (crítico).</p>
                </div>
              </div>
            </div>
          </div>
        </figure>
      );

    // =========================================================================
    // UNIDAD 9A: TABLA OFICIAL VLU TGBH RES. MTESS 295/03 ANEXO II
    // =========================================================================
    case 'u09_tabla_295_tgbh':
      return (
        <figure className={wrapperCls}>
          <div className="px-4 py-2 bg-slate-900 text-white text-xs font-semibold flex items-center justify-between gap-2">
            <span>Figura 9.1 · Valores Límite Umbral (VLU) de TGBH en °C — Res. MTESS 295/03 (Anexo II)</span>
            <span className="font-mono text-[10px] text-amber-300 shrink-0">Estrés Térmico · Protección Vital</span>
          </div>
          <div className="p-3 bg-white overflow-x-auto">
            <table className="w-full text-left border-collapse text-[11px] tabular-nums">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="p-2 border border-slate-700">Régimen Trabajo / Descanso por Hora</th>
                  <th className="p-2 border border-slate-700 text-center">Liviano<br />(&lt; 230 W)</th>
                  <th className="p-2 border border-slate-700 text-center">Moderado<br />(230–400 W)</th>
                  <th className="p-2 border border-slate-700 text-center">Pesado<br />(400–580 W)</th>
                  <th className="p-2 border border-slate-700 text-center">Muy Pesado<br />(&gt; 580 W)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr className="bg-emerald-50/40">
                  <td className="p-2 border border-slate-200 font-bold">100 % Trabajo Continuo</td>
                  <td className="p-2 border border-slate-200 text-center font-bold">29,5 °C</td>
                  <td className="p-2 border border-slate-200 text-center font-bold">27,5 °C</td>
                  <td className="p-2 border border-slate-200 text-center font-bold">26,0 °C</td>
                  <td className="p-2 border border-slate-200 text-center font-bold bg-red-100 text-red-900">No permitido</td>
                </tr>
                <tr>
                  <td className="p-2 border border-slate-200 font-bold">75 % Trabajo / 25 % Descanso</td>
                  <td className="p-2 border border-slate-200 text-center font-bold">30,5 °C</td>
                  <td className="p-2 border border-slate-200 text-center font-bold">28,5 °C</td>
                  <td className="p-2 border border-slate-200 text-center font-bold">27,5 °C</td>
                  <td className="p-2 border border-slate-200 text-center font-bold bg-red-100 text-red-900">No permitido</td>
                </tr>
                <tr className="bg-amber-50/50">
                  <td className="p-2 border border-slate-200 font-bold">50 % Trabajo / 50 % Descanso</td>
                  <td className="p-2 border border-slate-200 text-center font-bold">31,5 °C</td>
                  <td className="p-2 border border-slate-200 text-center font-bold">30,0 °C</td>
                  <td className="p-2 border border-slate-200 text-center font-bold">29,0 °C</td>
                  <td className="p-2 border border-slate-200 text-center font-bold">28,0 °C</td>
                </tr>
                <tr className="bg-red-50/50">
                  <td className="p-2 border border-slate-200 font-bold">25 % Trabajo / 75 % Descanso</td>
                  <td className="p-2 border border-slate-200 text-center font-bold">32,5 °C</td>
                  <td className="p-2 border border-slate-200 text-center font-bold">31,0 °C</td>
                  <td className="p-2 border border-slate-200 text-center font-bold">30,0 °C</td>
                  <td className="p-2 border border-slate-200 text-center font-bold">29,5 °C</td>
                </tr>
              </tbody>
            </table>
            <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-3 gap-2 text-[10.5px]">
              <div className="p-2 rounded bg-slate-50 border border-slate-200">
                <strong className="text-slate-900">Trabajador No Aclimatado:</strong> Restar <strong>2,0 °C a 3,0 °C</strong> a los valores límite de la tabla (requiere 7–14 días de adaptación).
              </div>
              <div className="p-2 rounded bg-amber-50 border border-amber-200">
                <strong className="text-amber-950">Corrección por Ropa:</strong> Mameluco doble capa +3 °C; traje impermeable barrera vapor (Tyvek) +10 a +11 °C al TGBH medido.
              </div>
              <div className="p-2 rounded bg-red-50 border border-red-200">
                <strong className="text-red-950">Límite Fisiológico de Parada:</strong> FC &gt; (180 − edad) lpm, o T° interna &gt; 38,5 °C (aclim.) / 38,0 °C (no aclim.).
              </div>
            </div>
          </div>
        </figure>
      );

    // =========================================================================
    // UNIDAD 9B: CASO HILANDERÍA DE JEAN (TGBH VS FANGER + VENTILACIÓN)
    // =========================================================================
    case 'u09_fanger_hilanderia_jean':
      return (
        <figure className={wrapperCls}>
          <div className="px-4 py-2 bg-slate-900 text-white text-xs font-semibold flex items-center justify-between gap-2">
            <span>Figura 9.2 · Caso Real: Hilandería de Denim (TGBH Legal vs. Fanger Industrial + Rediseño)</span>
            <span className="font-mono text-[10px] text-sky-300 shrink-0">Productividad y Confort en Planta</span>
          </div>
          <div className="p-3 bg-slate-50 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            {/* Panel A: Situación inicial */}
            <div className="bg-white border border-red-200 rounded-lg overflow-hidden flex flex-col justify-between">
              <div className="bg-red-50 border-b border-red-200 px-3 py-2 font-bold text-red-950">
                A. Situación Inicial · Legalmente Aprobada pero Inviable
              </div>
              <div className="p-3 space-y-2.5 flex-1">
                <div className="p-2.5 rounded bg-sky-50 border border-sky-200 text-[11px] tabular-nums">
                  <p className="font-bold text-sky-950">Proceso Textil Denim: HR = 70% · Aire quieto (v = 0,12 m/s)</p>
                  <p className="text-slate-700 mt-0.5">
                    t_a = 25,5 °C · t_g = 26,0 °C · t_bh = 22,1 °C (humedad necesaria para no cortar urdimbre)
                  </p>
                </div>
                <div className="p-2.5 rounded bg-slate-50 border border-slate-200 text-[11px] space-y-1">
                  <p><strong>Carga humana:</strong> M = 3,3 met (Moderado) · Gabardina pesada (1,05 clo)</p>
                  <p className="text-red-800 font-semibold">
                    El sudor no evapora en piel → fatiga central prematura y torpeza en enhebrado.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[11px] tabular-nums">
                  <div className="p-2.5 rounded bg-emerald-50 border border-emerald-200">
                    <p className="font-bold text-emerald-950">Res. 295/03 (Estrés)</p>
                    <p className="font-mono font-bold text-emerald-800 mt-0.5">TGBH = 23,3 °C &lt; 27,5 °C</p>
                    <p className="text-[10px] text-slate-600">Sin riesgo letal (Cumple ley)</p>
                  </div>
                  <div className="p-2.5 rounded bg-red-100 border border-red-300">
                    <p className="font-bold text-red-950">Fanger (Confort Planta)</p>
                    <p className="font-mono font-bold text-red-900 mt-0.5">PMV = +2,24 · PPD 86%</p>
                    <p className="text-[10px] text-red-900">+18% paradas · 4× fallas tela</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Panel B: Rediseño Ventilación por Desplazamiento */}
            <div className="bg-white border border-emerald-300 rounded-lg overflow-hidden flex flex-col justify-between">
              <div className="bg-emerald-50 border-b border-emerald-200 px-3 py-2 font-bold text-emerald-950">
                B. Solución de Ingeniería: Ventilación por Desplazamiento
              </div>
              <div className="p-3 space-y-2.5 flex-1">
                <div className="p-2.5 rounded bg-sky-50 border border-sky-200 text-[11px]">
                  <p className="font-bold text-sky-950">Estratificación controlada en nave de telares</p>
                  <p className="text-slate-700 mt-0.5">
                    Se preserva <strong>HR = 70%</strong> en la franja superior de bobinas e hilos mientras se inyecta aire fresco a nivel de piso en pasillos.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[11px] tabular-nums">
                  <div className="p-2.5 rounded bg-slate-50 border border-slate-200">
                    <p className="font-bold text-slate-900">1. Toberas en pasillo</p>
                    <p className="text-slate-700">Flujo laminar bajo a <strong>v = 0,40 m/s</strong> directo al operario.</p>
                  </div>
                  <div className="p-2.5 rounded bg-slate-50 border border-slate-200">
                    <p className="font-bold text-slate-900">2. Ropa técnica ligera</p>
                    <p className="text-slate-700">Tejido transpirable de <strong>1,05 → 0,65 clo</strong>.</p>
                  </div>
                </div>
                <div className="p-3 rounded bg-slate-900 text-white text-center space-y-1 tabular-nums">
                  <p className="text-xs font-bold text-emerald-300">
                    Post-Intervención: PMV cae de +2,24 a +0,68 (PPD 86% → 15%)
                  </p>
                  <p className="text-[11px] text-slate-100">
                    −14% tiempo de telares parados · +1.200 m/semana de tela jean de 1.ª calidad
                  </p>
                </div>
              </div>
            </div>
          </div>
        </figure>
      );

    // =========================================================================
    // UNIDAD 10: ROSA / IRAM 3753 PVD VS NOTEBOOK (FOTO REAL + AUDITORÍA)
    // =========================================================================
    case 'u10_rosa_pvd_informe':
      return (
        <figure className={wrapperCls}>
          <div className="px-4 py-2 bg-slate-900 text-white text-xs font-semibold flex items-center justify-between gap-2">
            <span>Figura 10.1 · Puesto Administrativo ROSA / IRAM 3753 vs. Teletrabajo en Notebook sin Atril</span>
            <span className="font-mono text-[10px] text-sky-300 shrink-0">Umbral de Acción ROSA ≥ 5</span>
          </div>
          <div className="p-3 bg-slate-50 grid grid-cols-1 md:grid-cols-12 gap-3">
            {/* Foto real puesto oficina */}
            <div className="md:col-span-5 bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col">
              <div className={`bg-slate-950 overflow-hidden ${compact ? 'h-44' : 'h-56'}`}>
                <img
                  src={rosaOficinaImg}
                  alt="Estación de oficina administrativa evaluada con criterio ROSA"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-2.5 text-[11px] text-slate-700 bg-white border-t border-slate-200">
                Puesto auditado bajo <strong>ROSA</strong> e <strong>IRAM 3753</strong>: borde superior de pantalla al nivel ocular (45–75 cm), codos a 90° y luz poplítea de 5–8 cm.
              </div>
            </div>

            {/* Tabla comparativa ROSA 7 vs ROSA 2 */}
            <div className="md:col-span-7 bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col">
              <div className="px-3 py-2 bg-slate-100 border-b border-slate-200 text-[11.5px] font-bold text-slate-900">
                Comparativa Pericial: Notebook Directa (ROSA = 7) vs. Puesto IRAM 3753 (ROSA = 2)
              </div>
              <div className="overflow-x-auto flex-1">
                <table className="w-full text-left border-collapse text-[11px] tabular-nums">
                  <thead>
                    <tr className="bg-slate-900 text-white">
                      <th className="p-2 border border-slate-700">Subsistema</th>
                      <th className="p-2 border border-slate-700">Incorrecto (ROSA = 7)</th>
                      <th className="p-2 border border-slate-700">Correcto (ROSA = 2)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr>
                      <td className="p-2 font-bold text-slate-900">Pantalla (B)</td>
                      <td className="p-2 bg-red-50 text-red-900">Notebook baja → cuello −35° (+3 pts)</td>
                      <td className="p-2 bg-emerald-50 text-emerald-900">Atril o monitor a altura ocular (0°–10°)</td>
                    </tr>
                    <tr>
                      <td className="p-2 font-bold text-slate-900">Silla (A)</td>
                      <td className="p-2 bg-red-50 text-red-900">Fija sin lumbar ni apoyabrazos (+7 A)</td>
                      <td className="p-2 bg-emerald-50 text-emerald-900">IRAM 3753 regulable + apoyo lumbar</td>
                    </tr>
                    <tr>
                      <td className="p-2 font-bold text-slate-900">Teclado / Mouse</td>
                      <td className="p-2 bg-red-50 text-red-900">Integrados → filo mesa corta muñeca (+6 B)</td>
                      <td className="p-2 bg-emerald-50 text-emerald-900">Teclado USB + mouse externo, codo 90°</td>
                    </tr>
                    <tr>
                      <td className="p-2 font-bold text-slate-900">Dictamen</td>
                      <td className="p-2 bg-red-100 text-red-950 font-bold">ROSA ≥ 5 · Intervención Inmediata</td>
                      <td className="p-2 bg-emerald-100 text-emerald-950 font-bold">ROSA = 2 · Riesgo Aceptable</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </figure>
      );

    default:
      return null;
  }
};

export const BOOKLET_WORKER_PHOTOS = {
  kinoveaCleanImg,
  biomecanicaCleanImg,
  levantamientoImg,
  repetitividadImg,
  dinamometroImg,
  tgbhImg,
  rosaOficinaImg,
};
