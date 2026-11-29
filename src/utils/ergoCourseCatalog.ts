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

interface CustomSlideImageMeta {
  alt: string;
  caption: string;
  annotationKind?: CourseAnnotationKind;
}

const CUSTOM_IMAGE_CATALOG: Record<string, CustomSlideImageMeta> = {
  'extra_levantamiento_planta.jpg': {
    alt: 'Operario en planta realizando levantamiento manual de cargas',
    caption: 'Evaluación en campo de postura lumbar y carga manual de bultos en depósito industrial (Res. SRT 886/15).',
  },
  'extra_kinovea_perfil.jpg': {
    alt: 'Análisis fotogramétrico en plano sagital con Kinovea',
    caption: 'Captura lateral ortogonal en planta para medición angular precisa mediante ejes anatómicos y prolongaciones en Kinovea.',
  },
  'extra_biomecanica_lumbar.jpg': {
    alt: 'Modelo biomecánico de columna lumbar y palanca en disco L5-S1',
    caption: 'Representación anatómica de la palanca vertebral L5-S1: brazo muscular de 5 cm frente al brazo horizontal de la carga.',
  },
  'extra_movimientos_repetitivos.jpg': {
    alt: 'Operaria en línea realizando movimientos repetitivos de miembro superior',
    caption: 'Evaluación de tareas repetitivas de extremidad superior: frecuencia de acciones técnicas, fuerza de pinza y postura de muñeca.',
  },
  'extra_dinamometro_empuje.jpg': {
    alt: 'Medición de empuje y tracción con dinamómetro digital industrial',
    caption: 'Registro instrumental de la fuerza inicial de arranque y la fuerza sostenida de traslado con dinamómetro calibrado (Res. SRT 3345/15).',
  },
  'extra_medidor_tgbh.jpg': {
    alt: 'Equipo medidor de estrés térmico TGBH con globo negro y bulbo húmedo',
    caption: 'Monitor de estrés térmico TGBH / WBGT: termómetro de globo negro, bulbo húmedo natural con mecha y sensor de bulbo seco.',
  },
  'extra_estacion_oficina.jpg': {
    alt: 'Puesto de trabajo administrativo con pantalla de visualización de datos',
    caption: 'Configuración ergonómica de puesto de oficina con PVD: altura ocular del monitor, apoyo lumbar de silla y postura neutra de muñecas (Método ROSA / IRAM 3753).',
  },
  'gen_evaluacion_campo.jpg': {
    alt: 'Especialista en ergonomía evaluando un puesto de manufactura en planta',
    caption: 'Relevamiento ergonómico presencial en planta: observación directa del ciclo de trabajo, toma de tiempos y registro de factores de riesgo.',
  },
  'gen_bolsa_cemento_25kg.jpg': {
    alt: 'Manipulación manual de bolsa de 25 kg en obra o depósito',
    caption: 'Caso de referencia argentino: bolsa de cemento de 25 kg (techo legal Res. SRT 42/18 y Res. SIyC 236/24) bajo evaluación de distancia horizontal y postura.',
  },
  'gen_lesiones_tme_anatomia.jpg': {
    alt: 'Ilustración anatómica de trastornos musculoesqueléticos laborales',
    caption: 'Principales regiones anatómicas afectadas por trastornos musculoesqueléticos (TME): zona lumbar, hombro-manguito rotador y túnel carpiano.',
  },
  'gen_protocolo_filmacion.jpg': {
    alt: 'Protocolo de filmación en planta con cámara en trípode perpendicular',
    caption: 'Montaje pericial de cámara sobre trípode nivelado a 3–5 metros de distancia y eje perpendicular al plano sagital del operario.',
  },
  'gen_palanca_vertebral.jpg': {
    alt: 'Esquema comparativo de brazo de palanca corto vs largo en L5-S1',
    caption: 'Impacto mecánico de acercar la carga al cuerpo: reducir la distancia horizontal disminuye drásticamente la compresión discal sobre L5-S1.',
  },
  'gen_carro_empuje.jpg': {
    alt: 'Operario empujando carro industrial con ruedas de poliuretano',
    caption: 'Control de ingeniería en transporte de cargas: uso de carro rodante con manija ergonómica a altura de cintura y ruedas de baja resistencia.',
  },
  'gen_traccion_carro.jpg': {
    alt: 'Operario traccionando un carro industrial cargado por manija ergonómica',
    caption: 'Evaluación de tracción de carro rodante: agarre a altura neutra con espalda erguida y registro de fuerza inicial y sostenida (Snook y Ciriello · Res. SRT 3345/15).',
  },
  'gen_transporte_manual.jpg': {
    alt: 'Trabajador caminando por pasillo industrial transportando una caja cerca del tronco',
    caption: 'Transporte manual de cargas caminando: el análisis por masa acumulada (kg/min, kg/h y techo de 10.000 kg/8 h) reemplaza a la ecuación NIOSH.',
  },
  'gen_transpaleta_ruedas.jpg': {
    alt: 'Transpaleta eléctrica y carro ergonómico con ruedas grandes de poliuretano sobre piso liso',
    caption: 'Controles de ingeniería para empuje y tracción: asistencia motorizada, ruedas de poliuretano de gran diámetro y mantenimiento de pisos y rodamientos.',
  },
  'gen_estres_termico_horno.jpg': {
    alt: 'Puesto frente a horno industrial equipado con pantalla reflectante, campana extractora, ventilador y puesto de hidratación',
    caption: 'Jerarquía de medidas frente al estrés térmico por calor: apantallamiento de radiación en origen, extracción localizada, ventilación y provisión continua de agua fresca.',
  },
  'gen_oficina_iram3753.jpg': {
    alt: 'Vista lateral de puesto administrativo cumpliendo la postura sentada ideal IRAM 3753',
    caption: 'Postura sentada de referencia (Norma IRAM 3753): pies apoyados, rodillas a 90°, apoyo lumbar firme, antebrazos descansando, muñecas neutras y borde superior del monitor a nivel ocular.',
  },
  'gen_auditoria_cierre.jpg': {
    alt: 'Especialista en ergonomía y operario auditando un puesto de trabajo con lista de verificación',
    caption: 'Auditoría ergonómica en campo y seguimiento del Protocolo SRT 886/15 para verificar efectividad de las mejoras y definir reevaluaciones.',
  },
  'diagram:seleccion_metodo': {
    alt: 'Árbol de selección de método ergonómico según factor de riesgo',
    caption: 'Matriz visual de decisión rápida para vincular el factor de riesgo observado en campo con el método internacional y la Planilla SRT 886/15 correspondiente.',
    annotationKind: 'seleccion_metodo_flujo',
  },
  'diagram:proceso_7_pasos': {
    alt: 'Flujo metodológico de los 7 pasos de la evaluación ergonómica',
    caption: 'Secuencia completa en 7 pasos: observar la tarea real, identificar factores de riesgo, elegir método, medir, interpretar, corregir y reevaluar.',
  },
  'diagram:factores_riesgo_7': {
    alt: 'Esquema de los 7 factores de riesgo ergonómico en Planilla 1 SRT 886/15',
    caption: 'Los 7 factores de riesgo ergonómico: posturas forzadas, levantamiento, empuje/transporte, movimientos repetitivos, ambiente térmico, vibraciones y organización.',
  },
  'diagram:u01_srt886_flujo': {
    alt: 'Secuencia legal Res. SRT 886/15 y principio OSHA peligro vs. riesgo',
    caption: 'Marco normativo argentino: Planilla 1 identifica peligros, Planilla 2 realiza el descarte SÍ/NO, Planilla 3 evalúa riesgos y Planilla 4 define el rediseño.',
  },
  'diagram:u02_kinovea_angulos': {
    alt: 'Convención fotogramétrica de ángulos por prolongación en Kinovea',
    caption: 'Definición de ángulos de medición por prolongación de segmentos anatómicos y diferencia entre flexión real y ángulo incluido.',
  },
  'diagram:kinovea_errores': {
    alt: 'Los 3 errores clásicos en fotogrametría con Kinovea',
    caption: 'Resumen de errores periciales a evitar: perspectiva oblicua, medición contra la vertical y confusión entre ángulo incluido y ángulo de flexión.',
  },
  'diagram:u03_palanca_l5s1': {
    alt: 'Lámina de palanca vertebral L5-S1 y efecto de acercar la carga',
    caption: 'Modelo de palanca de primer género en L5-S1: comparación de compresión discal según distancia horizontal y postura del tronco.',
  },
  'diagram:nachemson_presion': {
    alt: 'Gráfico comparativo de presión intradiscal relativa de Nachemson por postura',
    caption: 'Variación relativa de la presión sobre el disco lumbar según la postura corporal (base 100 % de pie frente a sentado sin apoyo o inclinado con carga).',
  },
  'diagram:u04_rula_monigotes': {
    alt: 'Esquema postural RULA de miembro superior y tronco',
    caption: 'Criterios posturales de RULA para evaluar miembro superior (Grupo A) y cuello, tronco y piernas (Grupo B) sobre la postura más desfavorable.',
  },
  'diagram:rula_muscular_fuerza': {
    alt: 'Modificadores de actividad muscular y carga en RULA',
    caption: 'Reglas de puntuación en RULA para postura estática (>1 min) o repetitiva (>4/min) y tramos de carga física manipulados.',
  },
  'diagram:rula_tabla_c': {
    alt: 'Tabla C y niveles de actuación del método RULA (1 a 4)',
    caption: 'Conversión de puntajes corregidos C y D al resultado final de 1 a 7 y los cuatro niveles de acción ergonómica.',
  },
  'diagram:u04_owas_matriz': {
    alt: 'Muestreo sistemático y codificación de 4 dígitos OWAS',
    caption: 'Registro temporal de posturas OWAS cada 30 a 60 segundos con código de espalda, brazos, piernas y carga.',
  },
  'diagram:owas_categorias': {
    alt: 'Categorías de acción 1 a 4 del método OWAS y priorización por frecuencia',
    caption: 'Interpretación de las cuatro categorías de acción OWAS combinadas con el porcentaje de jornada en cada postura crítica.',
  },
  'diagram:u05_reba_monigotes': {
    alt: 'Esquema de segmentos corporales del método REBA',
    caption: 'Evaluación integral de cuerpo completo REBA: Grupo A (tronco, cuello, piernas) y Grupo B (brazo, antebrazo, muñeca).',
  },
  'diagram:reba_orden_calculo': {
    alt: 'Flujo obligatorio de cálculo en el método REBA',
    caption: 'Secuencia de cálculo REBA: Tabla A + carga (A′), Tabla B + agarre (B′), Tabla C y suma única de actividad muscular al final.',
  },
  'diagram:reba_niveles': {
    alt: 'Niveles de actuación 0 a 4 en la escala REBA de 1 a 15',
    caption: 'Clasificación de riesgo REBA desde Nivel 0 (inapreciable) hasta Nivel 4 (actuación inmediata en puntajes 11 a 15).',
  },
  'diagram:niosh_ejemplo_12kg': {
    alt: 'Caso resuelto de ecuación NIOSH para levantamiento de cajas de 12 kg',
    caption: 'Cálculo paso a paso con H=40 cm, V=30 cm, D=50 cm, A=30° y 2 lev/min: RWL = 8,8 kg e Índice LI = 1,36.',
  },
  'diagram:niosh_interpretacion': {
    alt: 'Interpretación del Índice de Levantamiento NIOSH (LI)',
    caption: 'Bandas de decisión del Índice de Levantamiento: aceptable (≤ 1,0), riesgo moderado (1,0–3,0) y condición crítica (≥ 3,0).',
  },
  'diagram:niosh_limites': {
    alt: 'Casos excluidos del dominio de la ecuación NIOSH',
    caption: 'Condiciones en las que NIOSH no es válido (una sola mano, sentado, >15/min o empuje/arrastre) y métodos sustitutos.',
  },
  'diagram:u06_tabla_295_levantamiento': {
    alt: 'Tabla oficial Res. MTESS 295/03 Anexo I para levantamiento manual de cargas',
    caption: 'Cribado normativo de la Resolución MTESS 295/03 Anexo I por altura vertical y distancia horizontal.',
  },
  'diagram:snook_vs_niosh': {
    alt: 'Comparación metodológica: Snook y Ciriello vs. ecuación NIOSH',
    caption: 'Regla de campo: NIOSH evalúa levantamientos en el lugar; empuje, tracción y transporte caminando corresponden a Snook y Ciriello.',
  },
  'diagram:u07_snook_dinamometro': {
    alt: 'Tablas de Snook y Ciriello y medición con dinamómetro (Res. SRT 3345/15)',
    caption: 'Parámetros de fuerza inicial de arranque y fuerza sostenida de traslado con dinamómetro digital según Res. SRT 3345/15.',
  },
  'diagram:snook_variables': {
    alt: 'Las cuatro variables de entrada de Snook y Ciriello',
    caption: 'Distancia del trayecto, frecuencia, altura real de empuñaduras y sexo poblacional para proteger al 90 % de trabajadores.',
  },
  'diagram:snook_ejemplo_transporte': {
    alt: 'Ejemplo resuelto de transporte manual acumulado en kg/min',
    caption: 'Cálculo de masa acumulada (25 kg × 2 traslados/min = 50 kg/min a 10 m) superando el límite admisible y exigiendo mecanización.',
  },
  'diagram:ocra_zonas': {
    alt: 'Bandas de interpretación de puntaje OCRA Checklist',
    caption: 'Clasificación de riesgo en extremidad superior según OCRA Checklist: desde óptimo (≤ 5) hasta riesgo alto (> 22,5).',
  },
  'diagram:jsi_factores': {
    alt: 'Fórmula y seis multiplicadores del Job Strain Index (JSI)',
    caption: 'Evaluación distal mano-muñeca con JSI mediante 6 multiplicadores y umbrales de seguridad (≤ 3) y peligro (> 7).',
  },
  'diagram:jsi_ejemplo_675': {
    alt: 'Ejemplo resuelto JSI de 6,75 y mejora por herramienta neutra',
    caption: 'Comparación cuantitativa de tarea de empaque con muñeca desviada (JSI = 6,75) frente a rediseño con herramienta neutra (JSI ≤ 3).',
  },
  'diagram:u08_ocra_nam_muneca': {
    alt: 'Gráfico NAM / HAL y factores de riesgo de movimientos repetitivos',
    caption: 'Relación entre Nivel de Actividad Manual (NAM/HAL), fuerza pico normalizada y límites de la Res. MTESS 295/03.',
  },
  'diagram:tgbh_metabolismo': {
    alt: 'Clasificación del gasto metabólico de trabajo (kcal/h) en estrés térmico',
    caption: 'Niveles de carga metabólica liviano, moderado y pesado según Res. MTESS 295/03 y su efecto directo sobre los límites TGBH.',
  },
  'diagram:u09_tabla_295_tgbh': {
    alt: 'Tabla límite de estrés térmico TGBH Res. MTESS 295/03 Anexo II',
    caption: 'Valores límite de TGBH según régimen trabajo-descanso y carga metabólica para trabajadores aclimatados.',
  },
  'diagram:ceguera_termica': {
    alt: 'Ceguera institucional frente al calor y ruptura mediante mediciones TGBH',
    caption: 'Diferencia entre naturalizar el calor extremo por costumbre y auditarlo objetivamente con instrumento TGBH calibrado.',
  },
  'diagram:u09_fanger_hilanderia_jean': {
    alt: 'Comparación entre estrés térmico TGBH y confort térmico Fanger',
    caption: 'Diferencia metodológica entre estrés térmico (salud/TGBH) y confort térmico ambiental (bienestar/Fanger PMV-PPD).',
  },
  'diagram:rosa_tabla_f': {
    alt: 'Tabla F de tiempo diario y matriz final del método ROSA',
    caption: 'Ajuste por duración de uso (±1 punto en Tabla F) y combinación final de Silla y Periféricos en escala 1 a 10.',
  },
  'diagram:srt886_planillas_4': {
    alt: 'Las cuatro planillas obligatorias del Protocolo Resolución SRT 886/15',
    caption: 'Estructura progresiva legal: Planilla 1 (Identificación), Planilla 2 (Descarte SÍ/NO), Planilla 3 (Evaluación avanzada) y Planilla 4 (Medidas).',
  },
  'diagram:srt886_priorizacion': {
    alt: 'Seis criterios de priorización de intervenciones en Planilla 4 SRT 886/15',
    caption: 'Criterios periciales para establecer plazos: severidad, reversibilidad, expuestos, factibilidad, coexistencia y antecedentes.',
  },
  'diagram:u10_rosa_pvd_informe': {
    alt: 'Estructura pericial del informe final y protocolo SRT 886/15',
    caption: 'Modelo de informe final auditable en 8 secciones y vínculo con Planillas 1 a 4 de la Res. SRT 886/15.',
  },
};

