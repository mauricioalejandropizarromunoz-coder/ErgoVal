import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Maximize2,
  Minimize2,
  RotateCcw,
  Sun,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { Campus2026Image } from '../utils/campus2026Loader';

interface Props {
  image: Campus2026Image | null;
  imagesList?: Campus2026Image[];
  isOpen: boolean;
  onClose: () => void;
  onSelectImage?: (img: Campus2026Image) => void;
}

export const CampusFigureLightbox: React.FC<Props> = ({
  image,
  imagesList = [],
  isOpen,
  onClose,
  onSelectImage,
}) => {
  const [scale, setScale] = useState<number>(1);
  const [isWhiteBg, setIsWhiteBg] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  useEffect(() => {
    // Reset zoom when switching images or opening
    if (isOpen) {
      setScale(1);
    }
  }, [isOpen, image?.archivo]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === '+' || e.key === '=') setScale((s) => Math.min(4, s + 0.25));
      if (e.key === '-' || e.key === '_') setScale((s) => Math.max(0.5, s - 0.25));
      if (e.key === '0') setScale(1);
      if (e.key === 'ArrowRight' && imagesList.length > 1 && image) {
        const curIdx = imagesList.findIndex((i) => i.archivo === image.archivo);
        if (curIdx >= 0 && curIdx < imagesList.length - 1) {
          onSelectImage?.(imagesList[curIdx + 1]);
        }
      }
      if (e.key === 'ArrowLeft' && imagesList.length > 1 && image) {
        const curIdx = imagesList.findIndex((i) => i.archivo === image.archivo);
        if (curIdx > 0) {
          onSelectImage?.(imagesList[curIdx - 1]);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, image, imagesList, onClose, onSelectImage]);

  if (!isOpen || !image) return null;

  const currentIdx = imagesList.findIndex((i) => i.archivo === image.archivo);
  const hasPrev = currentIdx > 0;
  const hasNext = currentIdx >= 0 && currentIdx < imagesList.length - 1;

  const handlePrev = () => {
    if (hasPrev && onSelectImage) {
      onSelectImage(imagesList[currentIdx - 1]);
    }
  };

  const handleNext = () => {
    if (hasNext && onSelectImage) {
      onSelectImage(imagesList[currentIdx + 1]);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="figure-lightbox-title"
      className="fixed inset-0 z-50 flex flex-col bg-slate-950/95 backdrop-blur-md text-white select-none transition-all"
    >
      {/* Barra superior de control de la lámina */}
      <div className="flex items-center justify-between px-4 py-3 bg-slate-900/90 border-b border-slate-800 text-xs gap-3 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-mono font-bold text-amber-400 bg-amber-950/60 border border-amber-800/80 px-2 py-0.5 rounded">
            LÁMINA TÉCNICA
          </span>
          <span id="figure-lightbox-title" className="font-semibold text-slate-200 truncate font-mono text-[11px] sm:text-xs">
            {image.archivo}
          </span>
          {imagesList.length > 1 && (
            <span className="text-slate-400 font-mono text-[11px] hidden sm:inline">
              ({currentIdx + 1} de {imagesList.length})
            </span>
          )}
        </div>

        {/* Controles de Zoom y visualización */}
        <div className="flex items-center gap-1.5 shrink-0">
          <div className="flex items-center bg-slate-800 rounded-md border border-slate-700 p-0.5">
            <button
              type="button"
              onClick={() => setScale((s) => Math.max(0.5, +(s - 0.25).toFixed(2)))}
              className="p-1.5 hover:bg-slate-700 rounded text-slate-300 hover:text-white cursor-pointer"
              title="Reducir zoom (-)"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="px-2 font-mono text-[11px] font-bold text-amber-300 min-w-12 text-center">
              {Math.round(scale * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setScale((s) => Math.min(4, +(s + 0.25).toFixed(2)))}
              className="p-1.5 hover:bg-slate-700 rounded text-slate-300 hover:text-white cursor-pointer"
              title="Aumentar zoom (+)"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setScale(1)}
              className="p-1.5 hover:bg-slate-700 rounded text-slate-300 hover:text-white cursor-pointer ml-0.5"
              title="Restablecer tamaño original (0)"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Alternar fondo blanco para diagramas oscuros/esquemáticos */}
          <button
            type="button"
            onClick={() => setIsWhiteBg(!isWhiteBg)}
            className={`p-2 rounded border transition-colors cursor-pointer ${
              isWhiteBg
                ? 'bg-amber-400 text-slate-950 border-amber-300 font-bold'
                : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700 hover:text-white'
            }`}
            title="Alternar fondo de papel blanco para diagramas técnicos"
          >
            <Sun className="w-4 h-4" />
          </button>

          {/* Descargar figura en resolución nativa */}
          <a
            href={image.url}
            download={image.archivo}
            className="p-2 rounded bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-700 hover:text-white transition-colors cursor-pointer inline-flex items-center"
            title="Descargar imagen en resolución completa"
          >
            <Download className="w-4 h-4" />
          </a>

          {/* Cerrar modal */}
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded bg-rose-900/40 text-rose-300 border border-rose-800 hover:bg-rose-800 hover:text-white transition-colors cursor-pointer ml-1"
            title="Cerrar visor (Esc)"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Área de visualización de la imagen con zoom y pan */}
      <div
        className={`flex-1 relative overflow-auto flex items-center justify-center p-4 sm:p-8 transition-colors ${
          isWhiteBg ? 'bg-white' : 'bg-slate-950'
        }`}
      >
        {/* Botón previo */}
        {hasPrev && (
          <button
            type="button"
            onClick={handlePrev}
            className="absolute left-3 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-slate-900/80 hover:bg-slate-800 border border-slate-700 text-white cursor-pointer shadow-lg hover:scale-110 transition-transform"
            title="Figura anterior (Flecha Izquierda)"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}

        {/* Imagen renderizada a alta resolución */}
        <div
          className="relative transition-transform duration-150 ease-out origin-center"
          style={{ transform: `scale(${scale})` }}
        >
          <img
            src={image.url}
            alt={image.pie || image.archivo}
            className="max-w-[90vw] max-h-[75vh] object-contain rounded shadow-2xl mx-auto ring-1 ring-white/10"
            style={{ imageRendering: 'auto' }}
          />
        </div>

        {/* Botón siguiente */}
        {hasNext && (
          <button
            type="button"
            onClick={handleNext}
            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-slate-900/80 hover:bg-slate-800 border border-slate-700 text-white cursor-pointer shadow-lg hover:scale-110 transition-transform"
            title="Figura siguiente (Flecha Derecha)"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        )}
      </div>

      {/* Pie descriptivo técnico completo y legible */}
      <div className="p-4 bg-slate-900 border-t border-slate-800 shrink-0 text-slate-200">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs leading-relaxed">
          <p className="font-sans text-xs sm:text-[13px] text-slate-100 font-medium">
            {image.pie || `Archivo de referencia técnica: ${image.archivo}`}
          </p>
          <span className="font-mono text-[11px] text-slate-400 shrink-0">
            Resolución original sin compresión
          </span>
        </div>
      </div>
    </div>
  );
};
