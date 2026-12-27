import {useEffect, useState, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import DocNav from '@site/src/components/DocNav';
import {BLOG_NAV_ITEMS} from '@site/src/config/navigation';

type Props = {
  toc?: ReactNode;
  children: ReactNode;
  title?: string;
  description?: string;
};

/**
 * Blog swizzle: blog index, archive, tags and article pages use the same
 * documentation shell as the docs (Doop "Documentation Layout" + "Blog Entry").
 */
export default function BlogLayout({toc, children, ...layoutProps}: Props): ReactNode {
  const [navOpen, setNavOpen] = useState(false);
  const [tocOpen, setTocOpen] = useState(false);
  const {pathname} = useLocation();
  const {siteConfig} = useDocusaurusContext();

  useEffect(() => {
    setNavOpen(false);
    setTocOpen(false);
  }, [pathname]);

  const base = siteConfig.baseUrl.replace(/\/+$/, '');
  const path = (base && pathname.startsWith(base) ? pathname.slice(base.length) : pathname)
    .replace(/\/+$/, '') || '/';
  const isBlogRoot = path === '/blog';

  return (
    <Layout {...layoutProps}>
      <div className="doclayout">
      <div
        className="docgrid"
        data-nav={navOpen ? 'open' : 'closed'}
        data-toc={tocOpen ? 'open' : 'closed'}>
        <div className="doccontrols">
          <button
            type="button"
            className="docnav-control"
            aria-expanded={navOpen}
            aria-controls="docs-nav"
            onClick={() => setNavOpen((value) => !value)}>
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
            onClick={() => setTocOpen((value) => !value)}>
            <span>{toc ? 'On this page' : 'Browse posts'}</span>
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
        <aside id="docs-nav" className="docsidebar">
          <DocNav />
        </aside>
        <main className="docmain">
          <div className="crumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Blog</span>
          </div>
          {isBlogRoot && <h1 className="doc-title">Blog</h1>}
          {children}
        </main>
        <aside id="docs-toc" className="doctoc">
          {toc ? (
            <>
              <strong>On this page</strong>
              <div>{toc}</div>
            </>
          ) : (
            <>
              <strong>Browse posts</strong>
              <div>
                {BLOG_NAV_ITEMS.map((item) => (
                  <Link key={item.to} className="toclink" to={item.to}>
                    {item.label}
                  </Link>
                ))}
              </div>
            </>
          )}
        </aside>
      </div>
      </div>
    </Layout>
  );
}
