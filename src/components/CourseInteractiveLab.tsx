import React, { useState } from 'react';
import { CheckCircle2, AlertTriangle, Calculator } from 'lucide-react';
import type { CourseInteractiveLabKind } from '../utils/ergoCourseCatalog';

interface Props {
  kind: CourseInteractiveLabKind;
  biomechLoadKg: number;
  biomechDistCm: number;
  onChangeBiomechLoad: (kg: number) => void;
  onChangeBiomechDist: (cm: number) => void;
}

const METHOD_CASES = [
  {
    id: 'c_carro',
    title: 'Caso 1 · Depósito Logístico',
    scene: 'Operario empuja un carro con 280 kg de mercadería a lo largo de 40 metros sobre piso con juntas irregulares.',
    options: [
      'Ecuación NIOSH Revisada',
      'Snook & Ciriello (Dinamómetro) + Res. SRT 3345/15',
      'Método Fanger (PMV/PPD)',
      'Método ROSA',
    ],
    correctIdx: 1,
    reason: 'Para empuje y tracción horizontal con ruedas se mide Fuerza Inicial y Sostenida con dinamómetro bajo tablas de Snook & Ciriello (Res. SRT 3345/15).',
  },
  {
    id: 'c_horno',
    title: 'Caso 2 · Boca de Horno / Fundición',
    scene: 'Trabajador expuesto a radiación térmica de un horno sin carga solar directa (sensación de calor intenso y sudoración).',
    options: [
      'Índice TGBH (Estrés Térmico · Res. 295/03)',
      'Método Fanger (Confort térmico)',
      'Método RULA',
      'Checklist OCRA',
    ],
    correctIdx: 0,
    reason: 'Hay riesgo para la salud por estrés térmico (golpe de calor): corresponde Índice TGBH y asignación de régimen trabajo-descanso. Fanger es solo para confort en oficinas.',
  },
  {
    id: 'c_cajera',
    title: 'Caso 3 · Línea de Montaje Electrónico',
    scene: 'Operaria realiza 48 inserciones de conectores por minuto en postura sentada estable, con ciclo de 10 segundos y sin pausas cada hora.',
    options: [
      'Ecuación NIOSH',
      'Checklist / Índice OCRA + NAM (Res. 295/03)',
      'Snook & Ciriello',
      'Método OWAS',
    ],
    correctIdx: 1,
    reason: 'El factor dominante son movimientos repetitivos de ciclos cortos en miembro superior y falta de recuperación horaria → OCRA / NAM / JSI.',
  },
  {
    id: 'c_pallet',
    title: 'Caso 4 · Trasvase Pallet Bajo → Cinta',
    scene: 'Operario de pie levanta manualmente cajas de 18 kg tomadas detrás de una baranda desde 20 cm del suelo hasta un carro.',
    options: [
      'Ecuación NIOSH Revisada (+ REBA postural)',
      'Método ROSA',
      'Índice TGBH',
      'Método Fanger',
    ],
    correctIdx: 0,
    reason: 'El peligro principal es el levantamiento manual de cargas con distancia H y altura V desfavorables (NIOSH), pudiendo complementarse con REBA para la postura corporal.',
  },
  {
    id: 'c_oficina',
    title: 'Caso 5 · Analista Administrativo (PVD)',
    scene: 'Empleada trabaja 7 horas diarias con notebook apoyada directamente sobre escritorio fijo, silla sin regulación lumbar y dolor cervical.',
    options: [
      'Método OWAS',
      'Método ROSA (+ IRAM 3753)',
      'Índice OCRA Completo',
      'Dinamometría Snook',
    ],
    correctIdx: 1,
    reason: 'El método ROSA audita específicamente Silla, Monitor/Teléfono y Teclado/Mouse en puestos con pantalla (PVD).',
  },
  {
    id: 'c_zanjero',
    title: 'Caso 6 · Mantenimiento de Obra / Cuadrilla',
    scene: 'Operario alterna en 20 minutos entre caminar, cavar inclinado, arrodillarse y levantar herramientas sin un ciclo repetitivo fijo.',
    options: [
      'Muestreo postural OWAS',
      'Checklist OCRA',
      'Método ROSA',
      'Fanger PMV',
    ],
    correctIdx: 0,
    reason: 'Al no existir un ciclo único sino posturas cambiantes durante la jornada, OWAS muestrea espalda, brazos, piernas y carga por intervalos regulares.',
  },
];

