import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangle,
  BookOpen,
  Box,
  Building2,
  Calculator,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Compass,
  FileDown,
  FileSpreadsheet,
  Film,
  Hand,
  Info,
  Layers,
  Menu,
  Move3d,
  Plus,
  Scale,
  Sliders,
  Thermometer,
  UserCheck,
  Video,
  X,
  ExternalLink,
  FileCode,
  GraduationCap,
  UploadCloud,
} from 'lucide-react';
import {
  DisplayPreferences,
  GeneralStudyData,
  MethodId,
  StudyTab,
} from './types/ergonomics';
import { createInitialGeneralData, createNewStudyTab } from './utils/defaults';
import { buildBlankStudy, buildPresetEmpresaX, buildPresetLibroEjemplos } from './utils/presets';
import { evaluateStudyTab } from './utils/calculations';
import { countModifiedFormulaMethods, subscribeFormulaChanges } from './utils/formulaConfig';
import { GeneralDataForm } from './components/GeneralDataForm';
import { StudyTabWorkspace } from './components/StudyTabWorkspace';
import { SummarySection } from './components/SummarySection';
import { ReferenceViewerModal } from './components/ReferenceViewerModal';
import { DisplayControlsModal } from './components/DisplayControlsModal';
import { AboutModal } from './components/AboutModal';
import type { EnvironmentalMethodId } from './components/EnvironmentalMethodsWorkspace';
import { ErrorBoundary } from './components/ErrorBoundary';

const FigurePlanStudio = lazy(() =>
  import('./components/FigurePlanStudio').then((m) => ({ default: m.FigurePlanStudio })),
);
const FormulaStudio = lazy(() =>
  import('./components/FormulaStudio').then((m) => ({ default: m.FormulaStudio })),
);
const VideoBiomechExtractor = lazy(() =>
  import('./components/VideoBiomechExtractor').then((m) => ({ default: m.VideoBiomechExtractor })),
);
const TwinAvatarVideoStudio = lazy(() =>
  import('./components/TwinAvatarVideoStudio').then((m) => ({ default: m.TwinAvatarVideoStudio })),
);
const AvatarTesterWorkspace = lazy(() =>
  import('./components/AvatarTesterWorkspace').then((m) => ({ default: m.AvatarTesterWorkspace })),
);
const FreeAvatarStudioWorkspace = lazy(() =>
  import('./components/FreeAvatarStudioWorkspace').then((m) => ({
    default: m.FreeAvatarStudioWorkspace,
  })),
);
const RitualPosturesBiomechWorkspace = lazy(() =>
  import('./components/RitualPosturesBiomechWorkspace').then((m) => ({
    default: m.RitualPosturesBiomechWorkspace,
  })),
);
const OnionSkinAvatarWorkspace = lazy(() =>
  import('./components/OnionSkinAvatarWorkspace').then((m) => ({
    default: m.OnionSkinAvatarWorkspace,
  })),
);
const QuickAngleMeterWorkspace = lazy(() =>
  import('./components/QuickAngleMeterWorkspace').then((m) => ({
    default: m.QuickAngleMeterWorkspace,
  })),
);
const HandRepetitionTesterWorkspace = lazy(() =>
  import('./components/HandRepetitionTesterWorkspace').then((m) => ({
    default: m.HandRepetitionTesterWorkspace,
  })),
);
const EnvironmentalMethodsWorkspace = lazy(() =>
  import('./components/EnvironmentalMethodsWorkspace').then((m) => ({
    default: m.EnvironmentalMethodsWorkspace,
  })),
);
const KatePosePlatesWorkspace = lazy(() =>
  import('./components/KatePosePlatesWorkspace').then((m) => ({
    default: m.KatePosePlatesWorkspace,
  })),
);
const ErgoCourseWorkspace = lazy(() =>
  import('./components/ErgoCourseWorkspace').then((m) => ({
    default: m.ErgoCourseWorkspace,
  })),
);

function WorkspaceLoadingCard({ label }: { label: string }) {
  return (
    <div className="bg-white border border-slate-200 rounded-lg p-8 flex flex-col items-center justify-center gap-3 text-center min-h-[280px]">
      <div className="w-7 h-7 rounded-full border-2 border-slate-300 border-t-sky-600 animate-spin" />
      <p className="text-xs font-semibold text-slate-700">Abriendo módulo: {label}...</p>
    </div>
  );
}

const STORAGE_KEY = 'ergoeval_workspace_v1';
const PREFS_STORAGE_KEY = 'ergoeval_display_prefs_v1';

const DEFAULT_PREFERENCES: DisplayPreferences = {
  theme: 'pizarra',
  textContrast: 'normal',
  fontSize: 'normal',
  highlightInputs: true,
};

interface SavedProjectFile {
  version: number;
  general: GeneralStudyData;
  tabs: StudyTab[];
}

function deepReplaceLegacyBrand<T>(input: T): T {
  if (typeof input === 'string') {
    if (
      input.startsWith('data:') ||
      input.startsWith('/assets/') ||
      input.startsWith('http://') ||
      input.startsWith('https://') ||
      input.startsWith('blob:')
    ) {
      return input;
    }
    return input.replace(/\bpose\b/gi, 'EmpresaX') as unknown as T;
  }
  if (Array.isArray(input)) {
    return input.map((item) => deepReplaceLegacyBrand(item)) as unknown as T;
  }
  if (input && typeof input === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(input as Record<string, unknown>)) {
      out[k] = deepReplaceLegacyBrand(v);
    }
    return out as T;
  }
  return input;
}

function loadInitialState(): { general: GeneralStudyData; tabs: StudyTab[] } {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = deepReplaceLegacyBrand(JSON.parse(raw) as SavedProjectFile);
      if (parsed && parsed.general && Array.isArray(parsed.tabs) && parsed.tabs.length > 0) {
        // Deep sanitize every tab against standard defaults to prevent crashes from older/incomplete schema
        const sanitizedTabs: StudyTab[] = parsed.tabs.map((tab, idx) => {
          const fresh = createNewStudyTab(idx + 1, tab.method || MethodId.RULA, tab.taskEvaluated);
          return {
            ...fresh,
            ...tab,
            id: tab.id || fresh.id,
            tabNumber: idx + 1,
            tabLabel: tab.tabLabel || fresh.tabLabel,
            method: tab.method || MethodId.RULA,
            payloads: {
              ...fresh.payloads,
              ...(tab.payloads || {}),
            },
          };
        });
        const sanitizedGeneral: GeneralStudyData = {
          ...createInitialGeneralData(),
          ...parsed.general,
        };
        return { general: sanitizedGeneral, tabs: sanitizedTabs };
      }
    }
  } catch {
    // Ignore malformed storage and fallback to default EmpresaX S.A. study
  }
  return buildPresetEmpresaX();
}

function loadInitialPreferences(): DisplayPreferences {
  try {
    const raw = localStorage.getItem(PREFS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<DisplayPreferences>;
      return {
        theme: parsed.theme || DEFAULT_PREFERENCES.theme,
        textContrast: parsed.textContrast || DEFAULT_PREFERENCES.textContrast,
        fontSize: parsed.fontSize || DEFAULT_PREFERENCES.fontSize,
        highlightInputs: parsed.highlightInputs !== undefined ? parsed.highlightInputs : true,
      };
    }
  } catch {
    // Fallback to defaults
  }
  return DEFAULT_PREFERENCES;
}

