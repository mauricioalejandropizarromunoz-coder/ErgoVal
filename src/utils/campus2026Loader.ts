import rawCursoData from '../data/curso2026.json';
import rawEvaluacionesData from '../data/evaluaciones2026.json';

export interface Campus2026Slide {
  n: number;
  titulo: string;
  contenido: string;
}

export interface Campus2026Image {
  archivo: string;
  pie: string;
  url: string;
}

export interface Campus2026Question {
  n: number;
  pregunta: string;
  opciones: string[];
  correcta: 'a' | 'b' | 'c' | 'd';
  correctIndex: number;
  explicacion: string;
}

export interface Campus2026Week {
  semana: number;
  id: string;
  titulo: string;
  resumen: string;
  minutosEstimados: number;
  normativaTag: string;
  cuadernilloPdfUrl: string;
  cuadernilloPdfFileName: string;
  cuadernilloPdfSizeLabel: string;
  diapositivas: Campus2026Slide[];
  guionAudio: string;
  imagenes: Campus2026Image[];
  evaluacion: Campus2026Question[];
}

// Mapeo canónico de IDs para mantener compatibilidad con perfiles de Firebase
export const WEEK_ID_MAP: Record<number, string> = {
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

// Nombres normalizados de los 10 Cuadernillos oficiales en disco
export const WEEK_PDF_FILES: Record<number, { fileName: string; sizeLabel: string }> = {
  1: {
    fileName: 'Cuadernillo_S01_Fundamentos_factores_de_riesgo_y_sele.pdf',
    sizeLabel: '428 KB',
  },
  2: {
    fileName: 'Cuadernillo_S02_Fotogrametr_a_con_Kinovea_y_medici_n_a.pdf',
    sizeLabel: '736 KB',
  },
  3: {
    fileName: 'Cuadernillo_S03_Biomec_nica_laboral_y_sistema_de_palan.pdf',
    sizeLabel: '1.9 MB',
  },
  4: {
    fileName: 'Cuadernillo_S04_Carga_postural.pdf',
    sizeLabel: '8.7 MB',
  },
  5: {
    fileName: 'Cuadernillo_S05_Carga_postural_de_cuerpo_completo.pdf',
    sizeLabel: '5.3 MB',
  },
  6: {
    fileName: 'Cuadernillo_S06_Levantamiento_manual_de_cargas.pdf',
    sizeLabel: '1.1 MB',
  },
  7: {
    fileName: 'Cuadernillo_S07_Empuje_tracci_n_y_transporte.pdf',
    sizeLabel: '4.9 MB',
  },
  8: {
    fileName: 'Cuadernillo_S08_Movimientos_repetitivos.pdf',
    sizeLabel: '1.3 MB',
  },
  9: {
    fileName: 'Cuadernillo_S09_Ambiente_t_rmico.pdf',
    sizeLabel: '912 KB',
  },
  10: {
    fileName: 'Cuadernillo_S10_Oficinas.pdf',
    sizeLabel: '1.5 MB',
  },
};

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

// Conversión segura de letra ('a', 'b', 'c', 'd') a índice numérico (0, 1, 2, 3)
export function letterToIndex(letter: string): number {
  const norm = letter.trim().toLowerCase();
  if (norm === 'a') return 0;
  if (norm === 'b') return 1;
  if (norm === 'c') return 2;
  if (norm === 'd') return 3;
  return 0;
}

export function indexToLetter(idx: number): string {
  return ['A', 'B', 'C', 'D'][idx] || 'A';
}

interface RawEvaluacionItem {
  semana: number;
  titulo: string;
  aprobacion_pct: number;
  intentos_max: number;
  preguntas: Array<{
    n: number;
    pregunta: string;
    opciones: string[];
    correcta: string;
    explicacion: string;
  }>;
}

const rawEvaluacionesArray = rawEvaluacionesData as RawEvaluacionItem[];

export const CAMPUS_ASSETS_VERSION = '2026.2';

// Construcción del catálogo unificado y fuertemente tipado de las 10 semanas
export const CAMPUS_2026_WEEKS: Campus2026Week[] = rawCursoData.semanas.map((s) => {
  const semNum = s.semana;
  const id = WEEK_ID_MAP[semNum] || `u${String(semNum).padStart(2, '0')}_modulo`;
  const pdfInfo = WEEK_PDF_FILES[semNum] || {
    fileName: `Cuadernillo_S${String(semNum).padStart(2, '0')}.pdf`,
    sizeLabel: 'Descargar PDF',
  };

  // Buscar evaluación en evaluaciones2026.json o fallback a curso2026.json
  const evalsFromDedicated = rawEvaluacionesArray.find((e) => e.semana === semNum);
  const rawQuestions = evalsFromDedicated?.preguntas || s.evaluacion || [];

  const parsedQuestions: Campus2026Question[] = rawQuestions.map((q) => ({
    n: q.n,
    pregunta: q.pregunta,
    opciones: q.opciones,
    correcta: (q.correcta.toLowerCase() as 'a' | 'b' | 'c' | 'd') || 'a',
    correctIndex: letterToIndex(q.correcta),
    explicacion: q.explicacion,
  }));

  const parsedImages: Campus2026Image[] = (s.imagenes || []).map((img) => ({
    archivo: img.archivo,
    pie: img.pie,
    url: `/assets/campus_uploads/${img.archivo}`,
  }));

  const parsedSlides: Campus2026Slide[] = (s.diapositivas || []).map((d) => ({
    n: d.n,
    titulo: d.titulo,
    contenido: d.contenido,
  }));

  return {
    semana: semNum,
    id,
    titulo: s.titulo,
    resumen: s.resumen,
    minutosEstimados: s.minutos_estimados || 45,
    normativaTag: NORMATIVE_TAGS[semNum] || 'Marco Normativo Argentino SRT',
    cuadernilloPdfUrl: `/assets/campus_uploads/${pdfInfo.fileName}?v=${CAMPUS_ASSETS_VERSION}`,
    cuadernilloPdfFileName: pdfInfo.fileName,
    cuadernilloPdfSizeLabel: pdfInfo.sizeLabel,
    diapositivas: parsedSlides,
    guionAudio: s.guion_audio || '',
    imagenes: parsedImages,
    evaluacion: parsedQuestions,
  };
});

export const COMPILED_CAMPUS_PDFS = {
  evaluacionesSemanales: {
    title: 'Compendio de Evaluaciones Semanales S01 a S10 con Clave Docente',
    url: `/assets/campus_uploads/Evaluaciones_Semanales_S01-S10.pdf?v=${CAMPUS_ASSETS_VERSION}`,
    fileName: 'Evaluaciones_Semanales_S01-S10.pdf',
    sizeLabel: '89 KB',
  },
  contenidoOnline: {
    title: 'Contenido Online Campus: Diapositivas, Audio y Clases',
    url: `/assets/campus_uploads/Contenido_Online_Campus_Audio_y_Clases.pdf?v=${CAMPUS_ASSETS_VERSION}`,
    fileName: 'Contenido_Online_Campus_Audio_y_Clases.pdf',
    sizeLabel: '103 KB',
  },
  guionesTexto: {
    title: 'Guiones Técnicos de Audio Transcritos S01 a S10',
    url: `/assets/campus_uploads/Guiones_de_audio_S01-S10.txt?v=${CAMPUS_ASSETS_VERSION}`,
    fileName: 'Guiones_de_audio_S01-S10.txt',
    sizeLabel: '22 KB',
  },
};

export function getWeekById(chapterId: string): Campus2026Week | undefined {
  return CAMPUS_2026_WEEKS.find((w) => w.id === chapterId);
}

export function getWeekByNumber(weekNumber: number): Campus2026Week {
  return CAMPUS_2026_WEEKS[weekNumber - 1] || CAMPUS_2026_WEEKS[0];
}