export const CourseInteractiveLab: React.FC<Props> = ({
  kind,
  biomechLoadKg,
  biomechDistCm,
  onChangeBiomechLoad,
  onChangeBiomechDist,
}) => {
  // 0. Selector de método por caso real (Unidad 1)
  const [methodCaseIdx, setMethodCaseIdx] = useState<number>(0);
  const [methodAnswers, setMethodAnswers] = useState<Record<string, number>>({});

  // 1. Kinovea Calibrator + Mini-desafío guiado
  const [kinInternal, setKinInternal] = useState<number>(115);
  const [kinGuess, setKinGuess] = useState<string>('');
  const [kinCheckMsg, setKinCheckMsg] = useState<{ ok: boolean; text: string } | null>(null);

  // 3. RULA Stepper
  const [rulaArm, setRulaArm] = useState<number>(2);
  const [rulaForearm, setRulaForearm] = useState<number>(1);
  const [rulaWrist, setRulaWrist] = useState<number>(2);
  const [rulaNeck, setRulaNeck] = useState<number>(2);
  const [rulaTrunk, setRulaTrunk] = useState<number>(2);
  const [rulaStatic, setRulaStatic] = useState<boolean>(true);
  const [rulaLoad, setRulaLoad] = useState<number>(1);

  // 4. REBA Stepper
  const [rebaTrunk, setRebaTrunk] = useState<number>(3);
  const [rebaNeck, setRebaNeck] = useState<number>(2);
  const [rebaLegFlex, setRebaLegFlex] = useState<number>(2);
  const [rebaGrip, setRebaGrip] = useState<number>(1);
  const [rebaLoad, setRebaLoad] = useState<number>(1);
  const [rebaArm, setRebaArm] = useState<number>(2);

  // 5. NIOSH
  const [nioshH, setNioshH] = useState<number>(45);
  const [nioshV, setNioshV] = useState<number>(20);
  const [nioshD, setNioshD] = useState<number>(75);
  const [nioshA, setNioshA] = useState<number>(30);
  const [nioshWeight, setNioshWeight] = useState<number>(18);

  // 6. NAM / HAL
  const [namLevel, setNamLevel] = useState<number>(5);
  const [namForce, setNamForce] = useState<number>(4);
  const [recPauseMin, setRecPauseMin] = useState<number>(5);

  // 7. Snook & Ciriello
  const [pushInitN, setPushInitN] = useState<number>(220);
  const [pushSustN, setPushSustN] = useState<number>(115);
  const [pushPop, setPushPop] = useState<'mixta' | 'masculina'>('mixta');

  // 8. TGBH
  const [tgbhSolar, setTgbhSolar] = useState<boolean>(false);
  const [tbh, setTbh] = useState<number>(27.5);
  const [tg, setTg] = useState<number>(41.5);
  const [ta, setTa] = useState<number>(34.0);
  const [metabolic, setMetabolic] = useState<'liviana' | 'moderada' | 'pesada'>('moderada');

  // 9. ROSA
  const [rosaChair, setRosaChair] = useState<number>(4);
  const [rosaMonitor, setRosaMonitor] = useState<number>(4);
  const [rosaMouseKb, setRosaMouseKb] = useState<number>(3);
  const [rosaHours4, setRosaHours4] = useState<boolean>(true);

  if (kind === 'method_selector') {
    const activeCase = METHOD_CASES[methodCaseIdx] || METHOD_CASES[0];
    const picked = methodAnswers[activeCase.id];
    const totalCorrect = METHOD_CASES.filter((c) => methodAnswers[c.id] === c.correctIdx).length;

    return (
      <div className="bg-white border border-slate-200 rounded-lg p-4 sm:p-5 space-y-4 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
          <div>
            <p className="font-bold text-slate-900 text-sm">
              Entrenador de Campo · ¿Qué método seleccionás para cada puesto?
            </p>
            <p className="text-slate-600 mt-0.5">
              Identificá primero el factor de riesgo expuesto y elegí la herramienta técnica que corresponde aplicar.
            </p>
          </div>
          <span className="font-mono font-bold tabular-nums text-sky-800 shrink-0">
            Aciertos: {totalCorrect}/{METHOD_CASES.length}
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {METHOD_CASES.map((c, idx) => {
            const ans = methodAnswers[c.id];
            const solvedRight = ans === c.correctIdx;
            const solvedWrong = typeof ans === 'number' && ans !== c.correctIdx;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setMethodCaseIdx(idx)}
                className={`px-2.5 py-1.5 rounded border text-xs font-medium cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                  idx === methodCaseIdx
                    ? 'bg-slate-900 text-white border-slate-900 font-semibold'
                    : solvedRight
                      ? 'bg-emerald-50 text-emerald-900 border-emerald-300'
                      : solvedWrong
                        ? 'bg-amber-50 text-amber-900 border-amber-300'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {c.title.split('·')[0].trim()}
              </button>
            );
          })}
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-md p-4 space-y-3">
          <div>
            <p className="font-bold text-slate-900 text-sm">{activeCase.title}</p>
            <p className="text-slate-700 mt-1 text-[13px] leading-relaxed">{activeCase.scene}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {activeCase.options.map((opt, oIdx) => {
              const isSelected = picked === oIdx;
              const isRight = oIdx === activeCase.correctIdx;
              let cls = 'bg-white border-slate-200 hover:bg-slate-100 text-slate-800';
              if (typeof picked === 'number') {
                if (isRight) cls = 'bg-emerald-50 border-emerald-400 text-emerald-950 font-semibold';
                else if (isSelected) cls = 'bg-red-50 border-red-300 text-red-950';
              }
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setMethodAnswers((prev) => ({ ...prev, [activeCase.id]: oIdx }))}
                  className={`text-left px-3 py-2.5 rounded border text-xs transition-colors cursor-pointer ${cls}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {typeof picked === 'number' && (
            <div
              className={`rounded border p-3 flex items-start gap-2 ${
                picked === activeCase.correctIdx
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                  : 'bg-amber-50 border-amber-200 text-amber-950'
              }`}
            >
              {picked === activeCase.correctIdx ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              ) : (
                <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              )}
              <p className="leading-relaxed">
                <strong>
                  {picked === activeCase.correctIdx ? 'Selección correcta: ' : 'Criterio técnico: '}
                </strong>
                {activeCase.reason}
              </p>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (kind === 'kinovea_calibrator') {
    const prol = 180 - kinInternal;
    const handleVerifyChallenge = () => {
      const val = Number(kinGuess);
      if (val === 45) {
        setKinCheckMsg({
          ok: true,
          text: 'Exacto: 180° − 135° = 45° reales de flexión desde la prolongación del eje del brazo.',
        });
      } else {
        setKinCheckMsg({
          ok: false,
          text: 'Revisá la regla geométrica: Ángulo Prolongación = 180° − Ángulo Interno. Si el interno mide 135°, restalo a 180°.',
        });
      }
    };

    return (
      <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-4 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
          <span className="inline-flex items-center gap-1.5 font-bold text-slate-900">
            <Calculator className="w-3.5 h-3.5 text-sky-700" />
            Práctica · Conversor Kinovea (Ángulo Interno ↔ Prolongación Anatómica)
          </span>
          <span className="font-mono font-bold text-sky-800 tabular-nums">
            Interno {kinInternal}° → Prolongación {prol}°
          </span>
        </div>

        <label className="block space-y-1.5">
          <div className="flex justify-between text-slate-600">
            <span>Ángulo interno medido entre segmentos en Kinovea (codo o rodilla)</span>
            <span className="font-mono tabular-nums font-semibold text-slate-900">{kinInternal}°</span>
          </div>
          <input
            type="range"
            min={35}
            max={180}
            value={kinInternal}
            onChange={(e) => setKinInternal(Number(e.target.value))}
            className="w-full"
          />
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 bg-slate-50 border border-slate-200 rounded p-3">
          <div>
            <p className="font-semibold text-slate-800">En Codo / Antebrazo:</p>
            <p className="text-sky-800 font-medium mt-0.5">
              Flexión anatómica = {prol}° desde la prolongación del húmero.
            </p>
          </div>
          <div>
            <p className="font-semibold text-slate-800">En Rodilla / Pierna:</p>
            <p className="text-slate-700 font-medium mt-0.5">
              Flexión real = {prol}° respecto a la prolongación del muslo (0° = recta).
            </p>
          </div>
        </div>

        <div className="border-t border-slate-200 pt-3 space-y-2">
          <p className="font-semibold text-slate-900">
            Desafío rápido: Si Kinovea marcó <strong>135° internos</strong> en el codo de un operario, ¿cuántos grados reales de flexión por prolongación debés registrar?
          </p>
          <div className="flex items-center gap-2">
            <input
              type="number"
              value={kinGuess}
              onChange={(e) => setKinGuess(e.target.value)}
              placeholder="Ej: 45"
              className="w-28 px-2.5 py-1.5 rounded border border-slate-300 font-mono text-slate-900"
            />
            <button
              type="button"
              onClick={handleVerifyChallenge}
              className="px-3 py-1.5 rounded bg-slate-900 hover:bg-slate-800 text-white font-semibold cursor-pointer whitespace-nowrap"
            >
              Validar respuesta
            </button>
          </div>
          {kinCheckMsg && (
            <p className={`font-medium ${kinCheckMsg.ok ? 'text-emerald-700' : 'text-amber-800'}`}>
              {kinCheckMsg.text}
            </p>
          )}
        </div>
      </div>
    );
  }

  if (kind === 'l5s1_lever') {
    const extMomentNm = Math.round(biomechLoadKg * 9.81 * (biomechDistCm / 100));
    const muscleForceN = Math.round(extMomentNm / 0.05);
    const totalDiscN = 880 + muscleForceN;
    const isUnsafe = totalDiscN > 3400;

    return (
      <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-3.5 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2">
          <span className="font-bold text-slate-900">Simulador Palanca L5–S1 (Brazo interno = 5 cm)</span>
          <span
            className={`inline-flex items-center gap-1 font-mono font-bold tabular-nums ${
              isUnsafe ? 'text-red-700' : 'text-emerald-700'
            }`}
          >
            {isUnsafe ? <AlertTriangle className="w-3.5 h-3.5" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
            Compresión: {totalDiscN.toLocaleString('es-AR')} N {isUnsafe ? '(SUPERA 3.400 N)' : '(SEGURO ≤ 3.400 N)'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label className="block space-y-1">
            <div className="flex justify-between text-slate-700">
              <span>Masa de la caja (W)</span>
              <span className="font-mono tabular-nums font-semibold">{biomechLoadKg} kg</span>
            </div>
            <input
              type="range"
              min={2}
              max={30}
              value={biomechLoadKg}
              onChange={(e) => onChangeBiomechLoad(Number(e.target.value))}
              className="w-full"
            />
          </label>
          <label className="block space-y-1">
            <div className="flex justify-between text-slate-700">
              <span>Distancia horizontal H (caja ↔ L5–S1)</span>
              <span className="font-mono tabular-nums font-semibold">{biomechDistCm} cm</span>
            </div>
            <input
              type="range"
              min={22}
              max={65}
              value={biomechDistCm}
              onChange={(e) => onChangeBiomechDist(Number(e.target.value))}
              className="w-full"
            />
          </label>
        </div>

        <div className="grid grid-cols-3 gap-2 bg-slate-50 border border-slate-200 rounded p-2.5 text-center font-mono tabular-nums">
          <div>
            <p className="text-[11px] text-slate-500 font-sans">Momento externo</p>
            <p className="font-bold text-slate-900">{extMomentNm} N·m</p>
          </div>
          <div>
            <p className="text-[11px] text-slate-500 font-sans">Tensión erector (Fm)</p>
            <p className="font-bold text-sky-800">{muscleForceN.toLocaleString('es-AR')} N</p>
          </div>
          <div>
            <p className="text-[11px] text-slate-500 font-sans">Límite NIOSH</p>
            <p className="font-bold text-slate-900">3.400 N</p>
          </div>
        </div>
      </div>
    );
  }

  if (kind === 'rula_stepper') {
    const scoreA = Math.min(9, rulaArm + rulaForearm + rulaWrist - 1 + (rulaStatic ? 1 : 0) + rulaLoad);
    const scoreB = Math.min(9, rulaNeck + rulaTrunk + (rulaStatic ? 1 : 0) + rulaLoad);
    const finalRula = Math.max(1, Math.min(7, Math.round((scoreA + scoreB) * 0.48)));
    const level = finalRula <= 2 ? 'Nivel 1 · Aceptable' : finalRula <= 4 ? 'Nivel 2 · Investigar' : finalRula <= 6 ? 'Nivel 3 · Cambios pronto' : 'Nivel 4 · Urgente';

    return (
      <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-3 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2">
          <span className="font-bold text-slate-900">Práctica RULA (Grupo A + Grupo B + Carga)</span>
          <span className={`font-mono font-bold tabular-nums ${finalRula >= 5 ? 'text-red-700' : 'text-sky-800'}`}>
            RULA ≈ {finalRula}/7 · {level}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          <label className="space-y-1">
            <span className="text-slate-600">Brazo (1–4)</span>
            <select value={rulaArm} onChange={(e) => setRulaArm(Number(e.target.value))} className="w-full px-2 py-1.5 rounded border border-slate-300">
              <option value={1}>1 (0°–20°)</option>
              <option value={2}>2 (20°–45°)</option>
              <option value={3}>3 (45°–90°)</option>
              <option value={4}>4 (&gt; 90°)</option>
            </select>
          </label>
          <label className="space-y-1">
            <span className="text-slate-600">Antebrazo prolong.</span>
            <select value={rulaForearm} onChange={(e) => setRulaForearm(Number(e.target.value))} className="w-full px-2 py-1.5 rounded border border-slate-300">
              <option value={1}>1 (60°–100° óptimo)</option>
              <option value={2}>2 (&lt; 60° o &gt; 100°)</option>
            </select>
          </label>
          <label className="space-y-1">
            <span className="text-slate-600">Muñeca (1–3)</span>
            <select value={rulaWrist} onChange={(e) => setRulaWrist(Number(e.target.value))} className="w-full px-2 py-1.5 rounded border border-slate-300">
              <option value={1}>1 (Neutra)</option>
              <option value={2}>2 (0°–15°)</option>
              <option value={3}>3 (&gt; 15°)</option>
            </select>
          </label>
          <label className="space-y-1">
            <span className="text-slate-600">Cuello (1–4)</span>
            <select value={rulaNeck} onChange={(e) => setRulaNeck(Number(e.target.value))} className="w-full px-2 py-1.5 rounded border border-slate-300">
              <option value={1}>1 (0°–10°)</option>
              <option value={2}>2 (10°–20°)</option>
              <option value={3}>3 (&gt; 20°)</option>
              <option value={4}>4 (Extensión)</option>
            </select>
          </label>
          <label className="space-y-1">
            <span className="text-slate-600">Tronco (1–4)</span>
            <select value={rulaTrunk} onChange={(e) => setRulaTrunk(Number(e.target.value))} className="w-full px-2 py-1.5 rounded border border-slate-300">
              <option value={1}>1 (0° neutro)</option>
              <option value={2}>2 (0°–20°)</option>
              <option value={3}>3 (20°–60°)</option>
              <option value={4}>4 (&gt; 60°)</option>
            </select>
          </label>
          <label className="space-y-1">
            <span className="text-slate-600">Carga (0–3)</span>
            <select value={rulaLoad} onChange={(e) => setRulaLoad(Number(e.target.value))} className="w-full px-2 py-1.5 rounded border border-slate-300">
              <option value={0}>0 (&lt; 2 kg intermit.)</option>
              <option value={1}>+1 (2–10 kg intermit.)</option>
              <option value={2}>+2 (2–10 kg estática)</option>
              <option value={3}>+3 (&gt; 10 kg repet.)</option>
            </select>
          </label>
        </div>

        <label className="inline-flex items-center gap-2 text-slate-700 cursor-pointer">
          <input type="checkbox" checked={rulaStatic} onChange={(e) => setRulaStatic(e.target.checked)} />
          <span>Postura estática &gt; 1 min o repetitiva &gt; 4 veces/min (+1 en ambos grupos)</span>
        </label>
      </div>
    );
  }

  if (kind === 'reba_stepper') {
    const scoreA = Math.min(12, rebaTrunk + rebaNeck + rebaLegFlex + rebaLoad);
    const scoreB = Math.min(12, rebaArm + 2 + rebaGrip);
    const finalReba = Math.max(1, Math.min(15, Math.round(scoreA * 0.75 + scoreB * 0.65)));
    const riskTxt =
      finalReba >= 11 ? 'Nivel 4 · Muy Alto (Inmediato)' : finalReba >= 8 ? 'Nivel 3 · Alto' : finalReba >= 4 ? 'Nivel 2 · Medio' : 'Nivel 1 · Bajo';

    return (
      <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-3 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2">
          <span className="font-bold text-slate-900">Evaluador Práctico REBA (Cuerpo Completo)</span>
          <span className={`font-mono font-bold tabular-nums ${finalReba >= 8 ? 'text-red-700' : 'text-sky-800'}`}>
            REBA ≈ {finalReba}/15 · {riskTxt}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          <label className="space-y-1">
            <span className="text-slate-600">Tronco (1–4)</span>
            <select value={rebaTrunk} onChange={(e) => setRebaTrunk(Number(e.target.value))} className="w-full px-2 py-1.5 rounded border border-slate-300">
              <option value={1}>1 (0° erguido)</option>
              <option value={2}>2 (0°–20°)</option>
              <option value={3}>3 (20°–60°)</option>
              <option value={4}>4 (&gt; 60°)</option>
            </select>
          </label>
          <label className="space-y-1">
            <span className="text-slate-600">Piernas (Prolong.)</span>
            <select value={rebaLegFlex} onChange={(e) => setRebaLegFlex(Number(e.target.value))} className="w-full px-2 py-1.5 rounded border border-slate-300">
              <option value={1}>1 (Bilateral &lt; 30°)</option>
              <option value={2}>2 (Rodilla 30°–60°)</option>
              <option value={3}>3 (Rodilla &gt; 60°)</option>
              <option value={4}>4 (Unipodal + &gt; 60°)</option>
            </select>
          </label>
          <label className="space-y-1">
            <span className="text-slate-600">Cuello (1–2)</span>
            <select value={rebaNeck} onChange={(e) => setRebaNeck(Number(e.target.value))} className="w-full px-2 py-1.5 rounded border border-slate-300">
              <option value={1}>1 (0°–20°)</option>
              <option value={2}>2 (&gt; 20° o ext.)</option>
            </select>
          </label>
          <label className="space-y-1">
            <span className="text-slate-600">Brazo (1–4)</span>
            <select value={rebaArm} onChange={(e) => setRebaArm(Number(e.target.value))} className="w-full px-2 py-1.5 rounded border border-slate-300">
              <option value={1}>1 (0°–20°)</option>
              <option value={2}>2 (20°–45°)</option>
              <option value={3}>3 (45°–90°)</option>
              <option value={4}>4 (&gt; 90°)</option>
            </select>
          </label>
          <label className="space-y-1">
            <span className="text-slate-600">Agarre / Acoplam.</span>
            <select value={rebaGrip} onChange={(e) => setRebaGrip(Number(e.target.value))} className="w-full px-2 py-1.5 rounded border border-slate-300">
              <option value={0}>0 (Bueno, con manijas)</option>
              <option value={1}>+1 (Regular)</option>
              <option value={2}>+2 (Malo, sin asas)</option>
              <option value={3}>+3 (Inaceptable)</option>
            </select>
          </label>
          <label className="space-y-1">
            <span className="text-slate-600">Carga (kg)</span>
            <select value={rebaLoad} onChange={(e) => setRebaLoad(Number(e.target.value))} className="w-full px-2 py-1.5 rounded border border-slate-300">
              <option value={0}>0 (&lt; 5 kg)</option>
              <option value={1}>+1 (5–10 kg)</option>
              <option value={2}>+2 (&gt; 10 kg)</option>
            </select>
          </label>
        </div>
      </div>
    );
  }

  if (kind === 'niosh_calc') {
    const hm = Math.min(1, 25 / Math.max(25, nioshH));
    const vm = Math.max(0.55, 1 - 0.003 * Math.abs(nioshV - 75));
    const dm = Math.min(1, 0.82 + 4.5 / Math.max(25, nioshD));
    const am = Math.max(0.56, 1 - 0.0032 * nioshA);
    const lpr = 23 * hm * vm * dm * am * 0.85 * 0.95;
    const il = nioshWeight / Math.max(1, lpr);

    return (
      <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-3 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2">
          <span className="font-bold text-slate-900">Calculadora NIOSH Revisada (FM=0,85 · CM=0,95)</span>
          <span className={`font-mono font-bold tabular-nums ${il > 1 ? 'text-red-700' : 'text-emerald-700'}`}>
            LPR = {lpr.toFixed(1)} kg · IL = {il.toFixed(2)} {il > 3 ? '(CRÍTICO)' : il > 1 ? '(RIESGO)' : '(TOLERABLE)'}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          <label className="space-y-1">
            <span className="text-slate-600">H (cm)</span>
            <input type="number" min={20} max={70} value={nioshH} onChange={(e) => setNioshH(Number(e.target.value))} className="w-full px-2 py-1.5 rounded border border-slate-300 font-mono" />
          </label>
          <label className="space-y-1">
            <span className="text-slate-600">V (cm)</span>
            <input type="number" min={0} max={175} value={nioshV} onChange={(e) => setNioshV(Number(e.target.value))} className="w-full px-2 py-1.5 rounded border border-slate-300 font-mono" />
          </label>
          <label className="space-y-1">
            <span className="text-slate-600">D (cm)</span>
            <input type="number" min={25} max={175} value={nioshD} onChange={(e) => setNioshD(Number(e.target.value))} className="w-full px-2 py-1.5 rounded border border-slate-300 font-mono" />
          </label>
          <label className="space-y-1">
            <span className="text-slate-600">Asimetría A (°)</span>
            <input type="number" min={0} max={135} value={nioshA} onChange={(e) => setNioshA(Number(e.target.value))} className="w-full px-2 py-1.5 rounded border border-slate-300 font-mono" />
          </label>
          <label className="space-y-1">
            <span className="text-slate-600">Carga real (kg)</span>
            <input type="number" min={1} max={45} value={nioshWeight} onChange={(e) => setNioshWeight(Number(e.target.value))} className="w-full px-2 py-1.5 rounded border border-slate-300 font-mono" />
          </label>
        </div>

        <div className="grid grid-cols-4 gap-2 bg-slate-50 border border-slate-200 rounded p-2 text-center font-mono tabular-nums">
          <span>HM: {hm.toFixed(2)}</span>
          <span>VM: {vm.toFixed(2)}</span>
          <span>DM: {dm.toFixed(2)}</span>
          <span>AM: {am.toFixed(2)}</span>
        </div>
      </div>
    );
  }

  if (kind === 'nam_ocra_sim') {
    const tlvLimit = Math.max(0.5, 6.2 - 0.56 * namLevel);
    const exceedsTlv = namForce > tlvLimit;
    const ocraRecPenalty = recPauseMin >= 8 ? 0 : recPauseMin >= 5 ? 2 : 4;

    return (
      <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-3 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2">
          <span className="font-bold text-slate-900">Verificador NAM / HAL (Res. 295/03) + Recuperación OCRA</span>
          <span className={`font-mono font-bold tabular-nums ${exceedsTlv ? 'text-red-700' : 'text-emerald-700'}`}>
            {exceedsTlv ? `SUPERA TLV (límite ${tlvLimit.toFixed(1)})` : `BAJO TLV (límite ${tlvLimit.toFixed(1)})`}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <label className="space-y-1">
            <div className="flex justify-between">
              <span className="text-slate-600">Nivel NAM (0–10)</span>
              <span className="font-mono font-semibold">{namLevel}</span>
            </div>
            <input type="range" min={1} max={9} step={0.5} value={namLevel} onChange={(e) => setNamLevel(Number(e.target.value))} className="w-full" />
          </label>
          <label className="space-y-1">
            <div className="flex justify-between">
              <span className="text-slate-600">Fuerza Pico (0–10)</span>
              <span className="font-mono font-semibold">{namForce}</span>
            </div>
            <input type="range" min={0.5} max={9} step={0.5} value={namForce} onChange={(e) => setNamForce(Number(e.target.value))} className="w-full" />
          </label>
          <label className="space-y-1">
            <div className="flex justify-between">
              <span className="text-slate-600">Pausa por hora (min)</span>
              <span className="font-mono font-semibold">{recPauseMin} min</span>
            </div>
            <input type="range" min={0} max={15} step={1} value={recPauseMin} onChange={(e) => setRecPauseMin(Number(e.target.value))} className="w-full" />
          </label>
        </div>

        <p className="text-slate-600">
          Penalización OCRA por falta de recuperación horaria: <strong className="text-slate-900">+{ocraRecPenalty} puntos</strong>{' '}
          {ocraRecPenalty === 0 ? '(cumple ≥ 8 min/h de pausa).' : '(agregar micropausas cada hora).'}
        </p>
      </div>
    );
  }

  if (kind === 'snook_push_pull') {
    const limitInit = pushPop === 'mixta' ? 200 : 300;
    const limitSust = pushPop === 'mixta' ? 100 : 160;
    const failInit = pushInitN > limitInit;
    const failSust = pushSustN > limitSust;

    return (
      <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-3 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2">
          <span className="font-bold text-slate-900">Verificador Dinamómetro (Snook &amp; Ciriello / ISO 11228-2)</span>
          <span className={`font-mono font-bold tabular-nums ${failInit || failSust ? 'text-red-700' : 'text-emerald-700'}`}>
            {failInit || failSust ? 'REQUIERE INTERVENCIÓN EN CARRO/PISO' : 'DENTRO DE LÍMITES'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <label className="space-y-1">
            <span className="text-slate-600">Fuerza Inicial leída (N)</span>
            <input type="number" min={10} max={600} value={pushInitN} onChange={(e) => setPushInitN(Number(e.target.value))} className="w-full px-2.5 py-1.5 rounded border border-slate-300 font-mono" />
            <span className="text-[11px] text-slate-500">≈ {(pushInitN / 9.81).toFixed(1)} kgf (Límite {limitInit} N)</span>
          </label>
          <label className="space-y-1">
            <span className="text-slate-600">Fuerza Sostenida leída (N)</span>
            <input type="number" min={10} max={450} value={pushSustN} onChange={(e) => setPushSustN(Number(e.target.value))} className="w-full px-2.5 py-1.5 rounded border border-slate-300 font-mono" />
            <span className="text-[11px] text-slate-500">≈ {(pushSustN / 9.81).toFixed(1)} kgf (Límite {limitSust} N)</span>
          </label>
          <label className="space-y-1">
            <span className="text-slate-600">Población evaluada</span>
            <select value={pushPop} onChange={(e) => setPushPop(e.target.value as 'mixta' | 'masculina')} className="w-full px-2.5 py-1.5 rounded border border-slate-300">
              <option value="mixta">Mixta (75 % Mujeres · criterio protector)</option>
              <option value="masculina">Masculina (90 % Hombres)</option>
            </select>
          </label>
        </div>
      </div>
    );
  }

  if (kind === 'tgbh_regime') {
    const tgbhVal = tgbhSolar ? 0.7 * tbh + 0.2 * tg + 0.1 * ta : 0.7 * tbh + 0.3 * tg;
    const lim100 = metabolic === 'liviana' ? 30.0 : metabolic === 'moderada' ? 28.0 : 26.0;
    const lim75 = metabolic === 'liviana' ? 30.6 : metabolic === 'moderada' ? 29.0 : 27.5;
    const lim50 = metabolic === 'liviana' ? 31.4 : metabolic === 'moderada' ? 30.0 : 29.0;

    let regimeTxt = 'Trabajo continuo permitido (100 %)';
    let over = false;
    if (tgbhVal > lim50) {
      regimeTxt = 'Supera régimen 50/50 · Reducir a 25% trabajo / 75% descanso o detener tarea sin control técnico';
      over = true;
    } else if (tgbhVal > lim75) {
      regimeTxt = 'Aplicar régimen 50 % trabajo / 50 % descanso cada hora (Res. 295/03)';
      over = true;
    } else if (tgbhVal > lim100) {
      regimeTxt = 'Aplicar régimen 75 % trabajo / 25 % descanso cada hora (Res. 295/03)';
      over = true;
    }

    return (
      <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-3 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2">
          <span className="font-bold text-slate-900">Calculadora TGBH + Régimen Obligatorio (Res. 295/03)</span>
          <span className={`font-mono font-bold tabular-nums ${over ? 'text-red-700' : 'text-emerald-700'}`}>
            TGBH = {tgbhVal.toFixed(2)} °C
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <label className="inline-flex items-center gap-2 text-slate-700 cursor-pointer">
            <input type="checkbox" checked={tgbhSolar} onChange={(e) => setTgbhSolar(e.target.checked)} />
            <span>Con carga solar directa (incluye 0,1 · t_a)</span>
          </label>
          <select value={metabolic} onChange={(e) => setMetabolic(e.target.value as 'liviana' | 'moderada' | 'pesada')} className="px-2.5 py-1 rounded border border-slate-300">
            <option value="liviana">Carga Liviana (Límite 100%: 30,0 °C)</option>
            <option value="moderada">Carga Moderada (Límite 100%: 28,0 °C)</option>
            <option value="pesada">Carga Pesada (Límite 100%: 26,0 °C)</option>
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <label className="space-y-1">
            <span className="text-slate-600">Bulbo húmedo t_bh (°C)</span>
            <input type="number" step={0.1} value={tbh} onChange={(e) => setTbh(Number(e.target.value))} className="w-full px-2.5 py-1.5 rounded border border-slate-300 font-mono" />
          </label>
          <label className="space-y-1">
            <span className="text-slate-600">Globo negro t_g (°C)</span>
            <input type="number" step={0.1} value={tg} onChange={(e) => setTg(Number(e.target.value))} className="w-full px-2.5 py-1.5 rounded border border-slate-300 font-mono" />
          </label>
          <label className="space-y-1">
            <span className="text-slate-600">Bulbo seco t_a (°C)</span>
            <input type="number" step={0.1} disabled={!tgbhSolar} value={ta} onChange={(e) => setTa(Number(e.target.value))} className="w-full px-2.5 py-1.5 rounded border border-slate-300 font-mono disabled:opacity-50" />
          </label>
        </div>

        <p className={`font-semibold ${over ? 'text-amber-800' : 'text-emerald-700'}`}>{regimeTxt}</p>
      </div>
    );
  }

  // ROSA
  const rosaPerif = Math.max(rosaMonitor, rosaMouseKb) + (rosaHours4 ? 1 : 0);
  const rosaFinal = Math.max(1, Math.min(10, Math.round(Math.max(rosaChair, rosaPerif) + (rosaChair >= 5 && rosaPerif >= 5 ? 1 : 0))));

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-3 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2">
        <span className="font-bold text-slate-900">Evaluador Rápido ROSA (Oficinas y Teletrabajo)</span>
        <span className={`font-mono font-bold tabular-nums ${rosaFinal >= 5 ? 'text-red-700' : 'text-emerald-700'}`}>
          ROSA Final: {rosaFinal}/10 {rosaFinal >= 5 ? '(INTERVENCIÓN INMEDIATA ≥ 5)' : '(ACEPTABLE < 5)'}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <label className="space-y-1">
          <span className="text-slate-600">Sección A · Silla (1–8)</span>
          <select value={rosaChair} onChange={(e) => setRosaChair(Number(e.target.value))} className="w-full px-2 py-1.5 rounded border border-slate-300">
            <option value={2}>2 (Regulada + lumbar + pies apoyados)</option>
            <option value={4}>4 (Altura o profundidad desajustada)</option>
            <option value={6}>6 (Sin apoyo lumbar ni regulación)</option>
          </select>
        </label>
        <label className="space-y-1">
          <span className="text-slate-600">Sección B · Monitor/Tel.</span>
          <select value={rosaMonitor} onChange={(e) => setRosaMonitor(Number(e.target.value))} className="w-full px-2 py-1.5 rounded border border-slate-300">
            <option value={2}>2 (Borde superior a nivel ocular)</option>
            <option value={4}>4 (Levemente bajo o con reflejos)</option>
            <option value={6}>6 (Notebook directa en mesa / giro)</option>
          </select>
        </label>
        <label className="space-y-1">
          <span className="text-slate-600">Sección C · Teclado/Mouse</span>
          <select value={rosaMouseKb} onChange={(e) => setRosaMouseKb(Number(e.target.value))} className="w-full px-2 py-1.5 rounded border border-slate-300">
            <option value={2}>2 (Muñecas neutras, codos 90°)</option>
            <option value={3}>3 (Teclado inclinado o lejos)</option>
            <option value={5}>5 (Desviación cubital / alcance)</option>
          </select>
        </label>
      </div>

      <label className="inline-flex items-center gap-2 text-slate-700 cursor-pointer">
        <input type="checkbox" checked={rosaHours4} onChange={(e) => setRosaHours4(e.target.checked)} />
        <span>Uso de pantalla y periféricos &gt; 4 horas/día (+1 por exposición prolongada)</span>
      </label>
    </div>
  );
};
