import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { useMediaQuery } from '@/hooks/use-media-query';

type Listener = (event: MediaQueryListEvent) => void;

function mockMatchMedia(matches: boolean) {
  const listeners = new Set<Listener>();
  const mql: Partial<MediaQueryList> = {
    matches,
    media: '(min-width: 768px)',
    onchange: null,
    addEventListener: ((_: string, listener: EventListenerOrEventListenerObject) => {
      listeners.add(listener as Listener);
    }) as MediaQueryList['addEventListener'],
    removeEventListener: ((_: string, listener: EventListenerOrEventListenerObject) => {
      listeners.delete(listener as Listener);
    }) as MediaQueryList['removeEventListener'],
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  };

  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    configurable: true,
    value: vi.fn().mockReturnValue(mql),
  });

  return {
    mql,
    fire(next: boolean) {
      (mql as { matches: boolean }).matches = next;
      listeners.forEach((listener) => listener({ matches: next } as MediaQueryListEvent));
    },
  };
}

describe('useMediaQuery', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns the initial match state', () => {
    mockMatchMedia(true);
    const { result } = renderHook(() => useMediaQuery('(min-width: 768px)'));
    expect(result.current).toBe(true);
  });

  it('updates when the media query changes', () => {
    const ctrl = mockMatchMedia(false);
    const { result } = renderHook(() => useMediaQuery('(min-width: 768px)'));
    expect(result.current).toBe(false);
    act(() => {
      ctrl.fire(true);
    });
    expect(result.current).toBe(true);
  });
});