const ALL_CORPUS_IMAGES = new Map<string, RawImage>();
for (const week of rawCursoData.semanas as RawWeek[]) {
  if (week.imagenes) {
    for (const img of week.imagenes) {
      if (!ALL_CORPUS_IMAGES.has(img.archivo)) {
        ALL_CORPUS_IMAGES.set(img.archivo, img);
      }
    }
  }
}

const DEDICATED_SLIDE_ANNOTATIONS: Record<string, CourseAnnotationKind> = {
  u01_s9: 'seleccion_metodo_flujo',
  u02_s8: 'kinovea_prolongacion',
  u03_s3: 'biomecanica_l5s1',
  u06_s3: 'levantamiento_zonas',
  u07_s5: 'dinamometro_empuje',
  u08_s2: 'repetitividad_muneca',
  u09_s5: 'medidor_tgbh',
  u10_s6: 'oficina_rosa',
};

const DEDICATED_SLIDE_IMAGES: Record<string, string> = {
  // Semana 1: Fundamentos (11 diapositivas 100% alineadas al tema)
  u01_s1: 'gen_evaluacion_campo.jpg',
  u01_s2: 'extra_levantamiento_planta.jpg',
  u01_s3: 'diagram:proceso_7_pasos',
  u01_s4: 'S01_Fig1.3_par_s01.jpg',
  u01_s5: 'diagram:u01_srt886_flujo',
  u01_s6: 'gen_bolsa_cemento_25kg.jpg',
  u01_s7: 'diagram:factores_riesgo_7',
  u01_s8: 'gen_lesiones_tme_anatomia.jpg',
  u01_s9: 'diagram:seleccion_metodo',
  u01_s10: 'gen_transpaleta_ruedas.jpg',
  u01_s11: 'gen_auditoria_cierre.jpg',

  // Semana 2: Kinovea y medición angular (9 diapositivas 100% alineadas)
  u02_s1: 'S02_Fig2.1_par_s02.jpg',
  u02_s2: 'gen_evaluacion_campo.jpg',
  u02_s3: 'S02_Fig2.2_sagital.png',
  u02_s4: 'gen_protocolo_filmacion.jpg',
  u02_s5: 'S04_Fig4.1_brazo.png',
  u02_s6: 'diagram:u02_kinovea_angulos',
  u02_s7: 'S05_Fig5.5_r_flexpierna.png',
  u02_s8: 'extra_kinovea_perfil.jpg',
  u02_s9: 'diagram:kinovea_errores',

  // Semana 3: Biomecánica L5-S1 (10 diapositivas 100% alineadas)
  u03_s1: 'S03_Fig3.1_par_s03.jpg',
  u03_s2: 'S03_Fig3.2_compresion.png',
  u03_s3: 'extra_biomecanica_lumbar.jpg',
  u03_s4: 'gen_palanca_vertebral.jpg',
  u03_s5: 'diagram:u03_palanca_l5s1',
  u03_s6: 'extra_levantamiento_planta.jpg',
  u03_s7: 'diagram:nachemson_presion',
  u03_s8: 'gen_lesiones_tme_anatomia.jpg',
  u03_s9: 'gen_transpaleta_ruedas.jpg',
  u03_s10: 'S06_Fig6.1_par_s06.jpg',

  // Semana 4: RULA y OWAS (11 diapositivas 100% alineadas)
  u04_s1: 'S04_Fig4.13_s04_propuesto.jpg',
  u04_s2: 'diagram:u04_rula_monigotes',
  u04_s3: 'S04_Fig4.1_brazo.png',
  u04_s4: 'S04_Fig4.8_tronco.png',
  u04_s5: 'diagram:rula_muscular_fuerza',
  u04_s6: 'diagram:rula_tabla_c',
  u04_s7: 'S04_Fig4.12_par_s04.jpg',
  u04_s8: 'diagram:u04_owas_matriz',
  u04_s9: 'S04_Fig4.13_owas_piernas.png',
  u04_s10: 'diagram:owas_categorias',
  u04_s11: 'S04_Fig4.12_owas_brazos.png',

  // Semana 5: REBA (10 diapositivas 100% alineadas)
  u05_s1: 'S05_Fig5.1_r_tronco.png',
  u05_s2: 'diagram:u05_reba_monigotes',
  u05_s3: 'S05_Fig5.3_r_cuello.png',
  u05_s4: 'S05_Fig5.2_r_troncomod.png',
  u05_s5: 'S05_Fig5.5_r_flexpierna.png',
  u05_s6: 'S05_Fig5.6_r_brazo.png',
  u05_s7: 'diagram:reba_orden_calculo',
  u05_s8: 'diagram:reba_niveles',
  u05_s9: 'S05_Fig5.9_par_s05.jpg',
  u05_s10: 'S05_Fig5.8_r_muneca.png',

  // Semana 6: NIOSH (10 diapositivas 100% alineadas)
  u06_s1: 'S06_Fig6.1_par_s06.jpg',
  u06_s2: 'S06_Fig6.2_niosh_hv.png',
  u06_s3: 'extra_levantamiento_planta.jpg',
  u06_s4: 'S06_Fig6.3_niosh_da.png',
  u06_s5: 'diagram:niosh_ejemplo_12kg',
  u06_s6: 'diagram:niosh_interpretacion',
  u06_s7: 'gen_palanca_vertebral.jpg',
  u06_s8: 'diagram:niosh_limites',
  u06_s9: 'diagram:u06_tabla_295_levantamiento',
  u06_s10: 'gen_bolsa_cemento_25kg.jpg',

  // Semana 7: Snook y Ciriello (10 diapositivas 100% empuje, tracción y transporte — CERO fotos de levantamiento)
  u07_s1: 'gen_carro_empuje.jpg',
  u07_s2: 'diagram:snook_vs_niosh',
  u07_s3: 'diagram:u07_snook_dinamometro',
  u07_s4: 'diagram:snook_variables',
  u07_s5: 'extra_dinamometro_empuje.jpg',
  u07_s6: 'S07_Fig7.1_par_s07.jpg',
  u07_s7: 'gen_transporte_manual.jpg',
  u07_s8: 'diagram:snook_ejemplo_transporte',
  u07_s9: 'gen_transpaleta_ruedas.jpg',
  u07_s10: 'gen_traccion_carro.jpg',

  // Semana 8: Movimientos Repetitivos (OCRA / JSI / NAM) (10 diapositivas 100% alineadas)
  u08_s1: 'S08_Fig8.2_par_s08.jpg',
  u08_s2: 'extra_movimientos_repetitivos.jpg',
  u08_s3: 'S08_Fig8.3_ocra_codo.png',
  u08_s4: 'S08_Fig8.4_ocra_muneca.png',
  u08_s5: 'diagram:ocra_zonas',
  u08_s6: 'diagram:jsi_factores',
  u08_s7: 'diagram:jsi_ejemplo_675',
  u08_s8: 'diagram:u08_ocra_nam_muneca',
  u08_s9: 'S04_Fig4.3_muneca.png',
  u08_s10: 'gen_lesiones_tme_anatomia.jpg',

  // Semana 9: Ambiente Térmico (WBGT / Fanger) (10 diapositivas 100% alineadas)
  u09_s1: 'S09_Fig9.1_par_s09.jpg',
  u09_s2: 'diagram:u09_fanger_hilanderia_jean',
  u09_s3: 'S09_Fig9.2_wbgt.png',
  u09_s4: 'diagram:tgbh_metabolismo',
  u09_s5: 'extra_medidor_tgbh.jpg',
  u09_s6: 'diagram:u09_tabla_295_tgbh',
  u09_s7: 'gen_estres_termico_horno.jpg',
  u09_s8: 'diagram:ceguera_termica',
  u09_s9: 'S09_Fig9.3_fanger.png',
  u09_s10: 'S09_Fig9.4_pmv.png',

  // Semana 10: Oficinas (ROSA), Protocolo SRT 886/15 e Informe Final (11 diapositivas 100% alineadas)
  u10_s1: 'S10_Fig10.10_par_s10.jpg',
  u10_s2: 'S10_Fig10.1_rosa_flow.png',
  u10_s3: 'S10_Fig10.2_rosa_A1.png',
  u10_s4: 'S10_Fig10.7_rosa_B2.png',
  u10_s5: 'diagram:rosa_tabla_f',
  u10_s6: 'extra_estacion_oficina.jpg',
  u10_s7: 'gen_oficina_iram3753.jpg',
  u10_s8: 'diagram:srt886_planillas_4',
  u10_s9: 'diagram:srt886_priorizacion',
  u10_s10: 'diagram:u10_rosa_pvd_informe',
  u10_s11: 'gen_auditoria_cierre.jpg',
};

