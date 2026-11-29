import rawCursoData from '../data/curso2026.json';
import rawEvaluacionesData from '../data/evaluaciones2026.json';
import type { CourseAvatarPresetOption } from '../components/CourseAvatar3DViewport';
import type { CourseAnnotationKind } from '../components/AnnotatedCourseMedia';

export type CourseInteractiveLabKind =
  | 'method_selector'
  | 'kinovea_calibrator'
  | 'l5s1_lever'
  | 'rula_stepper'
  | 'reba_stepper'
  | 'niosh_calc'
  | 'snook_push_pull'
  | 'nam_ocra_sim'
  | 'tgbh_regime'
  | 'rosa_office_sim';

export interface CourseQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanationEs: string;
}

export interface CourseWorkedExampleStep {
  stepTitle: string;
  calculation: string;
  cells?: Array<{ label: string; score: string; active?: boolean }>;
}

export interface CourseWorkedExample {
  title: string;
  scenario: string;
  steps: CourseWorkedExampleStep[];
  conclusion: string;
  redesignImpact: string;
}

export interface CourseRedesignComparison {
  title: string;
  beforeLabel: string;
  afterLabel: string;
  metrics: Array<{
    factor: string;
    beforeVal: string;
    afterVal: string;
    improvement: string;
  }>;
}

export interface CourseSlide {
  id: string;
  stepTag: string;
  title: string;
  subtitle: string;
  argentinaNormNote: string;
  keyPoints: Array<{ heading: string; detail: string }>;
  formulaOrTable?: {
    title: string;
    formula: string;
    rows: Array<{ label: string; value: string; riskNote: string }>;
  };
  workedExample?: CourseWorkedExample;
  redesignComparison?: CourseRedesignComparison;
  photoAsset?: {
    src: string;
    alt: string;
    caption: string;
    annotationKind?: CourseAnnotationKind;
  };
  avatar3DPresets?: CourseAvatarPresetOption[];
  avatarDefaultView?: 'left' | 'front' | 'iso' | 'right';
  allow3DSliders?: boolean;
  showProlongationHighlight?: boolean;
  interactiveLab?: CourseInteractiveLabKind;
  axiomCallout?: string;
  interspersedQuestion?: CourseQuizQuestion;
  narrationScript: string;
}

export interface CourseChapter {
  id: string;
  number: number;
  shortTitle: string;
  title: string;
  subtitle: string;
  durationLabel: string;
  normativeTag: string;
  slides: CourseSlide[];
  quiz: CourseQuizQuestion[];
}

export const NORMATIVE_TAGS: Record<number, string> = {
  1: 'Ley 19.587 · Dec. 351/79 · Res. SRT 886/15 · Res. SIyC 236/2024',
  2: 'Cinemática observacional · Planos anatómicos · Kinovea pericial',
  3: 'Momento de fuerza · Cizalla y compresión discal L4-L5 / L5-S1',
  4: 'Método RULA (extremidad superior) · Muestreo OWAS (tiempo)',
  5: 'Método REBA (cuerpo entero, acoplamiento y actividad muscular)',
  6: 'Ecuación NIOSH · Res. MTESS 295/03 Anexo I · Tablas de levantamiento',
  7: 'Tablas de Snook y Ciriello · Res. SRT 3345/15 · Fuerzas inicial y sostenida',
  8: 'Método OCRA · JSI (Job Strain Index) · NAM (Hal) · Res. 295/03',
  9: 'Estrés térmico por calor (TGBH / WBGT) · Res. 295/03 · ISO 7730 (PMV / PPD)',
  10: 'Método ROSA (oficinas y PVD) · Protocolo SRT 886/15 · Planillas 1, 2 y 3',
};

export const SHORT_TITLES: Record<number, string> = {
  1: 'Selección de Método',
  2: 'Kinovea y Ángulos',
  3: 'Biomecánica L5-S1',
  4: 'RULA y OWAS',
  5: 'Método REBA',
  6: 'NIOSH y Res. 295/03',
  7: 'Snook y Ciriello',
  8: 'OCRA y Repetición',
  9: 'Ambiente Térmico',
  10: 'ROSA y Protocolo',
};

export const CHAPTER_IDS: Record<number, string> = {
  1: 'u01_fundamentos_metodo',
  2: 'u02_fotogrametria_kinovea',
  3: 'u03_biomecanica_l5s1',
  4: 'u04_carga_postural_rula',
  5: 'u05_cuerpo_completo_reba',
  6: 'u06_levantamiento_cargas_niosh',
  7: 'u07_empuje_arrastre_snook',
  8: 'u08_movimientos_repetitivos_ocra',
  9: 'u09_ambiente_termico_tgbh',
  10: 'u10_oficinas_rosa_protocolo',
};

function letterToIndex(letter?: string): number {
  const norm = String(letter || 'a').trim().toLowerCase();
  if (norm === 'a') return 0;
  if (norm === 'b') return 1;
  if (norm === 'c') return 2;
  if (norm === 'd') return 3;
  return 0;
}

interface RawSlide {
  n: number;
  titulo: string;
  contenido: string;
}

interface RawImage {
  archivo: string;
  pie: string;
}

interface RawQuestion {
  n: number;
  pregunta: string;
  opciones: string[];
  correcta: string;
  explicacion: string;
}

interface RawWeek {
  semana: number;
  titulo: string;
  resumen: string;
  minutos_estimados?: number;
  cuadernillo_pdf?: string;
  diapositivas: RawSlide[];
  guion_audio?: string;
  imagenes?: RawImage[];
  evaluacion?: RawQuestion[];
}

interface RawEvaluacionCompendio {
  semana: number;
  titulo: string;
  preguntas: RawQuestion[];
}

const rawEvalsArray = rawEvaluacionesData as RawEvaluacionCompendio[];

