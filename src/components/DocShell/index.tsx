import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {useLocation} from '@docusaurus/router';
import DocNav from '@site/src/components/DocNav';

type DocShellState = {
  navOpen: boolean;
  tocOpen: boolean;
};

const DocShellContext = createContext<DocShellState>({
  navOpen: false,
  tocOpen: false,
});

export function useDocShell(): DocShellState {
  return useContext(DocShellContext);
}

function Controls({
  navOpen,
  tocOpen,
  onToggleNav,
  onToggleToc,
}: {
  navOpen: boolean;
  tocOpen: boolean;
  onToggleNav: () => void;
  onToggleToc: () => void;
}): ReactNode {
  return (
    <div className="doccontrols">
      <button
        type="button"
        className="docnav-control"
        aria-expanded={navOpen}
        aria-controls="docs-nav"
        onClick={onToggleNav}>
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          aria-hidden="true">
          <path d="M4 5h16M4 12h16M4 19h16" />
        </svg>
        <span>Documentation</span>
      </button>
      <button
        type="button"
        className="doctoc-control"
        aria-expanded={tocOpen}
        aria-controls="docs-toc"
        onClick={onToggleToc}>
        <span>On this page</span>
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
    </div>
  );
}

/**
 * Shared documentation shell (Doop "Documentation Layout"): three columns on
 * desktop (sidebar, article, table of contents), two on tablet with a
 * collapsible contents disclosure, one column on mobile with collapsible
 * documentation navigation and contents.
 */
export default function DocShell({children}: {children: ReactNode}): ReactNode {
  const [navOpen, setNavOpen] = useState(false);
  const [tocOpen, setTocOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setNavOpen(false);
    setTocOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!navOpen && !tocOpen) {
      return undefined;
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setNavOpen(false);
        setTocOpen(false);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [navOpen, tocOpen]);

  const value = useMemo(() => ({navOpen, tocOpen}), [navOpen, tocOpen]);

  return (
    <DocShellContext.Provider value={value}>
      <div className="doclayout">
        <div
          className="docgrid"
          data-nav={navOpen ? 'open' : 'closed'}
          data-toc={tocOpen ? 'open' : 'closed'}>
          <Controls
            navOpen={navOpen}
            tocOpen={tocOpen}
            onToggleNav={() => setNavOpen((v) => !v)}
            onToggleToc={() => setTocOpen((v) => !v)}
          />
          <aside id="docs-nav" className="docsidebar">
            <DocNav />
          </aside>
          {children}
        </div>
      </div>
    </DocShellContext.Provider>
  );
}