const DEDICATED_SLIDE_AUDIO: Record<string, string> = {
  // Semana 1: Fundamentos, factores de riesgo y selección del método (100% español académico limpio y completo)
  u01_s1:
    'Semana 1: Fundamentos, factores de riesgo y selección del método. En esta unidad inicial aprenderemos qué significa evaluar un puesto real, cómo distinguir peligro de riesgo, cuál es el marco legal argentino vigente y cómo seleccionar el método adecuado para cada subtarea.',
  u01_s2:
    'Una evaluación ergonómica no es llenar una planilla por simple trámite. Es responder, con datos objetivos, una pregunta concreta: ¿este puesto expone a la persona a un riesgo de lesión, y qué hay que cambiar primero? La planilla solo deja constancia ordenada de ese razonamiento.',
  u01_s3:
    'El proceso ergonómico completo tiene siete pasos secuenciales: primero, observar el trabajo real; segundo, identificar los factores de riesgo presentes; tercero, elegir el método específico; cuarto, medir en campo; quinto, interpretar los resultados; sexto, corregir en el origen; y séptimo, reevaluar después de implementar la mejora.',
  u01_s4:
    'Antes de avanzar, dos conceptos que no significan lo mismo: peligro y riesgo. En este curso, peligro y factor de riesgo son sinónimos: la fuente o condición con potencial de causar daño, según la definición de OSHA. Grabe esta regla: el peligro se identifica en las Planillas 1 y 2; el riesgo se evalúa en la Planilla 3. Levantar bolsas de 25 kg es un peligro; que el índice de levantamiento dé 1,4 es el riesgo.',
  u01_s5:
    'En Argentina, el marco normativo vigente se apoya en cinco normas esenciales. La Ley 19.587 de Higiene y Seguridad en el Trabajo establece la obligación preventiva. El Decreto 351/79 reglamenta sus condiciones técnicas. La Resolución MTESS 295/03 aprueba especificaciones de ergonomía y estrés térmico. La Resolución SRT 886/15 instaura el Protocolo de Ergonomía con sus cuatro planillas obligatorias. Y la Resolución SRT 3345/15 fija los límites de empuje, tracción y transporte basados en Snook y Ciriello.',
  u01_s6:
    'Un ejemplo argentino concreto es la bolsa de cemento. La Resolución SIyC 236/2024 de Comercio limitó la bolsa comercializada a 25 kg, y la Resolución SRT 42/2018 exige medios mecánicos en obra para bolsas que superen los 25 kg. Pero atención: 25 kg es un techo legal máximo, nunca una garantía de peso seguro si la postura o la frecuencia son desfavorables.',
  u01_s7:
    'Los factores de riesgo ergonómico son siete y deben relevarse por cada subtarea. Primero, las posturas forzadas o estáticas mantenidas fuera del rango articular neutro. Segundo, el levantamiento manual de cargas. Tercero, el empuje, arrastre y transporte manual de bultos o carros. Cuarto, los movimientos repetitivos de extremidad superior en ciclos cortos. Quinto, el ambiente térmico extremo por calor o frío. Sexto, las vibraciones de cuerpo entero o mano-brazo. Y séptimo, la organización del trabajo: ritmo impuesto, ausencia de pausas y falta de rotación.',
  u01_s8:
    'Para describir lesiones musculoesqueléticas se emplean los términos médicos correctos: lumbalgia, hernia discal, ciática, síndrome del túnel carpiano y epicondilitis. En cambio, para describir posturas o exposición biomecánica en el informe pericial usamos segmentos corporales: cuello, tronco, brazo, antebrazo, muñeca y piernas.',
  u01_s9:
    'El método se elige según la pregunta del puesto, nunca por costumbre. Postura estática de miembro superior: RULA. Postura dinámica de cuerpo entero: REBA. Distribución del tiempo en distintas posturas: OWAS. Levantamiento manual de cargas: NIOSH. Empuje, tracción y transporte: Snook y Ciriello. Movimientos repetitivos: OCRA, JSI y NAM. Estrés térmico por calor: índice WBGT o TGBH. Confort térmico en interiores: método de Fanger. Y puestos de oficina con pantalla: método ROSA.',
  u01_s10:
    'Para intervenir sobre un riesgo identificado, la jerarquía de control sigue este orden estricto: primero, reducir o eliminar el riesgo en el origen; segundo, sustituir el esfuerzo manual por medios mecánicos; tercero, rediseñar el puesto de trabajo; cuarto, organizar el trabajo con pausas y rotación real; y por último, capacitar. Capacitar es la última barrera, nunca la primera.',
  u01_s11:
    'Recuerde este principio de cierre: toda evaluación ergonómica debe repetirse cuando cambia el puesto o el proceso productivo, cuando aparecen lesiones o síntomas musculoesqueléticos en el personal, o cuando se cumple el plazo establecido en la Planilla 4.',

  // Semana 2: Kinovea
  u02_s1:
    'Semana 2: Fotogrametría con Kinovea y medición angular. Aprenderemos a capturar video o fotografías de campo sin distorsión de perspectiva y a medir ángulos posturales según las convenciones exactas de RULA y REBA.',
  u02_s2:
    'Casi ningún método postural exige medir ángulos con exactitud milimétrica: son métodos observacionales. Sin embargo, medir sobre la persona, o sobre fotos y videos en Kinovea, aporta datos objetivos y diez grados de diferencia cerca de un umbral pueden cambiar el nivel de riesgo.',
  u02_s3:
    'Primer principio: la cámara debe ser perpendicular al plano del movimiento. Para flexión y extensión, plano sagital: se filma de perfil puro. Si no es perpendicular, hay error de perspectiva. Por ejemplo: si la cámara está girada 45 grados, un ángulo real de 60 grados se ve como 51 grados.',
  u02_s4:
    'Para filmar correctamente: trípode nivelado, a la altura de la cadera o del pecho, a tres o cinco metros de distancia del trabajador, y con eje perpendicular al plano sagital. Incluya una vertical de referencia y una cinta métrica para calibrar la escala real en Kinovea, y solicite consentimiento previo.',
  u02_s5:
    'Identificación de puntos anatómicos y ejes articulares: acromion para hombro, epicóndilo lateral para codo, apófisis estiloides para muñeca, trocánter mayor para cadera, cóndilo lateral para rodilla, maléolo lateral para tobillo, y apófisis espinosa de C7 y trago de la oreja para cuello.',
  u02_s6:
    'Cómo se miden los ángulos según los métodos originales: el tronco se mide respecto de la vertical verdadera; el brazo, respecto del eje longitudinal del tronco; el antebrazo, respecto de la prolongación del brazo; el cuello, respecto de la prolongación del tronco; la muñeca, respecto de la prolongación del antebrazo; y en REBA, la pierna respecto de la prolongación del muslo.',
  u02_s7:
    'Atención a un error muy común: confundir el ángulo incluido con el ángulo de flexión. La flexión es 180 grados menos el ángulo incluido. Si entre brazo y antebrazo hay 110 grados incluidos, la flexión del codo es 70 grados, y el antebrazo recibe 1 punto en RULA, no 2.',
  u02_s8:
    'En Kinovea: avance cuadro por cuadro hasta el momento más desfavorable del ciclo. Trace el eje del segmento proximal y prolónguelo con una línea auxiliar. Con la herramienta Ángulo, coloque el vértice en la articulación, un lado sobre el segmento móvil y el otro sobre la prolongación. Lea el valor angular y rotúlelo.',
  u02_s9:
    'Si la perspectiva o los obstáculos no permiten medir con precisión, no fuerce el dato. Vuelva a filmar o verifique con un goniómetro de campo. Recuerde los tres principios periciales: cámara perpendicular, medir siempre por prolongación, y flexión igual a 180 grados menos el ángulo incluido.',

  // Semana 3: Biomecánica L5-S1
  u03_s1:
    'Semana 3: Biomecánica laboral y sistema de palancas vertebrales. Analizaremos cómo actúan las fuerzas de compresión y cizalla sobre los discos lumbares L4-L5 y L5-S1.',
  u03_s2:
    'La columna lumbar presenta discos amortiguadores entre las vértebras: núcleo pulposo central rodeado por el anillo fibroso. Los segmentos más exigidos son L4-L5 y L5-S1; su sobrecarga produce protrusión, hernia discal y compresión radicular o ciática.',
  u03_s3:
    'Cuando levantamos con el tronco inclinado, la columna funciona como una palanca de primer género. El fulcro es el disco L5-S1; de un lado tiran los músculos erectores espinales con un brazo interno de apenas 5 cm, y del otro pesa la carga a una distancia de 30 a 60 cm.',
  u03_s4:
    'Momento es fuerza multiplicada por el brazo de palanca. Cuando se levanta un objeto lejos del cuerpo o con el tronco inclinado hacia adelante, el brazo de palanca de la carga se multiplica, exigiendo a los erectores espinales una contracción enorme que descarga miles de newtons de compresión directa sobre el disco.',
  u03_s5:
    'Con un modelo didáctico simple: 5 kg sostenidos a 40 cm, con el tronco inclinado 45 grados, producen unos 2.000 newtons de compresión. Con 20 kg, el modelo llega a unos 3.360 newtons, al borde del límite NIOSH de 3.400 newtons. Con 25 kg, ese límite queda ampliamente superado.',
  u03_s6:
    'La gran enseñanza biomecánica: el peso aislado dice poco. Mandan la distancia horizontal y la inclinación del tronco. Acercar la carga al cuerpo reduce drásticamente el brazo de palanca y protege la integridad del disco intervertebral.',
  u03_s7:
    'Las posturas corporales alteran radicalmente la presión intradiscal según los estudios de Nachemson. Sentado sin apoyo lumbar, la compresión es un 40 por ciento mayor que de pie. Inclinado hacia adelante y manipulando una carga, supera el 200 por ciento.',
  u03_s8:
    'La torsión de tronco es el factor más agresivo para la columna lumbar porque suma fuerzas de cizallamiento a la compresión axial. Además, la repetición continua genera microfatiga en el anillo fibroso antes de permitir su recuperación biológica.',
  u03_s9:
    'Medidas de control en origen: acercar la carga al cuerpo, mantener la altura de toma entre los nudillos y los hombros, eliminar la rotación girando con los pies, usar transpaletas o mesas elevadoras regulables, y reducir el peso o la frecuencia de manipulación.',
  u03_s10:
    'Cierre y advertencia pericial: un único levantamiento desfavorable con mala postura puede lesionar un disco intervertebral con fatiga acumulada. Un índice numérico bajo nunca autoriza a descuidar la técnica postural.',

  // Semana 4: RULA y OWAS
  u04_s1:
    'Semana 4: Carga postural: método RULA y muestreo OWAS. Veremos cómo cuantificar posturas de extremidad superior en un instante crítico con RULA, y cómo evaluar la distribución postural en el tiempo con OWAS.',
  u04_s2:
    'Primera parte, método RULA. Evalúa la sobrecarga postural del miembro superior junto con cuello, tronco y piernas. Se aplica sobre la postura más desfavorable del ciclo y arroja un puntaje final de 1 a 7, equivalente a cuatro niveles de actuación.',
  u04_s3:
    'Grupo A en RULA: brazo, antebrazo, muñeca y giro. El brazo se mide respecto del eje del tronco: de 20 grados de extensión a 20 de flexión, 1 punto; de 20 a 45, 2; de 45 a 90, 3; y más de 90, 4 puntos. El antebrazo se mide por prolongación del brazo, y la muñeca con su desviación lateral y pronosupinación.',
  u04_s4:
    'Grupo B en RULA: cuello, tronco y piernas. El cuello se puntúa de 0 a 10 grados con 1 punto, de 10 a 20 con 2, más de 20 con 3, y en extensión con 4. El tronco va de 1 punto sentado apoyado hasta 4 puntos con flexión mayor a 60 grados, más modificadores por torsión o inclinación lateral y apoyo de piernas.',
  u04_s5:
    'Actividad muscular y fuerza en RULA: se suman a los puntajes A y B para obtener C y D. La actividad muscular suma 1 punto si la postura es estática más de un minuto o repetitiva más de 4 veces por minuto. La carga suma de 0 a 3 puntos según los kilos manipulados y si existe impacto.',
  u04_s6:
    'Con los puntajes corregidos C y D se ingresa a la tabla C para obtener el puntaje final de 1 a 7. Los niveles de actuación van de 1 a 4: puntaje 1 o 2, postura aceptable; 3 o 4, profundizar estudio y modificar si es necesario; 5 o 6, rediseñar el puesto pronto; y 7, modificar de inmediato.',
  u04_s7:
    'Caso resuelto en RULA: operario en banco de inserción. Grupo A suma 2 y con repetitividad C es 3. Grupo B suma 3 y con repetitividad D es 4. Al cruzar en tabla C resulta puntaje final 4, nivel 2. Se recomienda elevar la pieza con atril inclinado y proveer silla con respaldo.',
  u04_s8:
    'Segunda parte: muestreo OWAS. A diferencia de RULA, OWAS no evalúa una sola postura extrema sino la distribución del tiempo en distintas posturas durante toda la jornada. Se observa en intervalos regulares de 30 a 60 segundos hasta completar al menos 100 registros.',
  u04_s9:
    'El código OWAS consta de cuatro dígitos sin necesidad de medir ángulos exactos en la espalda: espalda recta, inclinada, torcida o inclinada y torcida; brazos por debajo o encima del hombro; postura de piernas; y peso manipulado menor a 10 kg, entre 10 y 20 kg, o mayor a 20 kg.',
  u04_s10:
    'Categorías de acción y frecuencias en OWAS: cada combinación recibe una categoría de 1 a 4. La categoría 1 no requiere acción; la 2 exige correcciones futuras; la 3 demanda acciones a corto plazo; y la 4 exige modificaciones inmediatas, priorizando las posturas de mayor porcentaje de tiempo.',
  u04_s11:
    'Cierre metodológico: recuerde que RULA cuantifica la sobrecarga máxima de extremidad superior en una postura crítica, mientras que OWAS evalúa la exposición postural acumulativa a lo largo de la jornada. Tras corregir el puesto, siempre se debe reevaluar.',

  // Semana 5: REBA
  u05_s1:
    'Semana 5: Carga postural de cuerpo completo: método REBA. Aprenderemos a evaluar tareas dinámicas, de pie o inestables considerando también el acoplamiento de agarre y la flexión de rodillas.',
  u05_s2:
    'REBA evalúa la postura de todo el cuerpo, incorporando la carga manipulada, la calidad del agarre y la actividad muscular. Es ideal en tareas de pie, con manipulación de pesos o cambios bruscos de postura. Su puntaje va de 1 a 15, con niveles de riesgo de 0 a 4.',
  u05_s3:
    'Atención a la diferencia con RULA: los grupos están invertidos. En REBA, el Grupo A incluye tronco, cuello y piernas; mientras que el Grupo B incluye brazo, antebrazo y muñeca.',
  u05_s4:
    'Grupo A de REBA: tronco, cuello y piernas. Para el tronco: erguido, 1 punto; flexión hasta 20 grados, 2; de 20 a 60, 3; más de 60 o extensión, 4, sumando 1 si hay torsión o inclinación lateral. El cuello: hasta 20 grados, 1 punto; más de 20 o extensión, 2 puntos.',
  u05_s5:
    'Piernas y flexión de rodilla en REBA: apoyo bilateral simétrico o sentado, 1 punto; apoyo unilateral o inestable, 2. Y la flexión de rodilla es un modificador clave: suma 1 punto entre 30 y 60 grados, y suma 2 si supera los 60 grados. Se mide estrictamente respecto de la prolongación del muslo.',
  u05_s6:
    'Grupo B de REBA: brazo, antebrazo y muñeca. El brazo se mide respecto del eje del tronco y resta 1 punto si tiene apoyo firme. El antebrazo se mide respecto de la prolongación del brazo: 60 a 100 grados vale 1 punto; fuera de ese rango vale 2. Muñeca: 0 a 15 grados vale 1; más de 15 vale 2.',
  u05_s7:
    'Orden de cálculo en REBA: con la tabla A se obtiene el puntaje A y se le suma la carga para lograr A prima. Con la tabla B se obtiene el puntaje B y se le suma el agarre para lograr B prima. Luego la tabla C cruza ambos valores y, por último, se suma la actividad muscular una sola vez.',
  u05_s8:
    'Niveles de actuación en REBA: nivel 0 (puntaje 1), riesgo inapreciable; nivel 1 (puntajes 2 y 3), riesgo bajo; nivel 2 (4 a 7), riesgo medio, es necesario actuar; nivel 3 (8 a 10), riesgo alto, actuar pronto; y nivel 4 (11 a 15), riesgo muy alto, actuar de inmediato.',
  u05_s9:
    'Caso resuelto en REBA: descarga manual desde pallet en el piso. Grupo A con carga da A prima igual a 8; Grupo B con agarre da B prima igual a 4. La tabla C arroja 9 y se suma 1 punto por actividad muscular, alcanzando 10 puntos: nivel 3, riesgo alto. Se corrige elevando el pallet a la altura de la cinta.',
  u05_s10:
    'Cierre de REBA: recuerde la regla mnemotécnica del método: A más carga da A prima; B más agarre da B prima; tabla C combina ambos; y al final se agrega la actividad muscular una sola vez.',

  // Semana 6: NIOSH
  u06_s1:
    'Semana 6: Levantamiento manual de cargas: ecuación NIOSH y Resolución MTESS 295/03 Anexo I. Calcularemos el Límite de Peso Recomendado y el Índice de Levantamiento para prevenir lesiones lumbares.',
  u06_s2:
    'La ecuación de NIOSH determina el peso máximo recomendado para una tarea específica partiendo de una constante de 23 kg multiplicada por seis factores de penalización: horizontal, vertical, distancia, asimetría, frecuencia y agarre. El Índice de Levantamiento divide el peso real por ese límite recomendado.',
  u06_s3:
    'Dónde y cómo medir las variables de NIOSH en origen y destino: H es la distancia horizontal desde el punto medio entre los tobillos hasta las manos; V es la altura vertical desde el suelo; D es el desplazamiento vertical neto; y A es el ángulo de asimetría o giro del tronco respecto del plano sagital.',
  u06_s4:
    'Factores multiplicadores de NIOSH: la constante es 23 kg. El factor horizontal HM es 25 dividido H en cm. VM penaliza alejarse de los 75 cm de altura. DM depende del recorrido vertical D. AM penaliza la rotación del tronco. Y los factores de frecuencia FM y agarre CM se obtienen de las tablas normalizadas.',
  u06_s5:
    'Ejemplo resuelto de NIOSH: levantamiento de cajas de 12 kg con H igual a 40 cm, V igual a 30 cm, D igual a 50 cm, asimetría de 30 grados, frecuencia de 2 levantamientos por minuto y agarre regular. El límite recomendado resulta 8,8 kg y el índice de levantamiento da 1,36: al superar 1, existe riesgo y debe rediseñarse.',
  u06_s6:
    'Interpretación del Índice de Levantamiento: si es menor o igual a 1, la tarea es segura para la mayoría de los trabajadores. Si se ubica entre 1 y 3, el riesgo es moderado y requiere vigilancia y rediseño ergonómico. Si alcanza o supera 3, la condición es crítica y de muy alto riesgo lumbar.',
  u06_s7:
    'Cómo reducir el Índice de Levantamiento: acercar la carga al cuerpo reduciendo H es la medida más efectiva por su peso matemático. También se debe elevar la altura de origen con mesas tijera, alinear pallets para eliminar el giro, bajar la frecuencia, mejorar los agarres y reducir el peso unitario.',
  u06_s8:
    'Límites de aplicación de la ecuación NIOSH: el método no es válido para levantamientos con una sola mano, sentado o arrodillado, en espacios confinados, con cargas inestables o líquidas, con frecuencias mayores a 15 por minuto, ni para operaciones de empuje o arrastre.',
  u06_s9:
    'Resolución MTESS 295/03 Anexo I: sus tablas sirven como un cribado rápido de campo. Si la tarea presenta asimetría, giro, agarre deficiente o alcances horizontales mayores a 25 cm, la norma exige aplicar la ecuación NIOSH completa.',
  u06_s10:
    'Cierre del método NIOSH: recuerde que 25 kg es un techo legal máximo en Argentina, pero nunca garantiza seguridad si la distancia horizontal, la altura o la frecuencia son desfavorables.',

  // Semana 7: Snook y Ciriello
  u07_s1:
    'Semana 7: Empuje, tracción y transporte manual: tablas de Snook y Ciriello y Resolución SRT 3345/15. Veremos cómo medir fuerzas con dinamómetro y evaluar el tonelaje acumulado diario.',
  u07_s2:
    'Cuando la carga se empuja, se tracciona en carros o zorras, o se transporta caminando, no corresponde aplicar la ecuación NIOSH. En esos casos, la normativa argentina exige utilizar las tablas psicofísicas de Snook y Ciriello.',
  u07_s3:
    'Para empuje y tracción existen cuatro tablas específicas que distinguen entre empuje y arrastre, y entre fuerza inicial para vencer la inercia y fuerza sostenida de traslado. Los valores límite en newtons aseguran cobertura para el 90 por ciento de la población laboral.',
  u07_s4:
    'Las variables que condicionan las tablas de Snook y Ciriello son cuatro: la distancia del recorrido, la frecuencia por minuto, la altura de la empuñadura donde apoyan las manos y el sexo de la población expuesta.',
  u07_s5:
    'Medición con dinamómetro: se debe emplear un dinamómetro digital calibrado colocado a la altura real de las empuñaduras del carro. Se registra tanto el pico de fuerza inicial de arranque como el promedio de fuerza sostenida durante la rodadura, recordando que 1 kilogramo fuerza equivale aproximadamente a 9,8 newtons.',
  u07_s6:
    'Ejemplo con tabla de 2 metros: un operario empuja un carro a razón de una vez por minuto con agarre a 95 cm de altura. La tabla admite 260 newtons de fuerza inicial; como el dinamómetro midió 216 newtons, la tarea resulta aceptable.',
  u07_s7:
    'Transporte manual de cargas en Snook y Ciriello: se evalúa mediante la masa acumulada calculada en kilos por minuto, por hora o por jornada de 8 horas. Bajo ninguna circunstancia el transporte manual puede superar el techo legal de 10.000 kg por jornada de 8 horas.',
  u07_s8:
    'Ejemplo resuelto de transporte: trasladar bolsas de 25 kg a 10 metros de distancia dos veces por minuto genera una masa acumulada de 50 kg por minuto, superando ampliamente el límite de 30 kg por minuto. Se debe mecanizar con transpaleta o fraccionar el bulto.',
  u07_s9:
    'Medidas de mejora para carros y traslado: instalar ruedas de mayor diámetro y material acorde al piso, realizar mantenimiento de rodamientos, nivelar superficies, considerar asistencia motorizada, acortar distancias, mejorar la altura de los agarres y organizar la rotación.',
  u07_s10:
    'Cierre de empuje y tracción: recuerde que el esfuerzo de arranque inicial representa el mayor pico biomecánico para hombros y columna lumbar, y siempre debe auditarse con dinamómetro.',

  // Semana 8: Movimientos repetitivos
  u08_s1:
    'Semana 8: Movimientos repetitivos de miembro superior: métodos OCRA, JSI y NAM. Evaluaremos la sobrecarga articular por ciclos cortos, fuerza de agarre y falta de pausas fisiológicas.',
  u08_s2:
    'Un trabajo es repetitivo cuando combina ciclos cortos o gestos reiterados con fuerza muscular aplicada, posturas forzadas de muñeca o codo y tiempo insuficiente de recuperación fisiológica.',
  u08_s3:
    'Método OCRA y acciones técnicas: evalúa las acciones técnicas elementales realizadas por minuto y las compara contra la referencia ideal de 30 acciones por minuto ajustada por factores de penalización. Si el índice supera la unidad, existe sobrecarga articular.',
  u08_s4:
    'Lista de verificación OCRA Checklist: suma las puntuaciones de cinco factores clave —recuperación insuficiente, frecuencia, fuerza, posturas forzadas y factores complementarios— y multiplica el resultado por el factor de duración neta de la tarea repetitiva.',
  u08_s5:
    'Interpretación del puntaje OCRA Checklist: hasta 7,5 puntos el riesgo es aceptable; entre 7,6 y 11 es muy bajo o incierto; de 11,1 a 14 es bajo; de 14,1 a 22,5 indica riesgo medio; y por encima de 22,5 constituye riesgo alto con necesidad de intervención prioritaria.',
  u08_s6:
    'Job Strain Index (JSI): multiplica seis factores para evaluar la mano y muñeca: intensidad del esfuerzo, duración dentro del ciclo, esfuerzos por minuto, postura de muñeca, velocidad de trabajo y duración diaria. Valores hasta 3 son seguros; mayores a 7 son peligrosos.',
  u08_s7:
    'Ejemplo resuelto de JSI: tarea de empaque manual con multiplicadores de 3 por 1,5 por 1,5 que arroja un índice de 6,75 en zona de riesgo. Al rediseñar la herramienta para mantener la muñeca neutra, el índice baja a una condición segura.',
  u08_s8:
    'Nivel de Actividad Manual (NAM / HAL) de la Resolución MTESS 295/03: califica la repetitividad de 0 a 10 y la combina con la fuerza pico normalizada para contrastarla contra los valores de acción y límite umbral que previenen tendinitis y túnel carpiano.',
  u08_s9:
    'Medidas de control para movimientos repetitivos: distribuir pausas breves cada hora en lugar de una sola pausa larga, rotar entre tareas que soliciten grupos musculares distintos, disminuir la fuerza necesaria y diseñar herramientas con muñeca neutra.',
  u08_s10:
    'Cierre de movimientos repetitivos: recuerde que rotar personal entre dos puestos que exigen la misma pinza manual no reduce el riesgo; la solución efectiva es modificar la herramienta y la organización del ciclo.',

  // Semana 9: Ambiente térmico
  u09_s1:
    'Semana 9: Ambiente térmico: estrés por calor según Resolución MTESS 295/03 y confort térmico según método de Fanger e ISO 7730.',
  u09_s2:
    'Dos preguntas completamente distintas en ergonomía térmica: para saber si el calor puede dañar la salud en ambientes industriales se aplica el índice WBGT o TGBH; para evaluar si la persona se siente cómoda en ambientes templados se aplica el método de Fanger.',
  u09_s3:
    'Fórmulas del índice WBGT o TGBH: en interiores o exteriores sin carga solar se calcula como 0,7 por la temperatura de bulbo húmedo natural más 0,3 por la temperatura de globo. En exteriores con carga solar directa se calcula como 0,7 por bulbo húmedo más 0,2 por globo más 0,1 por bulbo seco.',
  u09_s4:
    'Carga metabólica de trabajo: la generación interna de calor corporal se clasifica en trabajo liviano (hasta 200 kcal/h), moderado (200 a 350 kcal/h) o pesado (más de 350 kcal/h). Cuanto mayor es el esfuerzo físico, menor es el TGBH admisible.',
  u09_s5:
    'Límites de estrés térmico en Resolución MTESS 295/03: para trabajadores aclimatados con tarea moderada, el límite continuo es 26,7 °C; con régimen de 75 por ciento trabajo y 25 descanso sube a 28 °C; y con 50 por ciento trabajo y 50 descanso alcanza 29,4 °C.',
  u09_s6:
    'Ejemplo resuelto de TGBH: medición frente a hornos con bulbo húmedo de 24 °C y globo de 38 °C. El índice resultante es 28,2 °C, valor que excede el límite para trabajo continuo y 75/25, cumpliendo únicamente con régimen 50 por ciento trabajo y 50 por ciento descanso.',
  u09_s7:
    'Jerarquía de medidas frente al estrés por calor: primero intervenir en el origen mediante pantallas reflectantes y extracción; segundo reducir el esfuerzo físico; tercero organizar pausas bajo régimen; cuarto asegurar aclimatación progresiva; y quinto proveer hidratación fresca constante.',
  u09_s8:
    'Ceguera institucional en higiene laboral: ocurre cuando se naturaliza un riesgo grave porque en el sector siempre hizo calor. Solo las mediciones objetivas con equipo TGBH calibrado rompen esa costumbre y obligan a aplicar medidas legales.',
  u09_s9:
    'Método Fanger para confort térmico: integra seis variables (temperatura del aire, temperatura radiante media, velocidad del aire, humedad relativa, actividad metabólica y aislamiento de la ropa) para calcular el voto medio estimado PMV y el porcentaje de personas insatisfechas PPD.',
  u09_s10:
    'Cierre de ambiente térmico: nunca aplique Fanger donde exista riesgo de golpe de calor, ni confunda bienestar ambiental en oficinas con estrés térmico industrial regulado por la Resolución MTESS 295/03.',

  // Semana 10: Oficinas ROSA y Protocolo SRT 886/15
  u10_s1:
    'Semana 10: Evaluación de oficinas con método ROSA, Protocolo de la Resolución SRT 886/15 y estructura del informe ergonómico final.',
  u10_s2:
    'El método ROSA evalúa puestos con pantalla de visualización de datos midiendo la desviación respecto de la postura neutra en cinco elementos: silla, teléfono, pantalla, ratón y teclado. Su puntaje final va de 1 a 10, y valores de 5 o más indican nivel de acción inmediata.',
  u10_s3:
    'Evaluación de la silla en ROSA (Sección A): analiza cuatro componentes: altura del asiento (A-1), profundidad del asiento (A-2), reposabrazos (A-3) y respaldo (A-4), ajustando cada subsección según el tiempo de uso diario.',
  u10_s4:
    'Evaluación de periféricos en ROSA (Secciones B y C): analiza teléfono y pantalla por un lado, y ratón y teclado por el otro, penalizando alcances forzados, reflejos en pantalla, uso del teléfono sin manos libres y falta de apoyo de antebrazos.',
  u10_s5:
    'Tiempo de exposición y combinación en ROSA: la Tabla F suma o resta un punto según la duración diaria, y el puntaje final ROSA equivale al valor máximo combinado entre la silla y los periféricos evaluados.',
  u10_s6:
    'Ejemplo práctico de la Nota Técnica 1173: un puesto administrativo obtiene 6 puntos en silla y 4 en periféricos; al cruzar las tablas finales el resultado es 6, exigiendo intervención ergonómica inmediata sobre el asiento y los apoyos de ratón.',
  u10_s7:
    'Norma IRAM 3753 y cuestionario bipolar: define la postura sentada ideal —muslos horizontales, piernas verticales, antebrazos apoyados, muñecas neutras y pantalla a altura ocular— y la complementa con 15 factores perceptuales de 0 a 10 para relevar fatiga del usuario.',
  u10_s8:
    'Protocolo de Ergonomía Resolución SRT 886/15: ordena toda la gestión preventiva en cuatro planillas obligatorias: Planilla 1 de mapa de puestos y peligros, Planilla 2 de evaluación inicial, Planilla 3 de evaluación avanzada y Planilla 4 de medidas y plazos.',
  u10_s9:
    'Priorización de intervenciones en Planilla 4: se ponderan naturaleza del daño, reversibilidad de la lesión, cantidad de trabajadores expuestos, factibilidad de intervención, coexistencia de múltiples factores y antecedentes de lesiones previas.',
  u10_s10:
    'Informe ergonómico final auditable: debe estructurarse en ocho partes claras —identificación, descripción de subtareas, método aplicado, mediciones objetivas, resultados, recomendaciones de ingeniería, plazos de ejecución y fecha de reevaluación.',
  u10_s11:
    'Cierre del programa de Ergonomía Laboral: felicitaciones por completar las 10 unidades. Con el dominio integrado de RULA, OWAS, REBA, NIOSH, Snook y Ciriello, OCRA, TGBH, ROSA y la Resolución SRT 886/15, cuenta con el estándar completo para auditar y rediseñar puestos de trabajo.',
};

