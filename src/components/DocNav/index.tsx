import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {DOC_NAV} from '@site/src/config/navigation';

function normalize(pathname: string, baseUrl: string): string {
  let path = pathname;
  if (baseUrl && baseUrl !== '/' && path.startsWith(baseUrl)) {
    path = `/${path.slice(baseUrl.length)}`;
  }
  if (!path.startsWith('/')) {
    path = `/${path}`;
  }
  return path.replace(/\/+$/, '') || '/';
}

function isActive(current: string, target: string): boolean {
  if (target.endsWith('/')) {
    const prefix = target.replace(/\/+$/, '');
    return current === prefix || current.startsWith(`${prefix}/`);
  }
  return current === target || current.startsWith(`${target}/`);
}

/**
 * Documentation sidebar (Doop "Doc Nav Group" + "Doc Nav Item"): Guide pages,
 * project documentation instances and resources, with the current page marked
 * active through aria-current.
 */
export default function DocNav(): ReactNode {
  const {pathname} = useLocation();
  const {siteConfig} = useDocusaurusContext();
  const current = normalize(pathname, siteConfig.baseUrl);

  return (
    <nav aria-label="Documentation">
      {DOC_NAV.map((group) => (
        <section className="navgroup" key={group.label}>
          <h2>{group.label}</h2>
          <div className="navgroup-links">
            {group.items.map((item) => {
              const active = isActive(current, item.to);
              return (
                <Link
                  key={item.to}
                  className="docnav"
                  data-state={active ? 'active' : 'normal'}
                  aria-current={active ? 'page' : undefined}
                  to={item.to}>
                  {item.label}
                </Link>
              );
            })}
          </div>
        </section>
      ))}
    </nav>
  );
}
