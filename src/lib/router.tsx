import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

export interface RouterContextValue {
  pathname: string;
  search: string;
  navigate: (to: string, options?: { replace?: boolean }) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

function normalizeUrl(to: string): { pathname: string; search: string; hash: string; full: string } {
  const url = new URL(to, window.location.origin);
  const cleanPath = url.pathname.length > 1 && url.pathname.endsWith('/')
    ? url.pathname.slice(0, -1)
    : url.pathname;
  return {
    pathname: cleanPath || '/',
    search: url.search,
    hash: url.hash,
    full: `${cleanPath || '/'}${url.search}${url.hash}`,
  };
}

export const RouterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [locationState, setLocationState] = useState<{ pathname: string; search: string }>(() => {
    const cleanPath =
      window.location.pathname.length > 1 && window.location.pathname.endsWith('/')
        ? window.location.pathname.slice(0, -1)
        : window.location.pathname;
    return {
      pathname: cleanPath || '/',
      search: window.location.search,
    };
  });

  const navigate = useCallback((to: string, options?: { replace?: boolean }) => {
    const next = normalizeUrl(to);
    if (options?.replace) {
      window.history.replaceState(null, '', next.full);
    } else {
      window.history.pushState(null, '', next.full);
    }
    setLocationState({ pathname: next.pathname, search: next.search });
    if (next.hash) {
      const targetId = next.hash.slice(1);
      window.requestAnimationFrame(() => {
        const el = document.getElementById(targetId);
        if (el) {
          const y = el.getBoundingClientRect().top + window.scrollY - 64;
          window.scrollTo({ top: Math.max(0, y), left: 0, behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
        }
      });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      const cleanPath =
        window.location.pathname.length > 1 && window.location.pathname.endsWith('/')
          ? window.location.pathname.slice(0, -1)
          : window.location.pathname;
      setLocationState({
        pathname: cleanPath || '/',
        search: window.location.search,
      });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  return (
    <RouterContext.Provider value={{ pathname: locationState.pathname, search: locationState.search, navigate }}>
      {children}
    </RouterContext.Provider>
  );
};

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside RouterProvider');
  }
  return ctx;
}

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  replace?: boolean;
}

export const Link: React.FC<LinkProps> = ({ to, replace, onClick, children, ...rest }) => {
  const { navigate } = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.altKey ||
      e.ctrlKey ||
      e.shiftKey ||
      rest.target === '_blank'
    ) {
      return;
    }
    e.preventDefault();
    navigate(to, { replace });
  };

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
};