const DEDICATED_SLIDE_KEYPOINTS: Record<string, Array<{ heading: string; detail: string }>> = {
  u01_s3: [
    { heading: '1–2 · Observar e identificar', detail: 'Observar el trabajo real en campo e identificar los factores de riesgo presentes en cada subtarea.' },
    { heading: '3–5 · Método, medición e interpretación', detail: 'Elegir el método adecuado según el peligro, medir variables objetivas e interpretar el nivel de riesgo.' },
    { heading: '6–7 · Corregir y reevaluar', detail: 'Intervenir sobre el origen o diseño del puesto y volver a evaluar para verificar que el riesgo bajó.' },
  ],
  u01_s4: [
    { heading: 'Peligro: se identifica (Planillas 1 y 2)', detail: 'Fuente o condición con potencial de causar daño (definición OSHA), como levantar bolsas de 25 kg.' },
    { heading: 'Riesgo: se evalúa (Planilla 3)', detail: 'Probabilidad y severidad cuantificada con un método específico (ej. Índice de Levantamiento NIOSH = 1,4).' },
  ],
  u01_s5: [
    { heading: 'Ley 19.587 y Decreto 351/79', detail: 'Base legal nacional de Higiene y Seguridad en el Trabajo y su reglamentación técnica general.' },
    { heading: 'Resolución MTESS 295/03', detail: 'Incorpora especificaciones técnicas de ergonomía (NAM, levantamiento) y estrés térmico por calor.' },
    { heading: 'Resolución SRT 886/15', detail: 'Aprueba el Protocolo de Ergonomía obligatorio estructurado en Planillas 1, 2, 3 y 4.' },
    { heading: 'Resolución SRT 3345/15', detail: 'Fija límites máximos para empuje, tracción y transporte manual basados en Snook y Ciriello.' },
  ],
  u01_s6: [
    { heading: 'Res. SIyC 236/24 y Res. SRT 42/18', detail: 'Comercio limita la bolsa comercializada a 25 kg y SRT exige medios mecánicos en obra si se supera ese peso.' },
    { heading: '25 kg: techo legal, no peso seguro', detail: 'Incluso con 25 kg o menos puede haber sobrecarga lumbar si la postura o la frecuencia son desfavorables.' },
  ],
  u01_s7: [
    { heading: '1 · Posturas forzadas', detail: 'Posiciones articulares fuera del rango neutro o mantenidas de forma estática.' },
    { heading: '2 · Levantamiento manual de cargas', detail: 'Izar o descender bultos manualmente desde el piso o distintas alturas.' },
    { heading: '3 · Empuje, arrastre y transporte', detail: 'Movilizar carros, zorras o transportar carga caminando.' },
    { heading: '4 · Movimientos repetitivos', detail: 'Ciclos cortos de extremidad superior con alta frecuencia técnica.' },
    { heading: '5 · Ambiente térmico', detail: 'Exposición a sobrecarga por calor radiante, frío o disconfort ambiental.' },
    { heading: '6 · Vibraciones', detail: 'Transmisión mecánica cuerpo entero (vehículos) o mano-brazo (herramientas).' },
    { heading: '7 · Organización del trabajo', detail: 'Ritmo impuesto, falta de pausas de recuperación y ausencia de rotación real.' },
  ],
  u01_s8: [
    { heading: 'Lesiones médicas (patología)', detail: 'Lumbalgia, hernia discal, ciática, síndrome del túnel carpiano y epicondilitis.' },
    { heading: 'Segmentos posturales (evaluación)', detail: 'En el informe pericial se describen cuello, tronco, brazo, antebrazo, muñeca y piernas.' },
  ],
  u01_s9: [
    { heading: 'Posturas (RULA / REBA / OWAS)', detail: 'RULA: miembro superior; REBA: cuerpo entero dinámico; OWAS: distribución postural en la jornada.' },
    { heading: 'Cargas, repetición y ambiente', detail: 'NIOSH (levantar), Snook y Ciriello (empujar/arrastrar), OCRA/JSI/NAM (repetición), TGBH/Fanger (calor) y ROSA (oficinas).' },
  ],
  u01_s10: [
    { heading: '1–3 · Origen, sustitución y rediseño', detail: 'Primero eliminar o reducir en origen, sustituir esfuerzo manual por medios mecánicos y rediseñar el puesto.' },
    { heading: '4–5 · Organización y capacitación', detail: 'Luego implementar pausas y rotación real; capacitar es la última barrera, nunca la primera.' },
  ],
  u02_s2: [
    { heading: 'Métodos observacionales', detail: 'Casi ningún método postural exige goniometría milimétrica en campo, sino rangos angulares claros.' },
    { heading: 'Por qué medir con Kinovea', detail: 'Medir sobre fotos o videos aporta trazabilidad pericial: 10° de error cerca de un umbral cambian el nivel de riesgo.' },
  ],
  u02_s3: [
    { heading: 'Perpendicularidad al plano sagital', detail: 'Para flexión y extensión la cámara debe colocarse de perfil puro, ortogonal al plano del movimiento.' },
    { heading: 'Error de perspectiva (tan θ′ = tan θ × cos φ)', detail: 'Si la cámara se gira 45° respecto del eje, un ángulo real de 60° se distorsiona y se mide como 51°.' },
  ],
  u02_s6: [
    { heading: 'Tronco y Brazo', detail: 'El tronco se mide respecto de la vertical verdadera; el brazo, respecto del eje longitudinal del tronco.' },
    { heading: 'Antebrazo, Cuello y Muñeca', detail: 'Se miden respecto de la prolongación del segmento proximal (brazo, tronco y antebrazo respectivamente).' },
    { heading: 'Pierna / Rodilla (REBA)', detail: 'Se mide estrictamente respecto de la prolongación del muslo, nunca desde la vertical.' },
  ],
  u02_s7: [
    { heading: 'Regla: flexión = 180° − ángulo incluido', detail: 'En ergonomía siempre se evalúa cuánto se aleja el segmento de su prolongación anatómica, no el ángulo interno.' },
    { heading: 'Ejemplo práctico en codo (70° vs 110°)', detail: 'Un ángulo incluido de 110° entre brazo y antebrazo equivale a 70° de flexión real (1 punto en RULA, no 2).' },
  ],
  u02_s8: [
    { heading: '1–2 · Cuadro crítico y prolongación', detail: 'Avance cuadro por cuadro hasta la postura más desfavorable y trace una línea auxiliar prolongando el segmento proximal.' },
    { heading: '3–4 · Herramienta Ángulo y rótulo', detail: 'Coloque el vértice en el eje articular, mida sobre el segmento móvil respecto de la prolongación y rotule el valor.' },
  ],
  u03_s2: [
    { heading: 'Anatomía del disco', detail: 'Núcleo pulposo central contenido por el anillo fibroso entre las vértebras lumbares L4-L5 y L5-S1.' },
    { heading: 'Patologías por sobrecarga', detail: 'La compresión y cizallamiento repetidos producen protrusión, hernia discal y compresión ciática.' },
  ],
  u03_s3: [
    { heading: 'Palanca de 1.er género en L5-S1', detail: 'El disco L5-S1 actúa como fulcro entre los músculos erectores espinales y la carga manipulada.' },
    { heading: 'Desventaja mecánica', detail: 'El brazo muscular mide apenas ~5 cm frente a un brazo de carga de 30 a 60 cm (relación 6:1 a 12:1).' },
  ],
  u03_s5: [
    { heading: '5 kg a 40 cm (tronco 45°)', detail: 'Genera aproximadamente 2.000 N de compresión discal sobre L5-S1.' },
    { heading: '20 kg y 25 kg en igual postura', detail: '20 kg alcanzan ~3.360 N (borde límite NIOSH de 3.400 N); 25 kg superan ampliamente el umbral seguro.' },
  ],
  u03_s8: [
    { heading: 'Torsión y cizallamiento', detail: 'Girar el tronco mientras se carga suma fuerzas de cizalla que reducen a la mitad la tolerancia del anillo fibroso.' },
    { heading: 'Repetición y recuperación', detail: 'Sin pausas suficientes, la microfatiga acumulativa debilita el disco ante esfuerzos posteriores.' },
  ],
  u03_s9: [
    { heading: 'Acercar carga y altura media', detail: 'Mantener el bulto pegado al cuerpo y entre nudillos y hombros reduce drásticamente el momento flexor.' },
    { heading: 'Sin torsión, mecanización y frecuencia', detail: 'Girar con los pies, usar mesas elevadoras/transpaletas y bajar la frecuencia de levantamientos.' },
  ],
  u04_s2: [
    { heading: 'Alcance de RULA', detail: 'Evalúa miembro superior (brazo, antebrazo, muñeca) junto con cuello, tronco y piernas.' },
    { heading: 'Postura crítica y escala 1 a 7', detail: 'Se aplica sobre la postura más desfavorable del ciclo y arroja un puntaje de 1 a 7 (4 niveles de acción).' },
  ],
  u04_s3: [
    { heading: 'Brazo y Antebrazo', detail: 'Brazo medido respecto del eje del tronco (1 a 4 puntos) y antebrazo respecto de la prolongación del brazo.' },
    { heading: 'Muñeca y Giro', detail: 'Flexo-extensión de muñeca, desviación radial/cubital (+1) y pronosupinación en rango neutro o extremo.' },
  ],
  u04_s4: [
    { heading: 'Cuello', detail: 'Flexión 0–10° (1), 10–20° (2), >20° (3) o extensión (4), más giro o inclinación lateral (+1).' },
    { heading: 'Tronco y Piernas', detail: 'Tronco de 1 a 4 puntos más torsión/inclinación lateral; piernas apoyadas (1) o sin apoyo estable (2).' },
  ],
  u04_s6: [
    { heading: 'Tabla C (puntajes 1 a 7)', detail: 'Cruza los puntajes corregidos C (miembro superior) y D (cuello/tronco/piernas).' },
    { heading: 'Niveles de actuación 1 a 4', detail: '1–2 aceptable; 3–4 investigar y cambiar si hace falta; 5–6 rediseñar pronto; 7 intervenir de inmediato.' },
  ],
  u04_s7: [
    { heading: 'Grupo A → C y Grupo B → D', detail: 'A = 2 (+1 repetición → C = 3); B = 3 (+1 postura estática/repetición → D = 4).' },
    { heading: 'Resultado final y mejora', detail: 'Tabla C arroja puntaje 4 (Nivel 2): se recomienda atril inclinado para la placa y silla con respaldo.' },
  ],
  u04_s8: [
    { heading: 'Muestreo sistemático por tiempo', detail: 'Observación a intervalos fijos de 30 a 60 segundos a lo largo de toda la jornada laboral.' },
    { heading: 'Validez estadística', detail: 'Requiere un mínimo de 100 observaciones por puesto para calcular porcentajes de tiempo por postura.' },
  ],
  u04_s9: [
    { heading: 'Espalda y Brazos', detail: 'Espalda codificada visualmente 1 a 4 (sin goniómetro); brazos según estén debajo o encima de los hombros.' },
    { heading: 'Piernas y Carga', detail: '7 posturas posibles de piernas y 3 rangos de carga (<10 kg, 10–20 kg, >20 kg).' },
  ],
  u04_s10: [
    { heading: 'Categorías de acción 1 a 4', detail: 'Categoría 1 sin acción; 2 corrección futura; 3 corto plazo; 4 acción correctiva inmediata.' },
    { heading: 'Priorización por % de tiempo', detail: 'Permite identificar qué postura crítica ocupa mayor porcentaje de la jornada para rediseñarla primero.' },
  ],
  u05_s2: [
    { heading: 'Cuerpo entero + carga + agarre', detail: 'Integra postura global, peso manipulado, calidad del acoplamiento manual y actividad muscular.' },
    { heading: 'Escala de 1 a 15', detail: 'Clasifica el riesgo en cinco niveles de actuación (0 a 4), ideal para tareas de pie o inestables.' },
  ],
  u05_s3: [
    { heading: 'Grupo A (REBA)', detail: 'Tronco, cuello y piernas (a diferencia de RULA, donde conformaban el Grupo B).' },
    { heading: 'Grupo B (REBA)', detail: 'Brazo, antebrazo y muñeca (evaluados por separado del tronco y luego combinados en Tabla C).' },
  ],
  u05_s4: [
    { heading: 'Tronco y cuello en REBA', detail: 'Tronco respecto de la vertical (1 a 4 puntos más giro/inclinación lateral); cuello hasta 20° (1) o >20°/extensión (2).' },
    { heading: 'Piernas base + modificador de rodilla', detail: 'Apoyo bilateral (1) o inestable/unilateral (2), más flexión de rodilla medida desde la prolongación del muslo (+1 o +2).' },
  ],
  u05_s6: [
    { heading: 'Brazo respecto del tronco', detail: 'Puntuación de 1 a 4 según ángulo; resta 1 punto si el brazo cuenta con apoyo firme.' },
    { heading: 'Antebrazo y Muñeca', detail: 'Antebrazo respecto de la prolongación del brazo (60–100° = 1); muñeca por flexión y desviación.' },
  ],
  u05_s7: [
    { heading: 'A + carga → A′ y B + agarre → B′', detail: 'Se suma la carga al puntaje A y la calidad del agarre al puntaje B antes de ir a la Tabla C.' },
    { heading: 'Tabla C + actividad muscular', detail: 'Se obtiene el valor en Tabla C y se agrega el puntaje de actividad muscular una sola vez al final.' },
  ],
  u05_s8: [
    { heading: 'Niveles 0 y 1 (puntajes 1 a 3)', detail: 'Nivel 0 (1 punto): inapreciable; Nivel 1 (2–3): riesgo bajo, puede requerir ajuste menor.' },
    { heading: 'Niveles 2, 3 y 4 (puntajes 4 a 15)', detail: 'Nivel 2 (4–7): medio; Nivel 3 (8–10): alto, actuar pronto; Nivel 4 (11–15): muy alto, inmediato.' },
  ],
  u05_s9: [
    { heading: 'Cálculo paso a paso', detail: 'A′ = 8 y B′ = 4 ingresan a Tabla C (= 9), más 1 punto por actividad muscular = 10 puntos.' },
    { heading: 'Nivel 3 y rediseño', detail: 'Riesgo alto: se corrige elevando el pallet del piso a la altura de la cinta transportadora.' },
  ],
  u06_s2: [
    { heading: 'RWL = 23 kg × 6 multiplicadores', detail: 'Multiplica la constante de carga por HM, VM, DM, AM, FM y CM para hallar el peso límite seguro.' },
    { heading: 'Índice de Levantamiento (LI)', detail: 'Divide el peso real manipulado por el RWL: valores > 1 indican sobrecarga lumbar.' },
  ],
  u06_s3: [
    { heading: 'H, V, D y A en origen y destino', detail: 'H: tobillos a manos; V: altura desde el suelo; D: recorrido vertical; A: giro o asimetría del tronco.' },
    { heading: 'Doble evaluación', detail: 'Si hay control significativo de la carga al depositarla, se calcula RWL tanto en origen como en destino.' },
  ],
  u06_s4: [
    { heading: 'Factores geométricos (HM, VM, DM, AM)', detail: 'HM = 25/H penaliza alcances largos; VM optimiza 75 cm; DM evalúa recorrido y AM el giro en grados.' },
    { heading: 'Factores por tabla (FM y CM)', detail: 'FM depende de levantamientos/min y duración diaria; CM clasifica el agarre en bueno, regular o malo.' },
  ],
  u06_s5: [
    { heading: 'Datos de entrada', detail: 'Caja de 12 kg, H = 40 cm, V = 30 cm, D = 50 cm, A = 30°, 2 levantamientos/min y agarre regular.' },
    { heading: 'Resultado RWL ≈ 8,8 kg → LI ≈ 1,36', detail: 'Al superar 1,0 existe riesgo moderado y se debe intervenir reduciendo H o elevando el origen.' },
  ],
  u06_s6: [
    { heading: 'LI ≤ 1,0 (Aceptable)', detail: 'Condición segura para el 90 % de varones y 75 % de mujeres sin sobrecarga lumbar.' },
    { heading: 'LI 1–3 y LI ≥ 3 (Riesgo)', detail: 'Entre 1 y 3 requiere rediseño y vigilancia; igual o mayor a 3 exige intervención inmediata.' },
  ],
  u06_s7: [
    { heading: 'Prioridad 1: reducir H y subir origen', detail: 'Acercar la carga es lo que más reduce el LI; elevar el pallet con mesa tijera mejora VM.' },
    { heading: 'Alinear, bajar frecuencia y mejorar agarre', detail: 'Eliminar giros de tronco, espaciar ciclos, usar asas y fraccionar el peso del bulto.' },
  ],
  u06_s8: [
    { heading: 'Casos excluidos de NIOSH', detail: 'No aplica con una sola mano, sentado o arrodillado, con cargas inestables ni > 15 levantamientos/min.' },
    { heading: 'Empuje y arrastre', detail: 'Cuando la tarea implica empujar o arrastrar carros, corresponde usar Snook y Ciriello.' },
  ],
  u06_s9: [
    { heading: 'Cribado inicial (Res. MTESS 295/03)', detail: 'Las tablas del Anexo I permiten una verificación rápida inicial para levantamientos simples y simétricos.' },
    { heading: 'Cuándo exige ecuación NIOSH', detail: 'Ante giro de tronco, agarre deficiente o distancia horizontal mayor a 25 cm, la norma exige aplicar NIOSH completo.' },
  ],
  u07_s2: [
    { heading: 'Alcance de Snook y Ciriello', detail: 'Evalúa tareas de empuje, tracción con carros o zorras y transporte manual caminando.' },
    { heading: 'NIOSH no corresponde', detail: 'La ecuación NIOSH solo cubre levantamiento y descenso bimanual en el lugar.' },
  ],
  u07_s3: [
    { heading: 'Cuatro tablas por fuerza', detail: 'Empuje (fuerza inicial y sostenida) y tracción (fuerza inicial y sostenida).' },
    { heading: 'Criterio del 90 % poblacional', detail: 'Los límites en newtons protegen al 90 % de la población laboral femenina o masculina.' },
  ],
  u07_s4: [
    { heading: 'Distancia y frecuencia', detail: 'Tabuladas de 2 a 60 metros de recorrido y frecuencias desde 1 cada 8 horas hasta varios por minuto.' },
    { heading: 'Altura de agarre y sexo', detail: 'Altura real de las empuñaduras respecto del suelo y selección según población femenina o masculina.' },
  ],
  u07_s5: [
    { heading: 'Pico inicial y promedio sostenido', detail: 'El dinamómetro digital registra la fuerza máxima de arranque y la fuerza media de rodadura.' },
    { heading: 'Conversión a newtons', detail: 'Los valores en kgf se convierten a newtons multiplicando por 9,8 (1 kgf ≈ 9,8 N).' },
  ],
  u07_s6: [
    { heading: 'Parámetros de tabla (2 m)', detail: 'Varón, 1 empuje/min, agarre a 95 cm: la tabla admite hasta 260 N de fuerza inicial.' },
    { heading: 'Comparación con medición', detail: 'La lectura de campo dio 216 N (< 260 N), por lo que la condición es aceptable.' },
  ],
  u07_s7: [
    { heading: 'Criterio de masa acumulada', detail: 'Multiplica la masa unitaria por la frecuencia para obtener kg/min, kg/h y kg por turno.' },
    { heading: 'Tope diario 10.000 kg', detail: 'El transporte manual nunca debe superar los 10.000 kg acumulados en una jornada de 8 horas.' },
  ],
  u07_s8: [
    { heading: 'Cálculo de transporte', detail: 'Bolsas de 25 kg trasladadas a 10 metros dos veces por minuto = 50 kg/min.' },
    { heading: 'Incumplimiento del umbral', detail: 'Supera el límite admisible de 30 kg/min; requiere transpaleta o fraccionamiento de carga.' },
  ],
  u07_s9: [
    { heading: 'Ruedas, pisos y mantenimiento', detail: 'Aumentar diámetro de rueda, usar banda de poliuretano y mantener rodamientos y pisos lisos.' },
    { heading: 'Motorización, agarres y rotación', detail: 'Incorporar carros asistidos, acortar distancias, ubicar manijas a 95–110 cm y rotar tareas.' },
  ],
  u08_s2: [
    { heading: 'Repetición y fuerza', detail: 'Ciclos cortos con alta frecuencia de acciones técnicas combinados con esfuerzo muscular elevado.' },
    { heading: 'Postura y falta de descanso', detail: 'Desviación de muñeca/hombro sin pausas de recuperación fisiológica suficientes.' },
  ],
  u08_s3: [
    { heading: 'Acciones técnicas elementales', detail: 'Movimientos concretos como tomar, posicionar, ensamblar o cortar contabilizados por minuto.' },
    { heading: 'Referencia 30 acciones/min', detail: 'Se reduce según factores de fuerza, postura, recuperación y adicionales; Índice > 1 indica riesgo.' },
  ],
  u08_s4: [
    { heading: 'Suma de 5 factores', detail: 'Recuperación, frecuencia, fuerza, posturas forzadas (hombro/codo/muñeca) y complementarios.' },
    { heading: 'Multiplicador de duración', detail: 'La suma obtenida se ajusta según las horas netas de trabajo repetitivo en la jornada.' },
  ],
  u08_s5: [
    { heading: 'Zonas verde y amarilla (≤ 11)', detail: 'Hasta 7,5 riesgo aceptable; 7,6 a 11 riesgo muy bajo o incierto que requiere seguimiento.' },
    { heading: 'Zonas roja y crítica (> 11)', detail: '11,1–14 riesgo bajo; 14,1–22,5 riesgo medio; más de 22,5 riesgo alto con intervención prioritaria.' },
  ],
  u08_s6: [
    { heading: 'Seis multiplicadores de mano-muñeca', detail: 'Intensidad, duración del esfuerzo, esfuerzos/min, postura de muñeca, ritmo y duración diaria.' },
    { heading: 'Umbrales JSI ≤ 3 y > 7', detail: 'Menor o igual a 3 es seguro; entre 3 y 7 dudoso/riesgo; superior a 7 es claramente peligroso.' },
  ],
  u08_s8: [
    { heading: 'Escala NAM / HAL de 0 a 10', detail: 'Cuantifica el nivel de actividad manual combinando frecuencia y porcentaje de trabajo en ciclo.' },
    { heading: 'Cruce con fuerza pico', detail: 'Proyecta la fuerza normalizada contra la curva de acción y el valor límite umbral de la Res. 295/03.' },
  ],
  u08_s9: [
    { heading: 'Pausas distribuidas y rotación', detail: 'Micropausas cada hora y rotación entre puestos que exijan distintos grupos musculares.' },
    { heading: 'Menor fuerza y muñeca neutra', detail: 'Mecanizar esfuerzos de corte/prensado y rediseñar empuñaduras para mantener la muñeca recta.' },
  ],
  u09_s2: [
    { heading: 'Estrés por calor (WBGT / TGBH)', detail: 'Evalúa riesgo de daño a la salud y golpe de calor en hornos, fundición o exteriores.' },
    { heading: 'Confort térmico (Fanger)', detail: 'Evalúa bienestar perceptual en oficinas o ambientes templados mediante PMV y PPD.' },
  ],
  u09_s3: [
    { heading: 'Interior o sin carga solar', detail: 'TGBH = 0,7 × Tbh (bulbo húmedo natural) + 0,3 × Tg (temperatura de globo negro).' },
    { heading: 'Exterior con carga solar directa', detail: 'TGBH = 0,7 × Tbh + 0,2 × Tg + 0,1 × Ta (temperatura de bulbo seco protegido).' },
  ],
  u09_s4: [
    { heading: 'Liviano y Moderado', detail: 'Liviano hasta 200 kcal/h (sentado o control); moderado de 200 a 350 kcal/h (de pie con traslado).' },
    { heading: 'Pesado (> 350 kcal/h)', detail: 'Demanda metabólica alta (pala, carga intensa); reduce drásticamente el límite TGBH permitido.' },
  ],
  u09_s5: [
    { heading: 'Régimen trabajo / descanso', detail: 'Continuo (100 %), 75–25 %, 50–50 % o 25–75 % por hora según el TGBH medido.' },
    { heading: 'Valores límite Res. 295/03', detail: 'Para carga moderada en aclimatados: 26,7 °C continuo, 28,0 °C (75/25) y 29,4 °C (50/50).' },
  ],
  u09_s6: [
    { heading: 'Cálculo TGBH = 28,2 °C', detail: '0,7 × 24 °C (Tbh) + 0,3 × 38 °C (Tg) = 16,8 + 11,4 = 28,2 °C en ambiente interior.' },
    { heading: 'Cumplimiento de régimen', detail: 'Excede continuo (26,7 °C) y 75/25 (28,0 °C); solo cumple con régimen 50 % trabajo y 50 % descanso.' },
  ],
  u09_s7: [
    { heading: 'Origen, esfuerzo y organización', detail: 'Pantallas reflectantes y extracción de calor, reducir demanda física y fijar pausas térmicas.' },
    { heading: 'Aclimatación e hidratación', detail: 'Incorporación progresiva al calor y provisión permanente de agua fresca y sales.' },
  ],
  u09_s9: [
    { heading: 'Índices PMV y PPD', detail: 'PMV (escala −3 a +3) y PPD (% de insatisfechos) calculados con 6 variables físicas y personales.' },
    { heading: 'Categorías ISO 7730 (A, B, C)', detail: 'Confort óptimo en Categoría B con PMV entre −0,5 y +0,5 (PPD < 10 %).' },
  ],
  u10_s2: [
    { heading: '5 elementos en oficinas PVD', detail: 'Evalúa silla, teléfono, pantalla, ratón y teclado frente a la postura neutra de referencia.' },
    { heading: 'Escala 1 a 10 (acción ≥ 5)', detail: 'Puntajes de 5 o superiores indican nivel de acción y exigen corregir el puesto de oficina.' },
  ],
  u10_s3: [
    { heading: 'A-1 Altura y A-2 Profundidad', detail: 'Verifica pies apoyados a 90° y espacio libre detrás de las rodillas (sin presión poplítea).' },
    { heading: 'A-3 Reposabrazos y A-4 Respaldo', detail: 'Penaliza ausencia de reposabrazos (+2) y falta de apoyo lumbar efectivo a 95°–110°.' },
  ],
  u10_s4: [
    { heading: 'Sección B: Teléfono y Pantalla', detail: 'Evalúa altura ocular, distancia 45–75 cm, reflejos y sujeción del teléfono con el hombro.' },
    { heading: 'Sección C: Ratón y Teclado', detail: 'Verifica alineación de muñecas, alcance sin extensión de hombro y uso de apoyo de antebrazos.' },
  ],
  u10_s5: [
    { heading: 'Tabla F de duración (±1)', detail: 'Suma 1 punto por uso continuo >1 h o >4 h/día; resta 1 punto si el uso diario es < 30 min.' },
    { heading: 'ROSA = máx(silla; periféricos)', detail: 'La matriz final cruza la puntuación de silla con periféricos para determinar el riesgo global.' },
  ],
  u10_s6: [
    { heading: 'Cruce en matriz final (Silla 6 · Periféricos 4)', detail: 'Al combinar 6 puntos de silla con 4 de periféricos en la tabla final ROSA, el puntaje resultante es 6 puntos.' },
    { heading: 'Acción inmediata sobre el puesto', detail: 'El valor 6 supera el umbral de acción (≥ 5), exigiendo intervenir de inmediato sobre asiento y apoyos.' },
  ],
  u10_s7: [
    { heading: 'Norma IRAM 3753', detail: 'Muslos horizontales, piernas verticales (90–100°), antebrazos apoyados, muñecas neutras y ojos al borde superior.' },
    { heading: 'Cuestionario bipolar', detail: 'Releva 15 pares perceptuales de 0 a 10 para complementar la evaluación postural objetiva.' },
  ],
  u10_s9: [
    { heading: 'Severidad, reversibilidad y expuestos', detail: 'Prioriza lesiones graves o irreversibles y puestos con mayor dotación de trabajadores afectados.' },
    { heading: 'Viabilidad, coexistencia y antecedentes', detail: 'Evalúa factibilidad de ingeniería, múltiples peligros simultáneos y licencias médicas previas.' },
  ],
};