function getFormulaOrTableForSlide(semNum: number, slideNum: number, title: string): CourseSlide['formulaOrTable'] {
  const t = title.toLowerCase();

  if (semNum === 1 && (t.includes('elegir') || t.includes('método') || slideNum === 9)) {
    return {
      title: 'Matriz Oficial de Selección de Método Ergonómico (SRT 886/15)',
      formula: 'Pregunta del puesto → Factor identificado → Método cuantitativo',
      rows: [
        { label: 'Postura estática miembro superior', value: 'Método RULA', riskNote: 'Planilla 2A · Extremidad superior' },
        { label: 'Postura dinámica cuerpo entero', value: 'Método REBA / OWAS', riskNote: 'Planilla 2A · De pie / inestable' },
        { label: 'Levantamiento manual de cargas', value: 'NIOSH · Res. 295/03', riskNote: 'Planilla 2B · Anexo I tablas' },
        { label: 'Empuje / arrastre / transporte', value: 'Snook & Ciriello', riskNote: 'Res. SRT 3345/15 · Dinamómetro' },
        { label: 'Movimientos repetitivos (< 30s)', value: 'Checklist OCRA / JSI', riskNote: 'Planilla 2C · Miembro superior' },
        { label: 'Estrés térmico por calor', value: 'Índice TGBH / WBGT', riskNote: 'Res. 295/03 Anexo II · Régimen h' },
        { label: 'Puestos de oficina y PVD', value: 'Método ROSA', riskNote: 'Silla, pantalla, teclado, ratón' },
      ],
    };
  }

  if (semNum === 3 && (t.includes('momento') || t.includes('palanca') || t.includes('modelo') || slideNum === 4 || slideNum === 5)) {
    return {
      title: 'Biomecánica Lumbar L5-S1: Palancas de 1.er Género',
      formula: 'M_músculo = M_carga  ⇒  F_músculo × 5 cm = F_carga × d_horizontal',
      rows: [
        { label: 'Brazo palanca muscular', value: '5 cm', riskNote: 'Distancia fija erectores espinales a disco L5-S1' },
        { label: 'Brazo de la carga', value: '30 a 60 cm', riskNote: 'Distancia horizontal desde los nudillos al disco' },
        { label: 'Multiplicador de fuerza', value: '6 a 12 veces', riskNote: 'La musculatura ejerce hasta 12x el peso de la carga' },
        { label: 'Límite NIOSH compresión', value: '3.400 N (350 kgf)', riskNote: 'Umbral máximo de microtrauma acumulativo' },
      ],
    };
  }

  if (semNum === 6 && (t.includes('ecuación') || t.includes('factores') || slideNum === 2 || slideNum === 4)) {
    return {
      title: 'Ecuación NIOSH Revisada · Res. MTESS 295/03 Anexo I',
      formula: 'RWL = 23 kg × HM × VM × DM × AM × FM × CM  |  LI = Carga / RWL',
      rows: [
        { label: 'LC · Carga Constante', value: '23 kg', riskNote: 'Capacidad para 90% varones y 75% mujeres' },
        { label: 'HM · Multiplicador Horizontal', value: '25 / H (cm)', riskNote: 'Penaliza alejar el bulto del cuerpo' },
        { label: 'VM · Multiplicador Vertical', value: '1 - 0.003|V - 75|', riskNote: 'Altura óptima nudillos a 75 cm' },
        { label: 'DM · Multiplicador Distancia', value: '0.82 + 4.5/D', riskNote: 'Recorrido vertical de la carga' },
        { label: 'AM · Multiplicador Asimetría', value: '1 - 0.0032 A°', riskNote: 'Penaliza rotación de tronco (giro)' },
        { label: 'FM y CM · Frecuencia y Agarre', value: 'Por tabla', riskNote: 'Duración y calidad del agarre manual' },
      ],
    };
  }

  if (semNum === 7 && (t.includes('tablas') || t.includes('variables') || slideNum === 3 || slideNum === 4)) {
    return {
      title: 'Parámetros Snook & Ciriello · Res. SRT 3345/15',
      formula: 'Fuerza Inicial (inercia) vs. Fuerza Sostenida (rodamiento)',
      rows: [
        { label: 'Fuerza Inicial (arranque)', value: 'Pico Dinamómetro (N)', riskNote: 'Vence la inercia estática de reposo' },
        { label: 'Fuerza Sostenida (traslado)', value: 'Promedio Dinamómetro (N)', riskNote: 'Mantiene velocidad de crucero' },
        { label: 'Criterio de aprobación', value: 'Percentil ≥ 90%', riskNote: 'Admisible para 90% de la fuerza laboral' },
        { label: 'Límite transporte acumulado', value: '10.000 kg / 8 h', riskNote: 'Tope máximo diario de transporte manual' },
      ],
    };
  }

  if (semNum === 9 && (t.includes('wbgt') || t.includes('fórmulas') || slideNum === 3 || slideNum === 5)) {
    return {
      title: 'Estrés Térmico por Calor · Res. MTESS 295/03 Anexo II',
      formula: 'Interior / Sin Sol: TGBH = 0.7 × Tbh + 0.3 × Tg',
      rows: [
        { label: 'Interior sin carga solar', value: '0.7 Tbh + 0.3 Tg', riskNote: 'Bulbo húmedo natural + globo negro' },
        { label: 'Exterior con carga solar', value: '0.7 Tbh + 0.2 Tg + 0.1 Ta', riskNote: 'Incluye temperatura de aire a la sombra' },
        { label: 'Régimen Trabajo / Descanso', value: '100% / 75-25% / 50-50%', riskNote: 'Ajuste según gasto metabólico (kcal/h)' },
      ],
    };
  }

  return undefined;
}

function getInteractiveLabForSlide(semNum: number, slideNum: number, title: string): CourseInteractiveLabKind | undefined {
  const t = title.toLowerCase();
  if (semNum === 1 && (t.includes('elegir') || t.includes('método') || slideNum === 9)) return 'method_selector';
  if (semNum === 2 && (t.includes('kinovea') || t.includes('medición') || slideNum === 8)) return 'kinovea_calibrator';
  if (semNum === 3 && (t.includes('palanca') || t.includes('momento') || t.includes('modelo') || slideNum === 3 || slideNum === 5)) return 'l5s1_lever';
  if (semNum === 4 && (t.includes('tabla c') || t.includes('caso resuelto') || slideNum === 6 || slideNum === 7)) return 'rula_stepper';
  if (semNum === 5 && (t.includes('orden de cálculo') || t.includes('caso resuelto') || slideNum === 7 || slideNum === 9)) return 'reba_stepper';
  if (semNum === 6 && (t.includes('la ecuación') || t.includes('ejemplo resuelto') || slideNum === 2 || slideNum === 5)) return 'niosh_calc';
  if (semNum === 7 && (t.includes('dinamómetro') || t.includes('ejemplo') || slideNum === 5 || slideNum === 6)) return 'snook_push_pull';
  if (semNum === 8 && (t.includes('verificación') || t.includes('nam') || t.includes('jsi') || slideNum === 4 || slideNum === 6)) return 'nam_ocra_sim';
  if (semNum === 9 && (t.includes('wbgt') || t.includes('límites') || t.includes('fórmulas') || slideNum === 3 || slideNum === 5)) return 'tgbh_regime';
  if (semNum === 10 && (t.includes('rosa') || t.includes('silla') || slideNum === 2 || slideNum === 3)) return 'rosa_office_sim';
  return undefined;
}

