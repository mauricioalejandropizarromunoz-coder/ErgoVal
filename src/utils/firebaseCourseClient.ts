import { initializeApp } from 'firebase/app';
import {
  createUserWithEmailAndPassword,
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  User,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocFromServer,
  getFirestore,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null,
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection(): Promise<void> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Firestore offline: verifique la configuración de Firebase en firebase-applet-config.json.');
    }
  }
}

void testConnection();

export interface CourseUserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: 'student' | 'instructor';
  province?: string;
  completedChapterIds: string[];
  lastChapterId: string;
  lastSlideIndex: number;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export interface ChapterQuizAttemptRecord {
  userId: string;
  chapterId: string;
  score: number;
  correctCount: number;
  totalQuestions: number;
  passed: boolean;
  selectedAnswers: number[];
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export function formatFirebaseAuthErrorEs(err: unknown): {
  message: string;
  needsEmailProviderEnable?: boolean;
} {
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code?: unknown }).code)
      : '';
  const msg = err instanceof Error ? err.message : String(err);

  if (code === 'auth/operation-not-allowed' || msg.includes('operation-not-allowed')) {
    return {
      message:
        'El proveedor Correo electrónico/Contraseña aún no está habilitado en la Consola de Firebase del proyecto.',
      needsEmailProviderEnable: true,
    };
  }
  if (code === 'auth/email-already-in-use') {
    return { message: 'Ya existe una cuenta registrada con ese correo electrónico. Intentá iniciar sesión.' };
  }
  if (code === 'auth/invalid-email') {
    return { message: 'El formato del correo electrónico no es válido.' };
  }
  if (code === 'auth/weak-password') {
    return { message: 'La contraseña debe tener al menos 6 caracteres.' };
  }
  if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
    return { message: 'Correo electrónico o contraseña incorrectos.' };
  }
  if (code === 'auth/too-many-requests') {
    return { message: 'Demasiados intentos seguidos. Esperá unos minutos antes de reintentar.' };
  }
  if (code === 'auth/popup-closed-by-user') {
    return { message: 'Se cerró la ventana de inicio de sesión antes de completar el acceso.' };
  }
  if (code === 'auth/network-request-failed') {
    return { message: 'Error de red al conectar con Firebase Authentication. Verificá tu conexión.' };
  }
  return { message: msg || 'No se pudo completar la autenticación.' };
}

function clampString(val: string, maxLen: number): string {
  return val.trim().slice(0, maxLen);
}

