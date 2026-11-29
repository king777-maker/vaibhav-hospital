import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { prefersReducedMotion } from './motion/tokens';

interface RouterContextValue {
  path: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue>({
  path: '/',
  navigate: () => {},
});

export function normalizePath(raw: string): string {
  const withoutOrigin = raw.replace(/^https?:\/\/[^/]+/, '');
  const [pathname] = withoutOrigin.split(/[?#]/);
  const cleaned = pathname.replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned;
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [path, setPath] = useState<string>(() => normalizePath(window.location.pathname));

  useEffect(() => {
    const onPopState = () => {
      setPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: string) => {
    const [targetPath, hash] = to.split('#');
    const normalized = normalizePath(targetPath || '/');
    const fullUrl = hash ? `${normalized}#${hash}` : normalized;
    const isRouteChange = normalized !== normalizePath(window.location.pathname);

    const commitUpdate = () => {
      if (isRouteChange) {
        window.history.pushState({}, '', fullUrl);
        flushSync(() => setPath(normalized));
      } else if (hash) {
        window.history.replaceState({}, '', fullUrl);
      }
    };

    if (
      isRouteChange &&
      typeof document.startViewTransition === 'function' &&
      !prefersReducedMotion()
    ) {
      document.startViewTransition(commitUpdate);
    } else {
      commitUpdate();
    }

    if (hash) {
      window.requestAnimationFrame(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, []);

  return (
    <RouterContext.Provider value={{ path, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}

interface LinkProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: string;
  children: ReactNode;
}

export function Link({ to, onClick, children, ...rest }: LinkProps) {
  const { navigate } = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (
      e.defaultPrevented ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0
    ) {
      return;
    }
    e.preventDefault();
    onClick?.(e);
    navigate(to);
  };

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