const DEDICATED_SLIDE_IMAGES: Record<string, string> = {
  // Semana 1: Fundamentos
  u01_s1: 'S01_Fig1.3_par_s01.jpg',
  u01_s4: 'S01_Fig1.3_par_s01.jpg',
  u01_s6: 'S01_Fig1.3_par_s01.jpg',
  u01_s10: 'S01_Fig1.3_par_s01.jpg',
  u01_s11: 'S01_Fig1.3_par_s01.jpg',

  // Semana 2: Kinovea y medición angular
  u02_s1: 'S02_Fig2.1_par_s02.jpg',
  u02_s2: 'S02_Fig2.1_par_s02.jpg',
  u02_s3: 'S02_Fig2.2_sagital.png',
  u02_s4: 'S02_Fig2.1_par_s02.jpg',
  u02_s5: 'S02_Fig2.2_sagital.png',
  u02_s6: 'S02_Fig2.2_sagital.png',
  u02_s7: 'S02_Fig2.1_par_s02.jpg',
  u02_s8: 'S02_Fig2.2_sagital.png',
  u02_s9: 'S02_Fig2.1_par_s02.jpg',

  // Semana 3: Biomecánica L5-S1
  u03_s1: 'S03_Fig3.1_par_s03.jpg',
  u03_s2: 'S03_Fig3.2_compresion.png',
  u03_s3: 'S03_Fig3.1_par_s03.jpg',
  u03_s4: 'S03_Fig3.2_compresion.png',
  u03_s5: 'S03_Fig3.2_compresion.png',
  u03_s6: 'S03_Fig3.1_par_s03.jpg',
  u03_s7: 'S03_Fig3.2_compresion.png',
  u03_s8: 'S03_Fig3.1_par_s03.jpg',
  u03_s9: 'S03_Fig3.1_par_s03.jpg',
  u03_s10: 'S03_Fig3.1_par_s03.jpg',

  // Semana 4: RULA y OWAS
  u04_s1: 'S04_Fig4.12_par_s04.jpg',
  u04_s2: 'S04_Fig4.1_brazo.png',
  u04_s3: 'S04_Fig4.1_brazo.png',
  u04_s4: 'S04_Fig4.6_cuello.png',
  u04_s5: 'S04_Fig4.3_muneca.png',
  u04_s6: 'S04_Fig4.8_tronco.png',
  u04_s7: 'S04_Fig4.12_par_s04.jpg',
  u04_s8: 'S04_Fig4.12_owas_brazos.png',
  u04_s9: 'S04_Fig4.13_owas_piernas.png',
  u04_s10: 'S04_Fig4.14_owas_carga.png',
  u04_s11: 'S04_Fig4.13_s04_propuesto.jpg',

  // Semana 5: REBA
  u05_s1: 'S05_Fig5.9_par_s05.jpg',
  u05_s2: 'S05_Fig5.1_r_tronco.png',
  u05_s3: 'S05_Fig5.4_r_piernas.png',
  u05_s4: 'S05_Fig5.2_r_troncomod.png',
  u05_s5: 'S05_Fig5.5_r_flexpierna.png',
  u05_s6: 'S05_Fig5.6_r_brazo.png',
  u05_s7: 'S05_Fig5.7_r_brazomod.png',
  u05_s8: 'S05_Fig5.8_r_muneca.png',
  u05_s9: 'S05_Fig5.9_par_s05.jpg',
  u05_s10: 'S05_Fig5.9_par_s05.jpg',

  // Semana 6: NIOSH
  u06_s1: 'S06_Fig6.1_par_s06.jpg',
  u06_s2: 'S06_Fig6.2_niosh_hv.png',
  u06_s3: 'S06_Fig6.2_niosh_hv.png',
  u06_s4: 'S06_Fig6.3_niosh_da.png',
  u06_s5: 'S06_Fig6.1_par_s06.jpg',
  u06_s6: 'S06_Fig6.4_niosh_agarre.png',
  u06_s7: 'S06_Fig6.1_par_s06.jpg',
  u06_s8: 'S06_Fig6.3_niosh_da.png',
  u06_s9: 'S06_Fig6.2_niosh_hv.png',
  u06_s10: 'S06_Fig6.1_par_s06.jpg',

  // Semana 7: Snook y Ciriello
  u07_s1: 'S07_Fig7.1_par_s07.jpg',
  u07_s2: 'S07_Fig7.1_par_s07.jpg',
  u07_s3: 'S07_Fig7.1_par_s07.jpg',
  u07_s4: 'S07_Fig7.1_par_s07.jpg',
  u07_s5: 'S07_Fig7.1_par_s07.jpg',
  u07_s6: 'S07_Fig7.1_par_s07.jpg',
  u07_s7: 'S07_Fig7.1_par_s07.jpg',
  u07_s8: 'S07_Fig7.1_par_s07.jpg',
  u07_s9: 'S07_Fig7.1_par_s07.jpg',
  u07_s10: 'S07_Fig7.1_par_s07.jpg',

  // Semana 8: Movimientos Repetitivos (OCRA / JSI / NAM)
  u08_s1: 'S08_Fig8.2_par_s08.jpg',
  u08_s2: 'S08_Fig8.2_par_s08.jpg',
  u08_s3: 'S08_Fig8.3_ocra_codo.png',
  u08_s4: 'S08_Fig8.4_ocra_muneca.png',
  u08_s5: 'S08_Fig8.4_ocra_muneca.png',
  u08_s6: 'S08_Fig8.3_ocra_codo.png',
  u08_s7: 'S08_Fig8.3_ocra_codo.png',
  u08_s8: 'S08_Fig8.4_ocra_muneca.png',
  u08_s9: 'S08_Fig8.2_par_s08.jpg',
  u08_s10: 'S08_Fig8.2_par_s08.jpg',

  // Semana 9: Ambiente Térmico (WBGT / Fanger)
  u09_s1: 'S09_Fig9.1_par_s09.jpg',
  u09_s2: 'S09_Fig9.1_par_s09.jpg',
  u09_s3: 'S09_Fig9.2_wbgt.png',
  u09_s4: 'S09_Fig9.2_wbgt.png',
  u09_s5: 'S09_Fig9.2_wbgt.png',
  u09_s6: 'S09_Fig9.1_par_s09.jpg',
  u09_s7: 'S09_Fig9.1_par_s09.jpg',
  u09_s8: 'S09_Fig9.1_par_s09.jpg',
  u09_s9: 'S09_Fig9.3_fanger.png',
  u09_s10: 'S09_Fig9.4_pmv.png',

  // Semana 10: Oficinas (ROSA)
  u10_s1: 'S10_Fig10.10_par_s10.jpg',
  u10_s2: 'S10_Fig10.1_rosa_flow.png',
  u10_s3: 'S10_Fig10.2_rosa_A1.png',
  u10_s4: 'S10_Fig10.7_rosa_B2.png',
  u10_s5: 'S10_Fig10.1_rosa_flow.png',
  u10_s6: 'S10_Fig10.10_par_s10.jpg',
  u10_s7: 'S10_Fig10.10_par_s10.jpg',
  u10_s8: 'S10_Fig10.1_rosa_flow.png',
  u10_s9: 'S10_Fig10.10_par_s10.jpg',
  u10_s10: 'S10_Fig10.10_par_s10.jpg',
  u10_s11: 'S10_Fig10.10_par_s10.jpg',
};