export const ERGO_ARGENTINA_CHAPTERS: CourseChapter[] = (rawCursoData.semanas as RawWeek[]).map((s) => {
  const semNum = s.semana;
  const chapterId = CHAPTER_IDS[semNum] || `u${String(semNum).padStart(2, '0')}_unidad`;
  const shortTitle = SHORT_TITLES[semNum] || s.titulo;
  const normativeTag = NORMATIVE_TAGS[semNum] || 'Normativa SRT Argentina';

  const paragraphs = (s.guion_audio || '')
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  const slides: CourseSlide[] = s.diapositivas.map((d, dIdx) => {
    const slideId = `${chapterId}_s${d.n}`;
    const slideKey = `u${String(semNum).padStart(2, '0')}_s${d.n}`;

    const fallbackParagraph =
      paragraphs[
        Math.min(
          Math.max(0, paragraphs.length - 1),
          Math.floor((dIdx / Math.max(1, s.diapositivas.length)) * paragraphs.length),
        )
      ] || d.contenido;

    const narrationScript =
      DEDICATED_SLIDE_AUDIO[slideKey] ||
      DEDICATED_SLIDE_AUDIO[slideId] ||
      fallbackParagraph;

    const dedicatedKp = DEDICATED_SLIDE_KEYPOINTS[slideKey] || DEDICATED_SLIDE_KEYPOINTS[slideId];
    let keyPoints: Array<{ heading: string; detail: string }>;

    if (dedicatedKp && dedicatedKp.length > 0) {
      keyPoints = dedicatedKp;
    } else {
      const rawTokens = d.contenido
        .split(/[·;→]+/)
        .map((t) => t.trim())
        .filter(Boolean);

      if (rawTokens.length <= 1) {
        keyPoints = [
          {
            heading: rawTokens[0] || d.titulo,
            detail: narrationScript,
          },
        ];
      } else {
        const sentences = narrationScript
          .split(/(?<=[.!?])\s+/)
          .map((sent) => sent.trim())
          .filter(Boolean);

        const usedSentenceIdx = new Set<number>();
        const built: Array<{ heading: string; detail: string }> = [];

        rawTokens.forEach((tok, tIdx) => {
          const cleanKeyword = tok
            .toLowerCase()
            .replace(/[^a-záéíóúñ0-9\s]/gi, ' ')
            .split(/\s+/)
            .find((w) => w.length > 3);

          let matchedIdx = -1;
          if (cleanKeyword) {
            matchedIdx = sentences.findIndex(
              (sent, sIdx) => !usedSentenceIdx.has(sIdx) && sent.toLowerCase().includes(cleanKeyword),
            );
          }
          if (matchedIdx === -1) {
            if (tIdx < sentences.length && !usedSentenceIdx.has(tIdx)) {
              matchedIdx = tIdx;
            } else {
              matchedIdx = sentences.findIndex((_, sIdx) => !usedSentenceIdx.has(sIdx));
            }
          }

          if (matchedIdx !== -1) {
            usedSentenceIdx.add(matchedIdx);
            built.push({
              heading: tok.replace(/^\d+\.\s*/, ''),
              detail: sentences[matchedIdx],
            });
          } else if (built.length === 0) {
            built.push({
              heading: tok.replace(/^\d+\.\s*/, ''),
              detail: narrationScript,
            });
          }
        });

        keyPoints = built.length > 0 ? built : [{ heading: d.titulo, detail: narrationScript }];
      }
    }

    // Asociación global de imágenes, láminas propias y diagramas por diapositiva
    let photoAsset: CourseSlide['photoAsset'] = undefined;
    const explicitTarget = DEDICATED_SLIDE_IMAGES[slideKey] || DEDICATED_SLIDE_IMAGES[slideId];
    const annotationKind = DEDICATED_SLIDE_ANNOTATIONS[slideKey] || DEDICATED_SLIDE_ANNOTATIONS[slideId];

    if (explicitTarget) {
      if (explicitTarget.startsWith('diagram:')) {
        const meta = CUSTOM_IMAGE_CATALOG[explicitTarget];
        photoAsset = {
          src: explicitTarget,
          alt: meta?.alt || d.titulo,
          caption: meta?.caption || d.contenido,
          annotationKind: annotationKind || meta?.annotationKind,
        };
      } else {
        const customMeta = CUSTOM_IMAGE_CATALOG[explicitTarget];
        const corpusImg = ALL_CORPUS_IMAGES.get(explicitTarget);
        photoAsset = {
          src: `/assets/campus_uploads/${explicitTarget}`,
          alt: customMeta?.alt || corpusImg?.pie || d.titulo,
          caption: customMeta?.caption || corpusImg?.pie || d.contenido,
          annotationKind: annotationKind || customMeta?.annotationKind,
        };
      }
    } else if (s.imagenes && s.imagenes.length > 0) {
      const lowerTitle = d.titulo.toLowerCase();
      const matched =
        s.imagenes.find((img) => img.pie.toLowerCase().includes(lowerTitle)) ||
        s.imagenes[Math.min(s.imagenes.length - 1, Math.floor((dIdx / s.diapositivas.length) * s.imagenes.length))];

      if (matched) {
        photoAsset = {
          src: `/assets/campus_uploads/${matched.archivo}`,
          alt: matched.pie,
          caption: matched.pie,
          annotationKind,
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
