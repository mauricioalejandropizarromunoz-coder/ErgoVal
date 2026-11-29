import React, { useEffect, useId, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  Eye,
  File,
  FileCode,
  FileSpreadsheet,
  FileText,
  FolderOpen,
  Image as ImageIcon,
  Loader2,
  RefreshCw,
  Search,
  Sparkles,
  Trash2,
  UploadCloud,
  X,
} from 'lucide-react';

export interface CampusFileItem {
  fileName: string;
  originalName: string;
  sizeBytes: number;
  mimeType: string;
  category: 'pdf' | 'image' | 'json' | 'document' | 'other';
  uploadedAt: string;
  url: string;
  note?: string;
}

interface PendingUploadItem {
  id: string;
  file: File;
  name: string;
  size: number;
  category: 'pdf' | 'image' | 'json' | 'document' | 'other';
  note: string;
  status: 'pending' | 'uploading' | 'success' | 'error';
  progress: number;
  errorMessage?: string;
  uploadedUrl?: string;
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onFilesChanged?: () => void;
}

function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}

function detectCategoryFromFilename(fileName: string, type: string): 'pdf' | 'image' | 'json' | 'document' | 'other' {
  const ext = fileName.split('.').pop()?.toLowerCase() || '';
  if (ext === 'pdf' || type.includes('pdf')) return 'pdf';
  if (['jpg', 'jpeg', 'png', 'webp', 'svg', 'gif', 'bmp', 'jfif'].includes(ext) || type.startsWith('image/')) return 'image';
  if (ext === 'json' || type.includes('json')) return 'json';
  if (['txt', 'md', 'doc', 'docx', 'csv', 'xlsx'].includes(ext)) return 'document';
  return 'other';
}

