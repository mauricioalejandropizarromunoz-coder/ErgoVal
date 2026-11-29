import React from 'react';

export const CUSTOM_SLIDE_DIAGRAM_IDS = new Set<string>([
  'diagram:nachemson_presion',
  'diagram:kinovea_errores',
  'diagram:rula_muscular_fuerza',
  'diagram:rula_tabla_c',
  'diagram:owas_categorias',
  'diagram:reba_orden_calculo',
  'diagram:reba_niveles',
  'diagram:niosh_ejemplo_12kg',
  'diagram:niosh_interpretacion',
  'diagram:niosh_limites',
  'diagram:snook_vs_niosh',
  'diagram:snook_variables',
  'diagram:snook_ejemplo_transporte',
  'diagram:ocra_zonas',
  'diagram:jsi_factores',
  'diagram:jsi_ejemplo_675',
  'diagram:tgbh_metabolismo',
  'diagram:ceguera_termica',
  'diagram:rosa_tabla_f',
  'diagram:srt886_planillas_4',
  'diagram:srt886_priorizacion',
]);

interface Props {
  diagramId: string;
}

export const CourseSlideDiagramCard: React.FC<Props> = ({ diagramId }) => {
  switch (diagramId) {
    case 'diagram:kinovea_errores':
      return (
        <div className="p-4 sm:p-5 space-y-3 bg-slate-50 text-xs">
          <div className="bg-slate-900 text-white rounded-lg px-4 py-2.5 text-center">
            <p className="font-bold text-sm">Los 3 Errores Clásicos en Fotogrametría con Kinovea</p>
            <p className="text-[11px] text-sky-300 mt-0.5">
              Verifique estos tres puntos antes de volcar cualquier ángulo al protocolo oficial
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            <div className="bg-white border border-red-200 rounded-lg p-3 space-y-1.5">
              <span className="inline-block px-2 py-0.5 rounded bg-red-100 text-red-900 font-bold text-[10px]">
                ERROR 1 · PERSPECTIVA
              </span>
              <p className="font-bold text-slate-900">Cámara oblicua al movimiento</p>
              <p className="text-slate-600 leading-snug">
                Si el eje no es perpendicular (90°) al plano sagital, un ángulo real de 60° se distorsiona a 51° (tan θ′ = tan θ × cos φ).
              </p>
            </div>
            <div className="bg-white border border-amber-200 rounded-lg p-3 space-y-1.5">
              <span className="inline-block px-2 py-0.5 rounded bg-amber-100 text-amber-950 font-bold text-[10px]">
                ERROR 2 · REFERENCIA
              </span>
              <p className="font-bold text-slate-900">Medir contra la vertical</p>
              <p className="text-slate-600 leading-snug">
                Antebrazo, cuello, muñeca y rodilla (REBA) se miden contra la prolongación del segmento proximal, nunca contra la vertical.
              </p>
            </div>
            <div className="bg-white border border-sky-200 rounded-lg p-3 space-y-1.5">
              <span className="inline-block px-2 py-0.5 rounded bg-sky-100 text-sky-900 font-bold text-[10px]">
                ERROR 3 · ÁNGULO INCLUIDO
              </span>
              <p className="font-bold text-slate-900">Confundir ángulo interno con flexión</p>
              <p className="text-slate-600 leading-snug">
                La flexión real es 180° menos el ángulo incluido. Un codo a 110° incluidos equivale a 70° de flexión (1 punto en RULA).
              </p>
            </div>
          </div>
        </div>
      );

    case 'diagram:nachemson_presion':
      return (
        <div className="p-4 sm:p-5 space-y-3 bg-slate-50 text-xs">
          <div className="bg-slate-900 text-white rounded-lg px-4 py-2.5 text-center">
            <p className="font-bold text-sm">Presión Intradiscal Relativa según Postura (Nachemson)</p>
            <p className="text-[11px] text-sky-300 mt-0.5">
              Base 100 % = postura de pie relajado · Valores orientativos sobre discos lumbares L3–L5/S1
            </p>
          </div>
          <div className="space-y-2 bg-white border border-slate-200 rounded-lg p-3.5">
            {[
              { label: 'Acostado boca arriba', pct: '25 %', width: 'w-[12%]', bar: 'bg-emerald-600', note: 'Mínima compresión discal' },
              { label: 'De pie erguido (referencia)', pct: '100 %', width: 'w-[36%]', bar: 'bg-sky-600', note: 'Carga basal de gravedad' },
              { label: 'Sentado sin apoyo lumbar', pct: '140 %', width: 'w-[50%]', bar: 'bg-amber-500', note: '+40 % respecto de estar de pie' },
              { label: 'Inclinado hacia adelante (sin carga)', pct: '150 %', width: 'w-[55%]', bar: 'bg-orange-500', note: 'Peso del tronco genera brazo de palanca' },
              { label: 'Inclinado + manipulando carga', pct: '> 220 %', width: 'w-[85%]', bar: 'bg-red-600', note: 'Sobrecarga severa por momento flexor' },
            ].map((row) => (
              <div key={row.label} className="space-y-1">
                <div className="flex justify-between text-[11px] font-semibold text-slate-800">
                  <span>{row.label}</span>
                  <span className="font-mono font-bold text-slate-900">{row.pct}</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded overflow-hidden">
                  <div className={`h-full ${row.width} ${row.bar} rounded`} />
                </div>
                <p className="text-[10.5px] text-slate-500">{row.note}</p>
              </div>
            ))}
          </div>
        </div>
      );

    case 'diagram:rula_muscular_fuerza':
      return (
        <div className="p-4 sm:p-5 space-y-3 bg-slate-50 text-xs">
          <div className="bg-slate-900 text-white rounded-lg px-4 py-2.5 text-center">
            <p className="font-bold text-sm">RULA · Modificadores de Actividad Muscular y Carga (Grupos A y B → C y D)</p>
            <p className="text-[11px] text-sky-300 mt-0.5">
              Se suman tanto al puntaje A (para obtener C) como al puntaje B (para obtener D)
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="bg-white border border-sky-200 rounded-lg p-3 space-y-2">
              <p className="font-bold text-sky-900 border-b border-sky-100 pb-1">1. Actividad Muscular (+1 punto)</p>
              <ul className="space-y-1.5 text-slate-700 leading-snug">
                <li>• Postura principalmente <strong>estática</strong> sostenida por más de 1 minuto continuo.</li>
                <li>• O acción <strong>repetitiva</strong> ejecutada más de 4 veces por minuto.</li>
                <li>• Si no cumple ninguna de las dos condiciones: <strong>+0 puntos</strong>.</li>
              </ul>
            </div>
            <div className="bg-white border border-amber-200 rounded-lg p-3 space-y-2">
              <p className="font-bold text-amber-950 border-b border-amber-100 pb-1">2. Fuerza o Carga Manipulada (0 a +3)</p>
              <ul className="space-y-1.5 text-slate-700 leading-snug">
                <li>• <strong>+0</strong>: Carga &lt; 2 kg e intermitente.</li>
                <li>• <strong>+1</strong>: Carga de 2 a 10 kg intermitente.</li>
                <li>• <strong>+2</strong>: Carga 2–10 kg estática/repetitiva o &gt; 10 kg intermitente.</li>
                <li>• <strong>+3</strong>: Carga &gt; 10 kg estática/repetitiva o golpes de impacto.</li>
              </ul>
            </div>
          </div>
        </div>
      );

    case 'diagram:rula_tabla_c':
      return (
        <div className="p-4 sm:p-5 space-y-3 bg-slate-50 text-xs">
          <div className="bg-slate-900 text-white rounded-lg px-4 py-2.5 text-center">
            <p className="font-bold text-sm">RULA · Cruce en Tabla C y Niveles de Actuación (1 a 4)</p>
            <p className="text-[11px] text-sky-300 mt-0.5">
              C (miembro superior corregido) × D (cuello, tronco y piernas corregidos) → Puntaje final de 1 a 7
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {[
              { lvl: 'Nivel 1', pts: 'Puntaje 1 – 2', title: 'Postura aceptable', desc: 'Riesgo despreciable si no se mantiene o repite por períodos prolongados.', cls: 'border-emerald-300 bg-emerald-50 text-emerald-950' },
              { lvl: 'Nivel 2', pts: 'Puntaje 3 – 4', title: 'Investigar y cambiar si requiere', desc: 'Pueden requerirse mejoras de altura, alcance o apoyo lumbar.', cls: 'border-amber-300 bg-amber-50 text-amber-950' },
              { lvl: 'Nivel 3', pts: 'Puntaje 5 – 6', title: 'Rediseñar pronto', desc: 'Requiere investigación profunda y cambios ergonómicos en el corto plazo.', cls: 'border-orange-300 bg-orange-50 text-orange-950' },
              { lvl: 'Nivel 4', pts: 'Puntaje 7', title: 'Intervención inmediata', desc: 'Sobrecarga postural crítica: modificar el puesto de inmediato.', cls: 'border-red-300 bg-red-50 text-red-950' },
            ].map((item) => (
              <div key={item.lvl} className={`rounded-lg border p-3 ${item.cls}`}>
                <div className="flex items-center justify-between font-bold">
                  <span>{item.lvl}</span>
                  <span className="font-mono text-[11px]">{item.pts}</span>
                </div>
                <p className="font-semibold mt-1">{item.title}</p>
                <p className="text-[11px] opacity-90 mt-0.5 leading-snug">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      );

    case 'diagram:owas_categorias':
      return (
        <div className="p-4 sm:p-5 space-y-3 bg-slate-50 text-xs">
          <div className="bg-slate-900 text-white rounded-lg px-4 py-2.5 text-center">
            <p className="font-bold text-sm">OWAS · Categorías de Acción (1–4) y Priorización por % de Tiempo</p>
            <p className="text-[11px] text-sky-300 mt-0.5">
              Cada registro postural de 4 dígitos se agrupa por categoría y frecuencia acumulada en la jornada
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {[
              { cat: 'Categoría 1', desc: 'Postura normal sin efectos dañinos. No requiere acciones correctivas.', cls: 'border-emerald-300 bg-emerald-50 text-emerald-950' },
              { cat: 'Categoría 2', desc: 'Efecto potencialmente dañino. Requiere acciones correctivas en un futuro cercano.', cls: 'border-amber-300 bg-amber-50 text-amber-950' },
              { cat: 'Categoría 3', desc: 'Carga musculoesquelética alta. Corrección necesaria lo antes posible (corto plazo).', cls: 'border-orange-300 bg-orange-50 text-orange-950' },
              { cat: 'Categoría 4', desc: 'Carga extrema con riesgo severo. Requiere intervención correctiva inmediata.', cls: 'border-red-300 bg-red-50 text-red-950' },
            ].map((c) => (
              <div key={c.cat} className={`rounded-lg border p-3 ${c.cls}`}>
                <p className="font-bold">{c.cat}</p>
                <p className="text-[11px] mt-1 leading-snug">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      );

    case 'diagram:reba_orden_calculo':
      return (
        <div className="p-4 sm:p-5 space-y-3 bg-slate-50 text-xs">
          <div className="bg-slate-900 text-white rounded-lg px-4 py-2.5 text-center">
            <p className="font-bold text-sm">REBA · Secuencia Obligatoria de Cálculo (Sin Duplicar Actividad)</p>
            <p className="text-[11px] text-sky-300 mt-0.5">
              Regla clave: la actividad muscular se suma una sola vez al final, después de Tabla C
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            <div className="bg-white border border-sky-300 rounded-lg p-3">
              <p className="font-bold text-sky-900">1. Grupo A → A′</p>
              <p className="text-slate-700 mt-1 leading-snug">Tronco, cuello y piernas entran a Tabla A. Se suma puntaje de Carga → <strong>A′</strong>.</p>
            </div>
            <div className="bg-white border border-indigo-300 rounded-lg p-3">
              <p className="font-bold text-indigo-900">2. Grupo B → B′</p>
              <p className="text-slate-700 mt-1 leading-snug">Brazo, antebrazo y muñeca entran a Tabla B. Se suma Agarre → <strong>B′</strong>.</p>
            </div>
            <div className="bg-white border border-amber-300 rounded-lg p-3">
              <p className="font-bold text-amber-950">3. Cruce Tabla C</p>
              <p className="text-slate-700 mt-1 leading-snug">Se ingresan <strong>A′</strong> y <strong>B′</strong> en Tabla C para obtener el puntaje combinado.</p>
            </div>
            <div className="bg-emerald-50 border border-emerald-400 rounded-lg p-3">
              <p className="font-bold text-emerald-950">4. + Actividad Muscular</p>
              <p className="text-emerald-900 mt-1 leading-snug">Se suma +1 una única vez por postura estática, repetitiva o cambio brusco → <strong>Score Final</strong>.</p>
            </div>
          </div>
        </div>
      );

    case 'diagram:reba_niveles':
      return (
        <div className="p-4 sm:p-5 space-y-3 bg-slate-50 text-xs">
          <div className="bg-slate-900 text-white rounded-lg px-4 py-2.5 text-center">
            <p className="font-bold text-sm">REBA · Escala de 1 a 15 y Cinco Niveles de Actuación (0 a 4)</p>
            <p className="text-[11px] text-sky-300 mt-0.5">
              Umbral legal de intervención obligatoria desde Nivel 2 (4 puntos o más)
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
            {[
              { lvl: 'Nivel 0', pts: '1 pt', risk: 'Inapreciable', act: 'No necesaria', cls: 'bg-emerald-50 border-emerald-300 text-emerald-950' },
              { lvl: 'Nivel 1', pts: '2–3 pts', risk: 'Riesgo bajo', act: 'Puede ser necesaria', cls: 'bg-lime-50 border-lime-300 text-lime-950' },
              { lvl: 'Nivel 2', pts: '4–7 pts', risk: 'Riesgo medio', act: 'Es necesaria', cls: 'bg-amber-50 border-amber-300 text-amber-950' },
              { lvl: 'Nivel 3', pts: '8–10 pts', risk: 'Riesgo alto', act: 'Actuar pronto', cls: 'bg-orange-50 border-orange-300 text-orange-950' },
              { lvl: 'Nivel 4', pts: '11–15 pts', risk: 'Muy alto', act: 'Actuar inmediato', cls: 'bg-red-50 border-red-300 text-red-950' },
            ].map((b) => (
              <div key={b.lvl} className={`rounded-lg border p-2.5 text-center ${b.cls}`}>
                <p className="font-bold">{b.lvl}</p>
                <p className="font-mono font-bold text-sm my-1">{b.pts}</p>
                <p className="font-semibold text-[11px]">{b.risk}</p>
                <p className="text-[10px] opacity-85 mt-0.5">{b.act}</p>
              </div>
            ))}
          </div>
        </div>
      );

    case 'diagram:niosh_ejemplo_12kg':
      return (
        <div className="p-4 sm:p-5 space-y-3 bg-slate-50 text-xs">
          <div className="bg-slate-900 text-white rounded-lg px-4 py-2.5 text-center">
            <p className="font-bold text-sm">Caso Resuelto NIOSH · Levantamiento de Cajas de 12 kg</p>
            <p className="text-[11px] text-sky-300 mt-0.5">
              H = 40 cm · V = 30 cm · D = 50 cm · A = 30° · 2 lev/min · Agarre regular
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            <div className="bg-white border border-slate-200 rounded-lg p-3">
              <p className="font-bold text-slate-900">1. Multiplicadores Aplicados</p>
              <p className="text-slate-700 mt-1 font-mono text-[11px]">
                LC = 23 kg · HM = 0,625 · VM = 0,865 · DM = 0,91 · AM = 0,904 · FM = 0,91 · CM = 0,95
              </p>
            </div>
            <div className="bg-amber-50 border border-amber-300 rounded-lg p-3">
              <p className="font-bold text-amber-950">2. Resultado RWL y LI</p>
              <p className="text-amber-900 mt-1 leading-snug">
                <strong>RWL ≈ 8,8 kg</strong> (peso límite recomendado).<br />
                <strong>LI = 12 ÷ 8,8 ≈ 1,36</strong> (supera 1,0).
              </p>
            </div>
            <div className="bg-emerald-50 border border-emerald-300 rounded-lg p-3">
              <p className="font-bold text-emerald-950">3. Acción Correctiva Prioritaria</p>
              <p className="text-emerald-900 mt-1 leading-snug">
                Acercar el bulto reduciendo H de 40 a 25 cm y elevar V con mesa tijera lleva el LI por debajo de 1,0.
              </p>
            </div>
          </div>
        </div>
      );

    case 'diagram:niosh_interpretacion':
      return (
        <div className="p-4 sm:p-5 space-y-3 bg-slate-50 text-xs">
          <div className="bg-slate-900 text-white rounded-lg px-4 py-2.5 text-center">
            <p className="font-bold text-sm">Interpretación del Índice de Levantamiento (LI = Peso Real ÷ RWL)</p>
            <p className="text-[11px] text-sky-300 mt-0.5">
              Umbrales internacionales NIOSH y criterio de vigilancia SRT 886/15
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <div className="rounded-lg border border-emerald-300 bg-emerald-50 p-3 text-emerald-950">
              <p className="font-mono font-bold text-sm">LI ≤ 1,0</p>
              <p className="font-bold mt-1">Condición Aceptable</p>
              <p className="text-[11px] mt-1 leading-snug">Protege al 90 % de varones y 75 % de mujeres frente a sobrecarga lumbar.</p>
            </div>
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-amber-950">
              <p className="font-mono font-bold text-sm">1,0 &lt; LI &lt; 3,0</p>
              <p className="font-bold mt-1">Riesgo Moderado</p>
              <p className="text-[11px] mt-1 leading-snug">Exige vigilancia médica y rediseño ergonómico sobre H, V, asimetría o frecuencia.</p>
            </div>
            <div className="rounded-lg border border-red-300 bg-red-50 p-3 text-red-950">
              <p className="font-mono font-bold text-sm">LI ≥ 3,0</p>
              <p className="font-bold mt-1">Riesgo Crítico</p>
              <p className="text-[11px] mt-1 leading-snug">Alto riesgo de lesión lumbar para la mayoría del personal: intervención inmediata.</p>
            </div>
          </div>
        </div>
      );

    case 'diagram:niosh_limites':
      return (
        <div className="p-4 sm:p-5 space-y-3 bg-slate-50 text-xs">
          <div className="bg-slate-900 text-white rounded-lg px-4 py-2.5 text-center">
            <p className="font-bold text-sm">Casos Excluidos de la Ecuación NIOSH Revisada</p>
            <p className="text-[11px] text-sky-300 mt-0.5">
              No fuerce NIOSH fuera de su dominio matemático: cambie al método normativo correcto
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {[
              'Levantamiento o descenso con una sola mano',
              'Operación realizada sentado o arrodillado',
              'Cargas inestables, líquidas o en espacios confinados',
              'Frecuencias superiores a 15 levantamientos/min',
              'Empuje, arrastre o transporte caminando → usar Snook y Ciriello',
              'Jornada extensa > 8 horas o alta temperatura ambiente',
            ].map((txt) => (
              <div key={txt} className="bg-white border border-red-200 rounded-lg p-3 text-slate-800 font-medium leading-snug flex items-start gap-2">
                <span className="text-red-600 font-bold">✕</span>
                <span>{txt}</span>
              </div>
            ))}
          </div>
        </div>
      );

    case 'diagram:snook_vs_niosh':
      return (
        <div className="p-4 sm:p-5 space-y-3 bg-slate-50 text-xs">
          <div className="bg-slate-900 text-white rounded-lg px-4 py-2.5 text-center">
            <p className="font-bold text-sm">Distinción Metodológica: ¿NIOSH o Snook y Ciriello (Res. SRT 3345/15)?</p>
            <p className="text-[11px] text-sky-300 mt-0.5">
              Error grave de campo: usar NIOSH cuando la persona empuja, tracciona o camina transportando carga
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="bg-white border border-slate-300 rounded-lg p-3.5 space-y-1.5 opacity-85">
              <span className="inline-block px-2 py-0.5 rounded bg-slate-200 text-slate-800 font-bold text-[10px]">
                NO APLICA AQUÍ → NIOSH
              </span>
              <p className="font-bold text-slate-900">Levantamiento / Descenso Bimanual en el Lugar</p>
              <p className="text-slate-600 leading-snug">
                Solo válido para elevar o bajar bultos con dos manos sin desplazamiento ni carros rodantes.
              </p>
            </div>
            <div className="bg-teal-50 border-2 border-teal-500 rounded-lg p-3.5 space-y-1.5">
              <span className="inline-block px-2 py-0.5 rounded bg-teal-700 text-white font-bold text-[10px]">
                MÉTODO CORRECTO → SNOOK Y CIRIELLO
              </span>
              <p className="font-bold text-teal-950">Empuje, Tracción con Carros y Transporte Manual</p>
              <p className="text-teal-900 leading-snug">
                Evalúa fuerzas iniciales de arranque y sostenidas de rodamiento (N), o masa acumulada en transporte (kg/min, kg/h, máx. 10.000 kg/8 h).
              </p>
            </div>
          </div>
        </div>
      );

    case 'diagram:snook_variables':
      return (
        <div className="p-4 sm:p-5 space-y-3 bg-slate-50 text-xs">
          <div className="bg-slate-900 text-white rounded-lg px-4 py-2.5 text-center">
            <p className="font-bold text-sm">Las 4 Variables de Entrada en las Tablas de Snook y Ciriello</p>
            <p className="text-[11px] text-sky-300 mt-0.5">
              Parámetros obligatorios para determinar la Fuerza Máxima Aceptable (criterio del 90 % poblacional)
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {[
              { n: '1', t: 'Distancia recorrida', d: 'Longitudes tabuladas desde 2,1 m hasta 61 m por trayecto.' },
              { n: '2', t: 'Frecuencia', d: 'Desde 1 empuje/tracción cada 8 h hasta varios eventos por minuto.' },
              { n: '3', t: 'Altura de agarre', d: 'Altura vertical real (cm) de la manija o punto de toma respecto del suelo.' },
              { n: '4', t: 'Sexo poblacional', d: 'Tablas diferenciadas para población laboral femenina y masculina (percentil 90).' },
            ].map((v) => (
              <div key={v.n} className="bg-white border border-teal-200 rounded-lg p-3">
                <span className="inline-block w-5 h-5 rounded-full bg-teal-700 text-white font-mono text-center leading-5 font-bold mr-1.5">
                  {v.n}
                </span>
                <span className="font-bold text-slate-900">{v.t}</span>
                <p className="text-slate-600 mt-1.5 leading-snug">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      );

    case 'diagram:snook_ejemplo_transporte':
      return (
        <div className="p-4 sm:p-5 space-y-3 bg-slate-50 text-xs">
          <div className="bg-slate-900 text-white rounded-lg px-4 py-2.5 text-center">
            <p className="font-bold text-sm">Ejemplo Resuelto · Transporte Manual Acumulado (Res. SRT 3345/15)</p>
            <p className="text-[11px] text-sky-300 mt-0.5">
              Traslado caminando de bultos de 25 kg a 10 m de distancia · 2 veces por minuto
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            <div className="bg-white border border-slate-200 rounded-lg p-3">
              <p className="font-bold text-slate-900">1. Masa Transportada</p>
              <p className="font-mono font-bold text-base text-slate-900 mt-1">25 kg × 2/min = 50 kg/min</p>
            </div>
            <div className="bg-red-50 border border-red-300 rounded-lg p-3 text-red-950">
              <p className="font-bold">2. Contraste Normativo</p>
              <p className="mt-1 leading-snug">Supera ampliamente el límite admisible (~30 kg/min para 10 m) y el techo diario de 10.000 kg/8 h.</p>
            </div>
            <div className="bg-emerald-50 border border-emerald-300 rounded-lg p-3 text-emerald-950">
              <p className="font-bold">3. Rediseño Obligatorio</p>
              <p className="mt-1 leading-snug">Mecanizar mediante carro rodante o transpaleta eléctrica y acortar el trayecto en planta.</p>
            </div>
          </div>
        </div>
      );

    case 'diagram:ocra_zonas':
      return (
        <div className="p-4 sm:p-5 space-y-3 bg-slate-50 text-xs">
          <div className="bg-slate-900 text-white rounded-lg px-4 py-2.5 text-center">
            <p className="font-bold text-sm">OCRA Checklist · Escala Oficial de Interpretación de Riesgo</p>
            <p className="text-[11px] text-sky-300 mt-0.5">
              Puntaje final = (Recuperación + Frecuencia + Fuerza + Postura + Adicionales) × Duración
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {[
              { range: '≤ 5,0', label: 'Óptimo (Verde)', cls: 'bg-emerald-50 border-emerald-300 text-emerald-950' },
              { range: '5,1 – 7,5', label: 'Aceptable (Verde)', cls: 'bg-green-50 border-green-300 text-green-950' },
              { range: '7,6 – 11,0', label: 'Muy bajo / Incierto (Amarillo)', cls: 'bg-amber-50 border-amber-300 text-amber-950' },
              { range: '11,1 – 14,0', label: 'Riesgo Bajo (Rojo claro)', cls: 'bg-orange-50 border-orange-300 text-orange-950' },
              { range: '14,1 – 22,5', label: 'Riesgo Medio (Rojo)', cls: 'bg-red-50 border-red-300 text-red-950' },
              { range: '> 22,5', label: 'Riesgo Alto (Violeta / Crítico)', cls: 'bg-rose-100 border-rose-400 text-rose-950' },
            ].map((z) => (
              <div key={z.range} className={`rounded-lg border p-2.5 text-center ${z.cls}`}>
                <p className="font-mono font-bold text-sm">{z.range}</p>
                <p className="text-[11px] font-semibold mt-0.5">{z.label}</p>
              </div>
            ))}
          </div>
        </div>
      );

    case 'diagram:jsi_factores':
      return (
        <div className="p-4 sm:p-5 space-y-3 bg-slate-50 text-xs">
          <div className="bg-slate-900 text-white rounded-lg px-4 py-2.5 text-center">
            <p className="font-bold text-sm">Job Strain Index (JSI) · 6 Multiplicadores de Mano-Muñeca</p>
            <p className="text-[11px] text-sky-300 mt-0.5">
              JSI = IE × DE × EM × HWP × SW × DD · Valores ≤ 3 seguros · 3 a 7 dudoso · &gt; 7 peligroso
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {[
              '1. IE · Intensidad del esfuerzo',
              '2. DE · % Duración del esfuerzo',
              '3. EM · Esfuerzos por minuto',
              '4. HWP · Postura mano-muñeca',
              '5. SW · Ritmo de trabajo',
              '6. DD · Duración de la tarea/día',
            ].map((f) => (
              <div key={f} className="bg-white border border-indigo-200 rounded-lg p-2.5 font-semibold text-slate-800">
                {f}
              </div>
            ))}
          </div>
        </div>
      );

    case 'diagram:jsi_ejemplo_675':
      return (
        <div className="p-4 sm:p-5 space-y-3 bg-slate-50 text-xs">
          <div className="bg-slate-900 text-white rounded-lg px-4 py-2.5 text-center">
            <p className="font-bold text-sm">Caso Resuelto JSI · Impacto del Rediseño de Herramienta Manual</p>
            <p className="text-[11px] text-sky-300 mt-0.5">
              Multiplicadores iniciales: 3 × 1,5 × 1,5 = 6,75 (zona de riesgo)
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="bg-amber-50 border border-amber-300 rounded-lg p-3 text-amber-950">
              <p className="font-bold">Condición Inicial · JSI = 6,75</p>
              <p className="mt-1 leading-snug">Empaque con desviación cubital de muñeca y esfuerzo moderado. Ubicado en zona dudosa/riesgo (3 a 7).</p>
            </div>
            <div className="bg-emerald-50 border border-emerald-300 rounded-lg p-3 text-emerald-950">
              <p className="font-bold">Con Herramienta Neutra · JSI ≤ 3,0</p>
              <p className="mt-1 leading-snug">Al alinear la empuñadura para trabajar con muñeca neutra (HWP = 1,0), el índice desciende a rango seguro.</p>
            </div>
          </div>
        </div>
      );

    case 'diagram:tgbh_metabolismo':
      return (
        <div className="p-4 sm:p-5 space-y-3 bg-slate-50 text-xs">
          <div className="bg-slate-900 text-white rounded-lg px-4 py-2.5 text-center">
            <p className="font-bold text-sm">Clasificación de Carga Metabólica de Trabajo (Res. MTESS 295/03)</p>
            <p className="text-[11px] text-sky-300 mt-0.5">
              A mayor gasto energético en kcal/h, menor es la temperatura TGBH límite admisible
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <div className="bg-sky-50 border border-sky-200 rounded-lg p-3 text-sky-950">
              <p className="font-bold">Liviano · ≤ 200 kcal/h</p>
              <p className="text-[11px] mt-1 leading-snug">Sentado o control liviano de pie. Permite TGBH continuo de hasta 30,0 °C (aclimatado).</p>
            </div>
            <div className="bg-amber-50 border border-amber-300 rounded-lg p-3 text-amber-950">
              <p className="font-bold">Moderado · 200–350 kcal/h</p>
              <p className="text-[11px] mt-1 leading-snug">De pie con ensamblaje o traslado moderado. TGBH continuo límite: 26,7 °C.</p>
            </div>
            <div className="bg-red-50 border border-red-300 rounded-lg p-3 text-red-950">
              <p className="font-bold">Pesado · &gt; 350 kcal/h</p>
              <p className="text-[11px] mt-1 leading-snug">Trabajo intenso con pala, hacha o carga continua. TGBH continuo límite baja a 25,0 °C.</p>
            </div>
          </div>
        </div>
      );

    case 'diagram:ceguera_termica':
      return (
        <div className="p-4 sm:p-5 space-y-3 bg-slate-50 text-xs">
          <div className="bg-slate-900 text-white rounded-lg px-4 py-2.5 text-center">
            <p className="font-bold text-sm">Ceguera Institucional ante el Estrés Térmico</p>
            <p className="text-[11px] text-sky-300 mt-0.5">
              Cómo la medición instrumental rompe la naturalización del riesgo en planta
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="bg-red-50 border border-red-300 rounded-lg p-3 text-red-950">
              <p className="font-bold">Mito / Costumbre ("Siempre hizo calor")</p>
              <p className="mt-1 leading-snug">Naturalizar jornadas continuas frente a hornos sin pausas térmicas ni pantallas oculta el riesgo de golpe de calor.</p>
            </div>
            <div className="bg-emerald-50 border border-emerald-300 rounded-lg p-3 text-emerald-950">
              <p className="font-bold">Evidencia Pericial (Medidor TGBH)</p>
              <p className="mt-1 leading-snug">El registro de Tbh, Tg y Ta contrastado contra Res. MTESS 295/03 obliga a aplicar régimen trabajo-descanso y control de ingeniería.</p>
            </div>
          </div>
        </div>
      );

    case 'diagram:rosa_tabla_f':
      return (
        <div className="p-4 sm:p-5 space-y-3 bg-slate-50 text-xs">
          <div className="bg-slate-900 text-white rounded-lg px-4 py-2.5 text-center">
            <p className="font-bold text-sm">ROSA · Tabla F de Duración y Cálculo del Puntaje Final</p>
            <p className="text-[11px] text-sky-300 mt-0.5">
              Cada sección (Silla, Teléfono/Pantalla, Ratón/Teclado) se ajusta por tiempo antes del cruce final
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="bg-white border border-sky-200 rounded-lg p-3 space-y-1">
              <p className="font-bold text-sky-900">Factor Tiempo de Uso (Tabla F)</p>
              <p className="text-slate-700">• <strong>−1 punto</strong>: Uso menor a 30 minutos continuos o menos de 1 hora/día.</p>
              <p className="text-slate-700">• <strong>0 puntos</strong>: Entre 30 y 60 minutos continuos o entre 1 y 4 horas/día.</p>
              <p className="text-slate-700">• <strong>+1 punto</strong>: Más de 1 hora continua o más de 4 horas totales por día.</p>
            </div>
            <div className="bg-sky-50 border border-sky-300 rounded-lg p-3 space-y-1">
              <p className="font-bold text-sky-950">Combinación Final ROSA (1 a 10)</p>
              <p className="text-sky-900 leading-snug">
                Se cruza la puntuación de <strong>Silla</strong> (Sección A) contra el máximo de <strong>Periféricos</strong> (Secciones B y C). Valores <strong>≥ 5</strong> indican nivel de acción inmediata.
              </p>
            </div>
          </div>
        </div>
      );

    case 'diagram:srt886_planillas_4':
      return (
        <div className="p-4 sm:p-5 space-y-3 bg-slate-50 text-xs">
          <div className="bg-slate-900 text-white rounded-lg px-4 py-2.5 text-center">
            <p className="font-bold text-sm">Protocolo de Ergonomía Resolución SRT 886/15 · Las 4 Planillas</p>
            <p className="text-[11px] text-sky-300 mt-0.5">
              Flujo legal obligatorio en la República Argentina desde el relevamiento hasta el seguimiento
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {[
              { p: 'Planilla 1', t: 'Identificación', d: 'Lista puestos, tareas y presencia de los 7 factores de riesgo.' },
              { p: 'Planilla 2', t: 'Evaluación Inicial', d: 'Cribado SÍ/NO por subtarea para determinar qué factores requieren estudio.' },
              { p: 'Planilla 3', t: 'Evaluación Avanzada', d: 'Cuantificación objetiva (RULA, REBA, NIOSH, Snook, OCRA, TGBH, ROSA).' },
              { p: 'Planilla 4', t: 'Medidas y Plazos', d: 'Matriz de acciones correctivas, responsables y fechas de reevaluación.' },
            ].map((item) => (
              <div key={item.p} className="bg-white border border-sky-200 rounded-lg p-3">
                <span className="inline-block px-2 py-0.5 rounded bg-sky-700 text-white font-bold text-[10px]">{item.p}</span>
                <p className="font-bold text-slate-900 mt-1.5">{item.t}</p>
                <p className="text-slate-600 mt-1 leading-snug">{item.d}</p>
              </div>
            ))}
          </div>
        </div>
      );

    case 'diagram:srt886_priorizacion':
      return (
        <div className="p-4 sm:p-5 space-y-3 bg-slate-50 text-xs">
          <div className="bg-slate-900 text-white rounded-lg px-4 py-2.5 text-center">
            <p className="font-bold text-sm">Criterios de Priorización en Planilla 4 (Res. SRT 886/15)</p>
            <p className="text-[11px] text-sky-300 mt-0.5">
              Seis variables periciales para ordenar el cronograma de correcciones en planta
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {[
              { t: '1. Naturaleza del daño', d: 'Severidad clínica de la lesión musculoesquelética esperada.' },
              { t: '2. Reversibilidad', d: 'Si el daño potencial es transitorio o deja secuela permanente.' },
              { t: '3. Trabajadores expuestos', d: 'Cantidad total de operarios que desempeñan el puesto crítico.' },
              { t: '4. Factibilidad técnica', d: 'Viabilidad práctica y rapidez de implementar la mejora.' },
              { t: '5. Coexistencia de factores', d: 'Puestos donde se combinan postura, fuerza, repetición o calor.' },
              { t: '6. Antecedentes médicos', d: 'Licencias previas, denuncias ART o síntomas ya declarados.' },
            ].map((c) => (
              <div key={c.t} className="bg-white border border-slate-200 rounded-lg p-2.5">
                <p className="font-bold text-slate-900">{c.t}</p>
                <p className="text-slate-600 mt-0.5 leading-snug">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      );

    default:
      return null;
  }
};
