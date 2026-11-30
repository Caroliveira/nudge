import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, act, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SwipeableItem from './SwipeableItem';
import { motion, PanInfo, HTMLMotionProps, animate } from 'framer-motion';
import { SWIPE_CONFIG } from '../constants';

vi.mock('framer-motion', () => ({
  motion: {
    div: vi.fn(({
      children,
      onKeyDown,
      drag: _drag,
      dragConstraints: _dragConstraints,
      dragElastic: _dragElastic,
      dragSnapToOrigin: _dragSnapToOrigin,
      onDragEnd: _onDragEnd,
      onDrag: _onDrag,
      onDragStart: _onDragStart,
      onAnimationStart: _onAnimationStart,
      style: _style,
      ...props
    }: HTMLMotionProps<"div">) => (
      <div
        data-testid="motion-div"
        onKeyDown={onKeyDown}
        {...props}
      >
        {children as React.ReactNode}
      </div>
    ))
  },
  useMotionValue: vi.fn(() => ({
    get: () => 0,
    set: vi.fn(),
    on: vi.fn(),
    onChange: vi.fn(),
    attach: vi.fn()
  })),
  useTransform: vi.fn(() => ({
    get: () => 0,
    on: vi.fn(),
    onChange: vi.fn(),
    attach: vi.fn()
  })),
  useMotionValueEvent: vi.fn(),
  animate: vi.fn().mockResolvedValue(undefined),
}));

describe('SwipeableItem', () => {
  const mockOnSwipeLeft = vi.fn();
  const mockOnSwipeRight = vi.fn();
  const defaultProps = {
    onSwipeLeft: mockOnSwipeLeft,
    onSwipeRight: mockOnSwipeRight,
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('Rendering', () => {
    it('renders children correctly', () => {
      render(
        <SwipeableItem {...defaultProps}>
          <div>Test Content</div>
        </SwipeableItem>
      );
      expect(screen.getByText('Test Content')).toBeInTheDocument();
    });
  });

  describe('Drag Interactions', () => {
    const simulateDragEnd = async (offsetX: number) => {
      const mockMotionDiv = vi.mocked(motion.div);
      const props = mockMotionDiv.mock.lastCall?.[0] as HTMLMotionProps<"div">;
      const onDragEnd = props.onDragEnd;

      if (!onDragEnd) throw new Error('onDragEnd not defined on motion.div');

      await act(async () => {
        await onDragEnd({} as any, { offset: { x: offsetX, y: 0 } } as PanInfo);
      });
    };

    it('triggers onSwipeLeft when dragged past negative threshold', async () => {
      render(
        <SwipeableItem {...defaultProps}>
          <div>Content</div>
        </SwipeableItem>
      );

      await simulateDragEnd(-(SWIPE_CONFIG.THRESHOLD_PX + 10));

      expect(mockOnSwipeLeft).toHaveBeenCalled();
      expect(mockOnSwipeRight).not.toHaveBeenCalled();
      expect(animate).toHaveBeenCalledWith(expect.anything(), -window.innerWidth, expect.anything());
    });

    it('triggers onSwipeRight when dragged past positive threshold', async () => {
      render(
        <SwipeableItem {...defaultProps}>
          <div>Content</div>
        </SwipeableItem>
      );

      await simulateDragEnd(SWIPE_CONFIG.THRESHOLD_PX + 10);

      expect(mockOnSwipeRight).toHaveBeenCalled();
      expect(mockOnSwipeLeft).not.toHaveBeenCalled();
      expect(animate).toHaveBeenCalledWith(expect.anything(), 0, expect.anything());
    });

    it('does not trigger actions when drag is within threshold', async () => {
      render(
        <SwipeableItem {...defaultProps}>
          <div>Content</div>
        </SwipeableItem>
      );

      await simulateDragEnd(SWIPE_CONFIG.THRESHOLD_PX - 10);

      expect(mockOnSwipeRight).not.toHaveBeenCalled();
      expect(mockOnSwipeLeft).not.toHaveBeenCalled();
    });
  });

  describe('Keyboard Interactions', () => {
    const renderFocused = () => {
      render(
        <SwipeableItem {...defaultProps}>
          <div>Content</div>
        </SwipeableItem>
      );
      const element = screen.getByRole('listitem');
      element.focus();
      return element;
    };

    it('does not delete on a quick Delete/Backspace tap', () => {
      vi.useFakeTimers();
      const element = renderFocused();

      fireEvent.keyDown(element, { key: 'Backspace' });
      act(() => vi.advanceTimersByTime(300));
      fireEvent.keyUp(element, { key: 'Backspace' });
      act(() => vi.advanceTimersByTime(SWIPE_CONFIG.HOLD_TO_DELETE_MS));

      expect(mockOnSwipeLeft).not.toHaveBeenCalled();
      expect(screen.getByText('Deletion cancelled.')).toBeInTheDocument();
      vi.useRealTimers();
    });

    it('deletes after holding Delete for the full duration, with progress and announcement', () => {
      vi.useFakeTimers();
      const element = renderFocused();

      fireEvent.keyDown(element, { key: 'Delete' });
      expect(screen.getByTestId('hold-to-delete-progress')).toBeInTheDocument();
      expect(screen.getByText('Keep holding to delete this task.')).toBeInTheDocument();

      // Auto-repeat keydown events while holding must not restart the timer.
      act(() => vi.advanceTimersByTime(SWIPE_CONFIG.HOLD_TO_DELETE_MS - 100));
      fireEvent.keyDown(element, { key: 'Delete', repeat: true });
      expect(mockOnSwipeLeft).not.toHaveBeenCalled();

      act(() => vi.advanceTimersByTime(100));
      expect(mockOnSwipeLeft).toHaveBeenCalledTimes(1);
      expect(screen.queryByTestId('hold-to-delete-progress')).not.toBeInTheDocument();
      vi.useRealTimers();
    });

    it('cancels the hold when focus leaves the item', () => {
      vi.useFakeTimers();
      const element = renderFocused();

      fireEvent.keyDown(element, { key: 'Delete' });
      fireEvent.blur(element);
      act(() => vi.advanceTimersByTime(SWIPE_CONFIG.HOLD_TO_DELETE_MS));

      expect(mockOnSwipeLeft).not.toHaveBeenCalled();
      vi.useRealTimers();
    });

    it('triggers onSwipeRight on Enter key', async () => {
      const user = userEvent.setup();
      render(
        <SwipeableItem {...defaultProps}>
          <div>Content</div>
        </SwipeableItem>
      );

      const element = screen.getByRole('listitem');
      element.focus();
      await user.keyboard('{Enter}');

      expect(mockOnSwipeRight).toHaveBeenCalled();
    });
  });
});