export const CampusFileUploadModal: React.FC<Props> = ({ isOpen, onClose, onFilesChanged }) => {
  const [activeTab, setActiveTab] = useState<'upload' | 'files'>('upload');
  const [pendingQueue, setPendingQueue] = useState<PendingUploadItem[]>([]);
  const [serverFiles, setServerFiles] = useState<CampusFileItem[]>([]);
  const [isLoadingFiles, setIsLoadingFiles] = useState<boolean>(false);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState<boolean>(false);
  const [isUploadingAny, setIsUploadingAny] = useState<boolean>(false);
  const [copiedPath, setCopiedPath] = useState<string | null>(null);

  // Filtros de la pestaña "Archivos en Servidor"
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'pdf' | 'image' | 'json' | 'document'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Inspector de JSON y visor de imagen
  const [inspectingJson, setInspectingJson] = useState<{
    fileName: string;
    rawText: string;
    parsed: unknown;
  } | null>(null);
  const [inspectingImage, setInspectingImage] = useState<CampusFileItem | null>(null);
  const [isInspectingLoading, setIsInspectingLoading] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const fileInputId = useId();

  // Cargar lista de archivos cuando se abre el modal
  const fetchServerFiles = async () => {
    setIsLoadingFiles(true);
    setFetchError(null);
    try {
      const res = await fetch('/api/campus/files');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as { files?: CampusFileItem[] };
      setServerFiles(data.files || []);
      onFilesChanged?.();
    } catch (err) {
      setFetchError(err instanceof Error ? err.message : 'Error al consultar archivos en el servidor.');
    } finally {
      setIsLoadingFiles(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      void fetchServerFiles();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleFileSelection = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const newItems: PendingUploadItem[] = Array.from(fileList).map((file) => ({
      id: `${file.name}_${file.size}_${Date.now()}_${Math.random()}`,
      file,
      name: file.name,
      size: file.size,
      category: detectCategoryFromFilename(file.name, file.type),
      note: '',
      status: 'pending',
      progress: 0,
    }));
    setPendingQueue((prev) => [...prev, ...newItems]);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    handleFileSelection(e.dataTransfer.files);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const removePendingItem = (id: string) => {
    setPendingQueue((prev) => prev.filter((item) => item.id !== id));
  };

  const updatePendingNote = (id: string, note: string) => {
    setPendingQueue((prev) =>
      prev.map((item) => (item.id === id ? { ...item, note } : item)),
    );
  };

  // Subir un archivo utilizando el endpoint binario crudo (/api/campus/upload-raw)
  const uploadSingleFile = async (item: PendingUploadItem): Promise<boolean> => {
    return new Promise((resolve) => {
      const xhr = new XMLHttpRequest();
      xhr.open('POST', '/api/campus/upload-raw');
      xhr.setRequestHeader('x-file-name', encodeURIComponent(item.name));
      xhr.setRequestHeader('Content-Type', item.file.type || 'application/octet-stream');
      if (item.note) {
        xhr.setRequestHeader('x-file-note', encodeURIComponent(item.note));
      }

      xhr.upload.onprogress = (ev) => {
        if (ev.lengthComputable) {
          const pct = Math.round((ev.loaded / ev.total) * 100);
          setPendingQueue((prev) =>
            prev.map((p) => (p.id === item.id ? { ...p, progress: pct } : p)),
          );
        }
      };

      xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          try {
            const resp = JSON.parse(xhr.responseText) as { file?: CampusFileItem };
            setPendingQueue((prev) =>
              prev.map((p) =>
                p.id === item.id
                  ? {
                      ...p,
                      status: 'success',
                      progress: 100,
                      uploadedUrl: resp.file?.url,
                    }
                  : p,
              ),
            );
            resolve(true);
          } catch {
            setPendingQueue((prev) =>
              prev.map((p) =>
                p.id === item.id
                  ? { ...p, status: 'success', progress: 100 }
                  : p,
              ),
            );
            resolve(true);
          }
        } else {
          let errText = `Error ${xhr.status}`;
          try {
            const errJson = JSON.parse(xhr.responseText) as { error?: string };
            if (errJson.error) errText = errJson.error;
          } catch {
            // keep default
          }
          setPendingQueue((prev) =>
            prev.map((p) =>
              p.id === item.id
                ? { ...p, status: 'error', errorMessage: errText }
                : p,
            ),
          );
          resolve(false);
        }
      };

      xhr.onerror = () => {
        setPendingQueue((prev) =>
          prev.map((p) =>
            p.id === item.id
              ? { ...p, status: 'error', errorMessage: 'Fallo de red al subir.' }
              : p,
          ),
        );
        resolve(false);
      };

      xhr.send(item.file);
    });
  };

  const startUploadAll = async () => {
    const toUpload = pendingQueue.filter((p) => p.status === 'pending' || p.status === 'error');
    if (toUpload.length === 0) return;

    setIsUploadingAny(true);
    for (const item of toUpload) {
      setPendingQueue((prev) =>
        prev.map((p) => (p.id === item.id ? { ...p, status: 'uploading', progress: 5 } : p)),
      );
      await uploadSingleFile(item);
    }
    setIsUploadingAny(false);
    await fetchServerFiles();
  };

  const handleDeleteFile = async (fileName: string) => {
    if (!window.confirm(`¿Confirmás que querés eliminar "${fileName}" del servidor?`)) {
      return;
    }
    try {
      const res = await fetch(`/api/campus/files/${encodeURIComponent(fileName)}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setServerFiles((prev) => prev.filter((f) => f.fileName !== fileName));
      onFilesChanged?.();
    } catch (err) {
      alert(`No se pudo eliminar el archivo: ${err instanceof Error ? err.message : String(err)}`);
    }
  };

  const handleCopyPath = (urlOrName: string) => {
    void navigator.clipboard.writeText(urlOrName);
    setCopiedPath(urlOrName);
    setTimeout(() => setCopiedPath(null), 2500);
  };

  const handleInspectJson = async (file: CampusFileItem) => {
    setIsInspectingLoading(true);
    try {
      const res = await fetch(`/api/campus/files/${encodeURIComponent(file.fileName)}/content`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as { fileName: string; isJson: boolean; parsed: unknown; text: string };
      setInspectingJson({
        fileName: file.fileName,
        rawText: data.text,
        parsed: data.parsed,
      });
    } catch (err) {
      alert(`Error al inspeccionar JSON: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setIsInspectingLoading(false);
    }
  };

  // Filtrado de archivos en servidor
  const filteredServerFiles = serverFiles.filter((f) => {
    if (categoryFilter !== 'all' && f.category !== categoryFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = f.fileName.toLowerCase().includes(q);
      const matchOrig = f.originalName.toLowerCase().includes(q);
      const matchNote = f.note?.toLowerCase().includes(q) ?? false;
      if (!matchName && !matchOrig && !matchNote) return false;
    }
    return true;
  });

  const countPdf = serverFiles.filter((f) => f.category === 'pdf').length;
  const countImg = serverFiles.filter((f) => f.category === 'image').length;
  const countJson = serverFiles.filter((f) => f.category === 'json').length;
  const countDoc = serverFiles.filter((f) => f.category === 'document' || f.category === 'other').length;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <div className="bg-white border border-slate-300 rounded-xl max-w-4xl w-full shadow-2xl flex flex-col max-h-[92vh] overflow-hidden my-auto animate-in fade-in-50 zoom-in-95 duration-150">
        
        {/* CABECERA */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-sky-950 text-white p-5 flex items-start justify-between gap-4 border-b border-slate-700">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-md bg-amber-500/20 border border-amber-400/40 text-amber-300">
                <UploadCloud className="w-5 h-5" />
              </div>
              <span className="px-2 py-0.5 rounded bg-amber-400 text-slate-950 text-[10px] font-bold tracking-wider uppercase font-mono">
                Herramienta Temporal
              </span>
              <span className="text-xs text-slate-300 hidden sm:inline">
                · Campus Virtual ErgoEval
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
              Carga y Gestión de Material del Campus (PDF · Fotos · JSON)
            </h2>
            <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
              Subí aquí los <strong>cuadernillos en PDF</strong>, <strong>fotografías de puestos de trabajo y operarios</strong> y <strong>archivos JSON</strong> para que el asistente pueda integrarlos a los módulos de estudio, cuadernillos y evaluaciones semanales.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors cursor-pointer shrink-0"
            aria-label="Cerrar ventana"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* PESTAÑAS */}
        <div className="flex border-b border-slate-200 bg-slate-50 px-5 pt-2 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setActiveTab('upload')}
            className={`pb-3 px-3 border-b-2 flex items-center gap-2 cursor-pointer transition-colors ${
              activeTab === 'upload'
                ? 'border-sky-700 text-sky-900 bg-white rounded-t'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <UploadCloud className="w-4 h-4" />
            <span>Subir Archivos</span>
            {pendingQueue.length > 0 && (
              <span className="px-1.5 py-0.2 rounded-full bg-sky-700 text-white text-[10px] font-mono">
                {pendingQueue.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('files');
              void fetchServerFiles();
            }}
            className={`pb-3 px-3 border-b-2 flex items-center gap-2 cursor-pointer transition-colors ${
              activeTab === 'files'
                ? 'border-sky-700 text-sky-900 bg-white rounded-t'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <FolderOpen className="w-4 h-4" />
            <span>Archivos en Servidor</span>
            <span className="px-1.5 py-0.2 rounded-full bg-slate-200 text-slate-700 text-[10px] font-mono font-bold">
              {serverFiles.length}
            </span>
          </button>
        </div>

        {/* CONTENIDO SCROLLEABLE */}
        <div className="p-5 overflow-y-auto flex-1 space-y-5">
          {activeTab === 'upload' ? (
            <div className="space-y-5">
              {/* ZONA DRAG & DROP */}
              <div
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                className={`border-2 border-dashed rounded-xl p-6 sm:p-8 text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-3 ${
                  isDragOver
                    ? 'border-sky-600 bg-sky-50/80 scale-[1.01]'
                    : 'border-slate-300 hover:border-sky-500 hover:bg-slate-50/70 bg-slate-50/30'
                }`}
                onClick={() => fileInputRef.current?.click()}
              >
                <input
                  ref={fileInputRef}
                  id={fileInputId}
                  type="file"
                  multiple
                  accept=".pdf,.png,.jpg,.jpeg,.webp,.svg,.gif,.jfif,.json,.txt,.docx,.csv,.xlsx"
                  className="hidden"
                  onChange={(e) => handleFileSelection(e.target.files)}
                />

                <div className="w-14 h-14 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center shadow-xs">
                  <UploadCloud className="w-7 h-7" />
                </div>

                <div className="space-y-1">
                  <p className="text-sm font-bold text-slate-900">
                    Arrastrá y soltá tus archivos aquí, o{' '}
                    <span className="text-sky-700 underline decoration-sky-600 underline-offset-2">
                      examinar en tu computadora
                    </span>
                  </p>
                  <p className="text-xs text-slate-500">
                    Soporta múltiples archivos a la vez: PDFs, imágenes de alta resolución y archivos JSON.
                  </p>
                </div>

                {/* Badges de formatos */}
                <div className="flex flex-wrap items-center justify-center gap-2 pt-2 text-[11px] font-medium text-slate-700">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-rose-50 text-rose-800 border border-rose-200">
                    <FileText className="w-3.5 h-3.5 text-rose-600" />
                    <strong>PDF:</strong> Cuadernillos, Resoluciones SRT, Guías
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-sky-50 text-sky-800 border border-sky-200">
                    <ImageIcon className="w-3.5 h-3.5 text-sky-600" />
                    <strong>Fotos:</strong> Puestos, Operarios, Kinovea
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200">
                    <FileCode className="w-3.5 h-3.5 text-emerald-600" />
                    <strong>JSON:</strong> Preguntas de examen, Programa, Cursada
                  </span>
                </div>
              </div>

              {/* COLA DE ARCHIVOS PENDIENTES */}
              {pendingQueue.length > 0 && (
                <div className="space-y-3 border border-slate-200 rounded-lg p-4 bg-white shadow-xs">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-900">
                        Archivos seleccionados ({pendingQueue.length}):
                      </span>
                      <span className="text-[11px] text-slate-500 font-mono">
                        {formatBytes(pendingQueue.reduce((acc, cur) => acc + cur.size, 0))} en total
                      </span>
                    </div>

                    <button
                      type="button"
                      disabled={isUploadingAny}
                      onClick={() => setPendingQueue([])}
                      className="text-[11px] text-rose-600 hover:text-rose-800 font-medium cursor-pointer"
                    >
                      Limpiar cola
                    </button>
                  </div>

                  <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                    {pendingQueue.map((item) => {
                      const isPdf = item.category === 'pdf';
                      const isImg = item.category === 'image';
                      const isJson = item.category === 'json';

                      return (
                        <div
                          key={item.id}
                          className="p-2.5 rounded border border-slate-200 bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div
                              className={`p-1.5 rounded shrink-0 ${
                                isPdf
                                  ? 'bg-rose-100 text-rose-700'
                                  : isImg
                                    ? 'bg-sky-100 text-sky-700'
                                    : isJson
                                      ? 'bg-emerald-100 text-emerald-700'
                                      : 'bg-slate-200 text-slate-700'
                              }`}
                            >
                              {isPdf ? (
                                <FileText className="w-4 h-4" />
                              ) : isImg ? (
                                <ImageIcon className="w-4 h-4" />
                              ) : isJson ? (
                                <FileCode className="w-4 h-4" />
                              ) : (
                                <File className="w-4 h-4" />
                              )}
                            </div>

                            <div className="min-w-0">
                              <p className="font-semibold text-slate-900 truncate">
                                {item.name}
                              </p>
                              <div className="flex items-center gap-2 text-[11px] text-slate-500 font-mono">
                                <span>{formatBytes(item.size)}</span>
                                <span>·</span>
                                <span className="uppercase">{item.category}</span>
                                {item.status === 'success' && (
                                  <span className="text-emerald-700 font-bold flex items-center gap-0.5">
                                    <Check className="w-3 h-3" /> Subido
                                  </span>
                                )}
                                {item.status === 'error' && (
                                  <span className="text-rose-700 font-bold flex items-center gap-0.5">
                                    <AlertCircle className="w-3 h-3" /> {item.errorMessage || 'Error'}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <input
                              type="text"
                              value={item.note}
                              onChange={(e) => updatePendingNote(item.id, e.target.value)}
                              placeholder="Nota o etiqueta (opcional)"
                              disabled={item.status === 'uploading' || item.status === 'success'}
                              className="px-2 py-1 rounded border border-slate-300 text-[11px] text-slate-800 bg-white w-40 focus:outline-sky-700"
                            />

                            {item.status === 'uploading' && (
                              <div className="flex items-center gap-1.5 text-sky-700 font-mono text-[11px] font-bold">
                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                <span>{item.progress}%</span>
                              </div>
                            )}

                            {item.status !== 'uploading' && (
                              <button
                                type="button"
                                onClick={() => removePendingItem(item.id)}
                                className="p-1 rounded hover:bg-slate-200 text-slate-500 hover:text-rose-700 cursor-pointer"
                                title="Quitar de la lista"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Botón de acción subir */}
                  <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100">
                    <p className="text-[11px] text-slate-500">
                      Los archivos se guardarán directamente en el servidor para su uso en la cursada.
                    </p>

                    <button
                      type="button"
                      disabled={isUploadingAny || pendingQueue.every((p) => p.status === 'success')}
                      onClick={startUploadAll}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-sky-700 hover:bg-sky-800 disabled:opacity-50 text-white font-bold text-xs cursor-pointer shadow-sm transition-colors"
                    >
                      {isUploadingAny ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Subiendo archivos...</span>
                        </>
                      ) : (
                        <>
                          <UploadCloud className="w-4 h-4" />
                          <span>Subir {pendingQueue.length} archivo(s) al Servidor</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {/* NOTA PEDAGÓGICA */}
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex items-start gap-3 text-xs text-amber-950">
                <Sparkles className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-bold text-amber-900">
                    ¿Qué archivos podés subir para completar el campus?
                  </p>
                  <ul className="list-disc list-inside space-y-1 text-amber-900/90 leading-relaxed">
                    <li>
                      <strong>Cuadernillos de Cátedra (PDF):</strong> Cuadernillos de las semanas 1 a 10 con la teoría completa y tablas de valores límite.
                    </li>
                    <li>
                      <strong>Fotografías de puestos y operarios:</strong> Tareas reales de levantamiento, empuje, puestos de oficina o posturas forzadas para ilustrar los ejercicios de aula.
                    </li>
                    <li>
                      <strong>Archivos JSON:</strong> Bancos de preguntas para los cuestionarios semanales, temarios completos o datos de evaluación biomecánica.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          ) : (
            /* PESTAÑA: ARCHIVOS EN SERVIDOR */
            <div className="space-y-4">
              {/* Barra de filtros y búsqueda */}
              <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 p-3 rounded-lg border border-slate-200 text-xs">
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setCategoryFilter('all')}
                    className={`px-2.5 py-1 rounded font-semibold cursor-pointer transition-colors ${
                      categoryFilter === 'all'
                        ? 'bg-slate-900 text-white'
                        : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    Todos ({serverFiles.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setCategoryFilter('pdf')}
                    className={`px-2.5 py-1 rounded font-semibold cursor-pointer transition-colors ${
                      categoryFilter === 'pdf'
                        ? 'bg-rose-700 text-white'
                        : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    PDFs ({countPdf})
                  </button>
                  <button
                    type="button"
                    onClick={() => setCategoryFilter('image')}
                    className={`px-2.5 py-1 rounded font-semibold cursor-pointer transition-colors ${
                      categoryFilter === 'image'
                        ? 'bg-sky-700 text-white'
                        : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    Fotos ({countImg})
                  </button>
                  <button
                    type="button"
                    onClick={() => setCategoryFilter('json')}
                    className={`px-2.5 py-1 rounded font-semibold cursor-pointer transition-colors ${
                      categoryFilter === 'json'
                        ? 'bg-emerald-700 text-white'
                        : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    JSON ({countJson})
                  </button>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <div className="relative flex-1 sm:w-56">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Buscar por nombre..."
                      className="w-full pl-8 pr-3 py-1.5 rounded border border-slate-300 bg-white text-xs text-slate-900 focus:outline-sky-700"
                    />
                  </div>

                  <button
                    type="button"
                    disabled={isLoadingFiles}
                    onClick={fetchServerFiles}
                    className="p-1.5 rounded border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 cursor-pointer disabled:opacity-50"
                    title="Actualizar lista de archivos"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isLoadingFiles ? 'animate-spin' : ''}`} />
                  </button>
                </div>
              </div>

              {/* LISTADO DE ARCHIVOS */}
              {isLoadingFiles && serverFiles.length === 0 ? (
                <div className="py-12 flex flex-col items-center justify-center gap-2 text-slate-500 text-xs">
                  <Loader2 className="w-6 h-6 text-sky-700 animate-spin" />
                  <span>Consultando archivos en el servidor...</span>
                </div>
              ) : filteredServerFiles.length === 0 ? (
                <div className="py-12 text-center border-2 border-dashed border-slate-200 rounded-xl p-6 space-y-2">
                  <FolderOpen className="w-8 h-8 text-slate-400 mx-auto" />
                  <p className="text-sm font-semibold text-slate-700">
                    {serverFiles.length === 0
                      ? 'No hay archivos subidos todavía'
                      : 'No se encontraron archivos con los filtros aplicados'}
                  </p>
                  <p className="text-xs text-slate-500 max-w-md mx-auto">
                    {serverFiles.length === 0
                      ? 'Cargá tus primeros PDFs, fotos o JSONs desde la pestaña "Subir Archivos" para verlos listados aquí.'
                      : 'Probá cambiando la categoría o borrando el texto de búsqueda.'}
                  </p>
                  {serverFiles.length === 0 && (
                    <button
                      type="button"
                      onClick={() => setActiveTab('upload')}
                      className="mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-sky-700 hover:bg-sky-800 text-white text-xs font-semibold cursor-pointer"
                    >
                      <UploadCloud className="w-3.5 h-3.5" />
                      <span>Ir a Subir Archivos</span>
                    </button>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {filteredServerFiles.map((file) => {
                    const isPdf = file.category === 'pdf';
                    const isImg = file.category === 'image';
                    const isJson = file.category === 'json';
                    const isCopied = copiedPath === file.url;

                    return (
                      <div
                        key={file.fileName}
                        className="p-3.5 rounded-lg border border-slate-200 bg-white hover:border-slate-300 transition-shadow shadow-xs flex flex-col justify-between space-y-3"
                      >
                        <div className="space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-2 min-w-0">
                              <div
                                className={`p-2 rounded shrink-0 ${
                                  isPdf
                                    ? 'bg-rose-100 text-rose-700'
                                    : isImg
                                      ? 'bg-sky-100 text-sky-700'
                                      : isJson
                                        ? 'bg-emerald-100 text-emerald-700'
                                        : 'bg-slate-100 text-slate-700'
                                }`}
                              >
                                {isPdf ? (
                                  <FileText className="w-5 h-5" />
                                ) : isImg ? (
                                  <ImageIcon className="w-5 h-5" />
                                ) : isJson ? (
                                  <FileCode className="w-5 h-5" />
                                ) : (
                                  <File className="w-5 h-5" />
                                )}
                              </div>

                              <div className="min-w-0">
                                <h4
                                  className="text-xs font-bold text-slate-900 truncate"
                                  title={file.fileName}
                                >
                                  {file.fileName}
                                </h4>
                                <p className="text-[11px] font-mono text-slate-500">
                                  {formatBytes(file.sizeBytes)} ·{' '}
                                  <span className="uppercase font-semibold">
                                    {file.category}
                                  </span>
                                </p>
                              </div>
                            </div>

                            <span
                              className={`px-2 py-0.5 rounded text-[10px] font-bold font-mono uppercase shrink-0 ${
                                isPdf
                                  ? 'bg-rose-50 text-rose-800 border border-rose-200'
                                  : isImg
                                    ? 'bg-sky-50 text-sky-800 border border-sky-200'
                                    : isJson
                                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                                      : 'bg-slate-100 text-slate-700 border border-slate-200'
                              }`}
                            >
                              {file.category}
                            </span>
                          </div>

                          {file.note && (
                            <p className="text-[11px] text-slate-600 bg-slate-50 p-1.5 rounded border border-slate-100 italic">
                              "{file.note}"
                            </p>
                          )}

                          {/* Miniatura si es imagen */}
                          {isImg && (
                            <div
                              onClick={() => setInspectingImage(file)}
                              className="relative h-28 w-full rounded bg-slate-100 border border-slate-200 overflow-hidden cursor-pointer group"
                            >
                              <img
                                src={file.url}
                                alt={file.fileName}
                                className="w-full h-full object-cover transition-transform group-hover:scale-105"
                                loading="lazy"
                              />
                              <div className="absolute inset-0 bg-slate-950/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-medium gap-1">
                                <Eye className="w-3.5 h-3.5" />
                                <span>Ver grande</span>
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Acciones */}
                        <div className="border-t border-slate-100 pt-2 flex flex-wrap items-center justify-between gap-1.5 text-xs">
                          <div className="flex items-center gap-1.5">
                            {isPdf && (
                              <a
                                href={file.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-200 font-semibold cursor-pointer"
                              >
                                <Eye className="w-3 h-3" />
                                <span>Abrir PDF</span>
                              </a>
                            )}

                            {isImg && (
                              <button
                                type="button"
                                onClick={() => setInspectingImage(file)}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-sky-50 hover:bg-sky-100 text-sky-800 border border-sky-200 font-semibold cursor-pointer"
                              >
                                <Eye className="w-3 h-3" />
                                <span>Ver Foto</span>
                              </button>
                            )}

                            {isJson && (
                              <button
                                type="button"
                                onClick={() => handleInspectJson(file)}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-semibold cursor-pointer"
                              >
                                <FileCode className="w-3 h-3" />
                                <span>Ver JSON</span>
                              </button>
                            )}

                            <button
                              type="button"
                              onClick={() => handleCopyPath(file.url)}
                              className={`inline-flex items-center gap-1 px-2 py-1 rounded border font-mono text-[11px] cursor-pointer transition-colors ${
                                isCopied
                                  ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                                  : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-700'
                              }`}
                              title="Copiar ruta pública al portapapeles"
                            >
                              {isCopied ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                              <span>{isCopied ? '¡Copiado!' : 'Ruta'}</span>
                            </button>
                          </div>

                          <div className="flex items-center gap-1">
                            <a
                              href={file.url}
                              download={file.fileName}
                              className="p-1 rounded text-slate-500 hover:text-slate-800 hover:bg-slate-100 cursor-pointer"
                              title="Descargar archivo"
                            >
                              <Download className="w-3.5 h-3.5" />
                            </a>

                            <button
                              type="button"
                              onClick={() => handleDeleteFile(file.fileName)}
                              className="p-1 rounded text-slate-400 hover:text-rose-700 hover:bg-rose-50 cursor-pointer"
                              title="Eliminar de servidor"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>

        {/* PIE DEL MODAL */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-slate-500 text-[11px]">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>
              Servidor activo · Directorio destino:{' '}
              <code className="font-mono bg-slate-200 px-1 py-0.5 rounded text-slate-800">
                /public/assets/campus_uploads/
              </code>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 font-semibold cursor-pointer"
            >
              Listo / Cerrar
            </button>
          </div>
        </div>

        {/* SUB-MODAL: INSPECTOR DE JSON */}
        {inspectingJson && (
          <div className="fixed inset-0 z-60 bg-black/60 flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-700 text-white rounded-xl max-w-3xl w-full p-5 space-y-4 max-h-[85vh] flex flex-col shadow-2xl">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2 min-w-0">
                  <FileCode className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="font-bold text-sm truncate font-mono">
                    {inspectingJson.fileName}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setInspectingJson(null)}
                  className="p-1 text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 overflow-auto bg-slate-950 p-3 rounded border border-slate-800 font-mono text-xs text-slate-200 leading-relaxed max-h-[60vh]">
                <pre className="whitespace-pre-wrap">
                  {inspectingJson.parsed
                    ? JSON.stringify(inspectingJson.parsed, null, 2)
                    : inspectingJson.rawText}
                </pre>
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => {
                    void navigator.clipboard.writeText(
                      inspectingJson.parsed
                        ? JSON.stringify(inspectingJson.parsed, null, 2)
                        : inspectingJson.rawText,
                    );
                    alert('¡Contenido JSON copiado al portapapeles!');
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copiar JSON</span>
                </button>

                <button
                  type="button"
                  onClick={() => setInspectingJson(null)}
                  className="px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium cursor-pointer"
                >
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        )}

        {/* SUB-MODAL: LIGHTBOX DE FOTO */}
        {inspectingImage && (
          <div className="fixed inset-0 z-60 bg-black/80 flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-800 rounded-xl max-w-4xl w-full p-4 space-y-3 flex flex-col max-h-[90vh] shadow-2xl">
              <div className="flex items-center justify-between text-white border-b border-slate-800 pb-2">
                <div className="flex items-center gap-2 min-w-0">
                  <ImageIcon className="w-4 h-4 text-sky-400" />
                  <span className="font-bold text-xs truncate font-mono">
                    {inspectingImage.fileName}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setInspectingImage(null)}
                  className="p-1 text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 flex items-center justify-center overflow-hidden bg-black/40 rounded p-2">
                <img
                  src={inspectingImage.url}
                  alt={inspectingImage.fileName}
                  className="max-h-[70vh] max-w-full object-contain rounded"
                />
              </div>

              <div className="flex items-center justify-between text-xs pt-1">
                <span className="text-slate-400 font-mono">
                  {formatBytes(inspectingImage.sizeBytes)} · {inspectingImage.url}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopyPath(inspectingImage.url)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copiar URL</span>
                  </button>
                  <a
                    href={inspectingImage.url}
                    download={inspectingImage.fileName}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-sky-700 hover:bg-sky-600 text-white font-semibold cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Descargar</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
