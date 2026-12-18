import { useCallback, useEffect, useRef, useState } from 'react';
import { type AppRoute, INITIAL_ROUTE } from '../types/navigation';

interface StackFrame {
  route: AppRoute;
  scrollY: number;
}

function routesEqual(a: AppRoute, b: AppRoute): boolean {
  return (
    a.tab === b.tab &&
    a.quranSurah === b.quranSurah &&
    a.quranPara === b.quranPara &&
    a.quranAyah === b.quranAyah &&
    a.worshipSection === b.worshipSection &&
    a.exploreSection === b.exploreSection &&
    a.zikrFilter === b.zikrFilter &&
    a.hadeesTopic === b.hadeesTopic &&
    a.hadeesId === b.hadeesId &&
    a.scholarId === b.scholarId &&
    a.bookId === b.bookId
  );
}

export function useAppNavigation() {
  const [stack, setStack] = useState<StackFrame[]>([{ route: INITIAL_ROUTE, scrollY: 0 }]);
  const stackRef = useRef<StackFrame[]>(stack);
  stackRef.current = stack;

  useEffect(() => {
    try {
      window.history.replaceState({ jksIndex: 0 }, '');
    } catch {
      // Ignore restricted history API contexts
    }

    const handlePopState = (event: PopStateEvent) => {
      const currentStack = stackRef.current;
      if (currentStack.length <= 1) return;

      const state = event.state as { jksIndex?: number } | null;
      const targetIndex =
        state && typeof state.jksIndex === 'number'
          ? Math.max(0, Math.min(currentStack.length - 1, state.jksIndex))
          : currentStack.length - 2;

      const nextStack = currentStack.slice(0, targetIndex + 1);
      const targetFrame = nextStack[nextStack.length - 1];
      stackRef.current = nextStack;
      setStack(nextStack);

      window.requestAnimationFrame(() => {
        window.scrollTo({ top: targetFrame.scrollY, behavior: 'auto' });
      });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const currentFrame = stack[stack.length - 1] ?? { route: INITIAL_ROUTE, scrollY: 0 };
  const route = currentFrame.route;
  const previousRoute = stack.length > 1 ? stack[stack.length - 2].route : null;
  const canGoBack = stack.length > 1 || route.tab !== 'home';

  const navigate = useCallback((patchOrUpdater: Partial<AppRoute> | ((prev: AppRoute) => AppRoute)) => {
    const currentStack = stackRef.current;
    const topIndex = currentStack.length - 1;
    const prevRoute = currentStack[topIndex].route;
    const nextRoute =
      typeof patchOrUpdater === 'function'
        ? patchOrUpdater(prevRoute)
        : { ...prevRoute, ...patchOrUpdater };

    if (routesEqual(prevRoute, nextRoute)) return;

    const currentScrollY = typeof window !== 'undefined' ? window.scrollY : 0;
    const updatedStack = currentStack.map((frame, idx) =>
      idx === topIndex ? { ...frame, scrollY: currentScrollY } : frame,
    );
    const nextStack = [...updatedStack, { route: nextRoute, scrollY: 0 }];
    const nextIndex = nextStack.length - 1;

    stackRef.current = nextStack;
    setStack(nextStack);

    try {
      window.history.pushState({ jksIndex: nextIndex }, '');
    } catch {
      // Fallback safely when history API is unavailable
    }

    window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'auto' });
    });
  }, []);

  const goBack = useCallback(() => {
    const currentStack = stackRef.current;
    if (currentStack.length <= 1) {
      if (currentStack[0]?.route.tab !== 'home') {
        const homeStack: StackFrame[] = [{ route: INITIAL_ROUTE, scrollY: 0 }];
        stackRef.current = homeStack;
        setStack(homeStack);
      }
      return;
    }

    const histState = window.history.state as { jksIndex?: number } | null;
    if (histState && typeof histState.jksIndex === 'number' && histState.jksIndex > 0) {
      window.history.back();
      return;
    }

    const nextStack = currentStack.slice(0, currentStack.length - 1);
    const targetFrame = nextStack[nextStack.length - 1];
    stackRef.current = nextStack;
    setStack(nextStack);

    window.requestAnimationFrame(() => {
      window.scrollTo({ top: targetFrame.scrollY, behavior: 'auto' });
    });
  }, []);

  const selectBottomTab = useCallback(
    (tab: AppRoute['tab']) => {
      navigate({
        tab,
        quranSurah: null,
        quranPara: null,
        quranAyah: null,
        hadeesId: null,
        bookId: null,
      });
    },
    [navigate],
  );

  return {
    route,
    previousRoute,
    canGoBack,
    navigate,
    goBack,
    selectBottomTab,
  };
}
