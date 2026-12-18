import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  List,
  Maximize2,
  MessageCircle,
  Minimize2,
  Volume2,
  VolumeX,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { CATALOGUE_CHAPTERS, CATALOGUE_PAGES } from '../data/cataloguePages';
import { PageRoute, Product } from '../types';
import { buildWhatsAppUrl, WHATSAPP_NUMBER_DISPLAY } from '../utils/format';
import { MagazinePageRenderer } from './MagazinePageRenderer';

interface FlipbookMagazineProps {
  onNavigate: (next: PageRoute) => void;
  onQuickAdd: (product: Product, size: string, color: string) => void;
  onOpenSizeGuide: () => void;
}

interface DragState {
  sheetIndex: number;
  direction: 'forward' | 'backward';
  startX: number;
  progress: number; // 0 = right/unflipped, 1 = left/flipped
  moved: boolean;
}

const TOTAL_PAGES = CATALOGUE_PAGES.length;
const TOTAL_SHEETS = TOTAL_PAGES / 2;

function playPaperFlipSound() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const duration = 0.14;
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      const env = Math.sin((i / bufferSize) * Math.PI);
      data[i] = (Math.random() * 2 - 1) * env * 0.14;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1100, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(2400, ctx.currentTime + duration);
    filter.Q.value = 1.4;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.25, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start();

    window.setTimeout(() => {
      ctx.close().catch(() => {});
    }, 220);
  } catch {
    // ignore audio restrictions
  }
}