export default function App() {
  const initial = loadInitialState();
  const [general, setGeneral] = useState<GeneralStudyData>(initial.general);
  const [tabs, setTabs] = useState<StudyTab[]>(initial.tabs);

  // Preferencias de visualización
  const [preferences, setPreferences] = useState<DisplayPreferences>(loadInitialPreferences);

  // Modales
  const [isReferenceModalOpen, setIsReferenceModalOpen] = useState(false);
  const [referenceInitialMethod, setReferenceInitialMethod] = useState<MethodId>(MethodId.RULA);
  const [referenceInitialQuery, setReferenceInitialQuery] = useState('');
  const [isDisplayModalOpen, setIsDisplayModalOpen] = useState(false);
  const [isAboutModalOpen, setIsAboutModalOpen] = useState(false);
  const [isDisclaimerDismissed, setIsDisclaimerDismissed] = useState(false);

  // Espacio de trabajo superior: Curso Online de Ergonomía (AR) o módulos técnicos ErgoEval
  const [activeWorkspace, setActiveWorkspace] = useState<
    | 'curso_ergonomia'
    | 'evaluador'
    | 'video_ia'
    | 'video_mellizo'
    | 'medidor_angulos'
    | 'testeo_repetitividad'
    | 'avatar_libre'
    | 'posturas_rituales'
    | 'avatar_cebolla'
    | 'testeo_avatar'
    | 'figuras3d'
    | 'ambiente_fisico'
    | 'formulas'
    | 'html_v5'
    | 'kate_laminas'
  >('curso_ergonomia');
  const [isMobileMoreOpen, setIsMobileMoreOpen] = useState<boolean>(false);
  const [envWorkspaceMethodId, setEnvWorkspaceMethodId] = useState<EnvironmentalMethodId>(MethodId.FANGER);
  const [isVideoExpanded, setIsVideoExpanded] = useState<boolean>(false);
  const [formulaStudioMethodId, setFormulaStudioMethodId] = useState<MethodId>(MethodId.RULA);
  const [formulaRevision, setFormulaRevision] = useState<number>(0);

  // Page index: 0 = Datos Generales, 1..tabs.length = Pestañas de Estudio, tabs.length + 1 = Resumen Automático
  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);
  const [slideDirection, setSlideDirection] = useState<number>(1);
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [isExportingWord, setIsExportingWord] = useState(false);
  const [statusBanner, setStatusBanner] = useState<string | null>(null);

  const jsonInputRef = useRef<HTMLInputElement>(null);
  const tabButtonsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const totalSlides = tabs.length + 2;
  const safeSlideIndex = Math.min(activeSlideIndex, totalSlides - 1);

  useEffect(() => {
    const unsub = subscribeFormulaChanges(() => {
      setFormulaRevision((r) => r + 1);
    });
    return unsub;
  }, []);

  // Precarga en inactividad del módulo Vídeo Mellizo 3D tras pintar la interfaz inicial
  useEffect(() => {
    const timer = window.setTimeout(() => {
      void import('./components/TwinAvatarVideoStudio');
    }, 1400);
    return () => window.clearTimeout(timer);
  }, []);

  void formulaRevision;
  const modifiedFormulaCount = countModifiedFormulaMethods();

  useEffect(() => {
    try {
      const payload: SavedProjectFile = { version: 1, general, tabs };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Storage quota exceeded — keep in memory
    }
  }, [general, tabs]);

  useEffect(() => {
    try {
      localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(preferences));
    } catch {
      // Ignore
    }
  }, [preferences]);

  useEffect(() => {
    const btn = tabButtonsRef.current[safeSlideIndex];
    if (btn) {
      btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [safeSlideIndex]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (activeWorkspace !== 'evaluador') return;
      if (e.altKey && e.key === 'ArrowRight') {
        e.preventDefault();
        navigateToSlide(Math.min(totalSlides - 1, safeSlideIndex + 1));
      } else if (e.altKey && e.key === 'ArrowLeft') {
        e.preventDefault();
        navigateToSlide(Math.max(0, safeSlideIndex - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const showTempBanner = (msg: string) => {
    setStatusBanner(msg);
    window.setTimeout(() => {
      setStatusBanner((prev) => (prev === msg ? null : prev));
    }, 4000);
  };

  const navigateToSlide = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(totalSlides - 1, nextIdx));
    if (clamped === safeSlideIndex) return;
    setSlideDirection(clamped > safeSlideIndex ? 1 : -1);
    setActiveSlideIndex(clamped);
  };

  const handleAddTab = (method: MethodId = MethodId.RULA, customTask?: string) => {
    const newTab = createNewStudyTab(tabs.length + 1, method, customTask);
    const nextTabs = [...tabs, newTab];
    setTabs(nextTabs);
    setSlideDirection(1);
    setActiveSlideIndex(nextTabs.length);
  };

  const handleUpdateTab = (tabIdx: number, updated: StudyTab) => {
    setTabs((prev) => prev.map((t, idx) => (idx === tabIdx ? updated : t)));
  };

  const handleDeleteTab = (tabIdx: number) => {
    if (tabs.length <= 1) return;
    const nextTabs = tabs.filter((_, idx) => idx !== tabIdx);
    setTabs(nextTabs);
    setSlideDirection(-1);
    setActiveSlideIndex(Math.max(1, Math.min(nextTabs.length, tabIdx)));
  };

  const handleLoadPreset = (presetKey: 'empresax' | 'libro' | 'blank') => {
    const built =
      presetKey === 'empresax'
        ? buildPresetEmpresaX()
        : presetKey === 'libro'
          ? buildPresetLibroEjemplos()
          : buildBlankStudy();
    setGeneral(built.general);
    setTabs(built.tabs);
    setSlideDirection(1);
    setActiveSlideIndex(0);
    showTempBanner(
      presetKey === 'empresax'
        ? 'Se cargó el estudio modelo EmpresaX S.A. con 5 pestañas evaluadas.'
        : presetKey === 'libro'
          ? 'Se cargaron los 6 ejercicios resueltos de los Capítulos 4 a 8 del libro.'
          : 'Se inició un formulario en blanco listo para carga en campo.',
    );
  };

  const handleExportJson = () => {
    const payload: SavedProjectFile = { version: 1, general, tabs };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `proyecto_ergoeval_${general.reportDate || 'estudio'}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = deepReplaceLegacyBrand(JSON.parse(String(reader.result || '')) as SavedProjectFile);
        if (parsed.general && Array.isArray(parsed.tabs) && parsed.tabs.length > 0) {
          setGeneral(parsed.general);
          setTabs(parsed.tabs);
          setActiveSlideIndex(0);
          showTempBanner(`Proyecto "${file.name}" cargado correctamente (${parsed.tabs.length} pestañas).`);
        } else {
          showTempBanner('El archivo JSON no contiene una estructura válida de estudio ergonómico.');
        }
      } catch {
        showTempBanner('No se pudo leer el archivo JSON seleccionado.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleExportPdf = async () => {
    try {
      setIsExportingPdf(true);
      const { exportStudyToPdf } = await import('./utils/reportExport');
      await exportStudyToPdf(general, tabs);
      showTempBanner('Informe PDF detallado generado y descargado correctamente.');
    } catch (err) {
      showTempBanner(`Error al generar el PDF: ${err instanceof Error ? err.message : 'Intente nuevamente'}`);
    } finally {
      setIsExportingPdf(false);
    }
  };

  const handleExportWord = async () => {
    try {
      setIsExportingWord(true);
      const { exportStudyToWord } = await import('./utils/reportExport');
      await exportStudyToWord(general, tabs);
      showTempBanner('Informe Word (.docx) detallado generado y descargado correctamente.');
    } catch (err) {
      showTempBanner(`Error al generar el archivo Word: ${err instanceof Error ? err.message : 'Intente nuevamente'}`);
    } finally {
      setIsExportingWord(false);
    }
  };

  const handleDownloadManualPdf = async () => {
    try {
      const { exportUserManualPdf } = await import('./utils/manualExport');
      exportUserManualPdf();
      showTempBanner('Manual de uso y procedimiento de métodos descargado en PDF.');
    } catch (err) {
      showTempBanner(`Error al descargar el manual: ${err instanceof Error ? err.message : 'Intente nuevamente'}`);
    }
  };

  const handleOpenReference = (methodId?: MethodId, query = '') => {
    const currentTabMethod =
      safeSlideIndex >= 1 && safeSlideIndex <= tabs.length
        ? tabs[safeSlideIndex - 1]?.method
        : MethodId.RULA;
    setReferenceInitialMethod(methodId || currentTabMethod);
    setReferenceInitialQuery(query);
    setIsReferenceModalOpen(true);
  };

  const handleOpenFormulaEditor = (methodId?: MethodId) => {
    const currentTabMethod =
      safeSlideIndex >= 1 && safeSlideIndex <= tabs.length
        ? tabs[safeSlideIndex - 1]?.method
        : MethodId.RULA;
    setFormulaStudioMethodId(methodId || currentTabMethod);
    setActiveWorkspace('formulas');
  };

  const handleEmitTabsAndReportFromVideo = async ({
    nioshTab,
    rebaTab,
    emittedTabs,
    autoDownloadPdf,
  }: {
    nioshTab: StudyTab;
    rebaTab: StudyTab;
    emittedTabs?: StudyTab[];
    autoDownloadPdf: boolean;
  }) => {
    const incomingTabs =
      emittedTabs && emittedTabs.length > 0 ? emittedTabs : [nioshTab, rebaTab];
    const hasRepetitive = incomingTabs.some(
      (t) =>
        t.method === MethodId.OCRA_CHECKLIST ||
        t.method === MethodId.OCRA_COMPLETO ||
        t.method === MethodId.JSI ||
        t.method === MethodId.NAM_295,
    );
    const updatedGeneral: GeneralStudyData = {
      ...general,
      hazardsIdentified: {
        ...general.hazardsIdentified,
        manipulacion_cargas: true,
        posturas_forzadas: true,
        movimientos_repetitivos:
          general.hazardsIdentified.movimientos_repetitivos || hasRepetitive,
      },
    };
    const incomingIds = new Set(incomingTabs.map((t) => t.id));
    const filteredExisting = tabs.filter(
      (t) => !incomingIds.has(t.id) && !t.id.startsWith('tab-video-ia-'),
    );
    const nextTabs = [...filteredExisting, ...incomingTabs].map((t, i) => ({
      ...t,
      tabNumber: i + 1,
    }));

    setGeneral(updatedGeneral);
    setTabs(nextTabs);

    if (autoDownloadPdf) {
      setIsExportingPdf(true);
      try {
        const { exportStudyToPdf } = await import('./utils/reportExport');
        await exportStudyToPdf(updatedGeneral, nextTabs);
        showTempBanner(
          `Vídeo procesado: ${incomingTabs.length} pestañas generadas con fotos reales y Avatar 3D e Informe PDF emitido.`,
        );
      } finally {
        setIsExportingPdf(false);
      }
    } else {
      showTempBanner(
        `Vídeo procesado: ${incomingTabs.length} pestañas integradas con fotos reales de Toma/Destino y réplicas Avatar 3D.`,
      );
    }
  };

  const handleAddTestedTabToStudy = (newTab: StudyTab) => {
    const nextNumber = tabs.length + 1;
    const normalizedTab: StudyTab = {
      ...newTab,
      tabLabel: newTab.tabLabel
        ? newTab.tabLabel.replace(/^Pestaña \d+:/, `Pestaña ${nextNumber}:`)
        : `Pestaña ${nextNumber}: ${newTab.method}`,
    };
    const nextTabs = [...tabs, normalizedTab];
    setTabs(nextTabs);
    setActiveWorkspace('evaluador');
    setSlideDirection(1);
    setActiveSlideIndex(nextTabs.length);
    showTempBanner(
      `Pestaña calibrada "${normalizedTab.tabLabel}" agregada al estudio e informe técnico con su captura 3D.`,
    );
  };

  // Soporte táctil para deslizar (swipe horizontal) entre pestañas sin interferir con inputs
  const onTouchStart = (e: React.TouchEvent) => {
    const tag = (e.target as HTMLElement)?.tagName?.toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || tag === 'canvas') {
      touchStartRef.current = null;
      return;
    }
    const t = e.touches[0];
    touchStartRef.current = { x: t.clientX, y: t.clientY };
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStartRef.current.x;
    const dy = t.clientY - touchStartRef.current.y;
    touchStartRef.current = null;
    if (Math.abs(dx) > 75 && Math.abs(dx) > Math.abs(dy) * 1.8) {
      if (dx < 0 && safeSlideIndex < totalSlides - 1) {
        navigateToSlide(safeSlideIndex + 1);
      } else if (dx > 0 && safeSlideIndex > 0) {
        navigateToSlide(safeSlideIndex - 1);
      }
    }
  };

  const getSeverityShortCode = (tab: StudyTab) => {
    const sev = evaluateStudyTab(tab).severity;
    if (sev === 'muy_alto') return { label: 'Crítico', textClass: 'text-red-700 font-semibold' };
    if (sev === 'alto') return { label: 'Alto', textClass: 'text-orange-700 font-semibold' };
    if (sev === 'moderado') return { label: 'Mod.', textClass: 'text-amber-700 font-semibold' };
    return { label: 'Bajo', textClass: 'text-emerald-700 font-semibold' };
  };

  // Clases dinámicas de personalización visual
  const themeClass = `theme-${preferences.theme}`;
  const contrastClass = `contrast-${preferences.textContrast}`;
  const fontClass = `font-${preferences.fontSize}`;
  const highlightClass = preferences.highlightInputs ? 'highlight-inputs' : '';

  const workspaceLabelMap: Record<typeof activeWorkspace, string> = {
    curso_ergonomia: 'Curso Online Ergonomía (AR)',
    evaluador: 'Estudio Multipestaña',
    video_ia: 'Video IA · Informe',
    video_mellizo: 'Vídeo Mellizo 3D',
    medidor_angulos: 'Medidor de Ángulos · Testeo',
    testeo_repetitividad: 'Repetitividad Manos · Testeo',
    avatar_libre: 'Avatar Libre 3D',
    posturas_rituales: 'Posturas Rituales 1:1 · Biomecánica & Trance',
    avatar_cebolla: 'Cáscara de Cebolla · Foto',
    testeo_avatar: 'Testeo Avatar 3D',
    figuras3d: 'Motor 3D · Figuras',
    ambiente_fisico: 'Confort Térmico · Planillas',
    formulas: 'Editor de Fórmulas',
    html_v5: 'Ángulos v5 (HTML Original · ergoc)',
    kate_laminas: 'Láminas Kate 3D · B&N',
  };

  return (
    <div
      className={`min-h-screen flex flex-col pb-20 md:pb-0 transition-colors duration-150 ${themeClass} ${contrastClass} ${fontClass} ${highlightClass}`}
    >
      {/* CABECERA GLOBAL EN DOS NIVELES (100% VISIBLE EN GOOGLE CHROME, TABLETS Y CELULARES SIN RECORTES) */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-300 shadow-2xs">
        {/* NIVEL 1: Marca, Accesos de Estudio/Manual y Exportación */}
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 min-h-[54px] py-1.5 flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => {
                setActiveWorkspace('evaluador');
                navigateToSlide(0);
              }}
              className="font-bold text-base tracking-tight whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2 px-2 py-1.5 rounded-md text-slate-900 hover:bg-slate-100 transition-colors"
              title="Ir al inicio del Estudio Ergonómico Multipestaña"
            >
              <span className="w-7 h-7 rounded-md bg-sky-700 text-white flex items-center justify-center text-xs font-mono font-bold">
                EE
              </span>
              <span>ErgoEval</span>
            </button>

            <span className="md:hidden text-xs font-semibold text-slate-700 truncate border-l border-slate-300 pl-2">
              {workspaceLabelMap[activeWorkspace]}
            </span>

            <span className="hidden xl:inline text-[11px] text-slate-500 font-normal pl-2.5 border-l border-slate-300 whitespace-nowrap shrink-0">
              por Mauricio Alejandro Pizarro Muñoz
            </span>
          </div>

          {/* Navegación rápida: Curso Online AR (sin distracciones) o Estudio ErgoEval */}
          {activeWorkspace === 'curso_ergonomia' ? (
            <nav className="hidden lg:flex items-center gap-4 text-xs font-medium text-slate-600">
              <span className="text-slate-900 font-semibold">
                Academia Online de Ergonomía Laboral · República Argentina
              </span>
              <span className="text-slate-300">|</span>
              <button
                type="button"
                onClick={handleDownloadManualPdf}
                className="inline-flex items-center gap-1.5 py-1 text-slate-700 hover:text-sky-700 cursor-pointer whitespace-nowrap"
              >
                <FileDown className="w-3.5 h-3.5 text-sky-600" />
                Manual PDF
              </button>
              <button
                type="button"
                onClick={() => handleOpenReference()}
                className="inline-flex items-center gap-1.5 py-1 text-slate-700 hover:text-sky-700 cursor-pointer whitespace-nowrap"
              >
                <BookOpen className="w-3.5 h-3.5 text-sky-600" />
                Fórmulas y Libro
              </button>
              <button
                type="button"
                onClick={() => setIsDisplayModalOpen(true)}
                className="inline-flex items-center gap-1.5 py-1 text-slate-700 hover:text-sky-700 cursor-pointer whitespace-nowrap"
              >
                <Sliders className="w-3.5 h-3.5 text-sky-600" />
                Visualización
              </button>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('open-campus-upload-modal'))}
                className="inline-flex items-center gap-1.5 py-1 px-2.5 rounded bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold cursor-pointer whitespace-nowrap shadow-xs border border-amber-600 transition-colors"
                title="Subir archivos (PDF, fotos, JSON) al campus"
              >
                <UploadCloud className="w-3.5 h-3.5 text-slate-950" />
                <span>Subir Material (Temporal)</span>
              </button>
            </nav>
          ) : (
            <nav className="hidden lg:flex items-center gap-3 text-xs font-medium text-slate-600 flex-wrap justify-center">
              <button
                type="button"
                onClick={() => {
                  setActiveWorkspace('evaluador');
                  navigateToSlide(0);
                }}
                className={`py-1 whitespace-nowrap shrink-0 cursor-pointer hover:text-slate-900 ${
                  activeWorkspace === 'evaluador' && safeSlideIndex === 0
                    ? 'text-sky-700 font-semibold underline underline-offset-4'
                    : ''
                }`}
              >
                Datos Generales
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveWorkspace('evaluador');
                  navigateToSlide(1);
                }}
                className={`py-1 whitespace-nowrap shrink-0 cursor-pointer hover:text-slate-900 tabular-nums ${
                  activeWorkspace === 'evaluador' && safeSlideIndex >= 1 && safeSlideIndex <= tabs.length
                    ? 'text-sky-700 font-semibold underline underline-offset-4'
                    : ''
                }`}
              >
                Pestañas ({tabs.length})
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveWorkspace('evaluador');
                  navigateToSlide(tabs.length + 1);
                }}
                className={`py-1 whitespace-nowrap shrink-0 cursor-pointer hover:text-slate-900 ${
                  activeWorkspace === 'evaluador' && safeSlideIndex === tabs.length + 1
                    ? 'text-sky-700 font-semibold underline underline-offset-4'
                    : ''
                }`}
              >
                Resumen
              </button>

              <span className="text-slate-300">|</span>

              <button
                type="button"
                onClick={handleDownloadManualPdf}
                className="inline-flex items-center gap-1.5 py-1 text-slate-700 hover:text-sky-700 cursor-pointer whitespace-nowrap"
                title="Descargar procedimiento descriptivo de los métodos y manual de uso en PDF"
              >
                <FileDown className="w-3.5 h-3.5 text-sky-600" />
                Manual PDF
              </button>

              <button
                type="button"
                onClick={() => handleOpenReference()}
                className="inline-flex items-center gap-1.5 py-1 text-slate-700 hover:text-sky-700 cursor-pointer whitespace-nowrap"
                title="Abrir fórmulas, multiplicadores y tablas del libro de Mauricio Pizarro"
              >
                <BookOpen className="w-3.5 h-3.5 text-sky-600" />
                Fórmulas y Libro
              </button>

              <button
                type="button"
                onClick={() => setIsDisplayModalOpen(true)}
                className="inline-flex items-center gap-1.5 py-1 text-slate-700 hover:text-sky-700 cursor-pointer whitespace-nowrap"
                title="Personalizar color de fondo, alto contraste y tamaño de letra"
              >
                <Sliders className="w-3.5 h-3.5 text-sky-600" />
                Visualización
              </button>

              <button
                type="button"
                onClick={() => setIsAboutModalOpen(true)}
                className="inline-flex items-center gap-1.5 py-1 text-slate-700 hover:text-sky-700 cursor-pointer whitespace-nowrap"
                title="Aviso de enlace compartido, responsabilidad profesional y autoría"
              >
                <Info className="w-3.5 h-3.5 text-slate-500" />
                Aviso y Autoría
              </button>
            </nav>
          )}

          {/* Acciones principales de exportación o cambio a herramientas técnicas */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <input
              ref={jsonInputRef}
              type="file"
              accept=".json"
              onChange={handleImportJson}
              className="hidden"
            />

            <button
              type="button"
              onClick={() => setIsDisplayModalOpen(true)}
              className="lg:hidden min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-md border border-slate-300 text-slate-700 hover:bg-slate-100 cursor-pointer"
              title="Ajustes de Visualización y Contraste"
            >
              <Sliders className="w-4 h-4" />
            </button>

            {activeWorkspace === 'curso_ergonomia' ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new CustomEvent('open-campus-upload-modal'))}
                  className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors shadow-xs border border-amber-600"
                  title="Subir archivos PDF, fotos o JSON para el campus"
                >
                  <UploadCloud className="w-3.5 h-3.5 text-slate-950" />
                  <span>Subir Material (Temporal)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveWorkspace('evaluador')}
                  className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                >
                  <ClipboardList className="w-3.5 h-3.5" />
                  <span>Abrir Herramientas ErgoEval</span>
                </button>
              </div>
            ) : (
              <>
                <button
                  type="button"
                  onClick={handleExportPdf}
                  disabled={isExportingPdf}
                  className="min-h-[40px] sm:min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                >
                  <FileDown className="w-3.5 h-3.5" />
                  <span>{isExportingPdf ? 'PDF...' : 'Exportar PDF'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleExportWord}
                  disabled={isExportingWord}
                  className="hidden sm:inline-flex min-h-[36px] items-center gap-1.5 px-3 py-1.5 rounded-md bg-sky-600 hover:bg-sky-700 disabled:opacity-60 text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5" />
                  <span>{isExportingWord ? 'Word...' : 'Exportar Word'}</span>
                </button>
              </>
            )}

            <button
              type="button"
              onClick={() => setIsMobileMoreOpen((prev) => !prev)}
              className="md:hidden min-h-[40px] px-2.5 inline-flex items-center gap-1 rounded-md border border-slate-300 bg-slate-100 text-slate-900 text-xs font-semibold whitespace-nowrap cursor-pointer"
              title="Abrir todos los módulos y herramientas"
            >
              <Menu className="w-4 h-4" />
              <span>Módulos</span>
            </button>
          </div>
        </div>

        {/* NIVEL 2 (OCULTO EN MODO CURSO PARA MANTENER UN AULA LIMPIA SIN 14 BOTONES DE DISTRACCIÓN) */}
        {activeWorkspace !== 'curso_ergonomia' && (
        <div className="hidden md:block bg-slate-900 border-t border-slate-800">
          <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-2 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveWorkspace('curso_ergonomia')}
              className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer border transition-colors bg-sky-950 text-sky-200 border-sky-700 hover:bg-sky-900 hover:text-white"
              title="Curso Online de Ergonomía Argentina (Kinovea, Biomecánica, RULA, REBA, Cargas, Repetitividad, Empuje, TGBH y ROSA con evaluaciones y locución)"
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Curso Ergonomía (AR)</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveWorkspace('evaluador')}
              className={`min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer border transition-colors ${
                activeWorkspace === 'evaluador'
                  ? 'bg-sky-600 text-white border-sky-400 shadow-xs'
                  : 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700 hover:text-white'
              }`}
              title="Estudio Ergonómico Multipestaña e Informe Integrado"
            >
              <ClipboardList className="w-3.5 h-3.5" />
              <span>Estudio Multipestaña</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveWorkspace('kate_laminas')}
              className={`min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer border transition-colors ${
                activeWorkspace === 'kate_laminas'
                  ? 'bg-slate-100 text-slate-950 border-white shadow-md ring-2 ring-slate-300/60'
                  : 'bg-slate-950 text-white border-slate-500 hover:bg-slate-800'
              }`}
              title="Avatar 3D Kate (kate.glb): sube foto, corrige postura como Avatar Libre e imprime láminas B&N en verdadera magnitud (Cambria 12)"
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>Láminas Kate 3D (B&amp;N)</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveWorkspace('html_v5')}
              className={`min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer border transition-colors ${
                activeWorkspace === 'html_v5'
                  ? 'bg-emerald-600 text-white border-emerald-300 shadow-md ring-2 ring-emerald-400/50'
                  : 'bg-emerald-950 text-emerald-200 border-emerald-600 hover:bg-emerald-900 hover:text-white'
              }`}
              title="Ángulos RULA · REBA · OWAS: video y láminas 3D (v5) — Ejecución directa tal cual del HTML original de ergoc.pdf"
            >
              <FileCode className="w-3.5 h-3.5" />
              <span>Ángulos v5 (HTML Original)</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveWorkspace('video_ia')}
              className={`min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer border transition-colors ${
                activeWorkspace === 'video_ia'
                  ? 'bg-emerald-600 text-white border-emerald-400 shadow-xs'
                  : 'bg-emerald-950/80 text-emerald-200 border-emerald-700/80 hover:bg-emerald-900 hover:text-white'
              }`}
              title="Extractor Biomecánico por Video IA (Toma de Carga y Destino + Movimientos Repetitivos)"
            >
              <Video className="w-3.5 h-3.5" />
              <span>Video IA · Informe</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveWorkspace('video_mellizo')}
              className={`min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer border transition-colors ${
                activeWorkspace === 'video_mellizo'
                  ? 'bg-teal-600 text-white border-teal-300 shadow-xs'
                  : 'bg-teal-950/80 text-teal-200 border-teal-700/80 hover:bg-teal-900 hover:text-white'
              }`}
              title="Generar y descargar un Vídeo Mellizo del Avatar 3D copiando la posición exacta del vídeo subido desde su PC"
            >
              <Film className="w-3.5 h-3.5" />
              <span>Vídeo Mellizo 3D</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveWorkspace('avatar_libre')}
              className={`min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer border transition-colors ${
                activeWorkspace === 'avatar_libre'
                  ? 'bg-violet-600 text-white border-violet-400 shadow-xs'
                  : 'bg-violet-950/80 text-violet-200 border-violet-700/80 hover:bg-violet-900 hover:text-white'
              }`}
              title="Movimiento Libre del Avatar 3D con el Ratón/Táctil y Ángulos Específicos"
            >
              <Move3d className="w-3.5 h-3.5" />
              <span>Avatar Libre 3D</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveWorkspace('posturas_rituales')}
              className={`min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer border transition-colors ${
                activeWorkspace === 'posturas_rituales'
                  ? 'bg-rose-600 text-white border-rose-400 shadow-xs'
                  : 'bg-rose-950/80 text-rose-200 border-rose-700/80 hover:bg-rose-900 hover:text-white'
              }`}
              title="Posturas Rituales 1:1 del Libro de Felicitas Goodman: Copia Fiel en Avatar 3D, Validación Técnica B&W y Análisis Energético"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Posturas Rituales 1:1</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveWorkspace('avatar_cebolla')}
              className={`min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer border transition-colors ${
                activeWorkspace === 'avatar_cebolla'
                  ? 'bg-fuchsia-600 text-white border-fuchsia-400 shadow-xs'
                  : 'bg-fuchsia-950/80 text-fuchsia-200 border-fuchsia-700/80 hover:bg-fuchsia-900 hover:text-white'
              }`}
              title="Avatar 3D en Cáscara de Cebolla para Subir Foto (Posición Cero: Brazo Izq. Extendido Mano Abierta · Brazo Der. Relajado)"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Cáscara de Cebolla · Foto</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveWorkspace('medidor_angulos')}
              className={`min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer border transition-colors ${
                activeWorkspace === 'medidor_angulos'
                  ? 'bg-orange-600 text-white border-orange-300 shadow-xs'
                  : 'bg-orange-950/80 text-orange-200 border-orange-700/80 hover:bg-orange-900 hover:text-white'
              }`}
              title="Testeo y Medición Rápida de Ángulos sobre Video o Foto (RULA · REBA · OWAS con arco anatómico corregido)"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Medidor de Ángulos · Testeo</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveWorkspace('testeo_repetitividad')}
              className={`min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer border transition-colors ${
                activeWorkspace === 'testeo_repetitividad'
                  ? 'bg-rose-600 text-white border-rose-300 shadow-xs'
                  : 'bg-rose-950/80 text-rose-200 border-rose-700/80 hover:bg-rose-900 hover:text-white'
              }`}
              title="Pestaña de Prueba para Deducir Movimientos Repetitivos centrada en el Movimiento de las Manos (21 puntos)"
            >
              <Hand className="w-3.5 h-3.5" />
              <span>Repetitividad Manos · Testeo</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveWorkspace('testeo_avatar')}
              className={`min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer border transition-colors ${
                activeWorkspace === 'testeo_avatar'
                  ? 'bg-indigo-600 text-white border-indigo-400 shadow-xs'
                  : 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700 hover:text-white'
              }`}
              title="Testeo Paramétrico del Avatar 3D por Método Ergonómico"
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>Testeo Avatar 3D</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveWorkspace('figuras3d')}
              className={`min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer border transition-colors ${
                activeWorkspace === 'figuras3d'
                  ? 'bg-cyan-600 text-white border-cyan-400 shadow-xs'
                  : 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700 hover:text-white'
              }`}
              title="Motor 3D de Figuras del Libro y Reemplazo Permanente de Imágenes"
            >
              <Box className="w-3.5 h-3.5" />
              <span>Motor 3D · Figuras</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveWorkspace('ambiente_fisico')}
              className={`min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer border transition-colors ${
                activeWorkspace === 'ambiente_fisico'
                  ? 'bg-amber-600 text-white border-amber-400 shadow-xs'
                  : 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700 hover:text-white'
              }`}
              title="Planillas Multilínea de Confort Térmico Fanger (ISO 7730), WBGT y Vibraciones"
            >
              <Thermometer className="w-3.5 h-3.5" />
              <span>Confort Térmico · Planillas</span>
            </button>

            <button
              type="button"
              onClick={() => handleOpenFormulaEditor()}
              className={`min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer border transition-colors tabular-nums ${
                activeWorkspace === 'formulas'
                  ? 'bg-slate-100 text-slate-950 border-white shadow-xs'
                  : 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700 hover:text-white'
              }`}
              title="Ver y auditar las fórmulas algebraicas y umbrales de cada método"
            >
              <Calculator className="w-3.5 h-3.5" />
              <span>
                Fórmulas
                {modifiedFormulaCount > 0 ? ` (${modifiedFormulaCount})` : ''}
              </span>
            </button>
          </div>
        </div>
        )}
      </header>

      {/* AVISO DE RESPONSABILIDAD PROFESIONAL Y ADVERTENCIA DE ENLACE (oculto en modo curso y celular para despejar el aula) */}
      {!isDisclaimerDismissed && activeWorkspace !== 'curso_ergonomia' && (
        <div className="hidden sm:block bg-amber-50 border-b border-amber-200/90 text-amber-950 text-xs py-2 px-4 sm:px-6">
          <div className="max-w-[1400px] mx-auto flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <Scale className="w-4 h-4 text-amber-700 shrink-0" />
              <p className="truncate sm:text-wrap">
                <span className="font-semibold">AVISO TÉCNICO:</span> Herramienta para uso de profesionales calificados.
                El informe generado no sustituye el análisis, verificación de resultados ni la inspección en campo por parte del profesional evaluador.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setIsAboutModalOpen(true)}
                className="underline font-semibold hover:text-amber-900 cursor-pointer text-[11px]"
              >
                ¿Por qué el enlace muestra advertencia?
              </button>
              <button
                type="button"
                onClick={() => setIsDisclaimerDismissed(true)}
                className="text-amber-800 hover:text-amber-950 p-0.5 cursor-pointer"
                title="Ocultar aviso de la cabecera"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* BARRA DESLIZABLE DE PESTAÑAS DE TRABAJO (MODO EVALUADOR) */}
      {activeWorkspace === 'evaluador' && (
        <div className="bg-[#d2dfec] border-b border-slate-300">
          <div className="max-w-[1440px] mx-auto px-2 sm:px-6 flex items-center gap-1.5 py-2">
            <button
              type="button"
              onClick={() => navigateToSlide(safeSlideIndex - 1)}
              disabled={safeSlideIndex === 0}
              title="Deslizar a la pestaña anterior (Alt + ←)"
              className="min-h-[40px] min-w-[40px] sm:min-h-[36px] sm:min-w-[36px] inline-flex items-center justify-center rounded border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-35 text-slate-700 shrink-0 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex-1 flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
              {/* Pestaña 0: Datos Generales */}
              <button
                ref={(el) => {
                  tabButtonsRef.current[0] = el;
                }}
                type="button"
                onClick={() => navigateToSlide(0)}
                className={`min-h-[40px] sm:min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                  safeSlideIndex === 0
                    ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                    : 'bg-white/95 text-slate-700 border-slate-300 hover:border-slate-400 hover:bg-white hover:text-slate-900'
                }`}
              >
                <Building2 className="w-3.5 h-3.5" />
                Datos Empresa y Puesto
              </button>

              {/* Pestañas Dinámicas de Estudio 1..N */}
              {tabs.map((tab, idx) => {
                const slideIdx = idx + 1;
                const isActive = safeSlideIndex === slideIdx;
                const sevTag = getSeverityShortCode(tab);
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabButtonsRef.current[slideIdx] = el;
                    }}
                    type="button"
                    onClick={() => navigateToSlide(slideIdx)}
                    className={`min-h-[40px] sm:min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-sky-700 text-white border-sky-800 shadow-xs'
                        : 'bg-white/95 text-slate-700 border-slate-300 hover:border-sky-400 hover:bg-white hover:text-slate-900'
                    }`}
                  >
                    <span>{tab.tabLabel}</span>
                    <span
                      className={`font-mono text-[10px] tabular-nums ${
                        isActive ? 'text-sky-100' : sevTag.textClass
                      }`}
                    >
                      · {sevTag.label}
                    </span>
                  </button>
                );
              })}

              {/* Botón + Añadir nueva pestaña de método */}
              <button
                type="button"
                onClick={() => handleAddTab(MethodId.RULA)}
                className="min-h-[40px] sm:min-h-[36px] inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-dashed border-sky-700/70 bg-sky-50/90 hover:bg-white text-xs font-semibold text-sky-800 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Añadir Pestaña
              </button>

              {/* Pestaña Final: Resumen Automático */}
              <button
                ref={(el) => {
                  tabButtonsRef.current[tabs.length + 1] = el;
                }}
                type="button"
                onClick={() => navigateToSlide(tabs.length + 1)}
                className={`min-h-[40px] sm:min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 border transition-colors cursor-pointer tabular-nums ${
                  safeSlideIndex === tabs.length + 1
                    ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                    : 'bg-white/95 text-slate-800 border-slate-300 hover:border-slate-400 hover:bg-white'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                Resumen Automático ({tabs.length})
              </button>
            </div>

            <button
              type="button"
              onClick={() => navigateToSlide(safeSlideIndex + 1)}
              disabled={safeSlideIndex === totalSlides - 1}
              title="Deslizar a la pestaña siguiente (Alt + →)"
              className="min-h-[40px] min-w-[40px] sm:min-h-[36px] sm:min-w-[36px] inline-flex items-center justify-center rounded border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-35 text-slate-700 shrink-0 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Notificación temporal no bloqueante */}
      {statusBanner && (
        <div className="max-w-[1400px] w-full mx-auto px-4 sm:px-6 pt-3">
          <div className="px-4 py-2.5 rounded-md border border-sky-200 bg-sky-50 text-xs font-medium text-sky-950 flex items-center justify-between">
            <span>{statusBanner}</span>
            <button
              type="button"
              onClick={() => setStatusBanner(null)}
              className="text-sky-700 hover:text-sky-950 font-semibold ml-4 cursor-pointer"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}

      {/* CONTENEDOR PRINCIPAL */}
      {activeWorkspace === 'avatar_libre' ? (
        <main className="flex-1 max-w-[1440px] w-full mx-auto px-3 sm:px-6 py-3 sm:py-6 overflow-x-hidden">
          <ErrorBoundary>
            <Suspense fallback={<WorkspaceLoadingCard label={workspaceLabelMap[activeWorkspace]} />}>
              <FreeAvatarStudioWorkspace
                onBackToEvaluator={() => setActiveWorkspace('evaluador')}
                onAddPoseTabToStudy={handleAddTestedTabToStudy}
              />
            </Suspense>
          </ErrorBoundary>
        </main>
      ) : activeWorkspace === 'posturas_rituales' ? (
        <main className="flex-1 max-w-[1440px] w-full mx-auto px-3 sm:px-6 py-3 sm:py-6 overflow-x-hidden">
          <ErrorBoundary>
            <Suspense fallback={<WorkspaceLoadingCard label={workspaceLabelMap[activeWorkspace]} />}>
              <RitualPosturesBiomechWorkspace
                onBackToEvaluator={() => setActiveWorkspace('evaluador')}
                onAddPoseTabToStudy={handleAddTestedTabToStudy}
              />
            </Suspense>
          </ErrorBoundary>
        </main>
      ) : activeWorkspace === 'avatar_cebolla' ? (
        <main className="flex-1 max-w-[1440px] w-full mx-auto px-3 sm:px-6 py-3 sm:py-6 overflow-x-hidden">
          <ErrorBoundary>
            <Suspense fallback={<WorkspaceLoadingCard label={workspaceLabelMap[activeWorkspace]} />}>
              <OnionSkinAvatarWorkspace
                onBackToEvaluator={() => setActiveWorkspace('evaluador')}
                onAddPoseTabToStudy={handleAddTestedTabToStudy}
              />
            </Suspense>
          </ErrorBoundary>
        </main>
      ) : activeWorkspace === 'medidor_angulos' ? (
        <main className="flex-1 max-w-[1440px] w-full mx-auto px-3 sm:px-6 py-3 sm:py-6 overflow-x-hidden">
          <ErrorBoundary>
            <Suspense fallback={<WorkspaceLoadingCard label={workspaceLabelMap[activeWorkspace]} />}>
              <QuickAngleMeterWorkspace
                onBackToEvaluator={() => setActiveWorkspace('evaluador')}
                onAddMeasuredTabToStudy={handleAddTestedTabToStudy}
              />
            </Suspense>
          </ErrorBoundary>
        </main>
      ) : activeWorkspace === 'testeo_repetitividad' ? (
        <main className="flex-1 max-w-[1440px] w-full mx-auto px-3 sm:px-6 py-3 sm:py-6 overflow-x-hidden">
          <ErrorBoundary>
            <Suspense fallback={<WorkspaceLoadingCard label={workspaceLabelMap[activeWorkspace]} />}>
              <HandRepetitionTesterWorkspace
                general={general}
                onBackToEvaluator={() => setActiveWorkspace('evaluador')}
                onAddRepetitionTabToStudy={handleAddTestedTabToStudy}
              />
            </Suspense>
          </ErrorBoundary>
        </main>
      ) : activeWorkspace === 'testeo_avatar' ? (
        <main className="flex-1 max-w-[1440px] w-full mx-auto px-3 sm:px-6 py-3 sm:py-6 overflow-x-hidden">
          <ErrorBoundary>
            <Suspense fallback={<WorkspaceLoadingCard label={workspaceLabelMap[activeWorkspace]} />}>
              <AvatarTesterWorkspace
                onBackToEvaluator={() => setActiveWorkspace('evaluador')}
                onAddTestedTabToStudy={handleAddTestedTabToStudy}
                onOpenEnvironmentalWorkspace={() => {
                  setEnvWorkspaceMethodId(MethodId.FANGER);
                  setActiveWorkspace('ambiente_fisico');
                }}
                onOpenRepetitionWorkspace={() => setActiveWorkspace('testeo_repetitividad')}
              />
            </Suspense>
          </ErrorBoundary>
        </main>
      ) : activeWorkspace === 'ambiente_fisico' ? (
        <main className="flex-1 max-w-[1400px] w-full mx-auto px-3 sm:px-6 py-4 sm:py-6 overflow-x-hidden">
          <ErrorBoundary>
            <Suspense fallback={<WorkspaceLoadingCard label={workspaceLabelMap[activeWorkspace]} />}>
              <EnvironmentalMethodsWorkspace
                initialMethodId={envWorkspaceMethodId}
                onBackToEvaluator={() => setActiveWorkspace('evaluador')}
                onAddEnvironmentalTabToStudy={handleAddTestedTabToStudy}
                onOpenReference={(mId) => handleOpenReference(mId)}
                onOpenFormulaEditor={(mId) => handleOpenFormulaEditor(mId)}
              />
            </Suspense>
          </ErrorBoundary>
        </main>
      ) : activeWorkspace === 'figuras3d' ? (
        <main className="flex-1 max-w-[1400px] w-full mx-auto px-3 sm:px-6 py-4 sm:py-6 overflow-x-hidden">
          <ErrorBoundary>
            <Suspense fallback={<WorkspaceLoadingCard label={workspaceLabelMap[activeWorkspace]} />}>
              <FigurePlanStudio onBackToEvaluator={() => setActiveWorkspace('evaluador')} />
            </Suspense>
          </ErrorBoundary>
        </main>
      ) : activeWorkspace === 'formulas' ? (
        <main className="flex-1 max-w-[1400px] w-full mx-auto px-3 sm:px-6 py-4 sm:py-6 overflow-x-hidden">
          <ErrorBoundary>
            <Suspense fallback={<WorkspaceLoadingCard label={workspaceLabelMap[activeWorkspace]} />}>
              <FormulaStudio
                initialMethodId={formulaStudioMethodId}
                tabs={tabs}
                onBackToEvaluator={() => setActiveWorkspace('evaluador')}
                onOpenReference={(mId) => handleOpenReference(mId)}
                onNotify={showTempBanner}
              />
            </Suspense>
          </ErrorBoundary>
        </main>
      ) : activeWorkspace === 'video_mellizo' ? (
        <main className="flex-1 max-w-[1440px] w-full mx-auto px-3 sm:px-6 py-4 sm:py-6 overflow-x-hidden">
          <ErrorBoundary>
            <Suspense fallback={<WorkspaceLoadingCard label={workspaceLabelMap[activeWorkspace]} />}>
              <TwinAvatarVideoStudio
                general={general}
                onBackToEvaluator={() => setActiveWorkspace('evaluador')}
                onEmitTwinFramesToStudy={handleAddTestedTabToStudy}
              />
            </Suspense>
          </ErrorBoundary>
        </main>
      ) : activeWorkspace === 'video_ia' ? (
        <main
          className={`flex-1 ${
            isVideoExpanded ? 'max-w-[1780px]' : 'max-w-[1440px]'
          } w-full mx-auto px-3 sm:px-6 py-4 sm:py-6 overflow-x-hidden`}
        >
          <ErrorBoundary>
            <Suspense fallback={<WorkspaceLoadingCard label={workspaceLabelMap[activeWorkspace]} />}>
              <VideoBiomechExtractor
                general={general}
                onBackToEvaluator={() => setActiveWorkspace('evaluador')}
                onEmitTabsAndReport={handleEmitTabsAndReportFromVideo}
                onExportCurrentPdf={handleExportPdf}
                onExportCurrentWord={handleExportWord}
                onOpenTwinVideoStudio={() => setActiveWorkspace('video_mellizo')}
                isExpandedView={isVideoExpanded}
                onToggleExpandedView={() => setIsVideoExpanded((prev) => !prev)}
                onOpenGeneratedTabsInEvaluator={() => {
                  setActiveWorkspace('evaluador');
                  const firstVidIdx = tabs.findIndex((t) => t.id.startsWith('tab-video-ia-'));
                  navigateToSlide(firstVidIdx >= 0 ? firstVidIdx + 1 : Math.max(1, tabs.length));
                }}
              />
            </Suspense>
          </ErrorBoundary>
        </main>
      ) : activeWorkspace === 'html_v5' ? (
        <main className="flex-1 w-full mx-auto overflow-hidden flex flex-col bg-slate-900 min-h-[calc(100vh-110px)]">
          <div className="bg-slate-950 text-white px-4 py-2.5 flex items-center justify-between text-xs border-b border-slate-800 shadow-xs">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shrink-0"></span>
              <span className="font-semibold text-slate-100 truncate">
                Ángulos RULA · REBA · OWAS: video y láminas 3D (v5)
              </span>
              <span className="hidden sm:inline text-slate-400 font-mono text-[11px] shrink-0">
                (Código fuente tal cual de ergoc.pdf)
              </span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setActiveWorkspace('evaluador')}
                className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded font-medium transition-colors"
              >
                Volver al Evaluador
              </button>
              <a
                href="/ergoc_v5.html"
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-white rounded font-medium transition-colors inline-flex items-center gap-1.5 shadow-xs"
              >
                <span>Abrir en pestaña nueva</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
          <iframe
            src="/ergoc_v5.html"
            title="Ángulos RULA · REBA · OWAS (v5)"
            className="w-full flex-1 border-0 bg-white"
            style={{ minHeight: 'calc(100vh - 150px)' }}
          />
        </main>
      ) : activeWorkspace === 'kate_laminas' ? (
        <main className="flex-1 max-w-[1440px] w-full mx-auto px-3 sm:px-6 py-3 sm:py-6 overflow-x-hidden">
          <ErrorBoundary>
            <Suspense fallback={<WorkspaceLoadingCard label={workspaceLabelMap[activeWorkspace]} />}>
              <KatePosePlatesWorkspace onBackToEvaluator={() => setActiveWorkspace('evaluador')} />
            </Suspense>
          </ErrorBoundary>
        </main>
      ) : activeWorkspace === 'curso_ergonomia' ? (
        <main className="flex-1 max-w-[1440px] w-full mx-auto px-3 sm:px-6 py-3 sm:py-6 overflow-x-hidden">
          <ErrorBoundary>
            <Suspense fallback={<WorkspaceLoadingCard label={workspaceLabelMap[activeWorkspace]} />}>
              <ErgoCourseWorkspace onOpenLabTool={(w) => setActiveWorkspace(w)} />
            </Suspense>
          </ErrorBoundary>
        </main>
      ) : (
        <main
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          className="flex-1 max-w-[1400px] w-full mx-auto px-3 sm:px-6 py-4 sm:py-6 overflow-x-hidden"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={
                safeSlideIndex === 0
                  ? 'slide-general'
                  : safeSlideIndex === tabs.length + 1
                    ? 'slide-summary'
                    : `slide-tab-${tabs[safeSlideIndex - 1]?.id}`
              }
              initial={{ opacity: 0, x: slideDirection * 32 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -slideDirection * 32 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
            >
              {safeSlideIndex === 0 ? (
                <GeneralDataForm
                  data={general}
                  onChange={setGeneral}
                  onLoadPreset={handleLoadPreset}
                  onQuickAddMethodTab={(method, hint) => handleAddTab(method, hint)}
                  onGoToFirstTab={() => navigateToSlide(1)}
                />
              ) : safeSlideIndex === tabs.length + 1 ? (
                <SummarySection
                  general={general}
                  tabs={tabs}
                  onChangeGeneral={setGeneral}
                  onSelectTabIndex={(tabIdx) => navigateToSlide(tabIdx + 1)}
                  onExportPdf={handleExportPdf}
                  onExportWord={handleExportWord}
                  isExportingPdf={isExportingPdf}
                  isExportingWord={isExportingWord}
                />
              ) : (
                <StudyTabWorkspace
                  tab={tabs[safeSlideIndex - 1]}
                  tabIndex={safeSlideIndex - 1}
                  totalTabs={tabs.length}
                  general={general}
                  onChange={(updated) => handleUpdateTab(safeSlideIndex - 1, updated)}
                  onDeleteTab={() => handleDeleteTab(safeSlideIndex - 1)}
                  onOpenReference={(methodId, query) => handleOpenReference(methodId, query)}
                  onOpenFormulaEditor={(methodId) => handleOpenFormulaEditor(methodId)}
                  onOpenVideoExtractor={() => setActiveWorkspace('video_ia')}
                  onOpenTwinVideoStudio={() => setActiveWorkspace('video_mellizo')}
                  onExportTabPdf={async (singleTab) => {
                    try {
                      setIsExportingPdf(true);
                      const { exportSingleTabToPdf } = await import('./utils/reportExport');
                      await exportSingleTabToPdf(general, singleTab);
                      showTempBanner(`Informe PDF de "${singleTab.tabLabel}" descargado con éxito.`);
                    } finally {
                      setIsExportingPdf(false);
                    }
                  }}
                  onExportFullPdf={handleExportPdf}
                  onOpenEnvironmentalWorkspace={(methodId) => {
                    if (
                      methodId === MethodId.FANGER ||
                      methodId === MethodId.WBGT ||
                      methodId === MethodId.ISO_2631 ||
                      methodId === MethodId.ISO_5349
                    ) {
                      setEnvWorkspaceMethodId(methodId);
                    }
                    setActiveWorkspace('ambiente_fisico');
                  }}
                />
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navegación inferior rápida de deslizamiento entre pestañas */}
          <div className="mt-8 pt-4 border-t border-slate-300 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-700">
            <button
              type="button"
              onClick={() => navigateToSlide(safeSlideIndex - 1)}
              disabled={safeSlideIndex === 0}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-40 font-medium text-slate-800 whitespace-nowrap cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              Pestaña Anterior
            </button>

            <span className="font-mono tabular-nums text-slate-600">
              Página {safeSlideIndex + 1} de {totalSlides} · Deslice o use Alt + ← / →
            </span>

            <button
              type="button"
              onClick={() => navigateToSlide(safeSlideIndex + 1)}
              disabled={safeSlideIndex === totalSlides - 1}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-slate-900 hover:bg-slate-800 disabled:opacity-40 font-medium text-white whitespace-nowrap cursor-pointer"
            >
              Pestaña Siguiente
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </main>
      )}

      {/* PIE DE PÁGINA INSTITUCIONAL CON COPYRIGHT Y RESPONSABILIDAD PROFESIONAL */}
      <footer className="mt-auto bg-slate-900 text-slate-300 border-t border-slate-800 text-xs">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-6 space-y-4">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <div className="font-semibold text-white text-sm">
                ErgoEval — Plataforma Integral de Evaluación Ergonómica de Puestos de Trabajo
              </div>
              <div className="text-slate-400 mt-0.5">
                © Mauricio Alejandro Pizarro Muñoz · Todos los derechos reservados.
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs">
              <button
                type="button"
                onClick={handleDownloadManualPdf}
                className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300 font-medium cursor-pointer"
              >
                <FileDown className="w-3.5 h-3.5" />
                Manual PDF
              </button>
              <span className="text-slate-700">·</span>
              <button
                type="button"
                onClick={() => handleOpenReference()}
                className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300 font-medium cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5" />
                Biblioteca de Fórmulas
              </button>
              <span className="text-slate-700">·</span>
              <button
                type="button"
                onClick={() => setIsDisplayModalOpen(true)}
                className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300 font-medium cursor-pointer"
              >
                <Sliders className="w-3.5 h-3.5" />
                Controles de Pantalla
              </button>
              <span className="text-slate-700">·</span>
              <button
                type="button"
                onClick={() => setIsAboutModalOpen(true)}
                className="inline-flex items-center gap-1 text-amber-400 hover:text-amber-300 font-medium cursor-pointer"
              >
                <AlertTriangle className="w-3.5 h-3.5" />
                Aviso de Enlace
              </button>
            </div>
          </div>

          <div className="text-[11px] text-slate-400 leading-relaxed">
            <span className="font-semibold text-slate-300">Descargo de Responsabilidad:</span> ErgoEval es un software
            asistencial de modelización biomecánica y cálculo ergonómico para uso exclusivo de profesionales competentes en salud
            y seguridad ocupacional. Los informes generados constituyen un soporte analítico y no sustituyen la inspección de campo,
            el criterio técnico ni la verificación obligatoria que debe efectuar el propio profesional evaluador.
          </div>
        </div>
      </footer>

      {/* MODAL 1: VISOR DE FÓRMULAS, VARIABLES Y TABLAS DEL LIBRO */}
      <ReferenceViewerModal
        isOpen={isReferenceModalOpen}
        onClose={() => setIsReferenceModalOpen(false)}
        initialMethodId={referenceInitialMethod}
        initialQuery={referenceInitialQuery}
        onDownloadManualPdf={handleDownloadManualPdf}
        onOpenFormulaEditor={(mId) => handleOpenFormulaEditor(mId)}
      />

      {/* MODAL 2: CONTROLES DE VISUALIZACIÓN Y CONTRASTE */}
      <DisplayControlsModal
        isOpen={isDisplayModalOpen}
        onClose={() => setIsDisplayModalOpen(false)}
        preferences={preferences}
        onChangePreferences={setPreferences}
        onResetPreferences={() => setPreferences(DEFAULT_PREFERENCES)}
      />

      {/* MODAL 3: AVISO DEL ENLACE COMPARTIDO, RESPONSABILIDAD Y AUTORÍA */}
      <AboutModal
        isOpen={isAboutModalOpen}
        onClose={() => setIsAboutModalOpen(false)}
        onOpenReference={() => handleOpenReference()}
        onOpenDisplayControls={() => setIsDisplayModalOpen(true)}
        onDownloadManualPdf={handleDownloadManualPdf}
      />

      {/* PANEL DESLIZABLE DE TODOS LOS MÓDULOS Y ACCIONES PARA CELULARES (md:hidden) */}
      {isMobileMoreOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex flex-col justify-end bg-slate-950/60">
          <button
            type="button"
            aria-label="Cerrar menú móvil"
            onClick={() => setIsMobileMoreOpen(false)}
            className="flex-1 w-full cursor-default"
          />
          <div className="bg-white rounded-t-xl border-t border-slate-300 shadow-2xl p-4 space-y-4 max-h-[82vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
              <div>
                <h2 className="text-sm font-bold text-slate-900">Módulos y Herramientas ErgoEval</h2>
                <p className="text-[11px] text-slate-500">Optimizado para uso táctil en teléfonos y tablets</p>
              </div>
              <button
                type="button"
                onClick={() => setIsMobileMoreOpen(false)}
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-md border border-slate-300 text-slate-700 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setActiveWorkspace('curso_ergonomia');
                  setIsMobileMoreOpen(false);
                }}
                className={`col-span-2 min-h-[48px] px-3 py-2 rounded-md border text-left text-xs font-semibold flex items-center gap-2 ${
                  activeWorkspace === 'curso_ergonomia'
                    ? 'bg-sky-700 text-white border-sky-800'
                    : 'bg-sky-50 text-sky-950 border-sky-300'
                }`}
              >
                <GraduationCap className="w-4 h-4 shrink-0" />
                <span>Curso Online de Ergonomía (Argentina · Con Locución y Examen)</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveWorkspace('evaluador');
                  setIsMobileMoreOpen(false);
                }}
                className={`min-h-[48px] px-3 py-2 rounded-md border text-left text-xs font-semibold flex items-center gap-2 ${
                  activeWorkspace === 'evaluador'
                    ? 'bg-sky-700 text-white border-sky-800'
                    : 'bg-slate-50 text-slate-900 border-slate-300'
                }`}
              >
                <ClipboardList className="w-4 h-4 shrink-0" />
                <span>Estudio Multipestaña</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveWorkspace('kate_laminas');
                  setIsMobileMoreOpen(false);
                }}
                className={`min-h-[48px] px-3 py-2 rounded-md border text-left text-xs font-semibold flex items-center gap-2 ${
                  activeWorkspace === 'kate_laminas'
                    ? 'bg-slate-900 text-white border-slate-950'
                    : 'bg-slate-100 text-slate-950 border-slate-400'
                }`}
              >
                <UserCheck className="w-4 h-4 shrink-0" />
                <span>Láminas Kate 3D (B&amp;N)</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveWorkspace('html_v5');
                  setIsMobileMoreOpen(false);
                }}
                className={`min-h-[48px] px-3 py-2 rounded-md border text-left text-xs font-semibold flex items-center gap-2 ${
                  activeWorkspace === 'html_v5'
                    ? 'bg-emerald-700 text-white border-emerald-800'
                    : 'bg-emerald-50 text-emerald-950 border-emerald-300'
                }`}
              >
                <FileCode className="w-4 h-4 shrink-0" />
                <span>Ángulos v5 (HTML)</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveWorkspace('video_ia');
                  setIsMobileMoreOpen(false);
                }}
                className={`min-h-[48px] px-3 py-2 rounded-md border text-left text-xs font-semibold flex items-center gap-2 ${
                  activeWorkspace === 'video_ia'
                    ? 'bg-emerald-700 text-white border-emerald-800'
                    : 'bg-emerald-50 text-emerald-950 border-emerald-300'
                }`}
              >
                <Video className="w-4 h-4 shrink-0" />
                <span>Video IA · Informe</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveWorkspace('video_mellizo');
                  setIsMobileMoreOpen(false);
                }}
                className={`min-h-[48px] px-3 py-2 rounded-md border text-left text-xs font-semibold flex items-center gap-2 ${
                  activeWorkspace === 'video_mellizo'
                    ? 'bg-teal-700 text-white border-teal-800'
                    : 'bg-teal-50 text-teal-950 border-teal-300'
                }`}
              >
                <Film className="w-4 h-4 shrink-0" />
                <span>Vídeo Mellizo 3D</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveWorkspace('avatar_libre');
                  setIsMobileMoreOpen(false);
                }}
                className={`min-h-[48px] px-3 py-2 rounded-md border text-left text-xs font-semibold flex items-center gap-2 ${
                  activeWorkspace === 'avatar_libre'
                    ? 'bg-violet-700 text-white border-violet-800'
                    : 'bg-violet-50 text-violet-950 border-violet-300'
                }`}
              >
                <Move3d className="w-4 h-4 shrink-0" />
                <span>Avatar Libre 3D</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveWorkspace('posturas_rituales');
                  setIsMobileMoreOpen(false);
                }}
                className={`min-h-[48px] px-3 py-2 rounded-md border text-left text-xs font-semibold flex items-center gap-2 ${
                  activeWorkspace === 'posturas_rituales'
                    ? 'bg-rose-700 text-white border-rose-800'
                    : 'bg-rose-50 text-rose-950 border-rose-300'
                }`}
              >
                <Compass className="w-4 h-4 shrink-0" />
                <span>Posturas Rituales 1:1</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveWorkspace('avatar_cebolla');
                  setIsMobileMoreOpen(false);
                }}
                className={`min-h-[48px] px-3 py-2 rounded-md border text-left text-xs font-semibold flex items-center gap-2 ${
                  activeWorkspace === 'avatar_cebolla'
                    ? 'bg-fuchsia-700 text-white border-fuchsia-800'
                    : 'bg-fuchsia-50 text-fuchsia-950 border-fuchsia-300'
                }`}
              >
                <Layers className="w-4 h-4 shrink-0" />
                <span>Cáscara de Cebolla</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveWorkspace('medidor_angulos');
                  setIsMobileMoreOpen(false);
                }}
                className={`min-h-[48px] px-3 py-2 rounded-md border text-left text-xs font-semibold flex items-center gap-2 ${
                  activeWorkspace === 'medidor_angulos'
                    ? 'bg-orange-700 text-white border-orange-800'
                    : 'bg-orange-50 text-orange-950 border-orange-300'
                }`}
              >
                <Compass className="w-4 h-4 shrink-0" />
                <span>Medidor de Ángulos</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveWorkspace('testeo_repetitividad');
                  setIsMobileMoreOpen(false);
                }}
                className={`min-h-[48px] px-3 py-2 rounded-md border text-left text-xs font-semibold flex items-center gap-2 ${
                  activeWorkspace === 'testeo_repetitividad'
                    ? 'bg-rose-700 text-white border-rose-800'
                    : 'bg-rose-50 text-rose-950 border-rose-300'
                }`}
              >
                <Hand className="w-4 h-4 shrink-0" />
                <span>Repetitividad Manos</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveWorkspace('testeo_avatar');
                  setIsMobileMoreOpen(false);
                }}
                className={`min-h-[48px] px-3 py-2 rounded-md border text-left text-xs font-semibold flex items-center gap-2 ${
                  activeWorkspace === 'testeo_avatar'
                    ? 'bg-indigo-700 text-white border-indigo-800'
                    : 'bg-slate-50 text-slate-900 border-slate-300'
                }`}
              >
                <Sliders className="w-4 h-4 shrink-0" />
                <span>Testeo Avatar 3D</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveWorkspace('figuras3d');
                  setIsMobileMoreOpen(false);
                }}
                className={`min-h-[48px] px-3 py-2 rounded-md border text-left text-xs font-semibold flex items-center gap-2 ${
                  activeWorkspace === 'figuras3d'
                    ? 'bg-cyan-700 text-white border-cyan-800'
                    : 'bg-slate-50 text-slate-900 border-slate-300'
                }`}
              >
                <Box className="w-4 h-4 shrink-0" />
                <span>Motor 3D · Figuras</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveWorkspace('ambiente_fisico');
                  setIsMobileMoreOpen(false);
                }}
                className={`min-h-[48px] px-3 py-2 rounded-md border text-left text-xs font-semibold flex items-center gap-2 ${
                  activeWorkspace === 'ambiente_fisico'
                    ? 'bg-amber-700 text-white border-amber-800'
                    : 'bg-amber-50 text-amber-950 border-amber-300'
                }`}
              >
                <Thermometer className="w-4 h-4 shrink-0" />
                <span>Térmico · Planillas</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  handleOpenFormulaEditor();
                  setIsMobileMoreOpen(false);
                }}
                className={`col-span-2 min-h-[46px] px-3 py-2 rounded-md border text-left text-xs font-semibold flex items-center gap-2 tabular-nums ${
                  activeWorkspace === 'formulas'
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-900 border-slate-300'
                }`}
              >
                <Calculator className="w-4 h-4 shrink-0" />
                <span>
                  Editor de Fórmulas y Umbrales
                  {modifiedFormulaCount > 0 ? ` (${modifiedFormulaCount})` : ''}
                </span>
              </button>
            </div>

            <div className="border-t border-slate-200 pt-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setIsMobileMoreOpen(false);
                  handleExportWord();
                }}
                disabled={isExportingWord}
                className="min-h-[44px] px-3 py-2 rounded-md bg-sky-600 text-white text-xs font-semibold flex items-center justify-center gap-1.5"
              >
                <FileSpreadsheet className="w-4 h-4" />
                <span>{isExportingWord ? 'Word...' : 'Exportar Word'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsMobileMoreOpen(false);
                  handleDownloadManualPdf();
                }}
                className="min-h-[44px] px-3 py-2 rounded-md border border-slate-300 bg-white text-slate-800 text-xs font-semibold flex items-center justify-center gap-1.5"
              >
                <FileDown className="w-4 h-4 text-sky-600" />
                <span>Manual PDF</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsMobileMoreOpen(false);
                  handleOpenReference();
                }}
                className="min-h-[44px] px-3 py-2 rounded-md border border-slate-300 bg-white text-slate-800 text-xs font-semibold flex items-center justify-center gap-1.5"
              >
                <BookOpen className="w-4 h-4 text-sky-600" />
                <span>Tablas del Libro</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsMobileMoreOpen(false);
                  setIsDisplayModalOpen(true);
                }}
                className="min-h-[44px] px-3 py-2 rounded-md border border-slate-300 bg-white text-slate-800 text-xs font-semibold flex items-center justify-center gap-1.5"
              >
                <Sliders className="w-4 h-4 text-sky-600" />
                <span>Visualización</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* BARRA INFERIOR FIJA PARA CELULARES (md:hidden) — Controles principales al alcance del pulgar */}
      <nav
        aria-label="Navegación rápida móvil"
        className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-slate-900 text-slate-200 border-t border-slate-800 shadow-lg mobile-safe-bottom"
      >
        <div className="grid grid-cols-5 h-15">
          <button
            type="button"
            onClick={() => {
              setActiveWorkspace('curso_ergonomia');
              setIsMobileMoreOpen(false);
            }}
            className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold whitespace-nowrap transition-colors ${
              activeWorkspace === 'curso_ergonomia'
                ? 'text-sky-400 bg-slate-800/90'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            <span>Curso AR</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveWorkspace('evaluador');
              setIsMobileMoreOpen(false);
            }}
            className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold whitespace-nowrap transition-colors ${
              activeWorkspace === 'evaluador'
                ? 'text-sky-400 bg-slate-800/90'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <ClipboardList className="w-4 h-4" />
            <span>Estudio</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveWorkspace('video_ia');
              setIsMobileMoreOpen(false);
            }}
            className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold whitespace-nowrap transition-colors ${
              activeWorkspace === 'video_ia'
                ? 'text-emerald-400 bg-slate-800/90'
                : 'text-emerald-300 hover:text-white'
            }`}
          >
            <Video className="w-4 h-4" />
            <span>Video IA</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveWorkspace('avatar_libre');
              setIsMobileMoreOpen(false);
            }}
            className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold whitespace-nowrap transition-colors ${
              activeWorkspace === 'avatar_libre'
                ? 'text-violet-400 bg-slate-800/90'
                : 'text-violet-300 hover:text-white'
            }`}
          >
            <Move3d className="w-4 h-4" />
            <span>Avatar 3D</span>
          </button>

          <button
            type="button"
            onClick={() => setIsMobileMoreOpen((prev) => !prev)}
            className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold whitespace-nowrap transition-colors ${
              isMobileMoreOpen ||
              activeWorkspace === 'video_mellizo' ||
              activeWorkspace === 'ambiente_fisico' ||
              activeWorkspace === 'medidor_angulos' ||
              activeWorkspace === 'testeo_repetitividad' ||
              activeWorkspace === 'avatar_cebolla' ||
              activeWorkspace === 'testeo_avatar' ||
              activeWorkspace === 'figuras3d' ||
              activeWorkspace === 'formulas' ||
              activeWorkspace === 'kate_laminas'
                ? 'text-white bg-slate-800/90'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Menu className="w-4 h-4" />
            <span>Más</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
