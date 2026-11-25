import React, { useEffect, useState, ReactNode } from 'react';
import { Drawer as VaulPrimitive } from 'vaul';
import { X, Maximize2, Minimize2 } from 'lucide-react';
import { useShop } from '../context/ShopContext';

interface VaulDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  subtitle?: string;
  headerExtra?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  maxWidthClass?: string;
  dismissible?: boolean;
  id?: string;
}

const SNAP_POINTS: (number | string)[] = [0.78, 1];

export const VaulDrawer: React.FC<VaulDrawerProps> = ({
  open,
  onOpenChange,
  title,
  subtitle,
  headerExtra,
  children,
  footer,
  maxWidthClass = 'max-w-2xl',
  dismissible = true,
  id,
}) => {
  const { theme } = useShop();
  const isLight = theme === 'light';
  const [snap, setSnap] = useState<number | string | null>(0.78);

  useEffect(() => {
    if (open) {
      setSnap(0.78);
    }
  }, [open]);

  const isFullScreen = snap === 1;

  return (
    <VaulPrimitive.Root
      open={open}
      onOpenChange={onOpenChange}
      direction="bottom"
      snapPoints={SNAP_POINTS}
      fadeFromIndex={0}
      activeSnapPoint={snap}
      setActiveSnapPoint={setSnap}
      dismissible={dismissible}
      disablePreventScroll={false}
    >
      <VaulPrimitive.Portal>
        <VaulPrimitive.Overlay className="fixed inset-0 z-[70] bg-black/65 backdrop-blur-sm overscroll-none touch-none" />
        <VaulPrimitive.Content
          id={id}
          aria-describedby={undefined}
          className={`fixed inset-x-0 bottom-0 z-[71] mx-auto w-full ${maxWidthClass} h-[100dvh] outline-none overscroll-none`}
        >
          <div
            style={{ height: isFullScreen ? '100dvh' : '78dvh' }}
            className={`w-full flex flex-col overflow-hidden transition-[height,border-radius] duration-300 ease-out shadow-2xl border ${
              isFullScreen ? 'rounded-none border-x-0 border-b-0' : 'rounded-t-3xl border-b-0'
            } ${
              isLight
                ? 'bg-[#faf9f6] border-black/10 text-[#17161a]'
                : 'bg-[#121216] border-white/15 text-white'
            }`}
          >
            {/* Tactile Drag Handle — drag up for full screen, drag down to close */}
            <div className="flex flex-col items-center pt-2.5 pb-1 shrink-0 cursor-grab active:cursor-grabbing">
              <VaulPrimitive.Handle
                className={`h-1.5 w-12 rounded-full transition-colors ${
                  isLight ? 'bg-black/20 hover:bg-black/35' : 'bg-white/25 hover:bg-white/45'
                }`}
              />
            </div>

            {/* Minimal Header */}
            <div
              className={`flex items-center justify-between gap-3 px-5 py-3 border-b shrink-0 ${
                isLight ? 'border-black/10' : 'border-white/10'
              }`}
            >
              <div className="min-w-0">
                <VaulPrimitive.Title className="font-headline text-base sm:text-lg font-bold tracking-tight truncate">
                  {title}
                </VaulPrimitive.Title>
                {subtitle && (
                  <p
                    className={`text-[11px] truncate ${
                      isLight ? 'text-black/60' : 'text-white/60'
                    }`}
                  >
                    {subtitle}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {headerExtra}

                <button
                  type="button"
                  onClick={() => setSnap(isFullScreen ? 0.78 : 1)}
                  aria-label={isFullScreen ? 'Exit full screen' : 'Expand to full screen'}
                  title={isFullScreen ? 'Restore sheet' : 'Full screen'}
                  className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                    isLight
                      ? 'border-black/10 text-black/65 hover:bg-black/5 hover:text-black'
                      : 'border-white/15 text-white/70 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {isFullScreen ? (
                    <Minimize2 className="w-3.5 h-3.5" />
                  ) : (
                    <Maximize2 className="w-3.5 h-3.5" />
                  )}
                </button>

                {dismissible && (
                  <button
                    type="button"
                    onClick={() => onOpenChange(false)}
                    aria-label={`Close ${title}`}
                    className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                      isLight
                        ? 'border-black/10 text-black/70 hover:bg-black/5 hover:text-black'
                        : 'border-white/15 text-white/75 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 py-4">{children}</div>

            {/* Optional Sticky Footer */}
            {footer && (
              <div
                className={`px-5 py-4 border-t shrink-0 ${
                  isLight ? 'border-black/10 bg-[#faf9f6]' : 'border-white/10 bg-[#121216]'
                }`}
              >
                {footer}
              </div>
            )}
          </div>
        </VaulPrimitive.Content>
      </VaulPrimitive.Portal>
    </VaulPrimitive.Root>
  );
};