export async function ensureStudentProfile(
  user: User,
  overrides?: { displayName?: string; province?: string },
): Promise<void> {
  const path = `users/${user.uid}`;
  const ref = doc(db, 'users', user.uid);
  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      const rawName =
        overrides?.displayName?.trim() ||
        user.displayName?.trim() ||
        user.email?.split('@')[0] ||
        'Estudiante de Ergonomía';
      const safeName = clampString(rawName.length >= 2 ? rawName : `${rawName} AR`, 120);
      const safeEmail = clampString(user.email || 'estudiante@curso-ergonomia.ar', 200);
      const safeProvince = clampString(overrides?.province || 'Buenos Aires', 80);

      await setDoc(ref, {
        uid: user.uid,
        email: safeEmail,
        displayName: safeName,
        role: 'student',
        ...(safeProvince ? { province: safeProvince } : {}),
        completedChapterIds: [],
        lastChapterId: 'u01_fundamentos_metodo',
        lastSlideIndex: 0,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function registerStudentWithEmail(params: {
  email: string;
  password: string;
  displayName: string;
  province: string;
}): Promise<User> {
  const cleanName = clampString(params.displayName, 120);
  const cred = await createUserWithEmailAndPassword(auth, params.email.trim(), params.password);
  if (cleanName.length >= 2) {
    await updateProfile(cred.user, { displayName: cleanName });
  }
  await ensureStudentProfile(cred.user, {
    displayName: cleanName,
    province: params.province,
  });
  try {
    await sendEmailVerification(cred.user);
  } catch {
    // Ignorar límite de reenvío automático de verificación
  }
  return cred.user;
}

export async function loginStudentWithEmail(email: string, password: string): Promise<User> {
  const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
  await ensureStudentProfile(cred.user);
  return cred.user;
}

export async function loginStudentWithGoogle(): Promise<User> {
  const provider = new GoogleAuthProvider();
  const cred = await signInWithPopup(auth, provider);
  await ensureStudentProfile(cred.user);
  return cred.user;
}

export async function resetStudentPassword(email: string): Promise<void> {
  await sendPasswordResetEmail(auth, email.trim());
}

export async function resendVerificationEmail(user: User): Promise<void> {
  await sendEmailVerification(user);
}

export async function logoutStudent(): Promise<void> {
  await signOut(auth);
}

export function subscribeAuthState(callback: (user: User | null) => void): () => void {
  return onAuthStateChanged(auth, callback);
}

export function subscribeStudentProfile(
  uid: string,
  onData: (profile: CourseUserProfile | null) => void,
  onError?: (err: Error) => void,
): () => void {
  const path = `users/${uid}`;
  return onSnapshot(
    doc(db, 'users', uid),
    (snap) => {
      onData(snap.exists() ? (snap.data() as CourseUserProfile) : null);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.GET, path);
      } catch (wrapped) {
        if (onError) onError(wrapped as Error);
      }
    },
  );
}

export function subscribeQuizAttempts(
  uid: string,
  onData: (attempts: Record<string, ChapterQuizAttemptRecord>) => void,
  onError?: (err: Error) => void,
): () => void {
  const path = `users/${uid}/quizAttempts`;
  const q = query(collection(db, 'users', uid, 'quizAttempts'), where('userId', '==', uid));
  return onSnapshot(
    q,
    (snap) => {
      const map: Record<string, ChapterQuizAttemptRecord> = {};
      snap.forEach((d) => {
        const data = d.data() as ChapterQuizAttemptRecord;
        map[data.chapterId || d.id] = data;
      });
      onData(map);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        if (onError) onError(wrapped as Error);
      }
    },
  );
}

export async function updateStudentNavigation(
  uid: string,
  lastChapterId: string,
  lastSlideIndex: number,
): Promise<void> {
  const path = `users/${uid}`;
  const safeChapter = clampString(lastChapterId, 64) || 'u01_fundamentos_metodo';
  const safeSlide = Math.max(0, Math.min(50, Math.round(lastSlideIndex)));
  try {
    await updateDoc(doc(db, 'users', uid), {
      lastChapterId: safeChapter,
      lastSlideIndex: safeSlide,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function saveChapterQuizAttempt(
  uid: string,
  input: {
    chapterId: string;
    score: number;
    correctCount: number;
    totalQuestions: number;
    passed: boolean;
    selectedAnswers: number[];
  },
  currentCompletedChapterIds: string[],
): Promise<void> {
  const safeChapterId = clampString(input.chapterId, 64);
  const path = `users/${uid}/quizAttempts/${safeChapterId}`;
  const attemptRef = doc(db, 'users', uid, 'quizAttempts', safeChapterId);
  const safeAnswers = input.selectedAnswers.slice(0, 20).map((a) => Math.max(0, Math.round(a)));
  const safeTotal = Math.max(1, Math.min(20, Math.round(input.totalQuestions)));
  const safeCorrect = Math.max(0, Math.min(safeTotal, Math.round(input.correctCount)));
  const safeScore = Math.max(0, Math.min(100, Math.round(input.score)));

  try {
    const existingSnap = await getDoc(attemptRef);
    if (existingSnap.exists()) {
      await updateDoc(attemptRef, {
        score: safeScore,
        correctCount: safeCorrect,
        totalQuestions: safeTotal,
        passed: Boolean(input.passed),
        selectedAnswers: safeAnswers,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(attemptRef, {
        userId: uid,
        chapterId: safeChapterId,
        score: safeScore,
        correctCount: safeCorrect,
        totalQuestions: safeTotal,
        passed: Boolean(input.passed),
        selectedAnswers: safeAnswers,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }

    if (input.passed && !currentCompletedChapterIds.includes(safeChapterId)) {
      const nextCompleted = [...currentCompletedChapterIds, safeChapterId].slice(0, 20);
      await updateDoc(doc(db, 'users', uid), {
        completedChapterIds: nextCompleted,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}
