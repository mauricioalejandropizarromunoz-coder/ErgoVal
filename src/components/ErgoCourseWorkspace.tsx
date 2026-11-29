import React, { useEffect, useMemo, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  AlertCircle,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Download,
  ExternalLink,
  FileDown,
  FileText,
  GraduationCap,
  HelpCircle,
  Image as ImageIcon,
  Lock,
  LogOut,
  Mail,
  Pause,
  Play,
  Printer,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  Square,
  Unlock,
  UploadCloud,
  UserCheck,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import {
  ARGENTINA_PROVINCES,
  CourseChapter,
  CourseQuizQuestion,
  ERGO_ARGENTINA_CHAPTERS,
} from '../utils/ergoCourseCatalog';
import {
  ERGO_READING_BOOKLETS,
  CourseReadingBooklet,
} from '../utils/ergoReadingBooklets';
import {
  BOOKLET_WORKER_PHOTOS,
  BookletReferenceTable,
  CourseVisualPlate,
} from './ErgoVisualPedagogy';
import {
  ChapterQuizAttemptRecord,
  CourseUserProfile,
  ensureStudentProfile,
  formatFirebaseAuthErrorEs,
  loginStudentWithEmail,
  loginStudentWithGoogle,
  logoutStudent,
  registerStudentWithEmail,
  resendVerificationEmail,
  resetStudentPassword,
  saveChapterQuizAttempt,
  subscribeAuthState,
  subscribeQuizAttempts,
  subscribeStudentProfile,
  updateStudentNavigation,
} from '../utils/firebaseCourseClient';
import {
  isSpeechSynthesisSupported,
  listSpanishVoices,
  NarratorProgressState,
  NarratorVoiceOption,
  PedagogicalCourseNarrator,
  splitPedagogicalSentences,
} from '../utils/courseNarrator';
import { AnnotatedCourseMedia } from './AnnotatedCourseMedia';
import { CourseAvatar3DViewport } from './CourseAvatar3DViewport';
import { CourseInteractiveLab } from './CourseInteractiveLab';
import { CampusFileUploadModal } from './CampusFileUploadModal';
import {
  CAMPUS_2026_WEEKS,
  Campus2026Image,
  Campus2026Question,
  Campus2026Week,
  COMPILED_CAMPUS_PDFS,
  indexToLetter,
  WEEK_ID_MAP,
} from '../utils/campus2026Loader';
import { CampusFigureLightbox } from './CampusFigureLightbox';

interface Props {
  onOpenLabTool?: (workspace: 'evaluador' | 'kate_laminas' | 'ambiente_fisico') => void;
}

const PASSING_PERCENT = 80;

type CourseViewMode = 'campus' | 'classroom' | 'reading_booklet' | 'exam_room';

export const ErgoCourseWorkspace: React.FC<Props> = ({ onOpenLabTool }) => {
  // Autenticación y persistencia Firebase
  const [authReady, setAuthReady] = useState<boolean>(false);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<CourseUserProfile | null>(null);
  const [quizAttempts, setQuizAttempts] = useState<Record<string, ChapterQuizAttemptRecord>>({});
  const [firestoreError, setFirestoreError] = useState<string | null>(null);

  // Formulario de acceso (Correo + Contraseña)
  const [authMode, setAuthMode] = useState<'login' | 'register' | 'reset'>('login');
  const [emailInput, setEmailInput] = useState<string>('');
  const [passwordInput, setPasswordInput] = useState<string>('');
  const [nameInput, setNameInput] = useState<string>('');
  const [provinceInput, setProvinceInput] = useState<string>('Buenos Aires');
  const [authBusy, setAuthBusy] = useState<boolean>(false);
  const [authFeedback, setAuthFeedback] = useState<{
    type: 'error' | 'info';
    text: string;
    needsEmailEnableHelp?: boolean;
  } | null>(null);
  const [verificationSentNote, setVerificationSentNote] = useState<string | null>(null);

  // Modo de navegación del curso universitario:
  // 1) 'campus' = Portada "Mi Cursada", cronograma 10 semanas, calificaciones, certificado
  // 2) 'classroom' = Aula de Diapositiva Única con locución y preguntas intercaladas
  // 3) 'reading_booklet' = Cuadernillo de Cátedra imprimible y lectura profunda
  // 4) 'exam_room' = Aula de Evaluación Semanal aislada
  const [courseViewMode, setCourseViewMode] = useState<CourseViewMode>('campus');
  const [activeChapterIdx, setActiveChapterIdx] = useState<number>(0);
  const [activeSlideIdx, setActiveSlideIdx] = useState<number>(0);
  const [showCertificateModal, setShowCertificateModal] = useState<boolean>(false);
  const [showAudioOptions, setShowAudioOptions] = useState<boolean>(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState<boolean>(false);

  // Lightbox de figuras y diagramas técnicos en alta definición
  const [lightboxImage, setLightboxImage] = useState<Campus2026Image | null>(null);
  const [bookletTab, setBookletTab] = useState<'pdf' | 'notes' | 'figures'>('pdf');
  const [audioSource, setAudioSource] = useState<'slide' | 'full_week'>('slide');

  // Escuchar evento global para abrir modal de carga desde cualquier parte del campus
  useEffect(() => {
    const handleOpenUpload = () => setIsUploadModalOpen(true);
    window.addEventListener('open-campus-upload-modal', handleOpenUpload);
    return () => window.removeEventListener('open-campus-upload-modal', handleOpenUpload);
  }, []);

  // Modo Docente (auditoría / desbloqueo total para demos y clases en vivo)
  const [teacherMode, setTeacherMode] = useState<boolean>(false);

  // Estado sincronizado del laboratorio biomecánico lumbar L5-S1
  const [biomechLoadKg, setBiomechLoadKg] = useState<number>(18);
  const [biomechDistCm, setBiomechDistCm] = useState<number>(45);

  // Preguntas intercaladas en diapositivas (verificación inmediata de criterio docente)
  const [interspersedAnswers, setInterspersedAnswers] = useState<Record<string, number>>({});

  // Cuadernillos leídos (seguimiento en sesión del alumno)
  const [readBooklets, setReadBooklets] = useState<Record<string, boolean>>({});

  // Estado del examen multiple choice semanal
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);
  const [quizSaving, setQuizSaving] = useState<boolean>(false);
  const [quizSaveError, setQuizSaveError] = useState<string | null>(null);

  // Locución pedagógica pausada gratuita (Web Speech API)
  const narratorRef = useRef<PedagogicalCourseNarrator | null>(null);
  const [narratorState, setNarratorState] = useState<NarratorProgressState>({
    supported: isSpeechSynthesisSupported(),
    status: 'idle',
    chunkIndex: 0,
    totalChunks: 0,
    currentText: '',
  });
  const [voiceOptions, setVoiceOptions] = useState<NarratorVoiceOption[]>([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState<string>('');
  const [speechRate, setSpeechRate] = useState<number>(0.88);
  const [autoNarrateOnSlide, setAutoNarrateOnSlide] = useState<boolean>(false);

  const totalChapters = CAMPUS_2026_WEEKS.length;
  const activeWeek: Campus2026Week =
    CAMPUS_2026_WEEKS[activeChapterIdx] || CAMPUS_2026_WEEKS[0];
  const activeChapter: CourseChapter =
    ERGO_ARGENTINA_CHAPTERS[activeChapterIdx] || ERGO_ARGENTINA_CHAPTERS[0];
  const activeSlide =
    activeChapter.slides[Math.min(activeSlideIdx, activeChapter.slides.length - 1)] ||
    activeChapter.slides[0];
  const activeBooklet: CourseReadingBooklet =
    ERGO_READING_BOOKLETS[activeChapter.id] || ERGO_READING_BOOKLETS['u01_fundamentos_metodo'];

  const activeAudioScript = useMemo(() => {
    if (audioSource === 'full_week' && activeWeek.guionAudio) {
      return activeWeek.guionAudio;
    }
    return activeSlide.narrationScript;
  }, [audioSource, activeWeek.guionAudio, activeSlide.narrationScript]);

  const slideSentences = useMemo(
    () => splitPedagogicalSentences(activeAudioScript),
    [activeAudioScript],
  );

  // Suscripción Auth Firebase
  useEffect(() => {
    const unsub = subscribeAuthState((u) => {
      setUser(u);
      setAuthReady(true);
      if (!u) {
        setProfile(null);
        setQuizAttempts({});
        setCourseViewMode('campus');
      } else {
        void ensureStudentProfile(u).catch((err) => {
          setFirestoreError(err instanceof Error ? err.message : String(err));
        });
      }
    });
    return unsub;
  }, []);

  // Suscripción Perfil y Evaluaciones en Firestore
  const restoredNavRef = useRef<boolean>(false);
  useEffect(() => {
    if (!user) {
      restoredNavRef.current = false;
      return;
    }
    const unsubProfile = subscribeStudentProfile(
      user.uid,
      (p) => {
        setProfile(p);
        if (p && !restoredNavRef.current) {
          restoredNavRef.current = true;
          const idx = ERGO_ARGENTINA_CHAPTERS.findIndex((c) => c.id === p.lastChapterId);
          if (idx >= 0) {
            setActiveChapterIdx(idx);
            const ch = ERGO_ARGENTINA_CHAPTERS[idx];
            setActiveSlideIdx(Math.min(ch.slides.length - 1, Math.max(0, p.lastSlideIndex || 0)));
          }
        }
      },
      (err) => setFirestoreError(err.message),
    );
    const unsubQuizzes = subscribeQuizAttempts(
      user.uid,
      (map) => setQuizAttempts(map),
      (err) => setFirestoreError(err.message),
    );
    return () => {
      unsubProfile();
      unsubQuizzes();
    };
  }, [user]);

  // Inicializar voces del navegador para locución gratuita
  useEffect(() => {
    if (!isSpeechSynthesisSupported()) return;
    const refreshVoices = () => {
      const list = listSpanishVoices();
      setVoiceOptions(list);
      setSelectedVoiceURI((prev) => prev || list[0]?.voiceURI || '');
    };
    refreshVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', refreshVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', refreshVoices);
    };
  }, []);

  // Instancia del locutor pedagógico
  useEffect(() => {
    const inst = new PedagogicalCourseNarrator({
      onStateChange: (st) => setNarratorState(st),
    });
    narratorRef.current = inst;
    return () => {
      inst.stop(true);
      narratorRef.current = null;
    };
  }, []);

  useEffect(() => {
    narratorRef.current?.setRate(speechRate);
  }, [speechRate]);

  useEffect(() => {
    if (selectedVoiceURI) {
      narratorRef.current?.setVoiceURI(selectedVoiceURI);
    }
  }, [selectedVoiceURI]);

  // Detener o auto-narrar al cambiar de diapositiva o fuente de audio
  useEffect(() => {
    narratorRef.current?.stop();
    if (user && autoNarrateOnSlide && courseViewMode === 'classroom') {
      const timer = window.setTimeout(() => {
        narratorRef.current?.speakScript(activeAudioScript);
      }, 240);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [activeChapterIdx, activeSlideIdx, courseViewMode, autoNarrateOnSlide, user, activeAudioScript]);

  // Resetear o precargar examen de 10 preguntas al cambiar de semana
  useEffect(() => {
    const saved = quizAttempts[activeWeek.id];
    if (saved && Array.isArray(saved.selectedAnswers) && saved.selectedAnswers.length > 0) {
      const prefill: Record<string, number> = {};
      activeWeek.evaluacion.forEach((q, idx) => {
        if (typeof saved.selectedAnswers[idx] === 'number') {
          prefill[`${activeWeek.id}_q${q.n}`] = saved.selectedAnswers[idx];
        }
      });
      setSelectedAnswers(prefill);
      setQuizSubmitted(true);
    } else {
      setSelectedAnswers({});
      setQuizSubmitted(false);
    }
    setQuizSaveError(null);
  }, [activeWeek.id, activeWeek.evaluacion, quizAttempts]);

  const completedChapterIds = useMemo(() => {
    const validIds = new Set(CAMPUS_2026_WEEKS.map((c) => c.id));
    const set = new Set<string>(
      (profile?.completedChapterIds || []).filter((id) => validIds.has(id)),
    );
    Object.values(quizAttempts).forEach((att) => {
      if (att.passed && validIds.has(att.chapterId)) set.add(att.chapterId);
    });
    return Array.from(set);
  }, [profile?.completedChapterIds, quizAttempts]);

  const allChaptersPassed = completedChapterIds.length >= totalChapters;

  const averageQuizScore = useMemo(() => {
    const scores = CAMPUS_2026_WEEKS.map((c) => quizAttempts[c.id]?.score).filter(
      (s): s is number => typeof s === 'number',
    );
    if (scores.length === 0) return 0;
    return Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
  }, [quizAttempts]);

  const isTeacherUser =
    user?.email?.toLowerCase() === 'mauricioalejandropizarromunoz@gmail.com' ||
    profile?.role === 'instructor';

  // Lógica de desbloqueo semanal (1 capítulo por semana desde la inscripción)
  const getChapterUnlockStatus = (chapter: CourseChapter, chapterIdx: number) => {
    if (teacherMode || isTeacherUser) {
      return { isUnlocked: true, unlockDate: null, reason: 'Acceso docente' };
    }
    if (chapterIdx === 0) {
      return { isUnlocked: true, unlockDate: null, reason: 'Semana 1 inicial' };
    }

    const prevPassed = completedChapterIds.includes(CAMPUS_2026_WEEKS[chapterIdx - 1].id);
    const createdAtMs = profile?.createdAt?.toDate
      ? profile.createdAt.toDate().getTime()
      : Date.now();
    // Cada semana se libera a los 7 días de la anterior (Semana 2 a los 7 días, Semana 3 a los 14, etc.)
    const unlockTimeMs = createdAtMs + chapterIdx * 7 * 24 * 60 * 60 * 1000;
    const unlockDate = new Date(unlockTimeMs);
    const isTimeReached = Date.now() >= unlockTimeMs;

    const isUnlocked = isTimeReached && prevPassed;
    return {
      isUnlocked,
      unlockDate,
      reason: !prevPassed
        ? `Requiere aprobar la Unidad ${chapterIdx}`
        : !isTimeReached
          ? `Se habilita el ${unlockDate.toLocaleDateString('es-AR')}`
          : 'Disponible',
    };
  };

  const persistNavigation = (chapterId: string, slideIdx: number) => {
    if (!user) return;
    void updateStudentNavigation(user.uid, chapterId, slideIdx).catch(() => {});
  };

  const openClassroom = (chapterIdx: number, slideIdx = 0) => {
    const clampedCh = Math.max(0, Math.min(totalChapters - 1, chapterIdx));
    const ch = ERGO_ARGENTINA_CHAPTERS[clampedCh];
    const clampedSl = Math.max(0, Math.min(ch.slides.length - 1, slideIdx));
    setActiveChapterIdx(clampedCh);
    setActiveSlideIdx(clampedSl);
    setAudioSource('slide');
    setCourseViewMode('classroom');
    persistNavigation(ch.id, clampedSl);
  };

  const openReadingBooklet = (chapterIdx: number) => {
    const clampedCh = Math.max(0, Math.min(totalChapters - 1, chapterIdx));
    setActiveChapterIdx(clampedCh);
    setBookletTab('pdf');
    setCourseViewMode('reading_booklet');
    setReadBooklets((prev) => ({ ...prev, [CAMPUS_2026_WEEKS[clampedCh].id]: true }));
  };

  const openExamRoom = (chapterIdx: number) => {
    const clampedCh = Math.max(0, Math.min(totalChapters - 1, chapterIdx));
    setActiveChapterIdx(clampedCh);
    setCourseViewMode('exam_room');
    const chId = CAMPUS_2026_WEEKS[clampedCh].id;
    const att = quizAttempts[chId];
    if (att && Array.isArray(att.selectedAnswers) && att.selectedAnswers.length > 0) {
      const map: Record<string, number> = {};
      const wk = CAMPUS_2026_WEEKS[clampedCh];
      wk.evaluacion.forEach((q, idx) => {
        if (typeof att.selectedAnswers[idx] === 'number') {
          map[`${chId}_q${q.n}`] = att.selectedAnswers[idx];
        }
      });
      setSelectedAnswers(map);
      setQuizSubmitted(true);
    } else {
      setSelectedAnswers({});
      setQuizSubmitted(false);
    }
    setQuizSaveError(null);
  };

  const handleSlidePrev = () => {
    if (activeSlideIdx > 0) {
      const nextSlide = activeSlideIdx - 1;
      setActiveSlideIdx(nextSlide);
      persistNavigation(activeChapter.id, nextSlide);
    }
  };

  const handleSlideNext = () => {
    if (activeSlideIdx < activeChapter.slides.length - 1) {
      const nextSlide = activeSlideIdx + 1;
      setActiveSlideIdx(nextSlide);
      persistNavigation(activeChapter.id, nextSlide);
    }
  };

  // Handlers de Autenticación
  const handleEmailAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthFeedback(null);
    setAuthBusy(true);
    try {
      if (authMode === 'login') {
        await loginStudentWithEmail(emailInput, passwordInput);
      } else if (authMode === 'register') {
        if (nameInput.trim().length < 2) {
          setAuthFeedback({ type: 'error', text: 'Ingresá tu nombre y apellido completo.' });
          setAuthBusy(false);
          return;
        }
        await registerStudentWithEmail({
          email: emailInput,
          password: passwordInput,
          displayName: nameInput,
          province: provinceInput,
        });
      } else {
        await resetStudentPassword(emailInput);
        setAuthFeedback({
          type: 'info',
          text: 'Te enviamos un correo para restablecer tu contraseña. Revisá tu bandeja de entrada o spam.',
        });
      }
    } catch (err) {
      const parsed = formatFirebaseAuthErrorEs(err);
      setAuthFeedback({
        type: 'error',
        text: parsed.message,
        needsEmailEnableHelp: parsed.needsEmailProviderEnable,
      });
    } finally {
      setAuthBusy(false);
    }
  };

  const handleGoogleLogin = async () => {
    setAuthFeedback(null);
    setAuthBusy(true);
    try {
      await loginStudentWithGoogle();
    } catch (err) {
      const parsed = formatFirebaseAuthErrorEs(err);
      setAuthFeedback({ type: 'error', text: parsed.message });
    } finally {
      setAuthBusy(false);
    }
  };

  // Handler de corrección y guardado de Multiple Choice (10 preguntas por semana)
  const handleSubmitQuiz = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    const total = activeWeek.evaluacion.length;
    const answersArr = activeWeek.evaluacion.map(
      (q) => selectedAnswers[`${activeWeek.id}_q${q.n}`] ?? -1,
    );
    if (answersArr.some((a) => a < 0)) {
      setQuizSaveError('Respondé las 10 preguntas de la evaluación antes de calificar.');
      return;
    }

    setQuizSaveError(null);
    let correctCount = 0;
    activeWeek.evaluacion.forEach((q, idx) => {
      if (answersArr[idx] === q.correctIndex) correctCount += 1;
    });
    const score = Math.round((correctCount / total) * 100);
    const passed = score >= PASSING_PERCENT;

    setQuizSubmitted(true);
    setQuizSaving(true);
    try {
      await saveChapterQuizAttempt(
        user.uid,
        {
          chapterId: activeWeek.id,
          score,
          correctCount,
          totalQuestions: total,
          passed,
          selectedAnswers: answersArr,
        },
        completedChapterIds,
      );
    } catch (err) {
      setQuizSaveError(err instanceof Error ? err.message : 'Error al guardar la evaluación.');
    } finally {
      setQuizSaving(false);
    }
  };

  const handleRetakeQuiz = () => {
    setSelectedAnswers({});
    setQuizSubmitted(false);
    setQuizSaveError(null);
  };

  // =========================================================================
  // VISTA 0: ESTADO DE CARGA O LOGIN
  // =========================================================================
  if (!authReady) {
    return (
      <div className="max-w-[1200px] mx-auto px-4 py-16 flex flex-col items-center justify-center gap-3 text-center">
        <div className="w-8 h-8 rounded-full border-2 border-slate-300 border-t-sky-700 animate-spin" />
        <p className="text-xs font-semibold text-slate-700">Conectando con el Campus Virtual...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-[1100px] mx-auto px-4 py-6 sm:py-10 space-y-4">
        <CampusFileUploadModal
          isOpen={isUploadModalOpen}
          onClose={() => setIsUploadModalOpen(false)}
        />

        {/* BANNER TEMPORAL DE SUBIDA DIRECTA PREVIO A INGRESO */}
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-300 rounded-lg p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3 text-xs shadow-xs">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="p-1.5 rounded-md bg-amber-200 text-amber-900 shrink-0">
              <UploadCloud className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-amber-950">
                ¿Querés subir material complementario para el campus?
              </span>
              <p className="text-[11px] text-amber-900/80">
                Podés subir PDFs de cuadernillos, fotos de operarios y archivos JSON directamente al servidor sin necesidad de registrarte primero.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsUploadModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs cursor-pointer whitespace-nowrap transition-colors shadow-xs"
          >
            <UploadCloud className="w-4 h-4" />
            <span>Subir Archivos (Temporal: PDF · Fotos · JSON)</span>
          </button>
        </div>

        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-xs">
          {/* Columna Izquierda: Presentación Institucional */}
          <div className="lg:col-span-7 bg-slate-900 text-white p-6 sm:p-10 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-sky-950 border border-sky-800 text-sky-300 text-xs font-mono font-medium">
                <GraduationCap className="w-4 h-4 text-sky-400" />
                <span>Cátedra de Ergonomía Laboral Aplicada · República Argentina</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white leading-snug">
                Curso Online de Ergonomía Laboral y Selección de Métodos
              </h1>
              <p className="text-sm text-slate-300 leading-relaxed">
                Diseñado para estudiantes de tecnicaturas de Seguridad e Higiene, técnicos matriculados, licenciados e ingenieros. Un recorrido progresivo de 10 semanas desde cero, con cuadernillos de cátedra imprimibles, clases en diapositivas con locución oral pausada y evaluaciones semanales.
              </p>
            </div>

            <div className="space-y-2.5 text-xs text-slate-300 border-t border-slate-800 pt-6">
              <p className="font-semibold text-white uppercase tracking-wider text-[11px]">
                Marco Normativo y Pedagógico
              </p>
              <ul className="space-y-1.5 list-disc list-inside text-slate-400">
                <li>Axioma rector: Los peligros se identifican; los riesgos se evalúan (OSHA / SRT 886/15).</li>
                <li>Geometría fotogramétrica en Kinovea con prolongación de ejes anatómicos.</li>
                <li>RULA, OWAS, REBA, Ecuación NIOSH, Snook &amp; Ciriello, OCRA/JSI, TGBH y ROSA.</li>
                <li>1 capítulo por semana con desbloqueo progresivo y libreta de calificaciones.</li>
              </ul>
            </div>

            <p className="text-[11px] text-slate-400">
              Prof. Mauricio Alejandro Pizarro Muñoz · Cátedra y Autoría
            </p>
          </div>

          {/* Columna Derecha: Formulario de Acceso */}
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-center bg-white">
            <div className="max-w-sm w-full mx-auto space-y-6">
              <div className="flex border-b border-slate-200">
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('login');
                    setAuthFeedback(null);
                  }}
                  className={`flex-1 pb-2.5 text-xs font-semibold cursor-pointer border-b-2 transition-colors ${
                    authMode === 'login'
                      ? 'border-slate-900 text-slate-900'
                      : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Ingresar
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('register');
                    setAuthFeedback(null);
                  }}
                  className={`flex-1 pb-2.5 text-xs font-semibold cursor-pointer border-b-2 transition-colors ${
                    authMode === 'register'
                      ? 'border-slate-900 text-slate-900'
                      : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Crear cuenta
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('reset');
                    setAuthFeedback(null);
                  }}
                  className={`flex-1 pb-2.5 text-xs font-semibold cursor-pointer border-b-2 transition-colors ${
                    authMode === 'reset'
                      ? 'border-slate-900 text-slate-900'
                      : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Recuperar
                </button>
              </div>

              <form onSubmit={handleEmailAuthSubmit} className="space-y-4 text-xs">
                {authMode === 'register' && (
                  <>
                    <label className="block space-y-1">
                      <span className="font-medium text-slate-700">Nombre y Apellido completo</span>
                      <input
                        type="text"
                        required
                        maxLength={120}
                        value={nameInput}
                        onChange={(e) => setNameInput(e.target.value)}
                        placeholder="Ej. Lic. Laura Gómez"
                        className="w-full px-3 py-2 rounded border border-slate-300 text-slate-900 focus:outline-sky-700"
                      />
                    </label>

                    <label className="block space-y-1">
                      <span className="font-medium text-slate-700">Provincia (Argentina)</span>
                      <select
                        value={provinceInput}
                        onChange={(e) => setProvinceInput(e.target.value)}
                        className="w-full px-3 py-2 rounded border border-slate-300 bg-white text-slate-900"
                      >
                        {ARGENTINA_PROVINCES.map((prov) => (
                          <option key={prov} value={prov}>
                            {prov}
                          </option>
                        ))}
                      </select>
                    </label>
                  </>
                )}

                <label className="block space-y-1">
                  <span className="font-medium text-slate-700">Correo electrónico</span>
                  <input
                    type="email"
                    required
                    maxLength={200}
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="alumno@seguridadehigiene.com.ar"
                    className="w-full px-3 py-2 rounded border border-slate-300 text-slate-900 focus:outline-sky-700"
                  />
                </label>

                {authMode !== 'reset' && (
                  <label className="block space-y-1">
                    <span className="font-medium text-slate-700">Contraseña</span>
                    <input
                      type="password"
                      required
                      minLength={6}
                      maxLength={128}
                      value={passwordInput}
                      onChange={(e) => setPasswordInput(e.target.value)}
                      placeholder="Mínimo 6 caracteres"
                      className="w-full px-3 py-2 rounded border border-slate-300 text-slate-900 focus:outline-sky-700"
                    />
                  </label>
                )}

                {authFeedback && (
                  <div
                    className={`rounded border p-3 text-xs space-y-1.5 ${
                      authFeedback.type === 'error'
                        ? 'bg-red-50 border-red-200 text-red-900'
                        : 'bg-sky-50 border-sky-200 text-sky-900'
                    }`}
                  >
                    <p className="font-medium">{authFeedback.text}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={authBusy}
                  className="w-full py-2.5 px-4 rounded bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white font-semibold text-xs transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>
                    {authBusy
                      ? 'Procesando...'
                      : authMode === 'login'
                        ? 'Ingresar al Campus'
                        : authMode === 'register'
                          ? 'Crear Cuenta de Alumno'
                          : 'Enviar Enlace de Recuperación'}
                  </span>
                </button>
              </form>

              <div className="relative flex items-center py-1">
                <div className="flex-grow border-t border-slate-200" />
                <span className="px-3 text-[11px] text-slate-500">o continuar con</span>
                <div className="flex-grow border-t border-slate-200" />
              </div>

              <button
                type="button"
                disabled={authBusy}
                onClick={handleGoogleLogin}
                className="w-full py-2 px-4 rounded border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-60 text-slate-800 font-medium text-xs transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-sky-700" />
                <span>Acceder con Cuenta de Google</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const studentDisplayName = profile?.displayName || user.displayName || user.email || 'Alumno';
  const progressPct = Math.round((completedChapterIds.length / totalChapters) * 100);

  // =========================================================================
  // MODAL DE CERTIFICADO ACADÉMICO (SOLO DISPONIBLE AL GRADUARSE)
  // =========================================================================
  const renderCertificateModal = () => {
    if (!showCertificateModal) return null;
    return (
      <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
        <div className="bg-white border border-slate-300 rounded-lg max-w-3xl w-full p-6 sm:p-10 space-y-6 shadow-2xl relative my-8">
          <button
            type="button"
            onClick={() => setShowCertificateModal(false)}
            className="absolute top-4 right-4 p-1 rounded hover:bg-slate-100 text-slate-500 cursor-pointer"
            aria-label="Cerrar certificado"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="border-4 border-double border-slate-800 p-6 sm:p-8 space-y-6 text-center">
            <div className="flex justify-center">
              <div className="w-14 h-14 rounded-full bg-slate-900 text-amber-400 flex items-center justify-center border-2 border-amber-400 shadow-md">
                <GraduationCap className="w-8 h-8" />
              </div>
            </div>

            <div className="space-y-1.5">
              <p className="text-xs font-mono uppercase tracking-widest text-slate-600">
                República Argentina · Cátedra de Ergonomía Laboral Aplicada
              </p>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900">
                Certificado de Aprobación Académica
              </h2>
              <p className="text-xs text-slate-500">
                Bajo pautas de Ley 19.587, Dec. 351/79, Res. MTESS 295/03 y Res. SRT 886/15
              </p>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed max-w-xl mx-auto">
              Se deja constancia formal de que{' '}
              <strong className="text-slate-950 font-bold underline decoration-sky-700 underline-offset-4">
                {studentDisplayName}
              </strong>
              , domiciliado/a en la provincia de {profile?.province || 'Buenos Aires'}, ha cursado y aprobado satisfactoriamente las 10 unidades temáticas del programa con una calificación promedio general de{' '}
              <strong className="font-mono text-sky-950">{averageQuizScore}%</strong>.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-[11px] text-left border-t border-b border-slate-200 py-3 font-mono">
              {ERGO_ARGENTINA_CHAPTERS.map((ch) => {
                const att = quizAttempts[ch.id];
                return (
                  <div key={ch.id} className="bg-slate-50 p-1.5 rounded border border-slate-200">
                    <p className="font-bold text-slate-900 truncate">U{ch.number}. {ch.shortTitle}</p>
                    <p className="text-emerald-700 font-semibold">{att ? `${att.score}%` : '80%'}</p>
                  </div>
                );
              })}
            </div>

            <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-slate-200 text-xs">
              <div className="text-center sm:text-left space-y-0.5">
                <p className="text-slate-500">Fecha de emisión:</p>
                <p className="font-mono font-semibold text-slate-800">
                  {new Date().toLocaleDateString('es-AR')}
                </p>
              </div>

              <div className="text-center space-y-1">
                <div className="w-48 border-b border-slate-900 pb-1 mx-auto font-serif text-slate-800 font-semibold italic">
                  Prof. Mauricio A. Pizarro Muñoz
                </div>
                <p className="text-[11px] text-slate-600 font-medium">Titular de Cátedra &amp; Autor</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Imprimir / Guardar en PDF</span>
            </button>
            <button
              type="button"
              onClick={() => setShowCertificateModal(false)}
              className="px-4 py-2 rounded border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-medium cursor-pointer"
            >
              Cerrar
            </button>
          </div>
        </div>
      </div>
    );
  };

  // =========================================================================
  // VISTA 1: CAMPUS VIRTUAL ("MI CURSADA", CRONOGRAMA 10 SEMANAS Y CALIFICACIONES)
  // =========================================================================
  if (courseViewMode === 'campus') {
    return (
      <div className="max-w-[1200px] mx-auto px-3 sm:px-6 py-6 space-y-6">
        {renderCertificateModal()}
        <CampusFileUploadModal
          isOpen={isUploadModalOpen}
          onClose={() => setIsUploadModalOpen(false)}
        />

        {/* CABECERA DEL CAMPUS: BIENVENIDA + BARRA DE PROGRESO */}
        <div className="bg-white border border-slate-200 rounded-lg p-5 sm:p-6 space-y-4 shadow-xs">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1 max-w-2xl">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded bg-sky-100 text-sky-900 text-xs font-semibold">
                  Campus Virtual · Cohorte 2026
                </span>
                {isTeacherUser && (
                  <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 text-[11px] font-bold">
                    Profesor / Cátedra
                  </span>
                )}
              </div>
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
                Bienvenido/a, {studentDisplayName}
              </h1>
              <p className="text-xs text-slate-600">
                Provincia: {profile?.province || 'Buenos Aires'} · Programa Oficial de 10 Semanas
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Botón temporal de subida de archivos al campus */}
              <button
                type="button"
                onClick={() => setIsUploadModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs cursor-pointer shadow-sm border border-amber-600 transition-all"
                title="Subir archivos PDF, fotos o JSON para completar el campus"
              >
                <UploadCloud className="w-4 h-4 text-slate-950" />
                <span>Subir Archivos (Temporal)</span>
                <span className="px-1.5 py-0.2 rounded bg-amber-600 text-white text-[10px] font-mono uppercase font-bold">
                  PDF · Fotos · JSON
                </span>
              </button>

              {/* Interruptor Modo Docente para previsualización de todas las semanas */}
              {(isTeacherUser || profile?.role === 'instructor') && (
                <button
                  type="button"
                  onClick={() => setTeacherMode((v) => !v)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded border text-xs font-semibold cursor-pointer transition-colors ${
                    teacherMode
                      ? 'bg-amber-600 text-white border-amber-600'
                      : 'bg-slate-50 text-slate-700 border-slate-300 hover:bg-slate-100'
                  }`}
                  title="Desbloquear todas las semanas para auditoría o dictado en vivo"
                >
                  {teacherMode ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                  <span>{teacherMode ? 'Modo Docente: Desbloqueado' : 'Activar Desbloqueo Docente'}</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  narratorRef.current?.stop();
                  void logoutStudent();
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-medium cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Cerrar sesión</span>
              </button>
            </div>
          </div>

          {/* Barra de progreso global */}
          <div className="border-t border-slate-100 pt-4 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-700">Progreso Académico del Curso:</span>
              <span className="font-mono font-bold text-sky-900 tabular-nums">
                {completedChapterIds.length} de {totalChapters} unidades aprobadas ({progressPct}%)
                {averageQuizScore > 0 ? ` · Promedio: ${averageQuizScore}%` : ''}
              </span>
            </div>
            <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden border border-slate-200">
              <div
                className="bg-sky-700 h-full rounded-full transition-all duration-300"
                style={{ width: `${Math.max(4, progressPct)}%` }}
              />
            </div>
          </div>
        </div>

        {/* BANNER TEMPORAL DE CARGA DE MATERIAL DEL CAMPUS */}
        <div className="bg-gradient-to-r from-amber-50 via-orange-50 to-amber-100/60 border border-amber-300 rounded-lg p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs">
          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-lg bg-amber-200 text-amber-900 border border-amber-300 shrink-0">
              <UploadCloud className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-sm font-bold text-slate-950">
                  Carga de Material para Completar el Campus (Herramienta Temporal)
                </h3>
                <span className="px-2 py-0.5 rounded bg-amber-300 text-amber-950 text-[10px] font-mono font-bold uppercase">
                  Temporal Activo
                </span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed max-w-2xl">
                Subí aquí los <strong>cuadernillos de cátedra en PDF</strong>, <strong>fotografías de puestos y operarios</strong> (Kinovea / posturas) y <strong>archivos JSON</strong> (preguntas de evaluación, temarios o datos de cursada). Los archivos se guardan directamente en el servidor.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsUploadModalOpen(true)}
            className="px-4 py-2.5 rounded-md bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs cursor-pointer whitespace-nowrap transition-colors shadow-sm inline-flex items-center gap-2 shrink-0"
          >
            <UploadCloud className="w-4 h-4" />
            <span>Abrir Cargador de Archivos</span>
          </button>
        </div>

        {/* SECCIÓN 1: CRONOGRAMA ACADÉMICO DE 10 SEMANAS */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <h2 className="text-base font-bold text-slate-900">
                Cronograma de Cursada Semanal (1 Capítulo por Semana)
              </h2>
              <p className="text-xs text-slate-600">
                Cada semana accedés al Cuadernillo de Cátedra y a la Clase en Diapositivas. La evaluación semanal se habilita al completar la lectura.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ERGO_ARGENTINA_CHAPTERS.map((ch, idx) => {
              const att = quizAttempts[ch.id];
              const isPassed = completedChapterIds.includes(ch.id);
              const unlockStatus = getChapterUnlockStatus(ch, idx);
              const isUnlocked = unlockStatus.isUnlocked;

              return (
                <div
                  key={ch.id}
                  className={`bg-white border rounded-lg p-5 flex flex-col justify-between space-y-4 transition-all ${
                    isPassed
                      ? 'border-emerald-200 bg-emerald-50/20'
                      : isUnlocked
                        ? 'border-sky-300 shadow-xs ring-1 ring-sky-100'
                        : 'border-slate-200 opacity-75 bg-slate-50/50'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-mono font-bold text-slate-500">
                        SEMANA {String(ch.number).padStart(2, '0')}
                      </span>

                      {isPassed ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-emerald-200 bg-emerald-50 text-emerald-900 font-semibold text-[11px]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                          Aprobada ({att?.score}%)
                        </span>
                      ) : isUnlocked ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-sky-200 bg-sky-50 text-sky-900 font-semibold text-[11px]">
                          Disponible esta semana
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-slate-200 bg-slate-100 text-slate-700 font-medium text-[11px]">
                          <Lock className="w-3 h-3 text-slate-500" />
                          {unlockStatus.reason}
                        </span>
                      )}
                    </div>

                    <div>
                      <h3 className="text-sm font-bold text-slate-900 leading-snug">
                        {ch.title}
                      </h3>
                      <p className="text-xs text-slate-600 mt-0.5 line-clamp-2">
                        {ch.subtitle}
                      </p>
                    </div>

                    <p className="text-[11px] font-mono text-slate-500">
                      {ch.normativeTag} · {ch.durationLabel}
                    </p>
                  </div>

                  {/* Acciones pedagógicas de la semana */}
                  <div className="border-t border-slate-100 pt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <button
                      type="button"
                      disabled={!isUnlocked}
                      onClick={() => openReadingBooklet(idx)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-40 text-slate-800 font-medium cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-sky-700" />
                      <span>Cuadernillo de Cátedra</span>
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={!isUnlocked}
                        onClick={() => openClassroom(idx, 0)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-sky-800 hover:bg-sky-900 disabled:opacity-40 text-white font-semibold cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5" />
                        <span>Entrar a la Clase</span>
                      </button>

                      <button
                        type="button"
                        disabled={!isUnlocked}
                        onClick={() => openExamRoom(idx)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded border text-[11px] font-semibold cursor-pointer ${
                          isPassed
                            ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                            : 'border-slate-300 bg-white hover:bg-slate-50 text-slate-700'
                        }`}
                        title="Rendir o revisar la evaluación de 5 preguntas de esta unidad"
                      >
                        <HelpCircle className="w-3.5 h-3.5" />
                        <span>{isPassed ? 'Ver Examen' : 'Evaluación'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* SECCIÓN 2: LIBRETA UNIVERSITARIA DE CALIFICACIONES */}
        <div className="bg-white border border-slate-200 rounded-lg p-5 space-y-3">
          <div className="border-b border-slate-100 pb-2">
            <h2 className="text-sm font-bold text-slate-900">
              Libreta Universitaria de Calificaciones (Acta de Exámenes)
            </h2>
            <p className="text-xs text-slate-600">
              Calificación mínima de aprobación requerida en cada evaluación semanal: {PASSING_PERCENT}%.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-[11px] font-mono text-slate-500 uppercase">
                  <th className="py-2 pr-3">Semana</th>
                  <th className="py-2 pr-3">Módulo Temático</th>
                  <th className="py-2 pr-3">Normativa / Enfoque</th>
                  <th className="py-2 pr-3">Nota</th>
                  <th className="py-2 text-right">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {ERGO_ARGENTINA_CHAPTERS.map((ch) => {
                  const att = quizAttempts[ch.id];
                  const passed = Boolean(att?.passed);
                  return (
                    <tr key={ch.id} className="hover:bg-slate-50">
                      <td className="py-2.5 pr-3 font-mono font-bold text-slate-700">
                        S{String(ch.number).padStart(2, '0')}
                      </td>
                      <td className="py-2.5 pr-3 font-semibold text-slate-900">
                        {ch.title}
                      </td>
                      <td className="py-2.5 pr-3 text-slate-500 font-mono text-[11px]">
                        {ch.normativeTag}
                      </td>
                      <td className="py-2.5 pr-3 font-mono tabular-nums font-bold">
                        {att ? (
                          <span className={passed ? 'text-emerald-700' : 'text-amber-700'}>
                            {att.score}% ({att.correctCount}/{att.totalQuestions})
                          </span>
                        ) : (
                          <span className="text-slate-400 font-normal">Pendiente</span>
                        )}
                      </td>
                      <td className="py-2.5 text-right">
                        {passed ? (
                          <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold text-[11px]">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Aprobada
                          </span>
                        ) : (
                          <span className="text-slate-500 text-[11px]">En cursada</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* SECCIÓN 3: CERTIFICACIÓN FINAL (SEPARADA Y DISPONIBLE AL FINAL) */}
        <div className="bg-slate-900 text-white rounded-lg p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl text-center sm:text-left">
            <div className="inline-flex items-center gap-1.5 text-amber-300 font-mono text-xs font-semibold">
              <Award className="w-4 h-4 text-amber-400" />
              <span>Certificación Oficial de Ergonomía Laboral Aplicada</span>
            </div>
            <h3 className="text-lg font-bold text-white">
              Emisión del Certificado Académico
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              {allChaptersPassed
                ? '¡Felicitaciones! Has completado y aprobado las 10 unidades del curso con éxito. Tu certificado con firma y membrete académico se encuentra disponible.'
                : `Para habilitar el certificado final debés aprobar las ${totalChapters} evaluaciones semanales con al menos ${PASSING_PERCENT}%. Llevás ${completedChapterIds.length} aprobadas.`}
            </p>
          </div>

          <button
            type="button"
            disabled={!allChaptersPassed}
            onClick={() => setShowCertificateModal(true)}
            className="px-5 py-3 rounded bg-amber-500 hover:bg-amber-400 disabled:opacity-40 disabled:hover:bg-amber-500 text-slate-950 font-bold text-xs cursor-pointer whitespace-nowrap transition-colors shadow-md flex items-center gap-2"
          >
            <GraduationCap className="w-4 h-4" />
            <span>{allChaptersPassed ? 'Ver / Imprimir Certificado' : 'Certificado Bloqueado'}</span>
          </button>
        </div>
      </div>
    );
  }

  // =========================================================================
  // VISTA 2: CUADERNILLO DE CÁTEDRA SEMANAL (PDF OFICIAL + LECTURA)
  // =========================================================================
  if (courseViewMode === 'reading_booklet') {
    const currentWeekInfo = CAMPUS_2026_WEEKS[activeChapterIdx] || CAMPUS_2026_WEEKS[0];
    return (
      <div className="max-w-[1000px] mx-auto px-4 py-6 space-y-6">
        <CampusFileUploadModal
          isOpen={isUploadModalOpen}
          onClose={() => setIsUploadModalOpen(false)}
        />

        {/* Barra superior del lector */}
        <div className="bg-white border border-slate-200 rounded-lg p-3 sm:p-4 flex flex-wrap items-center justify-between gap-3 shadow-xs">
          <button
            type="button"
            onClick={() => setCourseViewMode('campus')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Volver a Mi Cursada</span>
          </button>

          <span className="text-xs font-mono font-bold text-slate-700">
            Cuadernillo Oficial 2026 · Semana {activeChapter.number} de {totalChapters}
          </span>

          <div className="flex items-center gap-2">
            <a
              href={currentWeekInfo.cuadernilloPdfUrl}
              download={currentWeekInfo.cuadernilloPdfFileName}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold cursor-pointer transition-colors shadow-xs"
              title="Descargar Cuadernillo PDF oficial"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Descargar PDF ({currentWeekInfo.cuadernilloPdfSizeLabel})</span>
            </a>

            <button
              type="button"
              onClick={() => setIsUploadModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold cursor-pointer border border-amber-600 transition-colors shadow-xs"
              title="Subir archivos (PDF, fotos, JSON)"
            >
              <UploadCloud className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Subir Material</span>
            </button>

            <button
              type="button"
              onClick={() => openClassroom(activeChapterIdx, 0)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-sky-700 hover:bg-sky-800 text-white text-xs font-semibold cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Ir a Diapositivas</span>
            </button>
          </div>
        </div>

        {/* Panel limpio de acceso y descarga al Cuadernillo PDF oficial de la Cohorte 2026 */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-sky-950 text-white rounded-lg p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md border border-slate-700">
          <div className="space-y-2 text-center sm:text-left">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 font-mono text-xs font-bold border border-amber-500/30">
              <FileText className="w-4 h-4 text-amber-400" />
              <span>Cuadernillo Oficial de Cátedra · Semana {activeChapter.number}</span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-white">
              {currentWeekInfo.cuadernilloPdfFileName}
            </h2>
            <p className="text-xs text-slate-300 max-w-xl leading-relaxed">
              Documento oficial de estudio (Cohorte 2026) con {currentWeekInfo.cuadernilloPdfSizeLabel}. Descargalo o abrilo en pantalla completa para una lectura cómoda sin restricciones.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={currentWeekInfo.cuadernilloPdfUrl}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 rounded bg-sky-700 hover:bg-sky-600 text-white font-bold text-xs transition-colors shadow-sm inline-flex items-center gap-2"
            >
              <span>Abrir PDF ↗</span>
            </a>
            <a
              href={currentWeekInfo.cuadernilloPdfUrl}
              download={currentWeekInfo.cuadernilloPdfFileName}
              className="px-4 py-2.5 rounded bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-colors shadow-sm inline-flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              <span>Descargar ({currentWeekInfo.cuadernilloPdfSizeLabel})</span>
            </a>
          </div>
        </div>

        {/* Selector de modo de lectura del Cuadernillo */}
        <div className="flex flex-wrap border-b border-slate-200 gap-2 bg-slate-100 p-1.5 rounded-lg">
          <button
            type="button"
            onClick={() => setBookletTab('pdf')}
            className={`flex-1 min-w-[200px] flex items-center justify-center gap-2 py-2 px-3 rounded-md text-xs font-bold transition-all cursor-pointer ${
              bookletTab === 'pdf'
                ? 'bg-white text-sky-950 shadow-xs border border-slate-200'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
            }`}
          >
            <FileText className="w-4 h-4 text-sky-700" />
            <span>Documento PDF Oficial (Lectura Completa)</span>
          </button>
          <button
            type="button"
            onClick={() => setBookletTab('notes')}
            className={`flex-1 min-w-[200px] flex items-center justify-center gap-2 py-2 px-3 rounded-md text-xs font-bold transition-all cursor-pointer ${
              bookletTab === 'notes'
                ? 'bg-white text-sky-950 shadow-xs border border-slate-200'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
            }`}
          >
            <BookOpen className="w-4 h-4 text-emerald-700" />
            <span>Guía Resumen y Tablas de Cátedra</span>
          </button>
          <button
            type="button"
            onClick={() => setBookletTab('figures')}
            className={`flex-1 min-w-[200px] flex items-center justify-center gap-2 py-2 px-3 rounded-md text-xs font-bold transition-all cursor-pointer ${
              bookletTab === 'figures'
                ? 'bg-white text-sky-950 shadow-xs border border-slate-200'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
            }`}
          >
            <ImageIcon className="w-4 h-4 text-amber-600" />
            <span>Figuras y Láminas ({currentWeekInfo.imagenes.length})</span>
          </button>
        </div>

        {/* PESTAÑA 1: VISOR NATIVO DE PDF OFICIAL */}
        {bookletTab === 'pdf' && (
          <div className="bg-white border border-slate-300 rounded-lg overflow-hidden shadow-sm space-y-0">
            <div className="bg-slate-900 text-white px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                <span className="font-mono font-semibold">
                  {currentWeekInfo.cuadernilloPdfFileName}
                </span>
                <span className="text-slate-400">·</span>
                <span className="text-slate-300">{currentWeekInfo.cuadernilloPdfSizeLabel}</span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={currentWeekInfo.cuadernilloPdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded font-semibold inline-flex items-center gap-1.5 border border-slate-700 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-sky-400" />
                  <span>Pantalla Completa ↗</span>
                </a>
                <a
                  href={currentWeekInfo.cuadernilloPdfUrl}
                  download={currentWeekInfo.cuadernilloPdfFileName}
                  className="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-600 text-white rounded font-semibold inline-flex items-center gap-1.5 transition-colors shadow-xs"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Descargar PDF</span>
                </a>
              </div>
            </div>

            <div className="w-full bg-slate-100 min-h-[750px] relative">
              <iframe
                src={currentWeekInfo.cuadernilloPdfUrl}
                title={currentWeekInfo.cuadernilloPdfFileName}
                className="w-full h-[850px] border-0"
              />
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
              <p>
                Documento oficial verificado en el servidor ({currentWeekInfo.cuadernilloPdfSizeLabel}).
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setReadBooklets((prev) => ({ ...prev, [activeChapter.id]: true }));
                    setCourseViewMode('campus');
                  }}
                  className="px-4 py-2 rounded bg-slate-900 hover:bg-slate-800 text-white font-semibold cursor-pointer"
                >
                  Completar Lectura y Volver al Campus
                </button>
                <button
                  type="button"
                  onClick={() => openClassroom(activeChapterIdx, 0)}
                  className="px-4 py-2 rounded bg-sky-700 hover:bg-sky-800 text-white font-semibold cursor-pointer"
                >
                  Iniciar Clase en Diapositivas →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* PESTAÑA 2: CONTENIDO ACADÉMICO Y NOTAS DE CÁTEDRA */}
        {bookletTab === 'notes' && (
          <article className="bg-white border border-slate-300 rounded-lg p-6 sm:p-12 space-y-8 shadow-sm text-slate-900 leading-relaxed font-serif">
            {/* Encabezado formal de Cátedra */}
            <header className="border-b-2 border-slate-900 pb-5 space-y-2 text-left">
              <p className="text-xs font-mono tracking-wider uppercase text-slate-600 font-sans">
                {activeBooklet.authorHeader}
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold font-serif text-slate-950">
                Unidad {activeChapter.number}: {activeBooklet.title}
              </h1>
              <p className="text-xs font-mono text-slate-600 font-sans">
                {activeBooklet.normativeHeader}
              </p>
            </header>

            {/* Caja del Axioma Rector (Peligros vs Riesgos) */}
            <div className="bg-sky-50/70 border border-sky-200 p-4 rounded-lg font-sans text-xs sm:text-[13px] text-sky-950 space-y-2 print:break-inside-avoid">
              <p className="font-bold uppercase tracking-wider text-[11px] text-sky-900">
                Axioma de Cátedra y Normas OSHA / SRT 886/15
              </p>
              <p className="leading-relaxed whitespace-pre-line">{activeBooklet.axiomBox}</p>
            </div>

            {/* Aclaración pericial sobre Kinovea */}
            {activeBooklet.kinoveaNote && (
              <div className="bg-amber-50/70 border border-amber-200 p-4 rounded-lg font-sans text-xs text-amber-950 space-y-1 print:break-inside-avoid">
                <p className="font-bold text-[11px] uppercase tracking-wider text-amber-900">
                  Aclaración sobre Medición de Ángulos en RULA / REBA
                </p>
                <p className="leading-relaxed">{activeBooklet.kinoveaNote}</p>
              </div>
            )}

            {/* Resumen Ejecutivo */}
            <div className="space-y-2">
              <h2 className="text-lg font-bold font-sans text-slate-900 border-b border-slate-200 pb-1">
                Introducción y Enfoque del Puesto
              </h2>
              <p className="text-sm text-slate-800 leading-relaxed">
                {activeBooklet.executiveSummary}
              </p>
            </div>

            {/* Trastornos que previene */}
            <div className="bg-slate-50 border border-slate-200 p-4 rounded-lg font-sans text-xs text-slate-800 space-y-1.5 print:break-inside-avoid">
              <p className="font-bold text-slate-900">
                Trastornos Musculoesqueléticos (TME) que se buscan prevenir:
              </p>
              <p className="leading-relaxed">{activeBooklet.disordersPrevented}</p>
            </div>

            {/* Secciones desarrolladas con láminas 3D del libro, fotografías reales y tablas */}
            <div className="space-y-8 pt-2">
              {activeBooklet.sections.map((sec, sIdx) => {
                const paragraphs = sec.content.split(/\n\n+/).filter(Boolean);
                const workerPhotoUrl = sec.photoKey ? BOOKLET_WORKER_PHOTOS[sec.photoKey] : null;
                return (
                  <section key={sIdx} className="space-y-4 border-t border-slate-100 pt-5 first:border-t-0 first:pt-0">
                    <h3 className="text-base sm:text-lg font-bold font-sans text-slate-950">
                      {sec.subtitle}
                    </h3>

                    {/* Párrafos estructurados */}
                    <div className="space-y-3">
                      {paragraphs.map((para, pIdx) => {
                        const isCalcBlock =
                          /^(Enunciado|Resolución|Paso \d|Dictamen|Medidas|Fórmulas|1\)|2\)|3\)|4\)|5\)|Cálculo)/i.test(
                            para.trim(),
                          );
                        return isCalcBlock ? (
                          <div
                            key={pIdx}
                            className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 sm:p-4 font-sans text-xs sm:text-[13px] text-slate-800 leading-relaxed whitespace-pre-line print:break-inside-avoid"
                          >
                            {para}
                          </div>
                        ) : (
                          <p key={pIdx} className="text-sm text-slate-800 leading-relaxed whitespace-pre-line">
                            {para}
                          </p>
                        );
                      })}
                    </div>

                    {/* Fotografía técnica de trabajador en planta si aplica */}
                    {workerPhotoUrl && (
                      <figure className="my-3 border border-slate-200 rounded-lg overflow-hidden bg-slate-950 font-sans max-w-2xl print:break-inside-avoid">
                        <img
                          src={workerPhotoUrl}
                          alt={sec.photoCaption || sec.subtitle}
                          className="w-full max-h-80 object-contain mx-auto bg-slate-950"
                        />
                        {sec.photoCaption && (
                          <figcaption className="px-3.5 py-2 bg-slate-900 text-slate-200 text-[11px] leading-snug">
                            {sec.photoCaption}
                          </figcaption>
                        )}
                      </figure>
                    )}

                    {/* Lámina visual con figuras 3D de referencia o esquema normativo */}
                    {sec.visualPlateId && <CourseVisualPlate plateId={sec.visualPlateId} />}

                    {/* Figuras posturales complementarias del libro de referencia */}
                    {sec.bookFigures && sec.bookFigures.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-3 font-sans print:break-inside-avoid">
                        {sec.bookFigures.map((bf, bfIdx) => (
                          <figure
                            key={bfIdx}
                            className="border border-slate-200 rounded-lg overflow-hidden bg-white flex flex-col justify-between"
                          >
                            <div className="p-3 flex items-center justify-center bg-white">
                              <img
                                src={bf.src}
                                alt={bf.caption}
                                className="max-h-48 w-auto object-contain"
                              />
                            </div>
                            <figcaption className="px-3 py-2 bg-slate-50 border-t border-slate-200 text-[11px] text-slate-700 leading-snug">
                              {bf.caption}
                            </figcaption>
                          </figure>
                        ))}
                      </div>
                    )}

                    {/* Tabla de referencia normativa */}
                    {sec.referenceTable && <BookletReferenceTable table={sec.referenceTable} />}

                    {sec.bulletPoints && sec.bulletPoints.length > 0 && (
                      <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-[13px] text-slate-700 font-sans pl-2">
                        {sec.bulletPoints.map((bp, bIdx) => (
                          <li key={bIdx} className="leading-relaxed">
                            {bp}
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                );
              })}
            </div>

            {/* Lista de Comprobación en Campo */}
            <div className="border-t border-slate-200 pt-6 space-y-3 font-sans">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider text-xs">
                Checklist para la Auditoría en Planta / Puesto Real
              </h3>
              <ul className="space-y-2 text-xs text-slate-700">
                {activeBooklet.fieldChecklist.map((chk, cIdx) => (
                  <li key={cIdx} className="flex items-start gap-2 bg-slate-50 p-2.5 rounded border border-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{chk}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Pie del cuadernillo */}
            <footer className="border-t border-slate-200 pt-6 flex flex-wrap items-center justify-between gap-3 text-xs font-sans text-slate-600">
              <button
                type="button"
                onClick={() => {
                  setReadBooklets((prev) => ({ ...prev, [activeChapter.id]: true }));
                  setCourseViewMode('campus');
                }}
                className="px-4 py-2 rounded bg-slate-900 hover:bg-slate-800 text-white font-semibold cursor-pointer"
              >
                Completar Lectura y Volver al Campus
              </button>

              <button
                type="button"
                onClick={() => openClassroom(activeChapterIdx, 0)}
                className="px-4 py-2 rounded bg-sky-700 hover:bg-sky-800 text-white font-semibold cursor-pointer"
              >
                Iniciar Clase en Diapositivas →
              </button>
            </footer>
          </article>
        )}

        {/* PESTAÑA 3: GALERÍA DE FIGURAS Y LÁMINAS TÉCNICAS */}
        {bookletTab === 'figures' && (
          <div className="bg-white border border-slate-300 rounded-lg p-6 space-y-6 shadow-sm">
            <div className="border-b border-slate-200 pb-3 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Láminas e Ilustraciones Técnicas de la Unidad {activeChapter.number}
                </h3>
                <p className="text-xs text-slate-500">
                  {currentWeekInfo.imagenes.length} figuras oficiales registradas en el corpus de cátedra.
                </p>
              </div>
            </div>

            {currentWeekInfo.imagenes.length === 0 ? (
              <div className="text-center py-12 text-slate-400 text-xs">
                No hay figuras adicionales registradas para esta unidad en particular.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {currentWeekInfo.imagenes.map((img, iIdx) => (
                  <div
                    key={iIdx}
                    onClick={() => setLightboxImage(img)}
                    className="border border-slate-200 rounded-lg overflow-hidden bg-slate-50 hover:border-sky-400 transition-colors cursor-pointer group flex flex-col justify-between"
                  >
                    <div className="p-3 bg-white flex items-center justify-center min-h-[160px] max-h-[220px] overflow-hidden">
                      <img
                        src={img.url}
                        alt={img.pie}
                        className="max-h-[180px] w-auto object-contain group-hover:scale-105 transition-transform"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-2.5 bg-slate-50 border-t border-slate-200 text-[11px] text-slate-700 leading-snug">
                      <p className="font-semibold text-slate-900 line-clamp-2">{img.pie}</p>
                      <p className="text-[10px] font-mono text-slate-400 mt-1">{img.archivo}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Modal Lightbox de Imagen si se selecciona alguna figura */}
        {lightboxImage && (
          <div
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setLightboxImage(null)}
          >
            <div
              className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-3 bg-slate-900 text-white flex items-center justify-between text-xs">
                <span className="font-semibold truncate max-w-lg">{lightboxImage.pie}</span>
                <button
                  type="button"
                  onClick={() => setLightboxImage(null)}
                  className="p-1 hover:bg-slate-800 rounded text-slate-300 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-4 bg-slate-950 flex items-center justify-center overflow-auto max-h-[75vh]">
                <img
                  src={lightboxImage.url}
                  alt={lightboxImage.pie}
                  className="max-h-[70vh] w-auto object-contain"
                />
              </div>
              <div className="p-3 bg-slate-100 border-t border-slate-200 text-xs text-slate-700 flex items-center justify-between">
                <span className="font-mono text-slate-500">{lightboxImage.archivo}</span>
                <a
                  href={lightboxImage.url}
                  download={lightboxImage.archivo}
                  className="px-3 py-1 bg-sky-700 hover:bg-sky-800 text-white rounded font-semibold inline-flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Descargar Imagen</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // VISTA 3: AULA VIRTUAL (SLIDE PLAYER: 1 PANTALLA LIMPIA CON AUDIO)
  // =========================================================================
  if (courseViewMode === 'classroom') {
    const currentSlideNum = activeSlideIdx + 1;
    const totalSlidesInUnit = activeChapter.slides.length;
    const currentInterspersed = activeSlide.interspersedQuestion;
    const selectedInterspersedIdx = currentInterspersed ? interspersedAnswers[currentInterspersed.id] : undefined;
    const mustAnswerInterspersedToAdvance =
      Boolean(currentInterspersed && selectedInterspersedIdx === undefined);

    return (
      <div className="max-w-[1140px] mx-auto px-3 sm:px-6 py-4 space-y-4">
        <CampusFileUploadModal
          isOpen={isUploadModalOpen}
          onClose={() => setIsUploadModalOpen(false)}
        />

        {/* BARRA SUPERIOR DEL AULA: VOLVER AL CAMPUS | UNIDAD XX | DIAPOSITIVA X/Y */}
        <div className="bg-white border border-slate-200 rounded-lg px-4 py-2.5 flex items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                narratorRef.current?.stop();
                setCourseViewMode('campus');
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Campus</span>
            </button>

            <span className="text-slate-300">|</span>

            <span className="text-xs font-bold text-slate-900 truncate max-w-[260px] sm:max-w-md">
              Unidad {String(activeChapter.number).padStart(2, '0')}: {activeChapter.shortTitle}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsUploadModalOpen(true)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold cursor-pointer border border-amber-600 transition-colors shadow-xs"
              title="Subir archivos (PDF, fotos, JSON)"
            >
              <UploadCloud className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Subir Material</span>
            </button>

            <button
              type="button"
              onClick={() => openReadingBooklet(activeChapterIdx)}
              className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-medium cursor-pointer"
              title="Abrir cuadernillo de lectura completo"
            >
              <BookOpen className="w-3.5 h-3.5 text-sky-700" />
              <span>Cuadernillo</span>
            </button>

            <span className="text-xs font-mono tabular-nums text-slate-600 bg-slate-100 px-2 py-1 rounded">
              Diapositiva {currentSlideNum} de {totalSlidesInUnit}
            </span>
          </div>
        </div>

        {/* CONTENEDOR DE LA DIAPOSITIVA: ENTRA COMPLETA EN PANTALLA */}
        <div className="bg-white border border-slate-200 rounded-lg p-5 sm:p-7 space-y-5 shadow-xs">
          {/* Encabezado de la diapositiva */}
          <div className="space-y-1">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-sky-700">
                {activeSlide.stepTag}
              </span>
              <span className="text-[11px] text-slate-500 font-mono">
                {activeChapter.normativeTag}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
              {activeSlide.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">{activeSlide.subtitle}</p>
          </div>

          {/* Axioma de Cátedra destacado si aplica */}
          {activeSlide.axiomCallout && (
            <div className="bg-sky-50/80 border border-sky-200 p-3 rounded-lg text-xs text-sky-950 font-medium leading-relaxed">
              {activeSlide.axiomCallout}
            </div>
          )}

          {/* Grilla visual central: recurso visual protagonista + síntesis docente */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Elemento visual protagonista (Lámina limpia, fotografía técnica, tabla o ejemplo resuelto) */}
            <div className="lg:col-span-7 space-y-3">
              {activeSlide.photoAsset && (
                <AnnotatedCourseMedia
                  src={activeSlide.photoAsset.src}
                  alt={activeSlide.photoAsset.alt}
                  caption={activeSlide.photoAsset.caption}
                  annotationKind={activeSlide.photoAsset.annotationKind}
                  biomechLoadKg={biomechLoadKg}
                  biomechDistCm={biomechDistCm}
                />
              )}

              {activeSlide.avatar3DPresets && activeSlide.avatar3DPresets.length > 0 && (
                <CourseAvatar3DViewport
                  title={`${activeChapter.shortTitle} · Lámina Postural`}
                  presets={activeSlide.avatar3DPresets}
                  defaultCameraView={activeSlide.avatarDefaultView || 'left'}
                  allowInteractiveSliders={Boolean(activeSlide.allow3DSliders)}
                  passiveMode={true}
                  showProlongationHighlight={Boolean(activeSlide.showProlongationHighlight)}
                  externalBoxDistCm={activeChapter.id === 'u03_biomecanica_l5s1' ? biomechDistCm : undefined}
                />
              )}

              {activeSlide.interactiveLab && (
                <CourseInteractiveLab
                  kind={activeSlide.interactiveLab}
                  biomechLoadKg={biomechLoadKg}
                  biomechDistCm={biomechDistCm}
                  onChangeBiomechLoad={setBiomechLoadKg}
                  onChangeBiomechDist={setBiomechDistCm}
                />
              )}

              {activeSlide.formulaOrTable && (
                <div className="border border-slate-200 rounded-lg overflow-hidden bg-white text-xs">
                  <div className="bg-slate-900 text-white px-3.5 py-2 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-bold">{activeSlide.formulaOrTable.title}</span>
                    <span className="font-mono text-[11px] text-sky-300">{activeSlide.formulaOrTable.formula}</span>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {activeSlide.formulaOrTable.rows.map((row, rIdx) => (
                      <div key={rIdx} className="px-3.5 py-2 grid grid-cols-1 sm:grid-cols-12 gap-1.5 items-center">
                        <span className="sm:col-span-4 font-semibold text-slate-900">{row.label}</span>
                        <span className="sm:col-span-4 font-mono tabular-nums text-sky-900 font-semibold">{row.value}</span>
                        <span className="sm:col-span-4 text-slate-600">{row.riskNote}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeSlide.workedExample && (
                <div className="border border-slate-200 rounded-lg overflow-hidden bg-white text-xs">
                  <div className="bg-slate-900 text-white px-3.5 py-2">
                    <p className="font-bold">{activeSlide.workedExample.title}</p>
                    <p className="text-[11px] text-slate-300 mt-0.5">{activeSlide.workedExample.scenario}</p>
                  </div>
                  <div className="p-3.5 space-y-2.5">
                    {activeSlide.workedExample.steps.map((st, sIdx) => (
                      <div key={sIdx} className="bg-slate-50 border border-slate-200 rounded p-2.5 space-y-1.5">
                        <p className="font-bold text-slate-900">{st.stepTitle}</p>
                        <p className="font-mono text-[11px] text-slate-700 leading-relaxed">{st.calculation}</p>
                        {st.cells && st.cells.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {st.cells.map((c, cIdx) => (
                              <span
                                key={cIdx}
                                className={`px-2 py-0.5 rounded border text-[10.5px] font-mono tabular-nums ${
                                  c.active
                                    ? 'bg-sky-800 text-white border-sky-800 font-bold'
                                    : 'bg-white text-slate-700 border-slate-200'
                                }`}
                              >
                                {c.label}: {c.score}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                    <div className="bg-amber-50 border border-amber-200 rounded p-2.5 text-amber-950 font-semibold">
                      {activeSlide.workedExample.conclusion}
                    </div>
                    <div className="bg-emerald-50 border border-emerald-200 rounded p-2.5 text-emerald-950">
                      <strong>Impacto Planilla 4:</strong> {activeSlide.workedExample.redesignImpact}
                    </div>
                  </div>
                </div>
              )}

              {activeSlide.redesignComparison && (
                <div className="border border-slate-200 rounded-lg overflow-hidden bg-white text-xs">
                  <div className="bg-slate-900 text-white px-3.5 py-2 font-bold">
                    {activeSlide.redesignComparison.title}
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-[11px] tabular-nums">
                      <thead>
                        <tr className="bg-slate-100 border-b border-slate-200 text-slate-700">
                          <th className="px-3 py-2">Variable</th>
                          <th className="px-3 py-2">{activeSlide.redesignComparison.beforeLabel}</th>
                          <th className="px-3 py-2">{activeSlide.redesignComparison.afterLabel}</th>
                          <th className="px-3 py-2">Mejora</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {activeSlide.redesignComparison.metrics.map((m, mIdx) => (
                          <tr key={mIdx}>
                            <td className="px-3 py-2 font-semibold text-slate-900">{m.factor}</td>
                            <td className="px-3 py-2 text-red-800 bg-red-50/50 font-mono">{m.beforeVal}</td>
                            <td className="px-3 py-2 text-emerald-800 bg-emerald-50/50 font-mono font-bold">{m.afterVal}</td>
                            <td className="px-3 py-2 text-slate-700">{m.improvement}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>

            {/* Puntos sintéticos docentes (2 a 3 conceptos limpios) */}
            <div className="lg:col-span-5 space-y-3.5">
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-3 text-xs">
                <p className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">
                  Conceptos Clave de la Pantalla
                </p>
                <div className="space-y-2.5 divide-y divide-slate-200">
                  {activeSlide.keyPoints.map((kp, kIdx) => (
                    <div key={kp.heading} className={kIdx > 0 ? 'pt-2.5' : ''}>
                      <h4 className="font-bold text-slate-900">{kp.heading}</h4>
                      <p className="text-slate-700 mt-0.5 leading-relaxed">{kp.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Locución y Guion de Cátedra de la Diapositiva */}
              <div className="bg-sky-50/70 border border-sky-200 rounded-lg p-4 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 font-bold text-sky-950 text-[11px] uppercase tracking-wider">
                    <Volume2 className="w-3.5 h-3.5 text-sky-700" />
                    <span>Locución y Explicación Docente</span>
                  </div>
                  {narratorState.status === 'idle' && (
                    <button
                      type="button"
                      onClick={() => narratorRef.current?.speakScript(activeSlide.narrationScript)}
                      className="text-[11px] font-semibold text-sky-700 hover:text-sky-900 underline cursor-pointer"
                    >
                      Escuchar
                    </button>
                  )}
                </div>
                <p className="text-slate-800 leading-relaxed text-xs italic font-serif">
                  «{activeSlide.narrationScript}»
                </p>
              </div>

              {/* Pregunta intercalada de validación de criterio si existe en la diapositiva */}
              {currentInterspersed && (
                <div className="bg-white border-2 border-sky-600 rounded-lg p-4 space-y-3 text-xs shadow-xs">
                  <div className="flex items-center gap-1.5 text-sky-800 font-bold">
                    <HelpCircle className="w-4 h-4 text-sky-700" />
                    <span>Pregunta de Criterio Docente</span>
                  </div>
                  <p className="font-medium text-slate-900 leading-snug">
                    {currentInterspersed.question}
                  </p>
                  <div className="space-y-1.5">
                    {currentInterspersed.options.map((opt, oIdx) => {
                      const isChosen = selectedInterspersedIdx === oIdx;
                      const hasAnswered = selectedInterspersedIdx !== undefined;
                      const isCorrect = oIdx === currentInterspersed.correctIndex;
                      let btnCls = 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800';
                      if (hasAnswered) {
                        if (isCorrect) {
                          btnCls = 'bg-emerald-50 border-emerald-400 text-emerald-950 font-semibold';
                        } else if (isChosen) {
                          btnCls = 'bg-amber-50 border-amber-300 text-amber-950';
                        } else {
                          btnCls = 'bg-slate-50 border-slate-200 text-slate-400 opacity-60';
                        }
                      }
                      return (
                        <button
                          key={oIdx}
                          type="button"
                          disabled={hasAnswered}
                          onClick={() => {
                            setInterspersedAnswers((prev) => ({
                              ...prev,
                              [currentInterspersed.id]: oIdx,
                            }));
                          }}
                          className={`w-full text-left p-2.5 rounded border text-xs cursor-pointer transition-colors leading-relaxed ${btnCls}`}
                        >
                          <strong className="font-mono mr-1.5">
                            {String.fromCharCode(65 + oIdx)})
                          </strong>
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {selectedInterspersedIdx !== undefined && (
                    <div
                      className={`p-2.5 rounded border text-[11px] leading-relaxed ${
                        selectedInterspersedIdx === currentInterspersed.correctIndex
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                          : 'bg-amber-50 border-amber-200 text-amber-950'
                      }`}
                    >
                      <strong>
                        {selectedInterspersedIdx === currentInterspersed.correctIndex
                          ? '¡Correcto! '
                          : 'Revisión docente: '}
                      </strong>
                      {currentInterspersed.explanationEs}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* BARRA INFERIOR DEL REPRODUCTOR DE CLASE: AUDIO + NAVEGACIÓN */}
        <div className="bg-white border border-slate-200 rounded-lg p-3 sm:p-4 flex flex-col gap-3 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Reproductor de audio pedagógico */}
            <div className="flex flex-wrap items-center gap-2">
              {narratorState.status === 'idle' && (
                <button
                  type="button"
                  disabled={!narratorState.supported}
                  onClick={() => narratorRef.current?.speakScript(activeSlide.narrationScript)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-sky-700 hover:bg-sky-800 disabled:opacity-50 text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>Escuchar clase</span>
                </button>
              )}

              {narratorState.status === 'speaking' && (
                <button
                  type="button"
                  onClick={() => narratorRef.current?.pause()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
                >
                  <Pause className="w-3.5 h-3.5" />
                  <span>Pausar</span>
                </button>
              )}

              {narratorState.status === 'paused' && (
                <button
                  type="button"
                  onClick={() => narratorRef.current?.resume()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-sky-700 hover:bg-sky-800 text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>Reanudar</span>
                </button>
              )}

              {narratorState.status !== 'idle' && (
                <button
                  type="button"
                  onClick={() => narratorRef.current?.stop()}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-medium cursor-pointer whitespace-nowrap"
                >
                  <Square className="w-3 h-3" />
                  <span>Detener</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setShowAudioOptions((v) => !v)}
                className="inline-flex items-center gap-1 px-2 py-1.5 rounded border border-slate-200 bg-slate-50 text-slate-700 text-xs font-medium cursor-pointer"
                title="Configuración de locución y guion"
              >
                <SlidersHorizontal className="w-3 h-3" />
                <span className="hidden sm:inline">Voz</span>
                {showAudioOptions ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
              </button>
            </div>

            {/* Botones de navegación Anterior / Siguiente */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={activeSlideIdx === 0}
                onClick={handleSlidePrev}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-40 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Anterior</span>
              </button>

              {activeSlideIdx < totalSlidesInUnit - 1 ? (
                <button
                  type="button"
                  disabled={mustAnswerInterspersedToAdvance}
                  onClick={handleSlideNext}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
                  title={mustAnswerInterspersedToAdvance ? 'Respondé la pregunta docente para avanzar' : ''}
                >
                  <span>Siguiente</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => openExamRoom(activeChapterIdx)}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded bg-sky-800 hover:bg-sky-900 text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
                >
                  <HelpCircle className="w-4 h-4" />
                  <span>Ir a la Evaluación Semanal</span>
                </button>
              )}
            </div>
          </div>

          {/* Opciones y guion de audio si se despliega */}
          {showAudioOptions && (
            <div className="border-t border-slate-100 pt-3 space-y-2 text-xs text-slate-700">
              <div className="flex flex-wrap items-center gap-4">
                <label className="flex items-center gap-1.5">
                  <span>Velocidad:</span>
                  <select
                    value={speechRate}
                    onChange={(e) => setSpeechRate(Number(e.target.value))}
                    className="px-2 py-1 rounded border border-slate-300 bg-white text-xs"
                  >
                    <option value={0.75}>0.75x Muy pausada</option>
                    <option value={0.86}>0.86x Docente (Recomendada)</option>
                    <option value={0.95}>0.95x Normal</option>
                  </select>
                </label>

                {voiceOptions.length > 0 && (
                  <label className="flex items-center gap-1.5">
                    <span>Voz:</span>
                    <select
                      value={selectedVoiceURI}
                      onChange={(e) => setSelectedVoiceURI(e.target.value)}
                      className="px-2 py-1 rounded border border-slate-300 bg-white text-xs max-w-[200px] truncate"
                    >
                      {voiceOptions.map((v) => (
                        <option key={v.voiceURI} value={v.voiceURI}>
                          {v.name}
                        </option>
                      ))}
                    </select>
                  </label>
                )}

                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={autoNarrateOnSlide}
                    onChange={(e) => setAutoNarrateOnSlide(e.target.checked)}
                  />
                  <span>Reproducir audio automáticamente al pasar pantalla</span>
                </label>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded p-2.5 text-[11px] leading-relaxed">
                <span className="font-semibold text-slate-900">Guion de la diapositiva: </span>
                {slideSentences.join(' ')}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // =========================================================================
  // VISTA 4: AULA DE EVALUACIÓN SEMANAL (AISLADA DE LA TEORÍA)
  // =========================================================================
  const savedAttempt = quizAttempts[activeChapter.id];

  return (
    <div className="max-w-[840px] mx-auto px-4 py-6 space-y-6">
      <CampusFileUploadModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
      />

      {/* Barra de salida del examen */}
      <div className="bg-white border border-slate-200 rounded-lg p-3 sm:p-4 flex flex-wrap items-center justify-between gap-3 shadow-xs">
        <button
          type="button"
          onClick={() => setCourseViewMode('campus')}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Volver a Mi Cursada</span>
        </button>

        <span className="text-xs font-mono font-bold text-slate-800">
          Evaluación Semanal · Unidad {activeChapter.number}
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsUploadModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold cursor-pointer border border-amber-600 transition-colors shadow-xs"
            title="Subir archivos (PDF, fotos, JSON)"
          >
            <UploadCloud className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Subir Material</span>
          </button>

          <button
            type="button"
            onClick={() => openClassroom(activeChapterIdx, 0)}
            className="text-xs text-sky-700 hover:underline font-semibold cursor-pointer"
          >
            Repasar Clases
          </button>
        </div>
      </div>

      <form
        onSubmit={handleSubmitQuiz}
        className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 space-y-6 shadow-xs"
      >
        <div className="border-b border-slate-200 pb-4 space-y-1">
          <h2 className="text-lg font-bold text-slate-900">
            Examen Teórico-Práctico · Unidad {activeChapter.number}: {activeChapter.shortTitle}
          </h2>
          <p className="text-xs text-slate-600">
            Respondé las {activeChapter.quiz.length} preguntas de aplicación laboral. Aprobación mínima requerida: {PASSING_PERCENT}% ({Math.round(activeChapter.quiz.length * 0.8)} de {activeChapter.quiz.length} correctas).
          </p>

          {savedAttempt && (
            <div className="pt-2">
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded text-xs font-semibold ${
                  savedAttempt.passed
                    ? 'bg-emerald-100 text-emerald-950'
                    : 'bg-amber-100 text-amber-950'
                }`}
              >
                {savedAttempt.passed ? <CheckCircle2 className="w-4 h-4 text-emerald-700" /> : <AlertCircle className="w-4 h-4 text-amber-700" />}
                Última calificación registrada: {savedAttempt.score}% ({savedAttempt.correctCount}/{savedAttempt.totalQuestions}) ·{' '}
                {savedAttempt.passed ? 'Aprobada' : 'No aprobada (< 80%)'}
              </span>
            </div>
          )}
        </div>

        {/* Listado de 5 preguntas */}
        <div className="space-y-6 divide-y divide-slate-100">
          {activeChapter.quiz.map((q, qIdx) => {
            const chosenIdx = selectedAnswers[q.id];
            const isCorrect = chosenIdx === q.correctIndex;

            return (
              <div key={q.id} className={qIdx > 0 ? 'pt-6 space-y-3' : 'space-y-3'}>
                <p className="text-sm font-semibold text-slate-900 leading-snug">
                  {qIdx + 1}. {q.question}
                </p>

                <div className="space-y-2">
                  {q.options.map((opt, oIdx) => {
                    const checked = chosenIdx === oIdx;
                    let optionStyle =
                      'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800';
                    if (quizSubmitted) {
                      if (oIdx === q.correctIndex) {
                        optionStyle =
                          'border-emerald-400 bg-emerald-50 text-emerald-950 font-semibold';
                      } else if (checked && oIdx !== q.correctIndex) {
                        optionStyle = 'border-red-300 bg-red-50 text-red-950';
                      } else {
                        optionStyle = 'border-slate-200 bg-white text-slate-400 opacity-60';
                      }
                    } else if (checked) {
                      optionStyle = 'border-sky-500 bg-sky-50 text-sky-950 font-medium';
                    }

                    return (
                      <label
                        key={oIdx}
                        className={`flex items-start gap-2.5 p-3 rounded border text-xs cursor-pointer transition-colors leading-relaxed ${optionStyle}`}
                      >
                        <input
                          type="radio"
                          name={q.id}
                          disabled={quizSubmitted}
                          checked={checked}
                          onChange={() =>
                            setSelectedAnswers((prev) => ({ ...prev, [q.id]: oIdx }))
                          }
                          className="mt-0.5 shrink-0"
                        />
                        <span>
                          <strong className="font-mono mr-1.5">
                            {String.fromCharCode(65 + oIdx)})
                          </strong>
                          {opt}
                        </span>
                      </label>
                    );
                  })}
                </div>

                {quizSubmitted && (
                  <div
                    className={`p-3 rounded border text-xs leading-relaxed ${
                      isCorrect
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                        : 'bg-amber-50 border-amber-200 text-amber-950'
                    }`}
                  >
                    <span className="font-semibold">
                      {isCorrect ? 'Correcto: ' : 'Fundamento técnico: '}
                    </span>
                    {q.explanationEs}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {quizSaveError && (
          <div className="bg-red-50 border border-red-200 rounded p-3 text-xs text-red-900 font-medium">
            {quizSaveError}
          </div>
        )}

        <div className="border-t border-slate-200 pt-4 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setCourseViewMode('campus')}
            className="px-4 py-2 rounded border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
          >
            Volver a Mi Cursada
          </button>

          {!quizSubmitted ? (
            <button
              type="submit"
              disabled={quizSaving}
              className="px-5 py-2.5 rounded bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white text-xs font-semibold cursor-pointer"
            >
              {quizSaving ? 'Guardando calificación...' : 'Corregir y Guardar Evaluación'}
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleRetakeQuiz}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reintentar Examen</span>
              </button>

              <button
                type="button"
                onClick={() => setCourseViewMode('campus')}
                className="px-4 py-2 rounded bg-sky-800 hover:bg-sky-900 text-white text-xs font-semibold cursor-pointer"
              >
                Continuar en el Campus
              </button>
            </div>
          )}
        </div>
      </form>
    </div>
  );
};
