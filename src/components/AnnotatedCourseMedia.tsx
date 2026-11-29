import React, { useEffect, useState } from 'react';
import { Eye, Layers, Maximize2, Sparkles, X } from 'lucide-react';
import { CourseVisualPlate, type CourseVisualPlateId } from './ErgoVisualPedagogy';
import { CourseSlideDiagramCard, CUSTOM_SLIDE_DIAGRAM_IDS } from './CourseSlideDiagramCard';

export type CourseAnnotationKind =
  | 'seleccion_metodo_flujo'
  | 'kinovea_prolongacion'
  | 'biomecanica_l5s1'
  | 'levantamiento_zonas'
  | 'repetitividad_muneca'
  | 'dinamometro_empuje'
  | 'medidor_tgbh'
  | 'oficina_rosa';

interface Props {
  src: string;
  alt: string;
  caption: string;
  annotationKind?: CourseAnnotationKind;
  biomechLoadKg?: number;
  biomechDistCm?: number;
}

export const AnnotatedCourseMedia: React.FC<Props> = ({
  src,
  alt,
  caption,
  annotationKind,
  biomechLoadKg = 18,
  biomechDistCm = 45,
}) => {
  const [imgBroken, setImgBroken] = useState(false);
  const [showOverlay, setShowOverlay] = useState(true);
  const [kinoveaShowWrong, setKinoveaShowWrong] = useState(false);
  const [isZoomOpen, setIsZoomOpen] = useState(false);

  useEffect(() => {
    setImgBroken(false);
    setIsZoomOpen(false);
    setKinoveaShowWrong(false);
  }, [src]);

  const leverForceN = Math.round((biomechLoadKg * 9.81 * (biomechDistCm / 100)) / 0.05);
  const isPureSchematic = src.startsWith('diagram:');
  const CUSTOM_DIAGRAMS = new Set([
    'diagram:seleccion_metodo',
    'diagram:proceso_7_pasos',
    'diagram:factores_riesgo_7',
  ]);
  const isExtendedDiagram = CUSTOM_SLIDE_DIAGRAM_IDS.has(src);
  const schematicPlateId =
    isPureSchematic && !CUSTOM_DIAGRAMS.has(src) && !isExtendedDiagram
      ? (src.replace('diagram:', '') as CourseVisualPlateId)
      : null;

  if (isExtendedDiagram) {
    return (
      <figure className="bg-white border border-slate-300 rounded-lg overflow-hidden">
        <CourseSlideDiagramCard diagramId={src} />
        <figcaption className="px-4 py-2.5 bg-slate-50 border-t border-slate-200 text-xs text-slate-600 leading-relaxed">
          {caption || alt}
        </figcaption>
      </figure>
    );
  }

  if (schematicPlateId) {
    return <CourseVisualPlate plateId={schematicPlateId} compact />;
  }

  return (
    <figure className="bg-slate-900 border border-slate-800 rounded-lg overflow-hidden">
      {/* Barra superior compacta del recurso visual */}
      <div className="px-3.5 py-2 bg-slate-950 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-medium text-slate-200 truncate">
          {src === 'diagram:proceso_7_pasos'
            ? 'Flujo Metodológico · Los 7 Pasos de la Evaluación Ergonómica'
            : src === 'diagram:factores_riesgo_7'
              ? 'Identificación Inicial · Los 7 Factores de Riesgo Ergonómico'
              : annotationKind === 'seleccion_metodo_flujo'
                ? 'Guía de Navegación Rápida · Selección del Método por Factor de Riesgo'
                : annotationKind === 'kinovea_prolongacion'
                  ? 'Lámina Fotogramétrica en Español · Convención Kinovea'
                  : annotationKind === 'biomecanica_l5s1'
                    ? 'Corte Anatómico L5–S1 · Sistema de Palanca Vertebral'
                    : annotationKind === 'dinamometro_empuje'
                      ? 'Dinamómetro Digital Industrial · Lectura en Campo'
                      : annotationKind === 'medidor_tgbh'
                        ? 'Equipo TGBH (Estrés Térmico) · Identificación de Sensores'
                        : annotationKind === 'oficina_rosa'
                          ? 'Puesto Administrativo con PVD · Criterios ROSA'
                          : 'Referencia Visual de Puesto Laboral (Argentina)'}
        </span>

        <div className="flex items-center gap-1.5 shrink-0">
          {annotationKind === 'kinovea_prolongacion' && showOverlay && (
            <button
              type="button"
              onClick={() => setKinoveaShowWrong((v) => !v)}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-[11px] font-medium border cursor-pointer transition-colors whitespace-nowrap ${
                kinoveaShowWrong
                  ? 'bg-red-950 text-red-200 border-red-700 hover:bg-red-900'
                  : 'bg-sky-950 text-sky-200 border-sky-700 hover:bg-sky-900'
              }`}
            >
              <Layers className="w-3 h-3" />
              <span>{kinoveaShowWrong ? 'Viendo error común (interno)' : 'Comparar vs. error interno'}</span>
            </button>
          )}

          {annotationKind && !isPureSchematic && (
            <button
              type="button"
              onClick={() => setShowOverlay((v) => !v)}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-[11px] font-medium border cursor-pointer transition-colors whitespace-nowrap ${
                showOverlay
                  ? 'bg-sky-600 text-white border-sky-500'
                  : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
              }`}
            >
              <Eye className="w-3 h-3" />
              <span>{showOverlay ? 'Ocultar cotas' : 'Mostrar cotas'}</span>
            </button>
          )}

          {!isPureSchematic && (
            <button
              type="button"
              onClick={() => setIsZoomOpen(true)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-[11px] font-medium border border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700 hover:text-white cursor-pointer transition-colors whitespace-nowrap"
              title="Ver imagen completa sin recortes"
            >
              <Maximize2 className="w-3 h-3 text-sky-400" />
              <span>Ver completa</span>
            </button>
          )}
        </div>
      </div>

      {/* Lienzo de imagen o esquema técnico 100% en español sin recortes */}
      <div className={`relative w-full ${isPureSchematic ? 'bg-slate-50' : 'bg-slate-950 min-h-[280px] max-h-[500px] flex items-center justify-center p-2'} select-none overflow-hidden`}>
        {src === 'diagram:proceso_7_pasos' ? (
          <div className="p-4 sm:p-5 space-y-3 bg-slate-50 text-xs">
            <div className="bg-slate-900 text-white rounded-lg px-4 py-2.5 text-center">
              <p className="font-bold text-sm">Ciclo Completo de Evaluación Ergonómica en 7 Pasos</p>
              <p className="text-[11px] text-sky-300 mt-0.5">
                Desde la observación directa en planta hasta la verificación posterior al rediseño
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {[
                { n: '1', title: 'Observar', desc: 'Relevar la tarea real en campo, no solo el procedimiento escrito.', tone: 'border-sky-300 bg-white' },
                { n: '2', title: 'Identificar', desc: 'Detectar los factores de riesgo (peligros) en cada subtarea.', tone: 'border-sky-300 bg-white' },
                { n: '3', title: 'Elegir método', desc: 'Asignar RULA, REBA, NIOSH, Snook, OCRA, TGBH o ROSA según el peligro.', tone: 'border-indigo-300 bg-white' },
                { n: '4', title: 'Medir', desc: 'Registrar pesos, distancias, ángulos, frecuencias y tiempos reales.', tone: 'border-indigo-300 bg-white' },
                { n: '5', title: 'Interpretar', desc: 'Calcular el índice y compararlo con umbrales de acción legal.', tone: 'border-amber-300 bg-amber-50/40' },
                { n: '6', title: 'Corregir', desc: 'Intervenir en el origen, mecanizar o rediseñar el puesto.', tone: 'border-emerald-300 bg-emerald-50/40' },
                { n: '7', title: 'Reevaluar', desc: 'Volver a medir tras la mejora para confirmar reducción del riesgo.', tone: 'border-emerald-400 bg-emerald-50/70 sm:col-span-2' },
              ].map((step) => (
                <div key={step.n} className={`rounded-lg border p-3 ${step.tone} flex flex-col gap-1`}>
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-slate-900 text-white font-mono font-bold text-[11px] flex items-center justify-center shrink-0">
                      {step.n}
                    </span>
                    <span className="font-bold text-slate-900">{step.title}</span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-snug">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        ) : src === 'diagram:factores_riesgo_7' ? (
          <div className="p-4 sm:p-5 space-y-3 bg-slate-50 text-xs">
            <div className="bg-slate-900 text-white rounded-lg px-4 py-2.5 text-center">
              <p className="font-bold text-sm">Los 7 Factores de Riesgo Ergonómico (Planilla 1 · SRT 886/15)</p>
              <p className="text-[11px] text-sky-300 mt-0.5">
                Cada factor detectado se vincula con su método de evaluación cuantitativa en Planilla 3
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {[
                { n: '1', title: 'Posturas forzadas', desc: 'Posiciones mantenidas fuera de rango neutro (RULA, REBA, OWAS).', accent: 'bg-sky-700' },
                { n: '2', title: 'Levantamiento de cargas', desc: 'Izar o descender bultos manualmente desde el piso o altura (NIOSH).', accent: 'bg-emerald-700' },
                { n: '3', title: 'Empuje, arrastre y transporte', desc: 'Mover carros, zorras o transportar carga caminando (Snook y Ciriello).', accent: 'bg-teal-700' },
                { n: '4', title: 'Movimientos repetitivos', desc: 'Ciclos cortos de extremidad superior con alta frecuencia (OCRA / JSI / NAM).', accent: 'bg-amber-600' },
                { n: '5', title: 'Ambiente térmico', desc: 'Exposición a calor radiante o disconfort térmico (TGBH / Fanger).', accent: 'bg-red-600' },
                { n: '6', title: 'Vibraciones', desc: 'Transmisión mecánica cuerpo entero o mano-brazo (Dec. 351/79 y Res. 295/03).', accent: 'bg-indigo-700' },
                { n: '7', title: 'Organización del trabajo', desc: 'Ritmo impuesto, falta de pausas activas, turnos extensos y ausencia de rotación.', accent: 'bg-slate-800 sm:col-span-2 lg:col-span-3' },
              ].map((f) => (
                <div key={f.n} className={`rounded-lg border border-slate-200 bg-white overflow-hidden flex flex-col ${f.n === '7' ? 'sm:col-span-2 lg:col-span-3' : ''}`}>
                  <div className={`${f.accent} text-white px-3 py-1.5 font-bold text-[11.5px] flex items-center gap-1.5`}>
                    <span className="font-mono">{f.n}.</span>
                    <span>{f.title}</span>
                  </div>
                  <p className="p-2.5 text-[11px] text-slate-700 leading-snug">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        ) : isPureSchematic && annotationKind === 'seleccion_metodo_flujo' ? (
          <svg
            viewBox="0 0 1000 540"
            className="w-full h-auto block"
            aria-label="Árbol de selección de método ergonómico según factor de riesgo"
          >
            <rect width="1000" height="540" fill="#f8fafc" />
            <rect x="28" y="20" width="944" height="54" rx="8" fill="#0f172a" />
            <text x="500" y="45" fill="#ffffff" fontSize="15" fontWeight="700" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif">
              PASO CLAVE DEL EVALUADOR: ¿QUÉ FACTOR OBSERVÁS EN LA TAREA?
            </text>
            <text x="500" y="64" fill="#bae6fd" fontSize="12" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif">
              Un puesto casi nunca se evalúa entero con un solo método: dividí en subtareas y elegí la herramienta por peligro presente
            </text>

            {/* Tarjeta 1: Posturas */}
            <rect x="28" y="96" width="300" height="198" rx="8" fill="#ffffff" stroke="#0284c7" strokeWidth="1.8" />
            <rect x="28" y="96" width="300" height="34" rx="8" fill="#0284c7" />
            <text x="178" y="118" fill="#ffffff" fontSize="13" fontWeight="700" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif">
              1. Posturas Estáticas o Forzadas
            </text>
            <text x="44" y="154" fill="#334155" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
              ¿Qué ves en campo?
            </text>
            <text x="44" y="172" fill="#475569" fontSize="11.5" fontFamily="Plus Jakarta Sans, sans-serif">
              • Sentado / brazos y muñecas → RULA
            </text>
            <text x="44" y="191" fill="#475569" fontSize="11.5" fontFamily="Plus Jakarta Sans, sans-serif">
              • Cuerpo completo / inestable → REBA
            </text>
            <text x="44" y="210" fill="#475569" fontSize="11.5" fontFamily="Plus Jakarta Sans, sans-serif">
              • Múltiples posturas variables → OWAS
            </text>
            <rect x="42" y="232" width="272" height="46" rx="5" fill="#f0f9ff" stroke="#bae6fd" />
            <text x="52" y="251" fill="#0369a1" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              Enlace argentino: Res. SRT 886/15 (2A)
            </text>
            <text x="52" y="268" fill="#0f172a" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">
              Oficina PVD con silla/monitor → Método ROSA
            </text>

            {/* Tarjeta 2: Cargas */}
            <rect x="350" y="96" width="300" height="198" rx="8" fill="#ffffff" stroke="#059669" strokeWidth="1.8" />
            <rect x="350" y="96" width="300" height="34" rx="8" fill="#059669" />
            <text x="500" y="118" fill="#ffffff" fontSize="13" fontWeight="700" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif">
              2. Manipulación Manual de Cargas
            </text>
            <text x="366" y="154" fill="#334155" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
              ¿Qué ves en campo?
            </text>
            <text x="366" y="172" fill="#475569" fontSize="11.5" fontFamily="Plus Jakarta Sans, sans-serif">
              • Levantar / bajar bolsas o cajas → NIOSH
            </text>
            <text x="366" y="191" fill="#475569" fontSize="11.5" fontFamily="Plus Jakarta Sans, sans-serif">
              • Levante simple estándar → Res. 295/03
            </text>
            <text x="366" y="210" fill="#475569" fontSize="11.5" fontFamily="Plus Jakarta Sans, sans-serif">
              • Empuje, tracción o transporte → Snook
            </text>
            <rect x="364" y="232" width="272" height="46" rx="5" fill="#ecfdf5" stroke="#a7f3d0" />
            <text x="374" y="251" fill="#047857" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              Enlace argentino: Res. SRT 3345/15
            </text>
            <text x="374" y="268" fill="#0f172a" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">
              Límite disco L5–S1: 3.400 N · Transporte 10 t/d
            </text>

            {/* Tarjeta 3: Repetitividad */}
            <rect x="672" y="96" width="300" height="198" rx="8" fill="#ffffff" stroke="#d97706" strokeWidth="1.8" />
            <rect x="672" y="96" width="300" height="34" rx="8" fill="#d97706" />
            <text x="822" y="118" fill="#ffffff" fontSize="13" fontWeight="700" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif">
              3. Movimientos Repetitivos (MS)
            </text>
            <text x="688" y="154" fill="#334155" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
              ¿Qué ves en campo?
            </text>
            <text x="688" y="172" fill="#475569" fontSize="11.5" fontFamily="Plus Jakarta Sans, sans-serif">
              • Ciclos cortos en línea → Checklist / OCRA
            </text>
            <text x="688" y="191" fill="#475569" fontSize="11.5" fontFamily="Plus Jakarta Sans, sans-serif">
              • Mano-muñeca con fuerza → JSI (Strain Index)
            </text>
            <text x="688" y="210" fill="#475569" fontSize="11.5" fontFamily="Plus Jakarta Sans, sans-serif">
              • Criterio legal nacional → NAM / HAL
            </text>
            <rect x="686" y="232" width="272" height="46" rx="5" fill="#fffbeb" stroke="#fde68a" />
            <text x="696" y="251" fill="#92400e" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              Enlace argentino: Res. 295/03 + 886/15
            </text>
            <text x="696" y="268" fill="#0f172a" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">
              Registra acciones técnicas y pausas cada 1 h
            </text>

            {/* Tarjeta 4: Ambiente Térmico */}
            <rect x="28" y="316" width="462" height="196" rx="8" fill="#ffffff" stroke="#dc2626" strokeWidth="1.8" />
            <rect x="28" y="316" width="462" height="34" rx="8" fill="#dc2626" />
            <text x="259" y="338" fill="#ffffff" fontSize="13" fontWeight="700" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif">
              4. Ambiente Térmico: Salud vs. Confort
            </text>
            <text x="46" y="376" fill="#0f172a" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              ¿Hay riesgo de golpe de calor (hornos, chapa, aire libre)?
            </text>
            <text x="46" y="395" fill="#475569" fontSize="11.5" fontFamily="Plus Jakarta Sans, sans-serif">
              → Índice TGBH (WBGT) · Regímenes 100 %, 75 %, 50 % o 25 % según Res. 295/03.
            </text>
            <text x="46" y="425" fill="#0f172a" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              ¿El clima es templado (oficina) y querés medir bienestar?
            </text>
            <text x="46" y="444" fill="#475569" fontSize="11.5" fontFamily="Plus Jakarta Sans, sans-serif">
              → Método Fanger (PMV entre −0,5 y +0,5 · PPD &lt; 10 % de insatisfechos).
            </text>
            <rect x="46" y="464" width="426" height="32" rx="5" fill="#fef2f2" stroke="#fecaca" />
            <text x="58" y="484" fill="#991b1b" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              Regla de oro: nunca uses Fanger para evaluar estrés térmico en fundición.
            </text>

            {/* Tarjeta 5: Flujo de Trabajo y Priorización */}
            <rect x="510" y="316" width="462" height="196" rx="8" fill="#ffffff" stroke="#334155" strokeWidth="1.8" />
            <rect x="510" y="316" width="462" height="34" rx="8" fill="#1e293b" />
            <text x="741" y="338" fill="#ffffff" fontSize="13" fontWeight="700" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif">
              5. Regla Legal SRT 886/15 (Nivel Básico vs. Avanzado)
            </text>
            <text x="528" y="376" fill="#0f172a" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              1° Identificar Peligros (Planilla 1 y 2)
            </text>
            <text x="528" y="395" fill="#475569" fontSize="11.5" fontFamily="Plus Jakarta Sans, sans-serif">
              Responde SÍ / NO si existe el factor de riesgo. El peligro se identifica, NO se puntúa.
            </text>
            <text x="528" y="425" fill="#0f172a" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              2° Evaluar Riesgo (Planilla 3 · Método Internacional)
            </text>
            <text x="528" y="444" fill="#475569" fontSize="11.5" fontFamily="Plus Jakarta Sans, sans-serif">
              Si la Planilla 2 da "No Tolerable", se cuantifica con RULA, REBA, NIOSH, OCRA o Snook.
            </text>
            <rect x="528" y="464" width="426" height="32" rx="5" fill="#f1f5f9" stroke="#cbd5e1" />
            <text x="540" y="484" fill="#0f172a" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              3° Planilla 4: Rediseñar ingeniería antes que capacitar o rotar personal.
            </text>
          </svg>
        ) : schematicPlateId ? (
          <div className="p-2 bg-white">
            <CourseVisualPlate plateId={schematicPlateId} compact />
          </div>
        ) : imgBroken ? (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-slate-300 gap-2">
            <Sparkles className="w-7 h-7 text-sky-400" />
            <p className="text-xs font-semibold text-white">{alt}</p>
            <p className="text-xs text-slate-400 max-w-md">{caption}</p>
          </div>
        ) : (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setImgBroken(true)}
            onClick={() => setIsZoomOpen(true)}
            className="max-h-[470px] w-auto max-w-full object-contain mx-auto block cursor-zoom-in transition-transform hover:opacity-95"
            title="Hacé clic para ampliar y ver la imagen completa al 100%"
          />
        )}

        {/* CAPA VECTORIAL EN ESPAÑOL SOBRE LA IMAGEN */}
        {showOverlay && annotationKind === 'kinovea_prolongacion' && (
          <svg
            viewBox="0 0 1000 562"
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-label="Anotación goniométrica Kinovea en español"
          >
            {/* Vertical verdadera de referencia gravitacional */}
            <line x1="505" y1="22" x2="505" y2="532" stroke="#0284c7" strokeWidth="2.5" strokeDasharray="8 6" />
            <rect x="330" y="18" width="162" height="26" rx="4" fill="#0f172a" fillOpacity="0.9" stroke="#38bdf8" strokeWidth="1.2" />
            <text x="411" y="35" fill="#e0f2fe" fontSize="12" fontWeight="600" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif">
              Vertical verdadera (0°)
            </text>

            {/* Eje Tronco + Cuello */}
            <line x1="502" y1="275" x2="482" y2="128" stroke="#0ea5e9" strokeWidth="3" />
            <circle cx="502" cy="275" r="5.5" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5" />
            <circle cx="482" cy="128" r="5" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5" />
            <rect x="255" y="165" width="196" height="42" rx="5" fill="#ffffff" fillOpacity="0.95" stroke="#0284c7" strokeWidth="1.5" />
            <text x="267" y="183" fill="#0f172a" fontSize="12.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              Tronco: +8° (respecto vertical)
            </text>
            <text x="267" y="199" fill="#475569" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">
              C7 / Hombro respecto a Cadera
            </text>

            {/* Brazo (Hombro -> Codo) y Prolongación */}
            <line x1="487" y1="138" x2="548" y2="193" stroke="#0f172a" strokeWidth="3.5" />
            {/* Prolongación punteada ámbar del eje del brazo */}
            <line x1="548" y1="193" x2="622" y2="260" stroke="#d97706" strokeWidth="3" strokeDasharray="7 5" />
            {/* Antebrazo (Codo -> Muñeca) */}
            <line x1="548" y1="193" x2="607" y2="112" stroke="#0284c7" strokeWidth="3.5" />
            <circle cx="487" cy="138" r="5" fill="#ffffff" stroke="#0f172a" strokeWidth="2.5" />
            <circle cx="548" cy="193" r="6" fill="#ffffff" stroke="#d97706" strokeWidth="2.5" />
            <circle cx="607" cy="112" r="5" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5" />

            {!kinoveaShowWrong ? (
              <>
                <path d="M 594 234 A 62 62 0 0 0 584 143" fill="rgba(2, 132, 199, 0.18)" stroke="#0284c7" strokeWidth="2.5" />
                <rect x="635" y="148" width="305" height="58" rx="5" fill="#ffffff" fillOpacity="0.96" stroke="#0284c7" strokeWidth="1.8" />
                <text x="647" y="168" fill="#0369a1" fontSize="13" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                  CORRECTO · Antebrazo: 96° (Prolongación)
                </text>
                <text x="647" y="185" fill="#334155" fontSize="11.5" fontFamily="Plus Jakarta Sans, sans-serif">
                  Se mide desde la línea ámbar (eje del brazo)
                </text>
                <text x="647" y="199" fill="#0f766e" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                  0° = codo extendido · 96° = flexión anatómica real
                </text>
              </>
            ) : (
              <>
                <path d="M 518 166 A 42 42 0 0 1 574 157" fill="rgba(220, 38, 38, 0.2)" stroke="#dc2626" strokeWidth="2.5" />
                <rect x="635" y="148" width="315" height="58" rx="5" fill="#fef2f2" fillOpacity="0.97" stroke="#dc2626" strokeWidth="1.8" />
                <text x="647" y="168" fill="#b91c1c" fontSize="13" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                  ERROR COMÚN · Ángulo interno: 84°
                </text>
                <text x="647" y="185" fill="#7f1d1d" fontSize="11.5" fontFamily="Plus Jakarta Sans, sans-serif">
                  Si medís el ángulo interno del codo sin prolongar,
                </text>
                <text x="647" y="199" fill="#7f1d1d" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                  una flexión leve (30°) da 150° e invierte la lectura.
                </text>
              </>
            )}

            {/* Muslo y Pierna (Prolongación en Rodilla) */}
            <line x1="498" y1="295" x2="516" y2="398" stroke="#0f172a" strokeWidth="3.5" />
            <line x1="516" y1="398" x2="533" y2="495" stroke="#d97706" strokeWidth="3" strokeDasharray="7 5" />
            <line x1="516" y1="398" x2="486" y2="508" stroke="#0284c7" strokeWidth="3.5" />
            <circle cx="516" cy="398" r="5.5" fill="#ffffff" stroke="#d97706" strokeWidth="2.5" />
            <path d="M 526 456 A 58 58 0 0 1 500 456" fill="rgba(2, 132, 199, 0.22)" stroke="#0284c7" strokeWidth="2.2" />

            <rect x="556" y="388" width="310" height="54" rx="5" fill="#ffffff" fillOpacity="0.95" stroke="#d97706" strokeWidth="1.6" />
            <text x="568" y="408" fill="#92400e" fontSize="12.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              Pierna: 24° desde prolongación del muslo
            </text>
            <text x="568" y="424" fill="#334155" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">
              Rodilla extendida = 0° (NO 180°). Regla: 180° − interno.
            </text>
          </svg>
        )}

        {showOverlay && annotationKind === 'biomecanica_l5s1' && (
          <svg
            viewBox="0 0 1000 562"
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-label="Diagrama de palanca vertebral L5-S1 en español"
          >
            {/* Resaltado del fulcro L5-S1 en el detalle derecho */}
            <circle cx="678" cy="378" r="14" fill="rgba(245, 158, 11, 0.3)" stroke="#f59e0b" strokeWidth="3" />
            <circle cx="678" cy="378" r="5" fill="#ffffff" />

            {/* Etiqueta Fulcro */}
            <line x1="692" y1="378" x2="778" y2="395" stroke="#f59e0b" strokeWidth="2.2" />
            <rect x="772" y="376" width="208" height="44" rx="5" fill="#0f172a" fillOpacity="0.92" stroke="#f59e0b" strokeWidth="1.5" />
            <text x="784" y="395" fill="#fef3c7" fontSize="12.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              Fulcro: Disco L5–S1
            </text>
            <text x="784" y="411" fill="#cbd5e1" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">
              Punto de apoyo de la palanca
            </text>

            {/* Brazo muscular interno (5 cm) */}
            <line x1="678" y1="320" x2="738" y2="320" stroke="#38bdf8" strokeWidth="3" />
            <line x1="678" y1="312" x2="678" y2="328" stroke="#38bdf8" strokeWidth="2.5" />
            <line x1="738" y1="312" x2="738" y2="328" stroke="#38bdf8" strokeWidth="2.5" />
            <rect x="752" y="294" width="228" height="58" rx="5" fill="#0f172a" fillOpacity="0.92" stroke="#38bdf8" strokeWidth="1.5" />
            <text x="764" y="313" fill="#e0f2fe" fontSize="12.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              Brazo muscular interno = 5 cm
            </text>
            <text x="764" y="329" fill="#bae6fd" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">
              Erector espinal: Fm ≈ {leverForceN.toLocaleString('es-AR')} N
            </text>
            <text x="764" y="344" fill="#94a3b8" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">
              (Relación de desventaja 9:1 a 12:1)
            </text>

            {/* En el obrero izquierdo: Distancia horizontal H y Peso W */}
            <circle cx="385" cy="300" r="8" fill="#f59e0b" stroke="#ffffff" strokeWidth="2" />
            <line x1="385" y1="342" x2="255" y2="342" stroke="#ef4444" strokeWidth="3" />
            <line x1="385" y1="300" x2="385" y2="352" stroke="#ef4444" strokeWidth="1.8" strokeDasharray="5 4" />
            <line x1="255" y1="310" x2="255" y2="352" stroke="#ef4444" strokeWidth="1.8" strokeDasharray="5 4" />

            {/* Flecha peso de la carga */}
            <line x1="255" y1="355" x2="255" y2="425" stroke="#ef4444" strokeWidth="4" />
            <polygon points="255,435 247,418 263,418" fill="#ef4444" />

            <rect x="26" y="425" width="265" height="58" rx="5" fill="#ffffff" fillOpacity="0.96" stroke="#dc2626" strokeWidth="1.6" />
            <text x="38" y="445" fill="#991b1b" fontSize="12.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              Carga W = {biomechLoadKg} kg · Distancia H = {biomechDistCm} cm
            </text>
            <text x="38" y="462" fill="#334155" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">
              Cuanto mayor es H, mayor momento flexor en L5–S1
            </text>
            <text x="38" y="476" fill="#0f172a" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
              Límite NIOSH de compresión discal: 3.400 N
            </text>
          </svg>
        )}

        {showOverlay && annotationKind === 'dinamometro_empuje' && (
          <svg
            viewBox="0 0 1000 562"
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-label="Señalización de dinamómetro en español"
          >
            <rect x="34" y="34" width="320" height="72" rx="6" fill="#0f172a" fillOpacity="0.9" stroke="#38bdf8" strokeWidth="1.5" />
            <text x="48" y="57" fill="#38bdf8" fontSize="12.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              1. Fuerza Inicial (Pico de Arranque)
            </text>
            <text x="48" y="75" fill="#f8fafc" fontSize="11.5" fontFamily="Plus Jakarta Sans, sans-serif">
              Lectura máxima para vencer la inercia del carro.
            </text>
            <text x="48" y="92" fill="#94a3b8" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">
              Se registra en modo PICO (Peak) en Newton (N) o kgf.
            </text>

            <rect x="34" y="442" width="350" height="72" rx="6" fill="#0f172a" fillOpacity="0.9" stroke="#10b981" strokeWidth="1.5" />
            <text x="48" y="465" fill="#34d399" fontSize="12.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              2. Fuerza Sostenida (Traslado Continuo)
            </text>
            <text x="48" y="483" fill="#f8fafc" fontSize="11.5" fontFamily="Plus Jakarta Sans, sans-serif">
              Fuerza promedio necesaria para mantener rodadura.
            </text>
            <text x="48" y="500" fill="#94a3b8" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">
              Ambos valores se contrastan con Snook &amp; Ciriello / SRT 886/15.
            </text>

            <line x1="354" y1="74" x2="532" y2="296" stroke="#38bdf8" strokeWidth="2.2" strokeDasharray="5 4" />
            <circle cx="532" cy="296" r="7" fill="#38bdf8" fillOpacity="0.35" stroke="#38bdf8" strokeWidth="2.2" />
          </svg>
        )}

        {showOverlay && annotationKind === 'medidor_tgbh' && (
          <svg
            viewBox="0 0 1000 562"
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-label="Identificación de sensores TGBH en español"
          >
            {/* Sensor Globo Negro (izquierda arriba) */}
            <line x1="432" y1="115" x2="290" y2="95" stroke="#f59e0b" strokeWidth="2.5" />
            <circle cx="432" cy="115" r="7" fill="#f59e0b" stroke="#ffffff" strokeWidth="2" />
            <rect x="28" y="66" width="265" height="60" rx="5" fill="#0f172a" fillOpacity="0.92" stroke="#f59e0b" strokeWidth="1.5" />
            <text x="40" y="88" fill="#fde68a" fontSize="12.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              Termómetro de Globo Negro (t_g)
            </text>
            <text x="40" y="106" fill="#f8fafc" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">
              Mide calor radiante (hornos, chapa, sol).
            </text>
            <text x="40" y="120" fill="#94a3b8" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">
              Requiere ~20–25 min de estabilización en puesto.
            </text>

            {/* Sensor Bulbo Seco protegido (derecha arriba) */}
            <line x1="585" y1="120" x2="705" y2="95" stroke="#38bdf8" strokeWidth="2.5" />
            <circle cx="585" cy="120" r="7" fill="#38bdf8" stroke="#ffffff" strokeWidth="2" />
            <rect x="702" y="66" width="270" height="58" rx="5" fill="#0f172a" fillOpacity="0.92" stroke="#38bdf8" strokeWidth="1.5" />
            <text x="714" y="88" fill="#bae6fd" fontSize="12.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              Termómetro de Bulbo Seco (t_a)
            </text>
            <text x="714" y="106" fill="#f8fafc" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">
              Temperatura del aire protegida de radiación.
            </text>
            <text x="714" y="119" fill="#94a3b8" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">
              Ponderación 0,1 solo con carga solar directa.
            </text>

            {/* Bulbo Húmedo Natural con mecha (abajo derecha del cabezal) */}
            <line x1="586" y1="242" x2="705" y2="258" stroke="#10b981" strokeWidth="2.5" />
            <circle cx="586" cy="242" r="7" fill="#10b981" stroke="#ffffff" strokeWidth="2" />
            <rect x="702" y="232" width="270" height="60" rx="5" fill="#0f172a" fillOpacity="0.92" stroke="#10b981" strokeWidth="1.5" />
            <text x="714" y="253" fill="#a7f3d0" fontSize="12.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              Bulbo Húmedo Natural (t_bh)
            </text>
            <text x="714" y="271" fill="#f8fafc" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">
              Mecha con agua destilada: representa el 70% (0,7)
            </text>
            <text x="714" y="285" fill="#94a3b8" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">
              del índice TGBH (capacidad de evaporar sudor).
            </text>
          </svg>
        )}

        {showOverlay && annotationKind === 'oficina_rosa' && (
          <svg
            viewBox="0 0 1000 562"
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-label="Puntos de control ROSA en puesto de oficina en español"
          >
            <circle cx="355" cy="145" r="7" fill="#0ea5e9" stroke="#ffffff" strokeWidth="2" />
            <rect x="28" y="88" width="248" height="44" rx="5" fill="#0f172a" fillOpacity="0.92" stroke="#38bdf8" strokeWidth="1.4" />
            <text x="40" y="107" fill="#e0f2fe" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              Sección B · Pantalla (45–75 cm)
            </text>
            <text x="40" y="123" fill="#cbd5e1" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">
              Borde superior a la altura ocular, sin reflejos.
            </text>
            <line x1="276" y1="115" x2="348" y2="143" stroke="#38bdf8" strokeWidth="2" />

            <circle cx="565" cy="308" r="7" fill="#10b981" stroke="#ffffff" strokeWidth="2" />
            <rect x="752" y="248" width="222" height="44" rx="5" fill="#0f172a" fillOpacity="0.92" stroke="#10b981" strokeWidth="1.4" />
            <text x="764" y="267" fill="#a7f3d0" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              Sección C · Teclado y Mouse
            </text>
            <text x="764" y="283" fill="#cbd5e1" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">
              Codos ~90° y muñecas en posición neutra.
            </text>
            <line x1="752" y1="274" x2="572" y2="308" stroke="#10b981" strokeWidth="2" />

            <circle cx="678" cy="390" r="7" fill="#f59e0b" stroke="#ffffff" strokeWidth="2" />
            <rect x="752" y="380" width="222" height="44" rx="5" fill="#0f172a" fillOpacity="0.92" stroke="#f59e0b" strokeWidth="1.4" />
            <text x="764" y="399" fill="#fde68a" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              Sección A · Silla Ergonómica
            </text>
            <text x="764" y="415" fill="#cbd5e1" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">
              Apoyo lumbar firme, espacio poplíteo y pies apoyados.
            </text>
            <line x1="752" y1="402" x2="685" y2="391" stroke="#f59e0b" strokeWidth="2" />
          </svg>
        )}

        {showOverlay && annotationKind === 'levantamiento_zonas' && (
          <svg
            viewBox="0 0 1000 562"
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-label="Zonas de levantamiento NIOSH en español"
          >
            <line x1="408" y1="375" x2="528" y2="375" stroke="#ef4444" strokeWidth="3.5" />
            <circle cx="408" cy="375" r="6" fill="#ef4444" stroke="#ffffff" strokeWidth="2" />
            <circle cx="528" cy="375" r="6" fill="#ef4444" stroke="#ffffff" strokeWidth="2" />
            <rect x="28" y="34" width="320" height="58" rx="5" fill="#0f172a" fillOpacity="0.92" stroke="#ef4444" strokeWidth="1.5" />
            <text x="40" y="54" fill="#fecaca" fontSize="12.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              Distancia Horizontal (H) y Vertical (V)
            </text>
            <text x="40" y="71" fill="#f8fafc" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">
              H: punto medio entre tobillos hasta proyección de manos.
            </text>
            <text x="40" y="85" fill="#94a3b8" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">
              V: altura de agarre desde el suelo al inicio y destino.
            </text>
          </svg>
        )}

        {showOverlay && annotationKind === 'repetitividad_muneca' && (
          <svg
            viewBox="0 0 1000 562"
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-label="Factores de repetitividad en muñeca y mano en español"
          >
            <circle cx="585" cy="312" r="9" fill="#f59e0b" fillOpacity="0.35" stroke="#f59e0b" strokeWidth="2.5" />
            <circle cx="658" cy="340" r="9" fill="#38bdf8" fillOpacity="0.35" stroke="#38bdf8" strokeWidth="2.5" />
            <rect x="595" y="42" width="375" height="62" rx="5" fill="#0f172a" fillOpacity="0.92" stroke="#f59e0b" strokeWidth="1.5" />
            <text x="608" y="63" fill="#fde68a" fontSize="12.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              Evaluación NAM / HAL · JSI · OCRA
            </text>
            <text x="608" y="81" fill="#f8fafc" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">
              Observe ciclo de trabajo (s), acciones técnicas/min,
            </text>
            <text x="608" y="96" fill="#cbd5e1" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">
              agarre en pinza y desviación o flexo-extensión de muñeca.
            </text>
          </svg>
        )}
      </div>

      <figcaption className="px-4 py-2.5 bg-slate-950 border-t border-slate-800 text-xs text-slate-300">
        {caption}
      </figcaption>

      {/* Lightbox a pantalla completa al hacer clic en Ver completa o en la imagen */}
      {isZoomOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
          onClick={() => setIsZoomOpen(false)}
        >
          <div
            className="bg-slate-900 border border-slate-700 rounded-xl max-w-5xl w-full max-h-[95vh] overflow-hidden flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 bg-slate-950 border-b border-slate-800 flex items-center justify-between text-xs text-white">
              <span className="font-semibold truncate max-w-xl text-sky-300">{caption || alt}</span>
              <button
                type="button"
                onClick={() => setIsZoomOpen(false)}
                className="p-1 hover:bg-slate-800 rounded text-slate-400 hover:text-white cursor-pointer"
                title="Cerrar vista completa"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 bg-slate-950/90 flex-1 flex items-center justify-center overflow-auto min-h-[350px] max-h-[78vh]">
              <img
                src={src}
                alt={alt}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-auto max-w-full object-contain mx-auto"
              />
            </div>
            <div className="px-4 py-2.5 bg-slate-950 border-t border-slate-800 text-xs text-slate-300 flex items-center justify-between">
              <span className="text-[11px] text-slate-400">{caption}</span>
              <div className="flex items-center gap-2">
                <a
                  href={src}
                  download
                  className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-white rounded font-medium text-xs cursor-pointer inline-flex items-center gap-1"
                >
                  Descargar
                </a>
                <button
                  type="button"
                  onClick={() => setIsZoomOpen(false)}
                  className="px-3 py-1 bg-sky-700 hover:bg-sky-600 text-white rounded font-medium text-xs cursor-pointer"
                >
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </figure>
  );
};