const DEDICATED_SLIDE_AUDIO: Record<string, string> = {
  // Semana 2: Kinovea
  u02_s3:
    'Primer principio: la cámara debe ser perpendicular al plano del movimiento. Para flexión y extensión, plano sagital: se filma de perfil puro. Si no es perpendicular, hay error de perspectiva. Por ejemplo: si la cámara está girada cuarenta y cinco grados, un ángulo real de sesenta grados se ve como cincuenta y uno.',
  u02_s4:
    'Para filmar correctamente: trípode nivelado, a la altura de la cadera o del pecho, a tres o cinco metros de distancia del trabajador, y con eje perpendicular al plano sagital. Use cinta métrica o plomada visible en el encuadre para calibrar la escala real en Kinovea.',
  u02_s5:
    'Identificación de puntos anatómicos y ejes articulares: acromion para hombro, epicóndilo lateral para codo, apófisis estiloides para muñeca, trocánter mayor para cadera, cóndilo lateral para rodilla, maléolo lateral para tobillo, y apófisis espinosa de C7 y trago de la oreja para cuello.',
  u02_s6:
    'Ahora, cómo se miden los ángulos según los métodos originales. El tronco, respecto de la vertical verdadera. El brazo, respecto del eje longitudinal del tronco. El antebrazo, respecto de la prolongación del eje del brazo. El cuello, respecto de la prolongación del tronco. La muñeca, respecto de la prolongación del antebrazo. Y en Réba, la pierna respecto de la prolongación del muslo.',
  u02_s7:
    'Atención a un error muy común: confundir el ángulo incluido con el ángulo de flexión. La flexión es ciento ochenta grados menos el ángulo incluido. Si entre brazo y antebrazo hay ciento diez grados incluidos, la flexión del codo es setenta grados, y el antebrazo recibe un punto en Rula, no dos.',
  u02_s8:
    'En Kinóvea: avance cuadro por cuadro hasta el momento más desfavorable del ciclo. Trace el eje del segmento proximal y prolónguelo con una línea auxiliar. Con la herramienta Ángulo, coloque el vértice en la articulación, un lado sobre el segmento móvil y el otro sobre la prolongación. Lea el valor angular y rotúlelo.',
  u02_s9:
    'Si la perspectiva o los obstáculos no permiten medir con precisión, no fuerce el dato. Vuelva a filmar o verifique con un goniómetro de campo. Recuerde los tres principios periciales: cámara perpendicular, medir siempre por prolongación, y flexión igual a ciento ochenta grados menos el ángulo incluido.',

  // Semana 3: Biomecánica L5-S1
  u03_s4:
    'Momento es fuerza multiplicada por el brazo de palanca. Cuando se levanta un objeto lejos del cuerpo o con el tronco inclinado hacia adelante, el brazo de palanca de la carga se multiplica, exigiendo a los erectores espinales una contracción titánica que descarga miles de newtons de compresión directa sobre el disco.',
  u03_s5:
    'Con un modelo simple: cinco kilos sostenidos a cuarenta centímetros, con el tronco inclinado cuarenta y cinco grados, producen unos dos mil newtons de compresión. Eso es más de cuarenta veces el peso de la carga. Con veinte kilos, el modelo llega a unos tres mil trescientos sesenta newtons, casi en el límite de referencia de Náiosh, que es tres mil cuatrocientos. Con veinticinco kilos, lo supera con creces.',
  u03_s6:
    'La gran enseñanza biomecánica: el peso solo dice poco. Mandan la distancia horizontal y la inclinación del tronco. Acercar la carga al cuerpo reduce drásticamente el brazo de palanca y preserva la integridad del disco intervertebral.',
  u03_s7:
    'Las posturas corporales alteran radicalmente la presión intradiscal según los estudios de Nachemson. Sentado sin apoyo lumbar, la compresión es un cuarenta por ciento mayor que de pie. Inclinado hacia adelante y manipulando una carga, supera el doscientos por ciento.',
  u03_s8:
    'La torsión de tronco es el factor más agresivo para la columna lumbar porque suma fuerzas de cizallamiento a la compresión axial. Las fibras del anillo fibroso se tensionan de forma asimétrica, reduciendo a la mitad la tolerancia biomecánica a la fractura por fatiga.',
  u03_s9:
    'Medidas de control en origen: acercar la carga al cuerpo, mantener la altura de toma entre los nudillos y los hombros, eliminar la rotación girando con los pies, usar transpaletas o mesas elevadoras regulables, y reducir el peso unitario del bulto.',
  u03_s10:
    'Cierre y advertencia pericial: un único levantamiento desfavorable con mala postura puede ser suficiente para lesionar un disco intervertebral con fatiga acumulada. Un índice numérico bajo no autoriza a descuidar la técnica postural.',

  // Semana 4: RULA y OWAS
  u04_s3:
    'Grupo A: brazo, antebrazo, muñeca y giro. El brazo se mide respecto del eje del tronco: de veinte grados de extensión a veinte de flexión, un punto; de veinte a cuarenta y cinco, dos; de cuarenta y cinco a noventa, tres; y más de noventa, cuatro puntos. Se suma uno si el hombro está elevado o el brazo abducido, y se resta uno si está apoyado.',
  u04_s4:
    'Grupo B: cuello, tronco y piernas. El cuello se evalúa de cero a diez grados, un punto; de diez a veinte, dos; más de veinte, tres; y en extensión hacia atrás, cuatro puntos. El tronco: sentado apoyado o erguido de cero a veinte grados, uno a dos; de veinte a sesenta, tres; y más de sesenta, cuatro puntos, con más uno si hay torsión o inclinación lateral.',
  u04_s5:
    'Actividad muscular y fuerza en RULA: se suman a las puntuaciones A y B. La actividad muscular suma un punto si la postura es principalmente estática sostenida durante más de un minuto, o repetitiva más de cuatro veces por minuto. La carga o fuerza suma de cero a tres puntos según la masa y si hay impacto.',
  u04_s6:
    'Con los puntajes corregidos C y D se ingresa a la tabla C para obtener el puntaje final de uno a siete. Los niveles de actuación van de uno a cuatro: puntaje uno o dos, postura aceptable; tres o cuatro, profundizar estudio y modificar si es necesario; cinco o seis, rediseñar el puesto pronto; y siete, modificar el puesto de inmediato.',
  u04_s7:
    'Caso resuelto en RULA: operario en banco de inserción. Brazo uno, antebrazo dos, muñeca dos, giro uno: puntaje A dos. Con repetitividad, C es tres. Cuello tres, tronco dos, piernas uno: puntaje B tres. Con repetitividad, D es cuatro. Tabla C: puntaje final cuatro, nivel dos. Se recomienda elevar la pieza con atril y proveer silla con respaldo.',
  u04_s8:
    'Segunda parte: muestreo OWAS. A diferencia de RULA, OWAS no evalúa una sola postura extrema sino la distribución del tiempo en distintas posturas durante toda la jornada. Se registra la postura a intervalos regulares de treinta a sesenta segundos mediante un código de cuatro dígitos: espalda, brazos, piernas y carga.',
  u04_s9:
    'El código OWAS no requiere medir ángulos exactos en la espalda: uno, recta; dos, inclinada; tres, torcida; cuatro, inclinada y torcida. Los brazos: ambos debajo de los hombros, uno elevado, o ambos elevados. Las piernas: sentado, de pie con dos piernas rectas, con una flexionada, en cuclillas, de rodillas o caminando.',
  u04_s10:
    'Categorías de acción en OWAS: cada código recibe una categoría de uno a cuatro. La categoría uno no requiere acción; la dos requiere correcciones en el futuro; la tres exige acciones correctivas a corto plazo; y la cuatro exige modificaciones inmediatas.',
  u04_s11:
    'Cierre metodológico: recuerde que RULA cuantifica la sobrecarga biomecánica máxima de extremidad superior en un instante crítico, mientras que OWAS evalúa la fatiga postural acumulativa a lo largo del tiempo. Tras implementar la mejora de ingeniería, siempre se debe reevaluar el puesto.',

  // Semana 5: REBA
  u05_s4:
    'Grupo A de REBA: tronco, cuello y piernas. Para el tronco: erguido, un punto; flexión hasta veinte grados, dos; de veinte a sesenta, tres; más de sesenta o extensión, cuatro. Modificadores: más uno si hay torsión o inclinación lateral. El cuello: hasta veinte grados de flexión, un punto; más de veinte o extensión, dos puntos.',
  u05_s5:
    'Piernas y flexión de rodilla en REBA: apoyo bilateral simétrico o sentado, un punto; apoyo unilateral o inestable, dos. Y la flexión de rodilla es un modificador clave: suma un punto si la rodilla está flexionada entre treinta y sesenta grados, y suma dos si supera los sesenta grados. Se mide estrictamente respecto de la prolongación del muslo, nunca de la vertical.',
  u05_s6:
    'Grupo B de REBA: brazo, antebrazo y muñeca. El brazo se mide respecto del eje del tronco: de veinte extensión a veinte flexión, un punto; veinte a cuarenta y cinco, dos; cuarenta y cinco a noventa, tres; más de noventa, cuatro. El antebrazo se mide respecto del brazo prolongado: sesenta a cien grados, un punto; fuera de ese rango, dos. Muñeca: cero a quince grados, uno; más de quince, dos.',
  u05_s7:
    'Orden de cálculo en REBA: con la tabla A se obtiene el puntaje A y se le suma la puntuación de carga (menos de cinco kilos, cero; cinco a diez, uno; más de diez, dos). Con la tabla B se obtiene el puntaje B y se le suma el agarre de la pieza (cero a tres). Con ambos puntajes se ingresa a la tabla C, y a ese resultado se le suma el puntaje de actividad muscular para obtener el puntaje final.',
  u05_s8:
    'Niveles de actuación en REBA: nivel cero (puntaje uno), riesgo inapreciable; nivel uno (puntajes dos y tres), riesgo bajo, puede ser necesario intervenir; nivel dos (cuatro a siete), riesgo medio, es necesario actuar; nivel tres (ocho a diez), riesgo alto, actuar pronto; y nivel cuatro (once a quince), riesgo muy alto, actuar de inmediato.',
  u05_s9:
    'Caso resuelto en REBA: descarga manual desde pallet en piso. Grupo A da siete y con carga suma ocho (A prima). Grupo B da tres y con agarre regular suma cuatro (B prima). Tabla C arroja nueve. Se suma un punto por postura estática y repetición, alcanzando diez puntos: nivel tres, riesgo alto. Se rediseña elevando el pallet a la altura de la cinta.',
  u05_s10:
    'Cierre de REBA: recuerde la regla mnemotécnica del método: A más carga da A prima; B más agarre da B prima; tabla C combina ambos; y al final se agrega la actividad muscular una sola vez.',

  // Semana 6: NIOSH
  u06_s3:
    'Dónde y cómo medir las variables de NIOSH: H es la distancia horizontal desde el punto medio entre los tobillos hasta el centro de gravedad de la carga, medida en origen y destino. V es la altura vertical de las manos desde el suelo. D es el recorrido vertical o desplazamiento neto. Y A es el ángulo de asimetría o giro del tronco respecto del plano sagital.',
  u06_s4:
    'Factores multiplicadores de NIOSH: la constante de carga es veintitrés kilos. El factor horizontal HM es veinticinco dividido H. El factor vertical VM es uno menos cero coma cero cero tres por el valor absoluto de V menos setenta y cinco. DM es cero coma ochenta y dos más cuatro coma cinco dividido D. AM es uno menos cero coma cero cero treinta y dos por el ángulo de asimetría. La frecuencia FM y el agarre CM se obtienen de las tablas normalizadas.',
  u06_s5:
    'Ejemplo resuelto de NIOSH: manipulación de cajas de doce kilos. H cuarenta centímetros, V treinta centímetros, D cincuenta centímetros, giro de treinta grados. Frecuencia de dos levantamientos por minuto y agarre regular. El límite recomendado RWL resulta ocho coma ocho kilos, y el índice de levantamiento IL es uno coma treinta y seis. Al superar la unidad, existe riesgo y se debe rediseñar.',
  u06_s6:
    'Interpretación del Índice de Levantamiento IL: si el índice es menor o igual a uno, la tarea es segura para el noventa por ciento de los varones y setenta y cinco por ciento de las mujeres. Si se ubica entre uno y tres, el riesgo es moderado y requiere vigilancia y rediseño ergonómico. Si supera tres, la condición es crítica y de muy alto riesgo.',
  u06_s7:
    'Estrategias de rediseño para reducir el IL: acercar la carga al cuerpo es la medida más eficaz porque el factor H penaliza de forma hiperbólica. Elevar la altura de origen con mesas tijera, eliminar el giro del tronco alineando pallets, reducir la frecuencia de levantamiento y mejorar los agarres.',
  u06_s8:
    'Límites de aplicación de la ecuación NIOSH: el método no es válido para levantamientos con una sola mano, en posición sentada o arrodillada, en espacios confinados, con cargas inestables o líquidas, ni en operaciones de empuje o arrastre de carretillas.',
  u06_s9:
    'Resolución MTESS 295/03 Anexo I: las tablas de levantamiento manual de cargas de la norma argentina sirven como un cribado rápido de campo. Si las condiciones presentan asimetría, giro o alcances horizontales mayores a veinticinco centímetros, la norma exige aplicar la ecuación NIOSH completa.',
  u06_s10:
    'Cierre del método NIOSH: recuerde que veinticinco kilos es un techo legal en Argentina establecido por la Resolución SIyC doscientos treinta y seis de dos mil veinticuatro, pero no garantiza un levantamiento seguro si la distancia horizontal o la frecuencia son desfavorables.',

  // Semana 7: Snook y Ciriello
  u07_s5:
    'Medición de fuerzas con dinamómetro: para auditar tareas de empuje y tracción bajo la Resolución SRT tres mil trescientos cuarenta y cinco, se debe utilizar un dinamómetro digital calibrado a la altura real de las empuñaduras del carro. Se registra tanto el pico de fuerza inicial de arranque como el promedio de fuerza sostenida de rodadura.',
  u07_s6:
    'Ejemplo con tablas de Snook y Ciriello: operario masculino que empuja un carro a lo largo de dos metros, con una frecuencia de un traslado por minuto y empuñadura a noventa y cinco centímetros. La tabla admite doscientos sesenta newtons de fuerza inicial para el noventa por ciento de la población. Si la medición da doscientos dieciséis newtons, la condición es ergonómicamente aceptable.',
  u07_s7:
    'Transporte manual de cargas en Snook y Ciriello: se evalúa mediante la masa acumulada por unidad de tiempo, calculada multiplicando la masa de cada bulto por la frecuencia horaria. A una distancia de diez metros, el límite admisible es de treinta kilos por minuto, y el tonelaje acumulado no debe superar bajo ninguna circunstancia los diez mil kilos por jornada de ocho horas.',
  u07_s8:
    'Ejemplo resuelto de transporte manual: traslado de bolsas de veinticinco kilos a diez metros de distancia, dos veces por minuto. La masa acumulada es de cincuenta kilos por minuto, superando ampliamente el umbral de treinta kilos por minuto permitido. Se debe recurrir a transpaletas o fraccionar la carga en bultos de quince kilos.',
  u07_s9:
    'Medidas de mejora para carros y zorras: incrementar el diámetro de las ruedas, seleccionar bandas de rodadura de poliuretano aptas para el piso, implementar mantenimiento preventivo de rodamientos, nivelar baches y rampas, y regular la manija entre noventa y cinco y ciento diez centímetros de altura.',
  u07_s10:
    'Cierre del método de empuje y arrastre: recuerde que vencer la inercia estática de reposo demanda la fuerza pico más elevada para los discos lumbares y las articulaciones del hombro. La fuerza inicial siempre debe ser verificada contra las tablas periciales.',

  // Semana 8: Movimientos Repetitivos (OCRA / JSI / NAM)
  u08_s3:
    'Método OCRA y acciones técnicas: el método evalúa las acciones técnicas elementales de las extremidades superiores por minuto. La frecuencia de referencia son treinta acciones por minuto en condiciones neutras ideales. El índice divide las acciones reales por las calculadas como límite; valores superiores a la unidad denotan sobrecarga articular.',
  u08_s4:
    'Lista de verificación OCRA: evalúa cinco factores de riesgo: recuperación fisiológica insuficiente, frecuencia de acciones técnicas, fuerza muscular aplicada según escala de Borg, posturas forzadas de hombro, codo y muñeca, y factores complementarios como vibraciones o guantes inadecuados. La suma se ajusta por la duración neta de la tarea.',
  u08_s5:
    'Interpretación de la puntuación en OCRA Checklist: valores hasta siete coma cinco indican riesgo aceptable; de siete coma seis a once, riesgo muy bajo; de once coma uno a catorce, riesgo bajo; de catorce coma uno a veintidós coma cinco, riesgo medio; y valores superiores a veintidós coma cinco constituyen riesgo alto que exige rediseño inmediato.',
  u08_s6:
    'Job Strain Index (JSI): el índice de tensión del puesto multiplica seis factores para evaluar la sobrecarga de la mano y la muñeca: intensidad del esfuerzo, duración del esfuerzo respecto del ciclo, esfuerzos por minuto, postura de la muñeca, velocidad del trabajo y duración diaria. Valores hasta tres son seguros; superiores a siete son peligrosos.',
  u08_s7:
    'Ejemplo resuelto de JSI: tarea de empaque manual con intensidad moderada tres, duración cuarenta por ciento uno coma cinco, y esfuerzos por minuto uno coma cinco. El índice resulta seis coma setenta y cinco, situándose en zona de riesgo. Rediseñando la herramienta para trabajar en neutro, el índice cae a dos coma veinticinco, condición totalmente segura.',
  u08_s8:
    'Nivel de Actividad Manual (NAM / HAL): cuantifica la repetitividad de cero a diez y la contrasta con la fuerza máxima de agarre normalizada. La combinación se proyecta sobre el gráfico de límites de la Resolución doscientos noventa y cinco: si el punto se sitúa por encima del valor límite umbral, la tarea provoca tenosinovitis y síndrome del túnel carpiano.',
  u08_s9:
    'Medidas de control para extremidad superior: implementar micropausas activas distribuidas en lugar de una única pausa larga, organizar esquemas de rotación entre puestos biomecánicamente disímiles, automatizar el corte o prensado y diseñar empuñaduras que preserven la muñeca en posición neutra.',
  u08_s10:
    'Cierre de movimientos repetitivos: recuerde que la rotación entre dos tareas que exigen la misma pinza digital no reduce el riesgo; solo distribuye la misma sobrecarga en más trabajadores. La verdadera solución es la eliminación del esfuerzo forzado en origen.',

  // Semana 9: Ambiente Térmico (WBGT / Fanger)
  u09_s3:
    'Fórmulas del índice TGBH / WBGT: en interiores o exteriores sin carga solar directa, el índice se calcula como cero coma siete por la temperatura de bulbo húmedo natural más cero coma tres por la temperatura de globo. En exteriores con carga solar, se calcula como cero coma siete por bulbo húmedo más cero coma dos por globo más cero coma uno por bulbo seco.',
  u09_s4:
    'Carga de trabajo metabólica: la producción de calor interno del organismo se clasifica en liviana (hasta doscientas kilocalorías por hora), moderada (doscientas a trescientas cincuenta kilocalorías por hora) o pesada (más de trescientas cincuenta kilocalorías por hora). A mayor demanda muscular, más estricto es el umbral de estrés térmico.',
  u09_s5:
    'Límites de estrés térmico en Resolución doscientos noventa y cinco: para trabajadores aclimatados, el límite en trabajo moderado continuo es de veintiséis coma siete grados Celsius. Si el régimen es setenta y cinco por ciento de trabajo y veinticinco de descanso por hora, sube a veintiocho grados; con cincuenta y cincuenta, a veintinueve coma cuatro grados.',
  u09_s6:
    'Ejemplo resuelto de TGBH: medición frente a hornos industriales con bulbo húmedo veinticuatro grados y globo treinta y ocho grados. El índice da veintiocho coma dos grados Celsius. La tarea excede el límite para régimen continuo y para setenta y cinco por ciento, cumpliendo únicamente con régimen de cincuenta por ciento trabajo y cincuenta por ciento descanso.',
  u09_s7:
    'Jerarquía de medidas frente al estrés por calor: aislar fuentes radiantes con pantallas reflectantes de aluminio, instalar extracción localizada de aire caliente, implementar ventilación con velocidad de aire controlada, proveer agua fresca y sales minerales, y fijar regímenes obligatorios de hidratación y aclimatación.',
  u09_s8:
    'Ceguera institucional en higiene laboral: ocurre cuando las empresas y los supervisores normalizan condiciones térmicas peligrosas bajo la falacia de que en este taller siempre hizo calor. El protocolo pericial rompe la inercia cultural mediante mediciones objetivas y regímenes regulados por ley.',
  u09_s9:
    'Método Fanger para confort térmico: calcula el Voto Medio Estimado PMV de menos tres a más tres y el Porcentaje de Personas Insatisfechas PPD. Requiere seis variables: temperatura y velocidad del aire, temperatura radiante media, humedad relativa, aislamiento de la ropa y tasa metabólica. El confort óptimo se fija con PMV entre menos cero coma cinco y más cero coma cinco.',
  u09_s10:
    'Cierre de ambiente térmico: distinga categóricamente confort térmico de estrés por calor. Fanger evalúa el bienestar subjetivo en oficinas y bancos; para puestos fabriles con hornos o calderas con riesgo de golpe de calor, el único método legal exigible en Argentina es TGBH según Resolución doscientos noventa y cinco.',

  // Semana 10: Oficinas (ROSA) y Protocolo SRT 886/15
  u10_s3:
    'Evaluación de la silla en ROSA: analiza cuatro componentes: altura del asiento, profundidad del asiento, reposabrazos y respaldo. Si la silla carece de reposabrazos, se penaliza con dos puntos. Para cada elemento, el tiempo de uso suma un punto si es continuo más de una hora o más de cuatro horas diarias, y resta un punto si es menor a treinta minutos.',
  u10_s4:
    'Evaluación de periféricos en ROSA: se analizan el monitor y teléfono por un lado, y el teclado y ratón por el otro. Se penaliza la ubicación de la pantalla por debajo de la línea visual o con reflejos, el uso del teléfono sostenido entre cabeza y hombro, y el uso del ratón o teclado en bordes alejados sin apoyo de antebrazos.',
  u10_s5:
    'Puntuación y combinación en método ROSA: las matrices intermedias combinan la puntuación de la silla con la puntuación de pantalla y periféricos. El puntaje final oscila entre uno y diez: valores de cinco o superiores sitúan al puesto en nivel de acción, requiriendo modificaciones inmediatas.',
  u10_s6:
    'Ejemplo práctico según Nota Técnica NTP mil ciento setenta y tres: puesto administrativo con puntuación de silla seis y periféricos cuatro. La matriz final arroja resultado seis: nivel de acción inmediata. Las principales fuentes de sobrecarga son la altura inadecuada del asiento y la ausencia de apoyo para el ratón.',
  u10_s7:
    'Norma IRAM tres mil setecientos cincuenta y tres: establece la postura sentada ideal: muslos horizontales, piernas verticales formando un ángulo de noventa a cien grados, antebrazos horizontales apoyados sobre la mesa o reposabrazos, muñecas neutras y monitor a la altura de los ojos.',
  u10_s8:
    'Protocolo de Ergonomía Resolución SRT ochocientos ochenta y seis: estructura el sistema en cuatro planillas obligatorias: Planilla Uno para el mapa de riesgos; Planilla Dos para la identificación inicial y descarte de peligros; Planilla Tres para la evaluación con método específico; y Planilla Cuatro para el cronograma de rediseño de ingeniería.',
  u10_s9:
    'Criterios de priorización de intervenciones: se evalúan la severidad del daño potencial, la reversibilidad de la patología, el número de personas expuestas, la viabilidad técnica y los antecedentes de licencias médicas. Se priorizan siempre las medidas de ingeniería sobre la capacitación.',
  u10_s10:
    'Estructura pericial del informe final: debe contener ocho secciones auditables: identificación del puesto, descripción de la tarea, método aplicado, mediciones objetivas, interpretación de resultados, propuestas de rediseño, plazos de ejecución y cronograma de reevaluación.',
  u10_s11:
    'Cierre del programa de Ergonomía Laboral: felicitaciones por completar las diez unidades temáticas. Con el dominio de los métodos RULA, REBA, NIOSH, Snook, OCRA, TGBH y ROSA, usted cuenta con el estándar pericial para auditar y transformar puestos de trabajo bajo el marco legal argentino.',
};

