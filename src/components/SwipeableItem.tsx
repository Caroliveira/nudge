import React, { useState, useRef, useEffect } from 'react';
import { motion, useMotionValue, useTransform, PanInfo, MotionValue, animate } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { SWIPE_CONFIG } from '../constants';

interface SwipeableItemProps {
  children: React.ReactNode;
  onSwipeRight?: () => void;
  renderLeftBackground?: (x: MotionValue<number>, isConfirmed: boolean) => React.ReactNode;
  onSwipeLeft?: () => void;
  renderRightBackground?: (x: MotionValue<number>, isConfirmed: boolean) => React.ReactNode;
  className?: string;
}

const SwipeableItem: React.FC<SwipeableItemProps> = ({
  children,
  onSwipeRight,
  renderLeftBackground,
  onSwipeLeft,
  renderRightBackground,
  className = '',
}) => {
  const { t } = useTranslation();
  const x = useMotionValue(0);
  const isDragging = useRef(false);
  const dragTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [isLeftConfirmed, setIsLeftConfirmed] = useState(false);
  const [isRightConfirmed, setIsRightConfirmed] = useState(false);
  const holdTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [isHoldingDelete, setIsHoldingDelete] = useState(false);
  const [holdAnnouncement, setHoldAnnouncement] = useState('');

  const rightOpacity = useTransform(x, (val) => (val < -5 ? 1 : 0));
  const leftOpacity = useTransform(x, (val) => (val > 5 ? 1 : 0));

  useEffect(() => {
    return () => {
      if (dragTimeoutRef.current) clearTimeout(dragTimeoutRef.current);
      if (holdTimeoutRef.current) clearTimeout(holdTimeoutRef.current);
    };
  }, []);

  const cancelHoldToDelete = (announce: boolean) => {
    if (!holdTimeoutRef.current) return;
    clearTimeout(holdTimeoutRef.current);
    holdTimeoutRef.current = null;
    setIsHoldingDelete(false);
    if (announce) setHoldAnnouncement(t('swipe.holdCancelled'));
  };

  const handleDragStart = () => {
    isDragging.current = true;
  };

  const handleDragEnd = async (_: unknown, info: PanInfo) => {
    // Small timeout to prevent click immediately after drag release
    dragTimeoutRef.current = setTimeout(() => {
      isDragging.current = false;
    }, SWIPE_CONFIG.DRAG_END_TIMEOUT_MS);

    const currentX = info.offset.x;
    const threshold = SWIPE_CONFIG.THRESHOLD_PX;

    if (currentX < -threshold && onSwipeLeft) {
      setIsLeftConfirmed(true);
      await animate(x, -window.innerWidth, { type: "spring", stiffness: 500, damping: 50, mass: 1 });
      onSwipeLeft();
    } else if (currentX > threshold && onSwipeRight) {
      setIsRightConfirmed(true);
      onSwipeRight();
      await animate(x, 0, { type: "spring", stiffness: 500, damping: 50 });
      setIsRightConfirmed(false);
    } else {
      animate(x, 0, { type: "spring", stiffness: 500, damping: 50 });
    }
  };

  const isDeleteKey = (key: string) => key === 'Delete' || key === 'Backspace';

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (isDeleteKey(e.key) && onSwipeLeft) {
      // Deleting from the keyboard requires holding the key: a stray Backspace must not
      // delete permanently. Releasing early (keyup) or leaving the item cancels it.
      e.preventDefault();
      if (e.repeat || holdTimeoutRef.current) return;
      setIsHoldingDelete(true);
      setHoldAnnouncement(t('swipe.keepHolding'));
      holdTimeoutRef.current = setTimeout(() => {
        holdTimeoutRef.current = null;
        setIsHoldingDelete(false);
        setHoldAnnouncement('');
        onSwipeLeft();
      }, SWIPE_CONFIG.HOLD_TO_DELETE_MS);
    }
    else if (e.key === 'Enter' && onSwipeRight) {
      onSwipeRight();
      e.preventDefault();
    }
  };

  const descriptionId = React.useId();

  return (
    <div
      className={`relative overflow-hidden rounded-xl touch-pan-y select-none focus:outline-none focus:ring-2 focus:ring-accent ${className}`}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onKeyUp={(e) => {
        if (isDeleteKey(e.key)) cancelHoldToDelete(true);
      }}
      onBlur={() => cancelHoldToDelete(false)}
      role="listitem"
      aria-describedby={descriptionId}
    >
      <span id={descriptionId} className="sr-only">
        {onSwipeLeft ? t('swipe.a11yRemove') : ''}
        {onSwipeRight ? t('swipe.a11yEdit') : ''}
      </span>
      <span className="sr-only" aria-live="polite">
        {holdAnnouncement}
      </span>

      {isHoldingDelete && (
        <div className="absolute inset-x-0 bottom-0 h-1 z-20 bg-red-500/15" aria-hidden="true">
          <div
            data-testid="hold-to-delete-progress"
            className="h-full bg-red-500"
            style={{
              animation: `hold-to-delete ${SWIPE_CONFIG.HOLD_TO_DELETE_MS}ms linear forwards`,
            }}
          />
        </div>
      )}

      {renderRightBackground && (
        <motion.div
          className="absolute inset-y-0 right-0 w-full"
          style={{
            opacity: rightOpacity,
          }}
          aria-hidden="true"
        >
          {renderRightBackground(x, isLeftConfirmed)}
        </motion.div>
      )}

      {renderLeftBackground && (
        <motion.div
          className="absolute inset-y-0 left-0 w-full"
          style={{
            opacity: leftOpacity,
          }}
          aria-hidden="true"
        >
          {renderLeftBackground(x, isRightConfirmed)}
        </motion.div>
      )}

      <motion.div
        className="relative z-10"
        style={{ x }}
        drag="x"
        dragConstraints={{
          left: onSwipeLeft ? -SWIPE_CONFIG.DRAG_CONSTRAINT_PX : 0,
          right: onSwipeRight ? SWIPE_CONFIG.DRAG_CONSTRAINT_PX : 0
        }}
        dragElastic={0}
        dragSnapToOrigin={false}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onClickCapture={(e) => {
          if (isDragging.current) {
            e.preventDefault();
            e.stopPropagation();
          }
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};

export default SwipeableItem;