export function FlipbookMagazine({
  onNavigate,
  onQuickAdd,
  onOpenSizeGuide,
}: FlipbookMagazineProps) {
  const [flippedCount, setFlippedCount] = useState(0); // 0..8 (0 = cover, 1..7 = spreads, 8 = back cover)
  const [mobilePageIdx, setMobilePageIdx] = useState(0); // 0..15
  const [mobileFlipDir, setMobileFlipDir] = useState<'next' | 'prev' | null>(null);
  const [dragState, setDragState] = useState<DragState | null>(null);
  const [cornerHover, setCornerHover] = useState<'right' | 'left' | null>(null);
  const [tocOpen, setTocOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const cascadeTimerRef = useRef<number | null>(null);
  const mobileSwipeStartX = useRef<number | null>(null);

  const triggerSound = useCallback(() => {
    if (soundEnabled) playPaperFlipSound();
  }, [soundEnabled]);

  const stopCascade = () => {
    if (cascadeTimerRef.current) {
      window.clearTimeout(cascadeTimerRef.current);
      cascadeTimerRef.current = null;
    }
  };

  // Cascading flip animation for TOC / chapter jumps
  const jumpToTargetSheets = useCallback(
    (targetSheets: number) => {
      stopCascade();
      const clamped = Math.max(0, Math.min(TOTAL_SHEETS, targetSheets));
      setTocOpen(false);

      const stepOnce = (current: number) => {
        if (current === clamped) return;
        const next = current < clamped ? current + 1 : current - 1;
        setFlippedCount(next);
        triggerSound();
        if (next !== clamped) {
          cascadeTimerRef.current = window.setTimeout(() => stepOnce(next), 105);
        }
      };

      setFlippedCount((prev) => {
        if (prev === clamped) return prev;
        const firstStep = prev < clamped ? prev + 1 : prev - 1;
        triggerSound();
        if (firstStep !== clamped) {
          cascadeTimerRef.current = window.setTimeout(() => stepOnce(firstStep), 105);
        }
        return firstStep;
      });
    },
    [triggerSound]
  );

  const handleJumpToPage = useCallback(
    (pageNumber: number) => {
      const clampedPage = Math.max(1, Math.min(TOTAL_PAGES, pageNumber));
      // Desktop: Page 1 -> 0 sheets, Pages 2-3 -> 1 sheet, ..., Page 16 -> 8 sheets
      const targetSheets = Math.floor(clampedPage / 2);
      jumpToTargetSheets(targetSheets);
      // Mobile sync
      setMobilePageIdx(clampedPage - 1);
    },
    [jumpToTargetSheets]
  );

  const goNextDesktop = useCallback(() => {
    stopCascade();
    setFlippedCount((prev) => {
      if (prev >= TOTAL_SHEETS) return prev;
      triggerSound();
      return prev + 1;
    });
  }, [triggerSound]);

  const goPrevDesktop = useCallback(() => {
    stopCascade();
    setFlippedCount((prev) => {
      if (prev <= 0) return prev;
      triggerSound();
      return prev - 1;
    });
  }, [triggerSound]);

  const goMobilePage = useCallback(
    (delta: 1 | -1) => {
      setMobilePageIdx((prev) => {
        const next = prev + delta;
        if (next < 0 || next >= TOTAL_PAGES) return prev;
        setMobileFlipDir(delta > 0 ? 'next' : 'prev');
        triggerSound();
        window.setTimeout(() => setMobileFlipDir(null), 320);
        return next;
      });
    },
    [triggerSound]
  );

  // Keyboard arrow navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA'
      ) {
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (window.innerWidth >= 1024) goNextDesktop();
        else goMobilePage(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (window.innerWidth >= 1024) goPrevDesktop();
        else goMobilePage(-1);
      } else if (e.key === 'Escape') {
        setTocOpen(false);
        setZoomed(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNextDesktop, goPrevDesktop, goMobilePage]);

  // Sync fullscreen status
  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => () => stopCascade(), []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement && stageRef.current?.requestFullscreen) {
      stageRef.current.requestFullscreen().catch(() => {});
    } else if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  };

  // Pointer drag handlers for realistic page scrubbing on Desktop Book
  const startSheetDrag = (
    e: React.PointerEvent<HTMLDivElement>,
    direction: 'forward' | 'backward'
  ) => {
    if (e.button !== 0) return;
    const sheetIndex = direction === 'forward' ? flippedCount : flippedCount - 1;
    if (sheetIndex < 0 || sheetIndex >= TOTAL_SHEETS) return;

    stopCascade();
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragState({
      sheetIndex,
      direction,
      startX: e.clientX,
      progress: direction === 'forward' ? 0 : 1,
      moved: false,
    });
  };

  const moveSheetDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState) return;
    const dx = e.clientX - dragState.startX;
    const moved = dragState.moved || Math.abs(dx) > 6;
    const dragSpan = 340;

    let progress = dragState.direction === 'forward' ? 0 : 1;
    if (dragState.direction === 'forward') {
      progress = Math.max(0, Math.min(1, -dx / dragSpan));
    } else {
      progress = Math.max(0, Math.min(1, 1 - dx / dragSpan));
    }

    setDragState({ ...dragState, progress, moved });
  };

  const endSheetDrag = () => {
    if (!dragState) return;
    const { direction, progress, moved } = dragState;

    if (!moved) {
      // Clean click on sheet flips immediately
      if (direction === 'forward') goNextDesktop();
      else goPrevDesktop();
    } else if (direction === 'forward') {
      if (progress > 0.22) goNextDesktop();
    } else {
      if (progress < 0.78) goPrevDesktop();
    }
    setDragState(null);
  };

  // Spine shift centers Front Cover (-25%), Open Spreads (0%), Back Cover (+25%)
  const spineShift =
    flippedCount === 0
      ? '-translate-x-1/4'
      : flippedCount === TOTAL_SHEETS
      ? 'translate-x-1/4'
      : 'translate-x-0';

  const desktopSpreadLabel =
    flippedCount === 0
      ? `Front Cover · P. 01 / ${TOTAL_PAGES}`
      : flippedCount === TOTAL_SHEETS
      ? `Back Cover · P. ${TOTAL_PAGES} / ${TOTAL_PAGES}`
      : `Pages ${String(flippedCount * 2).padStart(2, '0')}–${String(
          flippedCount * 2 + 1
        ).padStart(2, '0')} / ${TOTAL_PAGES}`;

  const activeRightPageNumber = flippedCount === 0 ? 1 : flippedCount * 2 + 1;
  const activeLeftPageNumber = flippedCount === 0 ? 0 : flippedCount * 2;

  return (
    <div
      ref={stageRef}
      className={`relative flex flex-col bg-[#14171F] text-white ${
        isFullscreen ? 'fixed inset-0 z-50 h-screen' : 'min-h-[calc(100vh-115px)]'
      }`}
    >
      {/* Top Reader Controls Bar */}
      <div className="border-b border-white/10 bg-[#0D1017]/95 backdrop-blur px-4 py-3 sm:px-6 lg:px-10">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center bg-[#0F2547] border border-[#E5C158]/40">
              <BookOpen className="h-4 w-4 text-[#E5C158]" />
            </div>
            <div>
              <p className="font-display text-xs sm:text-sm font-extrabold uppercase tracking-wider text-white">
                2026 Interactive Catalogue Magazine
              </p>
              <p className="text-[10px] text-zinc-400">
                Flip pages, preview palettes &amp; add garments straight to your bag
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setTocOpen((o) => !o)}
              className="inline-flex items-center gap-1.5 border border-white/20 bg-white/5 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-white hover:bg-white hover:text-[#0A0A0A] transition-colors cursor-pointer whitespace-nowrap"
            >
              <List className="h-3.5 w-3.5" />
              <span>Contents</span>
            </button>

            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              aria-label={zoomed ? 'Reset zoom' : 'Zoom in'}
              className="hidden lg:inline-flex items-center gap-1.5 border border-white/20 bg-white/5 px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-white/15 transition-colors cursor-pointer"
            >
              {zoomed ? <ZoomOut className="h-3.5 w-3.5" /> : <ZoomIn className="h-3.5 w-3.5" />}
              <span className="font-mono text-[10px]">{zoomed ? '122%' : '100%'}</span>
            </button>

            <button
              type="button"
              onClick={() => setSoundEnabled((s) => !s)}
              aria-label={soundEnabled ? 'Mute page turn sound' : 'Enable page turn sound'}
              title={soundEnabled ? 'Page Flip Audio: On' : 'Page Flip Audio: Off'}
              className="inline-flex h-8 w-8 items-center justify-center border border-white/20 bg-white/5 text-white hover:bg-white/15 transition-colors cursor-pointer"
            >
              {soundEnabled ? (
                <Volume2 className="h-3.5 w-3.5 text-[#E5C158]" />
              ) : (
                <VolumeX className="h-3.5 w-3.5 text-zinc-400" />
              )}
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen reader'}
              className="hidden sm:inline-flex h-8 w-8 items-center justify-center border border-white/20 bg-white/5 text-white hover:bg-white/15 transition-colors cursor-pointer"
            >
              {isFullscreen ? (
                <Minimize2 className="h-3.5 w-3.5" />
              ) : (
                <Maximize2 className="h-3.5 w-3.5" />
              )}
            </button>

            <a
              href={buildWhatsAppUrl(
                `Hello Tich & Al Projects! I'm reading your 2026 Digital Catalogue (${desktopSpreadLabel}) and would like assistance.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 bg-[#25D366] px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0A0A0A] hover:bg-white transition-colors whitespace-nowrap"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>WhatsApp Desk</span>
            </a>
          </div>
        </div>
      </div>

      {/* Table of Contents Slide-Over Drawer */}
      {tocOpen && (
        <div className="fixed inset-0 z-50 flex justify-start">
          <div
            onClick={() => setTocOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-[1px]"
          />
          <aside className="relative z-10 flex h-full w-full max-w-sm flex-col bg-[#0D1017] text-white border-r border-white/10 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E5C158]">
                  2026 Lookbook Index
                </p>
                <h2 className="font-display text-base font-extrabold uppercase">
                  Jump to Chapter
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setTocOpen(false)}
                className="p-1.5 text-zinc-400 hover:text-white cursor-pointer"
                aria-label="Close contents"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto divide-y divide-white/10 px-4 py-2">
              <button
                type="button"
                onClick={() => handleJumpToPage(1)}
                className="flex w-full items-center justify-between py-3 px-2 text-left hover:bg-white/5 cursor-pointer"
              >
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#E5C158]">
                    Front Cover
                  </p>
                  <p className="text-[11px] text-zinc-400">2026 Collection Edition</p>
                </div>
                <span className="font-mono text-xs text-zinc-400">P.01</span>
              </button>

              {CATALOGUE_CHAPTERS.map((chap) => (
                <button
                  key={chap.number}
                  type="button"
                  onClick={() => handleJumpToPage(chap.pageNumber)}
                  className="flex w-full items-center justify-between gap-3 py-3 px-2 text-left hover:bg-white/5 cursor-pointer"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-white">
                      <span className="mr-2 font-mono text-[#E5C158]">{chap.number}</span>
                      {chap.title}
                    </p>
                    <p className="mt-0.5 truncate text-[11px] text-zinc-400">{chap.subtitle}</p>
                  </div>
                  <span className="font-mono text-xs text-zinc-400 shrink-0">
                    P.{String(chap.pageNumber).padStart(2, '0')}
                  </span>
                </button>
              ))}

              <button
                type="button"
                onClick={() => handleJumpToPage(TOTAL_PAGES)}
                className="flex w-full items-center justify-between py-3 px-2 text-left hover:bg-white/5 cursor-pointer"
              >
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-white">
                    Back Cover &amp; Contact Studio
                  </p>
                  <p className="text-[11px] text-zinc-400">President St, JHB CBD</p>
                </div>
                <span className="font-mono text-xs text-zinc-400">P.{TOTAL_PAGES}</span>
              </button>
            </div>

            <div className="border-t border-white/10 p-4">
              <a
                href={buildWhatsAppUrl('Hello Tich & Al Projects!')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 bg-[#25D366] py-2.5 text-xs font-bold uppercase tracking-wider text-[#0A0A0A]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp {WHATSAPP_NUMBER_DISPLAY}</span>
              </a>
            </div>
          </aside>
        </div>
      )}

      {/* === DESKTOP 3D DOUBLE-SIDED BOOK STAGE (lg+) === */}
      <div className="hidden lg:flex flex-1 flex-col items-center justify-center overflow-hidden px-8 py-6">
        <div
          className={`relative transition-transform duration-500 ease-out ${
            zoomed ? 'scale-[1.2] my-10' : 'scale-100'
          }`}
          style={{
            width: 'min(92vw, 1020px)',
            aspectRatio: '1.46 / 1',
            perspective: '2600px',
          }}
        >
          {/* Floating Side Prev / Next Triggers */}
          <button
            type="button"
            onClick={goPrevDesktop}
            disabled={flippedCount === 0}
            aria-label="Previous spread"
            className="absolute -left-14 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white backdrop-blur transition-all hover:bg-white hover:text-[#0A0A0A] disabled:opacity-25 disabled:pointer-events-none cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={goNextDesktop}
            disabled={flippedCount === TOTAL_SHEETS}
            aria-label="Next spread"
            className="absolute -right-14 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white backdrop-blur transition-all hover:bg-white hover:text-[#0A0A0A] disabled:opacity-25 disabled:pointer-events-none cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Animated Book Spine Frame (shifts to keep Cover, Open Spread, or Back Cover centered) */}
          <div
            className={`relative h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,0.85,0.36,1)] ${spineShift}`}
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Ambient Book Drop Shadow Underneath Open Pages */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-2 left-0 right-0 rounded-sm transition-all duration-700"
              style={{
                left: flippedCount === 0 ? '50%' : '0%',
                right: flippedCount === TOTAL_SHEETS ? '50%' : '0%',
                boxShadow: '0 32px 70px rgba(0, 0, 0, 0.72), 0 8px 24px rgba(0, 0, 0, 0.45)',
              }}
            />

            {/* Left Paper Stack Thickness */}
            {flippedCount > 0 && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1.5 bottom-1.5 left-0 -translate-x-full rounded-l-sm bg-gradient-to-r from-[#d6d3cb] via-[#ece9e2] to-[#f7f5f0] border-y border-l border-zinc-400/50 transition-all duration-500"
                style={{
                  width: `${Math.max(4, flippedCount * 2.2)}px`,
                  backgroundImage:
                    'repeating-linear-gradient(90deg, rgba(0,0,0,0.08) 0px, rgba(0,0,0,0.08) 1px, transparent 1px, transparent 2.5px)',
                }}
              />
            )}

            {/* Right Paper Stack Thickness */}
            {flippedCount < TOTAL_SHEETS && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1.5 bottom-1.5 right-0 translate-x-full rounded-r-sm bg-gradient-to-l from-[#d6d3cb] via-[#ece9e2] to-[#f7f5f0] border-y border-r border-zinc-400/50 transition-all duration-500"
                style={{
                  width: `${Math.max(4, (TOTAL_SHEETS - flippedCount) * 2.2)}px`,
                  backgroundImage:
                    'repeating-linear-gradient(90deg, rgba(0,0,0,0.08) 0px, rgba(0,0,0,0.08) 1px, transparent 1px, transparent 2.5px)',
                }}
              />
            )}

            {/* Central Binding Gutter Line */}
            {flippedCount > 0 && flippedCount < TOTAL_SHEETS && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 bottom-0 left-1/2 z-40 w-[2px] -translate-x-1/2 bg-black/25"
              />
            )}

            {/* Render All 8 Double-Sided 3D Sheets */}
            {Array.from({ length: TOTAL_SHEETS }).map((_, sheetIdx) => {
              const frontPage = CATALOGUE_PAGES[sheetIdx * 2];
              const backPage = CATALOGUE_PAGES[sheetIdx * 2 + 1];
              const isFlipped = sheetIdx < flippedCount;
              const isDraggingThis = dragState?.sheetIndex === sheetIdx;

              const isTopRight = sheetIdx === flippedCount;
              const isTopLeft = sheetIdx === flippedCount - 1;

              // Hover corner curl lifts active corner subtly by ~6deg
              const hoverLiftDeg =
                !isDraggingThis && isTopRight && cornerHover === 'right'
                  ? -6.5
                  : !isDraggingThis && isTopLeft && cornerHover === 'left'
                  ? -173.5
                  : null;

              const rotateY = isDraggingThis
                ? -dragState.progress * 180
                : hoverLiftDeg !== null
                ? hoverLiftDeg
                : isFlipped
                ? -180
                : 0;

              // Proper Z-stacking so top turning page never clips behind neighbors
              const zIndex = isDraggingThis
                ? TOTAL_SHEETS + 20
                : isFlipped
                ? sheetIdx + 1
                : TOTAL_SHEETS - sheetIdx;

              // Dynamic turning sheen intensity during drag
              const turnMidPeak = isDraggingThis
                ? Math.sin(dragState.progress * Math.PI)
                : 0;

              return (
                <div
                  key={sheetIdx}
                  onPointerDown={(e) => {
                    if (isTopRight) startSheetDrag(e, 'forward');
                    else if (isTopLeft) startSheetDrag(e, 'backward');
                  }}
                  onPointerMove={isDraggingThis ? moveSheetDrag : undefined}
                  onPointerUp={isDraggingThis ? endSheetDrag : undefined}
                  onPointerCancel={isDraggingThis ? () => setDragState(null) : undefined}
                  className="absolute top-0 left-1/2 h-full w-1/2 origin-left will-change-transform"
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: `rotateY(${rotateY}deg)`,
                    transition: isDraggingThis
                      ? 'none'
                      : 'transform 720ms cubic-bezier(0.22, 0.85, 0.36, 1)',
                    zIndex,
                    cursor: isTopRight || isTopLeft ? 'grab' : 'default',
                  }}
                >
                  {/* FRONT FACE (Odd / Right Page) */}
                  <div
                    className="absolute inset-0 overflow-hidden border border-zinc-300/60 bg-white shadow-inner"
                    style={{ backfaceVisibility: 'hidden' }}
                  >
                    <MagazinePageRenderer
                      page={frontPage}
                      side="right"
                      onJumpToPage={handleJumpToPage}
                      onNavigate={onNavigate}
                      onQuickAdd={onQuickAdd}
                      onOpenSizeGuide={onOpenSizeGuide}
                    />

                    {/* Specular Turn Highlight During Flip */}
                    {turnMidPeak > 0.01 && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-30"
                        style={{
                          background: `linear-gradient(to left, rgba(255,255,255,${
                            turnMidPeak * 0.22
                          }), rgba(0,0,0,${turnMidPeak * 0.16}))`,
                        }}
                      />
                    )}

                    {/* Interactive Bottom-Right Corner Curl Zone */}
                    {isTopRight && (
                      <div
                        onMouseEnter={() => setCornerHover('right')}
                        onMouseLeave={() => setCornerHover(null)}
                        title="Click or drag to turn page"
                        className="group/curl absolute bottom-0 right-0 z-30 h-16 w-16 cursor-pointer"
                      >
                        <div
                          className={`absolute bottom-0 right-0 h-8 w-8 transition-all duration-300 ${
                            cornerHover === 'right' ? 'h-12 w-12 opacity-100' : 'opacity-60'
                          }`}
                          style={{
                            background:
                              'linear-gradient(135deg, transparent 50%, rgba(15,37,71,0.12) 50%, rgba(229,193,88,0.32) 100%)',
                          }}
                        />
                      </div>
                    )}
                  </div>

                  {/* BACK FACE (Even / Left Page) */}
                  <div
                    className="absolute inset-0 overflow-hidden border border-zinc-300/60 bg-white shadow-inner"
                    style={{
                      backfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                    }}
                  >
                    <MagazinePageRenderer
                      page={backPage}
                      side="left"
                      onJumpToPage={handleJumpToPage}
                      onNavigate={onNavigate}
                      onQuickAdd={onQuickAdd}
                      onOpenSizeGuide={onOpenSizeGuide}
                    />

                    {turnMidPeak > 0.01 && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-30"
                        style={{
                          background: `linear-gradient(to right, rgba(255,255,255,${
                            turnMidPeak * 0.22
                          }), rgba(0,0,0,${turnMidPeak * 0.16}))`,
                        }}
                      />
                    )}

                    {/* Interactive Bottom-Left Corner Curl Zone */}
                    {isTopLeft && (
                      <div
                        onMouseEnter={() => setCornerHover('left')}
                        onMouseLeave={() => setCornerHover(null)}
                        title="Click or drag to flip back"
                        className="group/curl absolute bottom-0 left-0 z-30 h-16 w-16 cursor-pointer"
                      >
                        <div
                          className={`absolute bottom-0 left-0 h-8 w-8 transition-all duration-300 ${
                            cornerHover === 'left' ? 'h-12 w-12 opacity-100' : 'opacity-60'
                          }`}
                          style={{
                            background:
                              'linear-gradient(225deg, transparent 50%, rgba(15,37,71,0.12) 50%, rgba(229,193,88,0.32) 100%)',
                          }}
                        />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* === MOBILE / TABLET SINGLE-PAGE 3D READER (< lg) === */}
      <div className="flex lg:hidden flex-1 flex-col items-center justify-center px-3 py-4">
        <p className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-400">
          Swipe Left or Right to Flip Pages
        </p>

        <div
          className="relative w-full max-w-[440px] touch-pan-y"
          style={{ aspectRatio: '3 / 4.65', minHeight: '490px', perspective: '1600px' }}
          onPointerDown={(e) => {
            mobileSwipeStartX.current = e.clientX;
          }}
          onPointerUp={(e) => {
            if (mobileSwipeStartX.current === null) return;
            const dx = e.clientX - mobileSwipeStartX.current;
            mobileSwipeStartX.current = null;
            if (dx < -40) goMobilePage(1);
            else if (dx > 40) goMobilePage(-1);
          }}
        >
          <div
            className="h-full w-full overflow-hidden border border-white/15 bg-white shadow-2xl transition-all duration-300 ease-out"
            style={{
              transform:
                mobileFlipDir === 'next'
                  ? 'rotateY(-10deg) scale(0.98)'
                  : mobileFlipDir === 'prev'
                  ? 'rotateY(10deg) scale(0.98)'
                  : 'rotateY(0deg) scale(1)',
            }}
          >
            <MagazinePageRenderer
              page={CATALOGUE_PAGES[mobilePageIdx]}
              side="single"
              onJumpToPage={handleJumpToPage}
              onNavigate={onNavigate}
              onQuickAdd={onQuickAdd}
              onOpenSizeGuide={onOpenSizeGuide}
            />
          </div>
        </div>

        <div className="mt-4 flex w-full max-w-[440px] items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => goMobilePage(-1)}
            disabled={mobilePageIdx === 0}
            className="inline-flex min-h-[40px] items-center gap-1 border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white disabled:opacity-30 cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Prev</span>
          </button>

          <span className="font-mono text-xs font-semibold text-zinc-200 tabular-nums">
            Page {String(mobilePageIdx + 1).padStart(2, '0')} / {TOTAL_PAGES}
          </span>

          <button
            type="button"
            onClick={() => goMobilePage(1)}
            disabled={mobilePageIdx === TOTAL_PAGES - 1}
            className="inline-flex min-h-[40px] items-center gap-1 bg-[#E5C158] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#0A0A0A] disabled:opacity-30 cursor-pointer"
          >
            <span>Next</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Bottom Spread Scrubber & Chapter Navigation Strip */}
      <div className="border-t border-white/10 bg-[#0D1017]/95 px-4 py-3 sm:px-6 lg:px-10">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {/* Desktop Spread Step Controls */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              type="button"
              onClick={goPrevDesktop}
              disabled={flippedCount === 0}
              className="inline-flex items-center gap-1 border border-white/20 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white hover:bg-white hover:text-[#0A0A0A] disabled:opacity-30 transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              <span>Prev</span>
            </button>
            <span className="min-w-[175px] text-center font-mono text-xs font-semibold text-zinc-200 tabular-nums">
              {desktopSpreadLabel}
            </span>
            <button
              type="button"
              onClick={goNextDesktop}
              disabled={flippedCount === TOTAL_SHEETS}
              className="inline-flex items-center gap-1 bg-[#E5C158] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0A0A0A] hover:bg-white disabled:opacity-30 transition-colors cursor-pointer"
            >
              <span>Flip Page</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Interactive Spread Thumbnail Dots */}
          <div className="no-scrollbar flex items-center justify-start sm:justify-center gap-1.5 overflow-x-auto py-0.5">
            {Array.from({ length: TOTAL_SHEETS + 1 }, (_, sheet) => ({
              sheet,
              label:
                sheet === 0
                  ? 'Cover'
                  : sheet === TOTAL_SHEETS
                  ? 'Back'
                  : `${sheet * 2}–${sheet * 2 + 1}`,
            })).map((item) => {
              const isActiveDesktop = flippedCount === item.sheet;
              const mobileActivePage = mobilePageIdx + 1;
              const isActiveMobile =
                (item.sheet === 0 && mobileActivePage === 1) ||
                (item.sheet === TOTAL_SHEETS && mobileActivePage === TOTAL_PAGES) ||
                mobileActivePage === item.sheet * 2 ||
                mobileActivePage === item.sheet * 2 + 1;

              return (
                <button
                  key={item.sheet}
                  type="button"
                  onClick={() => {
                    jumpToTargetSheets(item.sheet);
                    setMobilePageIdx(
                      item.sheet === 0
                        ? 0
                        : item.sheet === TOTAL_SHEETS
                        ? TOTAL_PAGES - 1
                        : item.sheet * 2 - 1
                    );
                  }}
                  className={`px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActiveDesktop || isActiveMobile
                      ? 'bg-white text-[#0A0A0A]'
                      : 'border border-white/15 bg-white/5 text-zinc-400 hover:border-white/40 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <p className="hidden xl:block text-[11px] text-zinc-400 tabular-nums">
            {activeLeftPageNumber > 0 || activeRightPageNumber === 1
              ? 'Drag page edges or press ← → keys to flip'
              : ''}
          </p>
        </div>
      </div>
    </div>
  );
}