// Construcción unificada y dinámica de los capítulos y diapositivas adaptadas al archivo oficial
export const ERGO_ARGENTINA_CHAPTERS: CourseChapter[] = (rawCursoData.semanas as RawWeek[]).map((s) => {
  const semNum = s.semana;
  const chapterId = CHAPTER_IDS[semNum] || `u${String(semNum).padStart(2, '0')}_modulo`;
  const normativeTag = NORMATIVE_TAGS[semNum] || 'Marco Normativo Argentino SRT';
  const shortTitle = SHORT_TITLES[semNum] || `Semana ${semNum}`;

  const audioParas = s.guion_audio
    ? s.guion_audio.split(/\n\n+/).filter((p) => p.trim().length > 0)
    : [];

  const slides: CourseSlide[] = s.diapositivas.map((d, dIdx) => {
    const slideId = `${chapterId}_s${d.n}`;
    const dedicatedScript = DEDICATED_SLIDE_AUDIO[slideId];
    const narrationScript =
      dedicatedScript ||
      audioParas[dIdx] ||
      (audioParas.length > 0 ? audioParas[Math.min(dIdx, audioParas.length - 1)] : s.resumen);

    // Desglose de contenido en puntos clave pedagógicos con oraciones de cátedra
    const rawTokens = d.contenido
      .split(/[·;]/)
      .map((p) => p.trim())
      .filter(Boolean);

    const sentences = narrationScript
      .split(/(?<=[.?!])\s+/)
      .map((st) => st.trim())
      .filter((st) => st.length > 5);

    let keyPoints: Array<{ heading: string; detail: string }> = [];

    if (rawTokens.length >= 2) {
      keyPoints = rawTokens.map((token, tIdx) => {
        const tokenWords = token
          .toLowerCase()
          .split(/\s+/)
          .filter((w) => w.length > 3);
        const matchedSentence =
          sentences.find((st) => {
            const low = st.toLowerCase();
            return tokenWords.some((w) => low.includes(w));
          }) || sentences[tIdx] || sentences[sentences.length - 1] || narrationScript;

        return {
          heading: token,
          detail: matchedSentence,
        };
      });
    } else {
      keyPoints = [
        {
          heading: d.titulo,
          detail: d.contenido,
        },
        {
          heading: 'Explicación del Docente',
          detail: sentences[0] || narrationScript,
        },
      ];
      if (sentences.length > 1) {
        keyPoints.push({
          heading: 'Criterio de Aplicación',
          detail: sentences.slice(1).join(' '),
        });
      }
    }

    // Asociación de imágenes de la semana a las diapositivas
    let photoAsset: CourseSlide['photoAsset'] = undefined;
    if (s.imagenes && s.imagenes.length > 0) {
      const explicitFilename = DEDICATED_SLIDE_IMAGES[slideId];
      let matched = explicitFilename
        ? s.imagenes.find((img) => img.archivo === explicitFilename)
        : undefined;

      if (!matched) {
        const lowerTitle = d.titulo.toLowerCase();
        matched =
          s.imagenes.find((img) => img.pie.toLowerCase().includes(lowerTitle)) ||
          (d.n > 1
            ? s.imagenes[Math.min(s.imagenes.length - 1, Math.floor((dIdx / s.diapositivas.length) * s.imagenes.length))]
            : undefined);
      }

      if (matched) {
        photoAsset = {
          src: `/assets/campus_uploads/${matched.archivo}`,
          alt: matched.pie,
          caption: matched.pie,
        };
      }
    }

    const formulaOrTable = getFormulaOrTableForSlide(semNum, d.n, d.titulo);
    const interactiveLab = getInteractiveLabForSlide(semNum, d.n, d.titulo);

    let axiomCallout: string | undefined = undefined;
    if (d.n === 1) {
      axiomCallout = `Semana ${semNum}: ${s.resumen}`;
    } else if (d.titulo.toLowerCase().includes('peligro y riesgo')) {
      axiomCallout = 'PRINCIPIO RECTOR: Los peligros se identifican (Planilla 1 y 2); los riesgos se evalúan (Planilla 3).';
    } else if (d.titulo.toLowerCase().includes('bolsa de cemento')) {
      axiomCallout = '25 kg es un techo legal en Argentina (Res. SRT 42/18 y Res. SIyC 236/24), no una garantía de peso seguro.';
    }

    return {
      id: slideId,
      stepTag: `Diapositiva ${d.n} de ${s.diapositivas.length} · Semana ${semNum}`,
      title: d.titulo,
      subtitle: d.contenido,
      argentinaNormNote: normativeTag,
      keyPoints,
      formulaOrTable,
      photoAsset,
      interactiveLab,
      axiomCallout,
      narrationScript,
    };
  });

  // Cargar evaluación del compendio oficial o del archivo de curso
  const dedicatedEval = rawEvalsArray.find((e) => e.semana === semNum);
  const rawQuestions = dedicatedEval?.preguntas || s.evaluacion || [];

  const quiz: CourseQuizQuestion[] = rawQuestions.map((q, qIdx) => ({
    id: `q_${chapterId}_${q.n || qIdx + 1}`,
    question: q.pregunta,
    options: q.opciones,
    correctIndex: letterToIndex(q.correcta),
    explanationEs: q.explicacion,
  }));

  return {
    id: chapterId,
    number: semNum,
    shortTitle,
    title: s.titulo,
    subtitle: s.resumen,
    durationLabel: `${s.minutos_estimados || 45} min`,
    normativeTag,
    slides,
    quiz,
  };
});

export const ARGENTINA_PROVINCES = [
  'Buenos Aires',
  'Ciudad Autónoma de Buenos Aires (CABA)',
  'Catamarca',
  'Chaco',
  'Chubut',
  'Córdoba',
  'Corrientes',
  'Entre Ríos',
  'Formosa',
  'Jujuy',
  'La Pampa',
  'La Rioja',
  'Mendoza',
  'Misiones',
  'Neuquén',
  'Río Negro',
  'Salta',
  'San Juan',
  'San Luis',
  'Santa Cruz',
  'Santa Fe',
  'Santiago del Estero',
  'Tierra del Fuego',
  'Tucumán',
];
